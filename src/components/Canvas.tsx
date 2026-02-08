import { useDrop } from 'react-dnd';
import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '../hooks';
import { addElement, updateElementPosition, selectElement } from '../store/officeSlice';
import { CanvasElement } from './CanvasElement';
import { DND_ITEM_TYPE, DEFAULT_ELEMENT_SIZES, DEFAULT_ELEMENT_COLORS, ELEMENT_DEFAULTS } from '../constants';
import { generateId, snapToGrid } from '../utils';
import { ElementType, OfficeElement } from '../types';

const CanvasContainer = styled.div`
  flex: 1;
  position: relative;
  overflow: auto;
  background: linear-gradient(135deg, #667c5c 0%, #8b9467 100%);
`;

const CanvasArea = styled.div<{ $gridSize: number; $width: number; $height: number }>`
  position: relative;
  width: ${props => props.$width}px;
  height: ${props => props.$height}px;
  background-color: #8b9467;
  background-image:
    /* 木质地板纹理 */
    repeating-linear-gradient(
      90deg,
      #7a8456 0px,
      #7a8456 ${props => props.$gridSize * 4}px,
      #8b9467 ${props => props.$gridSize * 4}px,
      #8b9467 ${props => props.$gridSize * 5}px
    ),
    /* 网格线 */
    linear-gradient(to right, rgba(0, 0, 0, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
  background-size:
    ${props => props.$gridSize * 5}px ${props => props.$gridSize}px,
    ${props => props.$gridSize}px ${props => props.$gridSize}px,
    ${props => props.$gridSize}px ${props => props.$gridSize}px;
  margin: 20px;
  box-shadow:
    0 0 30px rgba(0, 0, 0, 0.2),
    inset 0 0 50px rgba(0, 0, 0, 0.1);
  border: 4px solid #5a6347;
  border-radius: 4px;
`;

interface DragItem {
  type?: ElementType;
  id?: string;
  isExisting?: boolean;
}

export const Canvas: React.FC = () => {
  const dispatch = useAppDispatch();
  const elements = useAppSelector(state => state.office.elements);
  const canvas = useAppSelector(state => state.office.canvas);
  const selectedElementId = useAppSelector(state => state.office.selectedElementId);

  const [{ isOver }, drop] = useDrop(() => ({
    accept: DND_ITEM_TYPE,
    drop: (item: DragItem, monitor) => {
      const offset = monitor.getSourceClientOffset();
      if (!offset) return;

      const canvasElement = document.getElementById('canvas-area');
      if (!canvasElement) return;

      const canvasRect = canvasElement.getBoundingClientRect();
      const x = snapToGrid(offset.x - canvasRect.left, canvas.gridSize);
      const y = snapToGrid(offset.y - canvasRect.top, canvas.gridSize);

      if (item.isExisting && item.id) {
        // 移动现有元素
        dispatch(updateElementPosition({ id: item.id, position: { x, y } }));
      } else if (item.type) {
        // 添加新元素
        const newElement: OfficeElement = {
          id: generateId(item.type),
          type: item.type,
          position: { x, y },
          size: DEFAULT_ELEMENT_SIZES[item.type],
          properties: {
            color: DEFAULT_ELEMENT_COLORS[item.type],
            ...ELEMENT_DEFAULTS[item.type],
          },
        };
        dispatch(addElement(newElement));
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const handleCanvasClick = () => {
    dispatch(selectElement(null));
  };

  return (
    <CanvasContainer ref={drop as any}>
      <CanvasArea
        id="canvas-area"
        $gridSize={canvas.gridSize}
        $width={canvas.width}
        $height={canvas.height}
        style={{
          backgroundColor: isOver ? '#9aaa7c' : '#8b9467',
          transition: 'background-color 0.2s'
        }}
        onClick={handleCanvasClick}
      >
        {elements.map((element) => (
          <CanvasElement
            key={element.id}
            element={element}
            gridSize={canvas.gridSize}
            isSelected={element.id === selectedElementId}
          />
        ))}
      </CanvasArea>
    </CanvasContainer>
  );
};
