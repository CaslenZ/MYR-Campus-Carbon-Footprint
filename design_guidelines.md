# 穆洋人校园碳足迹 - 设计指南

## 品牌定位

- **应用名称**：穆洋人校园碳足迹
- **应用类型**：环保教育工具 / 碳足迹计算小程序
- **目标用户**：地理社团成员、校园环保活动参与者
- **设计风格**：清新环保、简洁专业、数据可视化友好

## 配色方案

### 主色调（环保绿）
```css
--primary: #10b981;           /* Emerald-500 - 主色 */
--primary-foreground: #ffffff; /* 白色文字 */
--primary-light: #34d399;      /* Emerald-400 - 浅色 */
```

### 中性色
```css
--background: #f8fafc;        /* 页面背景 */
--card: #ffffff;               /* 卡片背景 */
--text-primary: #1e293b;       /* 主文字 */
--text-secondary: #64748b;      /* 次要文字 */
--border: #e2e8f0;             /* 边框色 */
```

### 语义色
```css
--success: #22c55e;            /* 成功/减碳 */
--warning: #f59e0b;           /* 警示 */
--info: #3b82f6;               /* 信息 */
--danger: #ef4444;             /* 错误 */
```

## 字体规范

- 标题：text-xl ~ text-2xl, font-bold
- 正文：text-base, font-normal
- 辅助：text-sm, text-xs, text-muted

## 间距系统

- 页面边距：px-4 (16px)
- 卡片内边距：p-4 (16px)
- 组件间距：gap-3 ~ gap-4 (12-16px)
- 列表间距：space-y-3

## 组件使用原则

**通用UI组件优先使用 `@/components/ui/*`**：
- 按钮：Button
- 输入框：Input / Textarea
- 卡片：Card
- 标签：Badge
- 进度：Progress
- 提示：Toast / Sonner

## 页面结构

### 首页（碳足迹计算）
- Logo + 标题头部
- 物品输入区（物品名称 + 数量）
- 计算按钮
- 结果展示区（碳足迹、减碳量、材料、产地、距离）
- 底部TabBar导航

### 使用说明页
- 简洁图文说明
- 功能介绍卡片

## 导航结构

TabBar配置：
- 首页（碳足迹计算）- Home图标
- 使用说明 - HelpCircle图标

## 小程序约束

- TabBar图标：81x81 PNG，本地路径
- 页面标题：使用navigationBarTitleText
- 包体积优化：静态资源走TOS（除TabBar图标外）
