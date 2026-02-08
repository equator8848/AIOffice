import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '../hooks';
import { updateElementProperties, updateElementSize, removeElement } from '../store/officeSlice';
import { EMPLOYEE_ICON_OPTIONS } from '../constants';

const EditorContainer = styled.div`
  width: 280px;
  height: 100vh;
  background: linear-gradient(180deg, #4a5d3e 0%, #3d4d35 100%);
  padding: 20px;
  border-left: 4px solid #2a3626;
  overflow-y: auto;
  box-shadow: inset 3px 0 10px rgba(0, 0, 0, 0.3);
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

const FormGroup = styled.div`
  margin-bottom: 18px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #f4e4c1;
  font-size: 14px;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  border: 3px solid rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
  background: #f4e4c1;
  color: #333;
  font-weight: 500;
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.2),
    0 2px 0 rgba(255, 255, 255, 0.1);

  &:focus {
    outline: none;
    border-color: #ffd700;
    box-shadow:
      inset 0 2px 4px rgba(0, 0, 0, 0.2),
      0 0 8px rgba(255, 215, 0, 0.5);
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #d84848 0%, #c42a2a 100%);
  color: white;
  border: 3px solid rgba(0, 0, 0, 0.3);
  border-bottom-width: 4px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  cursor: pointer;
  margin-top: 20px;
  box-shadow:
    0 4px 0 rgba(0, 0, 0, 0.2),
    0 6px 8px rgba(0, 0, 0, 0.3),
    inset 0 2px 0 rgba(255, 255, 255, 0.3),
    inset 0 -2px 0 rgba(0, 0, 0, 0.2);
  transition: all 0.15s ease-out;
  transform: translateY(0);

  &:hover {
    transform: translateY(-2px);
    background: linear-gradient(135deg, #e85555 0%, #d63636 100%);
    box-shadow:
      0 6px 0 rgba(0, 0, 0, 0.2),
      0 8px 12px rgba(0, 0, 0, 0.35),
      inset 0 2px 0 rgba(255, 255, 255, 0.4),
      inset 0 -2px 0 rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(1px);
    box-shadow:
      0 2px 0 rgba(0, 0, 0, 0.2),
      0 3px 6px rgba(0, 0, 0, 0.25),
      inset 0 1px 0 rgba(255, 255, 255, 0.2),
      inset 0 -1px 0 rgba(0, 0, 0, 0.3);
  }
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #f4e4c1;
  font-size: 14px;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  cursor: pointer;
  margin-bottom: 18px;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #ffd700;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  border: 3px solid rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
  background: #f4e4c1;
  color: #333;
  font-weight: 500;
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.2),
    0 2px 0 rgba(255, 255, 255, 0.1);
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #ffd700;
    box-shadow:
      inset 0 2px 4px rgba(0, 0, 0, 0.2),
      0 0 8px rgba(255, 215, 0, 0.5);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const HelperText = styled.div`
  margin-top: 8px;
  padding: 8px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
  color: #c4b896;
  font-size: 12px;
`;

const EmptyState = styled.div`
  color: #c4b896;
  text-align: center;
  margin-top: 50px;
  font-size: 14px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  border: 2px dashed rgba(196, 184, 150, 0.3);
`;

const IconGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  padding: 10px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 6px;
  border: 2px solid rgba(0, 0, 0, 0.3);
  max-height: 280px;
  overflow-y: auto;

  /* 自定义滚动条样式 */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba(244, 228, 193, 0.5);
    border-radius: 4px;

    &:hover {
      background: rgba(244, 228, 193, 0.7);
    }
  }
