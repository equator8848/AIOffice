import { useDrag } from 'react-dnd';
import styled from 'styled-components';
import { ElementType } from '../types';
import { DND_ITEM_TYPE, ELEMENT_LABELS, ELEMENT_ICONS, DEFAULT_ELEMENT_COLORS } from '../constants';

interface DraggableItemProps {
  type: ElementType;
}

const ItemContainer = styled.div<{ $color: string }>`
  padding: 15px;
  margin: 12px 0;
  background: ${props => `
    linear-gradient(135deg,
      ${props.$color}dd 0%,
      ${props.$color} 50%,
      ${props.$color}cc 100%
    )
  `};
  color: white;
  border-radius: 8px;
  border: 3px solid rgba(0, 0, 0, 0.3);
  border-bottom-width: 4px;
  cursor: move;
  text-align: center;
  font-weight: bold;
  font-size: 14px;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  box-shadow:
    0 4px 0 rgba(0, 0, 0, 0.2),
    0 6px 8px rgba(0, 0, 0, 0.3),
    inset 0 2px 0 rgba(255, 255, 255, 0.3),
    inset 0 -2px 0 rgba(0, 0, 0, 0.2);
  transition: all 0.15s ease-out;
  transform: translateY(0);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  &:hover {
    transform: translateY(-2px);
    box-shadow:
      0 6px 0 rgba(0, 0, 0, 0.2),
      0 8px 12px rgba(0, 0, 0, 0.35),
      inset 0 2px 0 rgba(255, 255, 255, 0.4),
      inset 0 -2px 0 rgba(0, 0, 0, 0.2);
    filter: brightness(1.1);
  }

  &:active {
    cursor: grabbing;
    transform: translateY(1px);
    box-shadow:
      0 2px 0 rgba(0, 0, 0, 0.2),
      0 3px 6px rgba(0, 0, 0, 0.25),
      inset 0 1px 0 rgba(255, 255, 255, 0.2),
      inset 0 -1px 0 rgba(0, 0, 0, 0.3);
  }
`;

const Icon = styled.span`
  font-size: 24px;
  line-height: 1;
  filter: drop-shadow(2px 2px 3px rgba(0, 0, 0, 0.3));
`;

export const DraggableItem: React.FC<DraggableItemProps> = ({ type }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: DND_ITEM_TYPE,
    item: { type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <ItemContainer
      ref={drag}
      $color={DEFAULT_ELEMENT_COLORS[type]}
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <Icon>{ELEMENT_ICONS[type]}</Icon>
      {ELEMENT_LABELS[type]}
    </ItemContainer>
  );
};
