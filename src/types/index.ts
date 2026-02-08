// 办公元素类型定义
export type ElementType = 'desk' | 'meetingTable' | 'coffeeMachine' | 'chair' | 'bookshelf' | 'plant' | 'employee' | 'cat';

// 位置信息
export interface Position {
  x: number;
  y: number;
}

// 尺寸信息
export interface Size {
  width: number;
  height: number;
}

// 元素属性
export interface ElementProperties {
  color?: string;
  label?: string;
  icon?: string;  // 自定义图标（主要用于员工）
  canMove?: boolean;  // 控制员工和猫咪是否可以移动
  assignedEmployeeId?: string;  // 办公桌关联的员工ID
  [key: string]: any;
}

// 办公元素
export interface OfficeElement {
  id: string;
  type: ElementType;
  position: Position;
  size: Size;
  properties: ElementProperties;
}

// 画布配置
export interface CanvasConfig {
  gridSize: number;
  width: number;
  height: number;
}

// 导出的 JSON 格式
export interface LayoutExport {
  elements: OfficeElement[];
  canvas: CanvasConfig;
}