`;

const IconButton = styled.button<{ $isSelected: boolean }>`
  width: 100%;
  aspect-ratio: 1;
  padding: 8px;
  background: ${props => props.$isSelected
    ? 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)'
    : '#f4e4c1'};
  border: 3px solid ${props => props.$isSelected ? '#ffd700' : 'rgba(0, 0, 0, 0.3)'};
  border-radius: 6px;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.15s ease-out;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${props => props.$isSelected
    ? '0 0 10px rgba(255, 215, 0, 0.5), inset 0 2px 0 rgba(255, 255, 255, 0.3)'
    : 'inset 0 2px 4px rgba(0, 0, 0, 0.2)'};

  &:hover {
    transform: scale(1.1);
    border-color: #ffd700;
    box-shadow: 0 0 8px rgba(255, 215, 0, 0.4);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const PropertyEditor: React.FC = () => {
  const dispatch = useAppDispatch();
  const selectedElementId = useAppSelector(state => state.office.selectedElementId);
  const selectedElement = useAppSelector(state =>
    state.office.elements.find(el => el.id === selectedElementId)
  );
  const allEmployees = useAppSelector(state =>
    state.office.elements.filter(el => el.type === 'employee')
  );

  const [label, setLabel] = useState('');
  const [color, setColor] = useState('#666666');
  const [width, setWidth] = useState(100);
  const [height, setHeight] = useState(100);
  const [canMove, setCanMove] = useState(false);
  const [assignedEmployeeId, setAssignedEmployeeId] = useState('');
  const [icon, setIcon] = useState('');

  useEffect(() => {
    if (selectedElement) {
      setLabel(selectedElement.properties.label || '');
      setColor(selectedElement.properties.color || '#666666');
      setWidth(selectedElement.size.width);
      setHeight(selectedElement.size.height);
      setCanMove(selectedElement.properties.canMove === true);
      setAssignedEmployeeId(selectedElement.properties.assignedEmployeeId || '');
      setIcon(selectedElement.properties.icon || '');
    }
  }, [selectedElement]);

  if (!selectedElement) {
    return (
      <EditorContainer>
        <Title>属性</Title>
        <EmptyState>请选择一个元素来编辑属性</EmptyState>
      </EditorContainer>
    );
  }

  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLabel = e.target.value;
    setLabel(newLabel);
    dispatch(updateElementProperties({
      id: selectedElement.id,
      properties: { label: newLabel },
    }));
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setColor(newColor);
    dispatch(updateElementProperties({
      id: selectedElement.id,
      properties: { color: newColor },
    }));
  };

  const handleSizeChange = (dimension: 'width' | 'height', value: number) => {
    const newSize = {
      width: dimension === 'width' ? value : width,
      height: dimension === 'height' ? value : height,
    };

    if (dimension === 'width') setWidth(value);
    else setHeight(value);

    dispatch(updateElementSize({
      id: selectedElement.id,
      size: newSize,
    }));
  };

  const handleDelete = () => {
    dispatch(removeElement(selectedElement.id));
  };

  const handleCanMoveChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newCanMove = e.target.checked;
    setCanMove(newCanMove);
    dispatch(updateElementProperties({
      id: selectedElement.id,
      properties: { canMove: newCanMove },
    }));
  };

  const handleEmployeeAssignment = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newEmployeeId = e.target.value;
    setAssignedEmployeeId(newEmployeeId);
    dispatch(updateElementProperties({
      id: selectedElement.id,
      properties: { assignedEmployeeId: newEmployeeId || undefined },
    }));
  };

  return (
    <EditorContainer>
      <Title>属性</Title>

      <FormGroup>
        <Label>标签</Label>
        <Input
          type="text"
          value={label}
          onChange={handleLabelChange}
          placeholder="输入元素标签"
        />
      </FormGroup>

      <FormGroup>
        <Label>颜色</Label>
        <Input
          type="color"
          value={color}
          onChange={handleColorChange}
        />
      </FormGroup>

      <FormGroup>
        <Label>宽度 (px)</Label>
        <Input
          type="number"
          value={width}
          onChange={(e) => handleSizeChange('width', parseInt(e.target.value) || 0)}
          min="20"
          max="500"
        />
      </FormGroup>

      <FormGroup>
        <Label>高度 (px)</Label>
        <Input
          type="number"
          value={height}
          onChange={(e) => handleSizeChange('height', parseInt(e.target.value) || 0)}
          min="20"
          max="500"
        />
      </FormGroup>

      {(selectedElement.type === 'employee' || selectedElement.type === 'cat') && (
        <FormGroup>
          <CheckboxLabel>
            <Checkbox
              type="checkbox"
              checked={canMove}
              onChange={handleCanMoveChange}
            />
            允许摸鱼
          </CheckboxLabel>
        </FormGroup>
      )}

      {selectedElement.type === 'employee' && (
        <FormGroup>
          <Label>图标</Label>
          <IconGrid>
            {EMPLOYEE_ICON_OPTIONS.map((iconOption) => (
              <IconButton
                key={iconOption}
                type="button"
                $isSelected={icon === iconOption}
                onClick={() => {
                  setIcon(iconOption);
                  dispatch(updateElementProperties({
                    id: selectedElement.id,
                    properties: { icon: iconOption },
                  }));
                }}
              >
                {iconOption}
              </IconButton>
            ))}
          </IconGrid>
        </FormGroup>
      )}

      {selectedElement.type === 'desk' && (
        <FormGroup>
          <Label>分配员工</Label>
          {allEmployees.length === 0 ? (
            <HelperText>
              办公室中没有员工。请先添加员工元素。
            </HelperText>
          ) : (
            <Select
              value={assignedEmployeeId}
              onChange={handleEmployeeAssignment}
            >
              <option value="">(未分配)</option>
              {allEmployees.map(emp => (
                <option key={emp.id} value={emp.id}>
                  {emp.properties.label || `员工 ${emp.id.split('-').pop()}`}
                </option>
              ))}
            </Select>
          )}
        </FormGroup>
      )}

      <Button onClick={handleDelete}>删除元素</Button>
    </EditorContainer>
  );
};
