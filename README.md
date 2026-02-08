# AI虚拟办公室设计工具

一个基于 React 的交互式办公室布置工具，支持通过拖拽组件设计虚拟办公室布局，并导出为 JSON 格式。

## 功能特性

- 🖱️ **拖拽布局**：从左侧组件面板拖拽办公元素到画布上
- 📐 **网格对齐**：自动对齐到网格，精准布置
- ✏️ **属性编辑**：点击元素可编辑标签、颜色、尺寸等属性
- 💾 **导出功能**：支持导出布局为 JSON 文件
- 🎨 **自定义样式**：使用 Styled Components 实现灵活的样式管理
- 🔄 **状态管理**：使用 Redux Toolkit 管理应用状态

## 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **React DnD** - 拖拽功能
- **Redux Toolkit** - 状态管理
- **Styled Components** - CSS-in-JS 样式方案

## 项目结构

```
ai-office/
├── src/
│   ├── components/        # React 组件
│   │   ├── Canvas.tsx            # 画布组件
│   │   ├── CanvasElement.tsx     # 画布元素
│   │   ├── ComponentPanel.tsx    # 组件面板
│   │   ├── DraggableItem.tsx     # 可拖拽项
│   │   ├── PropertyEditor.tsx    # 属性编辑器
│   │   └── Toolbar.tsx           # 工具栏
│   ├── store/             # Redux store
│   │   ├── index.ts              # Store 配置
│   │   └── officeSlice.ts        # Office 状态切片
│   ├── types/             # TypeScript 类型定义
│   ├── constants/         # 常量定义
│   ├── hooks/             # 自定义 Hooks
│   ├── utils/             # 工具函数
│   ├── App.tsx            # 主应用组件
│   └── main.tsx           # 应用入口
└── package.json
```

## 安装和运行

### 前置要求

- Node.js 20.17.0 (建议使用 conda 环境)

### 安装依赖

```bash
conda activate nodejs-20-17-0

npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 使用说明

1. **添加元素**：从左侧面板拖拽办公元素（办公桌、会议桌、咖啡机等）到右侧画布
2. **移动元素**：点击并拖拽画布上的元素来调整位置
3. **编辑属性**：点击元素后，在右侧属性面板中修改标签、颜色、尺寸
4. **删除元素**：选中元素后，在属性面板中点击"删除元素"按钮
5. **导出布局**：点击右上角"导出 JSON"按钮保存当前布局
6. **清空画布**：点击"清空画布"按钮删除所有元素

## 可用元素类型

- 办公桌 (desk)
- 会议桌 (meetingTable)
- 咖啡机 (coffeeMachine)
- 椅子 (chair)
- 书架 (bookshelf)
- 植物 (plant)

## 导出格式

导出的 JSON 文件包含所有元素的完整信息：

```json
{
  "elements": [
    {
      "id": "desk-1234567890-abc",
      "type": "desk",
      "position": { "x": 100, "y": 200 },
      "size": { "width": 150, "height": 75 },
      "properties": {
        "color": "#8B4513",
        "label": "经理办公桌"
      }
    }
  ],
  "canvas": {
    "gridSize": 20,
    "width": 1200,
    "height": 800
  }
}
```

## 开发指南

### 添加新的元素类型

1. 在 [src/types/index.ts](src/types/index.ts) 中的 `ElementType` 添加新类型
2. 在 [src/constants/index.ts](src/constants/index.ts) 中添加默认尺寸、颜色和标签
3. 在 [src/components/ComponentPanel.tsx](src/components/ComponentPanel.tsx) 的 `elementTypes` 数组中添加新类型

### 自定义网格大小

在 [src/constants/index.ts](src/constants/index.ts) 中修改 `DEFAULT_CANVAS_CONFIG.gridSize`

## License

MIT
