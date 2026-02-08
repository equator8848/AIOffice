import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { OfficeElement, Position, Size, ElementProperties, CanvasConfig } from '../types';
import { DEFAULT_CANVAS_CONFIG } from '../constants';

interface OfficeState {
  elements: OfficeElement[];
  canvas: CanvasConfig;
  selectedElementId: string | null;
}

const initialState: OfficeState = {
  elements: [],
  canvas: DEFAULT_CANVAS_CONFIG,
  selectedElementId: null,
};

const officeSlice = createSlice({
  name: 'office',
  initialState,
  reducers: {
    // 添加新元素
    addElement: (state, action: PayloadAction<OfficeElement>) => {
      state.elements.push(action.payload);
    },

    // 移除元素
    removeElement: (state, action: PayloadAction<string>) => {
      state.elements = state.elements.filter(el => el.id !== action.payload);
      if (state.selectedElementId === action.payload) {
        state.selectedElementId = null;
      }
    },

    // 更新元素位置
    updateElementPosition: (state, action: PayloadAction<{ id: string; position: Position }>) => {
      const element = state.elements.find(el => el.id === action.payload.id);
      if (element) {
        element.position = action.payload.position;
      }
    },

    // 更新元素尺寸
    updateElementSize: (state, action: PayloadAction<{ id: string; size: Size }>) => {
      const element = state.elements.find(el => el.id === action.payload.id);
      if (element) {
        element.size = action.payload.size;
      }
    },

    // 更新元素属性
    updateElementProperties: (state, action: PayloadAction<{ id: string; properties: ElementProperties }>) => {
      const element = state.elements.find(el => el.id === action.payload.id);
      if (element) {
        element.properties = { ...element.properties, ...action.payload.properties };
      }
    },

    // 选中元素
    selectElement: (state, action: PayloadAction<string | null>) => {
      state.selectedElementId = action.payload;
    },

    // 更新画布配置
    updateCanvasConfig: (state, action: PayloadAction<Partial<CanvasConfig>>) => {
      state.canvas = { ...state.canvas, ...action.payload };
    },

    // 清空所有元素
    clearAllElements: (state) => {
      state.elements = [];
      state.selectedElementId = null;
    },

    // 导入布局
    importLayout: (state, action: PayloadAction<{ elements: OfficeElement[]; canvas?: CanvasConfig }>) => {
      state.elements = action.payload.elements;
      if (action.payload.canvas) {
        state.canvas = action.payload.canvas;
      }
      state.selectedElementId = null;
    },
  },
});

export const {
  addElement,
  removeElement,
  updateElementPosition,
  updateElementSize,
  updateElementProperties,
  selectElement,
  updateCanvasConfig,
  clearAllElements,
  importLayout,
} = officeSlice.actions;

export default officeSlice.reducer;
