import { OfficeElement, LayoutExport, CanvasConfig } from '../types';

// 导出布局为 JSON 文件
export const exportLayoutToJSON = (elements: OfficeElement[], canvas: CanvasConfig) => {
  const layout: LayoutExport = {
    elements,
    canvas,
  };

  const dataStr = JSON.stringify(layout, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `office-layout-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// 生成唯一 ID
export const generateId = (prefix: string = 'element'): string => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// 将像素坐标对齐到网格
export const snapToGrid = (value: number, gridSize: number): number => {
  return Math.round(value / gridSize) * gridSize;
};

// 导出碰撞检测工具函数
export * from './collisionDetection';
