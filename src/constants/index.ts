import { ElementType, Size, ElementProperties } from '../types';

// 默认元素尺寸
export const DEFAULT_ELEMENT_SIZES: Record<ElementType, Size> = {
  desk: { width: 150, height: 90 },
  meetingTable: { width: 200, height: 130 },
  coffeeMachine: { width: 70, height: 70 },
  chair: { width: 60, height: 60 },
  bookshelf: { width: 100, height: 130 },
  plant: { width: 60, height: 60 },
  employee: { width: 50, height: 50 },
  cat: { width: 50, height: 50 },
};

// 元素显示名称
export const ELEMENT_LABELS: Record<ElementType, string> = {
  desk: '办公桌',
  meetingTable: '会议桌',
  coffeeMachine: '咖啡机',
  chair: '椅子',
  bookshelf: '书架',
  plant: '植物',
  employee: '员工',
  cat: '猫咪',
};

// 元素图标
export const ELEMENT_ICONS: Record<ElementType, string> = {
  desk: '🖥️',
  meetingTable: '🪑',
  coffeeMachine: '☕',
  chair: '💺',
  bookshelf: '📚',
  plant: '🪴',
  employee: '🧑‍💼',
  cat: '🐱',
};

// 默认元素颜色 - 星露谷游戏风格
export const DEFAULT_ELEMENT_COLORS: Record<ElementType, string> = {
  desk: '#a0522d',        // 温暖的棕色 - 木桌
  meetingTable: '#8b4513', // 深棕色 - 大会议桌
  coffeeMachine: '#4a4a4a', // 深灰色 - 咖啡机
  chair: '#cd5c5c',        // 印度红 - 舒适的椅子
  bookshelf: '#daa520',    // 金黄色 - 书架
  plant: '#32cd32',        // 鲜绿色 - 植物
  employee: '#4169e1',     // 皇家蓝 - 员工
  cat: '#ff8c42',          // 橙色 - 猫咪
};

// 画布配置
export const DEFAULT_CANVAS_CONFIG = {
  gridSize: 20,
  width: 1200,
  height: 800,
};

// 拖拽类型
export const DND_ITEM_TYPE = 'OFFICE_ELEMENT';

// 元素默认属性
export const ELEMENT_DEFAULTS: Record<ElementType, Partial<ElementProperties>> = {
  desk: {},
  meetingTable: {},
  coffeeMachine: {},
  chair: {},
  bookshelf: {},
  plant: {},
  employee: { canMove: false },  // 员工默认不可移动
  cat: { canMove: false },  // 猫咪默认不可移动
};

// 碰撞检测配置
export const COLLISION_PADDING = 2; // 碰撞检测缓冲区（像素）
export const MAX_DIRECTION_ATTEMPTS = 8; // 最大尝试方向数

// 员工可选图标
export const EMPLOYEE_ICON_OPTIONS = [
  '🧑‍💼', // 默认办公人员
  '👨‍💼', // 男性办公人员
  '👩‍💼', // 女性办公人员
  '🧑‍💻', // 程序员
  '👨‍💻', // 男性程序员
  '👩‍💻', // 女性程序员
  '🧑‍🔧', // 技术人员
  '👨‍🔧', // 男性技术人员
  '👩‍🔧', // 女性技术人员
  '🧑‍🎨', // 设计师
  '👨‍🎨', // 男性设计师
  '👩‍🎨', // 女性设计师
  '🧑‍🏫', // 教师
  '👨‍🏫', // 男性教师
  '👩‍🏫', // 女性教师
  '🧑‍⚕️', // 医护人员
  '👨‍⚕️', // 男性医护人员
  '👩‍⚕️', // 女性医护人员
  '🧑‍🍳', // 厨师
  '👨‍🍳', // 男性厨师
  '👩‍🍳', // 女性厨师
];
