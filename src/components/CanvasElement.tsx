import { useRef, useEffect, useState } from 'react';
import { useDrag } from 'react-dnd';
import styled from 'styled-components';
import { OfficeElement } from '../types';
import { DND_ITEM_TYPE, ELEMENT_LABELS, ELEMENT_ICONS } from '../constants';
import { useAppDispatch, useAppSelector } from '../hooks';
import { updateElementPosition, selectElement } from '../store/officeSlice';
import { snapToGrid, findNonCollidingDirection } from '../utils';

interface CanvasElementProps {
  element: OfficeElement;
  gridSize: number;
  isSelected: boolean;
}

const ElementBox = styled.div<{ $isSelected: boolean; $color: string }>`
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  background: ${props => `
    linear-gradient(135deg,
      ${props.$color}dd 0%,
      ${props.$color} 50%,
      ${props.$color}cc 100%
    )
  `};
  border: 3px solid ${props => props.$isSelected ? '#ffd700' : 'rgba(0, 0, 0, 0.3)'};
  border-bottom-width: 4px;
  border-radius: 6px;
  cursor: move;
  /* 2D游戏风格的多层阴影 */
  box-shadow:
    /* 主阴影 */
    0 6px 0 rgba(0, 0, 0, 0.2),
    /* 地面阴影 */
    0 8px 12px rgba(0, 0, 0, 0.3),
    /* 内部高光 */
    inset 0 2px 0 rgba(255, 255, 255, 0.3),
    /* 内部阴影 */
    inset 0 -2px 0 rgba(0, 0, 0, 0.2),
    /* 选中发光效果 */
    ${props => props.$isSelected ? '0 0 20px rgba(255, 215, 0, 0.6)' : 'none'};

  padding: 8px;
  transition: all 0.15s ease-out;
  transform: translateY(0);

  /* 添加轮廓效果 */
  outline: ${props => props.$isSelected ? '2px solid #ffd700' : 'none'};
  outline-offset: 2px;

  &:hover {
    transform: translateY(-2px);
    box-shadow:
      0 8px 0 rgba(0, 0, 0, 0.2),
      0 10px 15px rgba(0, 0, 0, 0.35),
      inset 0 2px 0 rgba(255, 255, 255, 0.4),
      inset 0 -2px 0 rgba(0, 0, 0, 0.2),
      ${props => props.$isSelected ? '0 0 25px rgba(255, 215, 0, 0.7)' : '0 0 10px rgba(255, 255, 255, 0.2)'};
    filter: brightness(1.1);
  }

  &:active {
    transform: translateY(2px);
    box-shadow:
      0 2px 0 rgba(0, 0, 0, 0.2),
      0 3px 6px rgba(0, 0, 0, 0.25),
      inset 0 1px 0 rgba(255, 255, 255, 0.2),
      inset 0 -1px 0 rgba(0, 0, 0, 0.3);
  }
`;

const IconWrapper = styled.div`
  font-size: 32px;
  line-height: 1;
  filter: drop-shadow(2px 2px 3px rgba(0, 0, 0, 0.3));
`;

const Label = styled.div`
  font-size: 11px;
  font-weight: bold;
  color: white;
  text-align: center;
  text-shadow:
    1px 1px 2px rgba(0, 0, 0, 0.5),
    0 0 3px rgba(0, 0, 0, 0.3);
  word-wrap: break-word;
  max-width: 100%;
`;

