import styled from 'styled-components';
import { DraggableItem } from './DraggableItem';
import { ElementType } from '../types';

const PanelContainer = styled.div`
  width: 250px;
  height: 100vh;
  background: linear-gradient(180deg, #4a5d3e 0%, #3d4d35 100%);
  padding: 20px;
  border-right: 4px solid #2a3626;
  overflow-y: auto;
  box-shadow: inset -3px 0 10px rgba(0, 0, 0, 0.3);
`;

const Title = styled.h2`
  margin-top: 0;
  margin-bottom: 20px;
  color: #f4e4c1;
  font-size: 22px;
  text-align: center;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  padding: 10px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  border: 2px solid rgba(244, 228, 193, 0.3);
`;

const elementTypes: ElementType[] = [
  'desk',
  'meetingTable',
  'coffeeMachine',
  'chair',
  'bookshelf',
  'plant',
  'employee',
  'cat',
];

export const ComponentPanel: React.FC = () => {
  return (
    <PanelContainer>
      <Title>元素</Title>
      {elementTypes.map((type) => (
        <DraggableItem key={type} type={type} />
      ))}
    </PanelContainer>
  );
};
