import { useRef } from 'react';
import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '../hooks';
import { clearAllElements, importLayout } from '../store/officeSlice';
import { exportLayoutToJSON } from '../utils';

const ToolbarContainer = styled.div`
  position: fixed;
  top: 80px;
  right: 320px;
  display: flex;
  gap: 12px;
  z-index: 1000;
`;

const Button = styled.button<{ $variant?: 'primary' | 'danger' }>`
  padding: 12px 24px;
  background: ${props =>
    props.$variant === 'danger'
      ? 'linear-gradient(135deg, #d84848 0%, #c42a2a 100%)'
      : 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)'};
  color: white;
  border: 3px solid rgba(0, 0, 0, 0.3);
  border-bottom-width: 4px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: bold;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
  cursor: pointer;
  box-shadow:
    0 4px 0 rgba(0, 0, 0, 0.2),
    0 6px 8px rgba(0, 0, 0, 0.3),
    inset 0 2px 0 rgba(255, 255, 255, 0.3),
    inset 0 -2px 0 rgba(0, 0, 0, 0.2);
  transition: all 0.15s ease-out;
  transform: translateY(0);

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    background: ${props =>
      props.$variant === 'danger'
        ? 'linear-gradient(135deg, #e85555 0%, #d63636 100%)'
        : 'linear-gradient(135deg, #5da3f0 0%, #4287c9 100%)'};
    box-shadow:
      0 6px 0 rgba(0, 0, 0, 0.2),
      0 8px 12px rgba(0, 0, 0, 0.35),
      inset 0 2px 0 rgba(255, 255, 255, 0.4),
      inset 0 -2px 0 rgba(0, 0, 0, 0.2);
  }

  &:active:not(:disabled) {
    transform: translateY(1px);
    box-shadow:
      0 2px 0 rgba(0, 0, 0, 0.2),
      0 3px 6px rgba(0, 0, 0, 0.25),
      inset 0 1px 0 rgba(255, 255, 255, 0.2),
      inset 0 -1px 0 rgba(0, 0, 0, 0.3);
  }

  &:disabled {
    background: linear-gradient(135deg, #6c757d 0%, #5a6268 100%);
    cursor: not-allowed;
    opacity: 0.6;
    transform: none;
  }
`;

export const Toolbar: React.FC = () => {
  const dispatch = useAppDispatch();
  const elements = useAppSelector(state => state.office.elements);
  const canvas = useAppSelector(state => state.office.canvas);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    if (elements.length === 0) {
      alert('画布为空，无法导出！');
      return;
    }
    exportLayoutToJSON(elements, canvas);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.json')) {
      alert('请选择 JSON 文件！');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);

        // 验证数据格式
        if (!data.elements || !Array.isArray(data.elements)) {
          alert('JSON 格式错误：缺少 elements 数组！');
          return;
        }

        // 导入数据
        dispatch(importLayout({
          elements: data.elements,
          canvas: data.canvas,
        }));

        alert('导入成功！');
      } catch (error) {
        alert('JSON 文件解析失败，请检查文件格式！');
        console.error('导入错误:', error);
      }
    };

    reader.readAsText(file);
    // 重置 input，允许重复选择同一个文件
    event.target.value = '';
  };

  const handleClear = () => {
    if (elements.length === 0) return;

    if (window.confirm('确定要清空所有元素吗？此操作不可撤销。')) {
      dispatch(clearAllElements());
    }
  };

  return (
    <ToolbarContainer>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <Button onClick={handleImportClick}>
        导入 JSON
      </Button>
      <Button onClick={handleExport} disabled={elements.length === 0}>
        导出 JSON
      </Button>
      <Button
        onClick={handleClear}
        $variant="danger"
        disabled={elements.length === 0}
      >
        清空画布
      </Button>
    </ToolbarContainer>
  );
};