export const CanvasElement: React.FC<CanvasElementProps> = ({ element, gridSize, isSelected }) => {
  const dispatch = useAppDispatch();
  const elementRef = useRef<HTMLDivElement>(null);
  const canvasWidth = useAppSelector(state => state.office.canvas.width);
  const canvasHeight = useAppSelector(state => state.office.canvas.height);
  const allElements = useAppSelector(state => state.office.elements);
  const [isWalking, setIsWalking] = useState(false);
  const positionRef = useRef(element.position);
  const sizeRef = useRef(element.size);
  const allElementsRef = useRef(allElements);

  // 更新 ref 以获取最新的位置和尺寸
  useEffect(() => {
    positionRef.current = element.position;
    sizeRef.current = element.size;
  }, [element.position, element.size]);

  // 更新 ref 以获取最新的所有元素
  useEffect(() => {
    allElementsRef.current = allElements;
  }, [allElements]);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: DND_ITEM_TYPE,
    item: () => {
      dispatch(selectElement(element.id));
      return { id: element.id, isExisting: true };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  drag(elementRef);

  // 员工和猫咪随机游走逻辑
  useEffect(() => {
    if (element.type !== 'employee' && element.type !== 'cat') return;
    if (element.properties.canMove === false) return;

    const walkInterval = setInterval(() => {
      // 查找员工被分配到的办公桌（仅对员工有效）
      const assignedDesk = element.type === 'employee'
        ? allElementsRef.current.find(
            el => el.type === 'desk' && el.properties.assignedEmployeeId === element.id
          )
        : undefined;

      // 8个可能的移动方向
      const directions = [
        { x: 1, y: 0 },   // 右
        { x: -1, y: 0 },  // 左
        { x: 0, y: 1 },   // 下
        { x: 0, y: -1 },  // 上
        { x: 1, y: 1 },   // 右下
        { x: 1, y: -1 },  // 右上
        { x: -1, y: 1 },  // 左下
        { x: -1, y: -1 }, // 左上
      ];

      const distance = Math.floor(Math.random() * 30) + 10; // 10-40像素
      const currentPos = positionRef.current;
      const currentSize = sizeRef.current;

      // 查找一个不会碰撞的方向
      const { position: newPosition, found } = findNonCollidingDirection(
        currentPos,
        currentSize,
        directions,
        distance,
        allElementsRef.current,
        element.id,
        canvasWidth,
        canvasHeight,
        gridSize,
        snapToGrid
      );

      // 如果找到有效位置，检查是否在办公桌范围内
      if (found) {
        let canMove = true;

        // 如果员工被分配到办公桌，检查新位置是否在办公桌周围
        if (assignedDesk) {
          const deskCenterX = assignedDesk.position.x + assignedDesk.size.width / 2;
          const deskCenterY = assignedDesk.position.y + assignedDesk.size.height / 2;
          const employeeCenterX = newPosition.x + currentSize.width / 2;
          const employeeCenterY = newPosition.y + currentSize.height / 2;

          // 计算员工中心到办公桌中心的距离
          const distanceToDesk = Math.sqrt(
            Math.pow(employeeCenterX - deskCenterX, 2) +
            Math.pow(employeeCenterY - deskCenterY, 2)
          );

          // 限制员工只能在办公桌周围150像素范围内移动
          const maxDistanceFromDesk = 150;
          canMove = distanceToDesk <= maxDistanceFromDesk;
        }

        // 只有在允许移动的情况下才更新位置
        if (canMove) {
          setIsWalking(true);
          dispatch(updateElementPosition({
            id: element.id,
            position: newPosition,
          }));

          // 走路动画持续时间后重置
          setTimeout(() => setIsWalking(false), 500);
        }
      }
    }, 2000); // 每2秒移动一次

    return () => clearInterval(walkInterval);
  }, [element.id, element.type, element.properties.canMove, canvasWidth, canvasHeight, gridSize, dispatch]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(selectElement(element.id));
  };

  const displayLabel = element.properties.label || ELEMENT_LABELS[element.type];
  const icon = element.properties.icon || ELEMENT_ICONS[element.type];

  return (
    <ElementBox
      ref={elementRef}
      $isSelected={isSelected}
      $color={element.properties.color || '#666'}
      style={{
        left: `${element.position.x}px`,
        top: `${element.position.y}px`,
        width: `${element.size.width}px`,
        height: `${element.size.height}px`,
        opacity: isDragging ? 0.5 : 1,
        transition: (element.type === 'employee' || element.type === 'cat') ? 'left 0.5s ease-out, top 0.5s ease-out' : 'none',
      }}
      onClick={handleClick}
    >
      <IconWrapper style={{
        transform: isWalking && (element.type === 'employee' || element.type === 'cat') ? 'scale(1.1)' : 'scale(1)',
        transition: 'transform 0.2s'
      }}>
        {icon}
      </IconWrapper>
      <Label>{displayLabel}</Label>
    </ElementBox>
  );
};
