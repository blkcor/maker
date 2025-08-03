# Maker - 对话式低代码平台

基于LLM技术的对话式低代码开发平台，通过自然语言对话来构建Web应用。

## 快速开始

### 1. 安装依赖

```bash
# 安装根目录依赖
npm install

# 安装各模块依赖
npm install --workspace=backend
npm install --workspace=frontend
```

### 2. 配置环境变量

复制后端环境变量配置文件：
```bash
cp backend/.env.example backend/.env
```

编辑 `backend/.env` 文件，设置你的 OpenAI API Key：
```
OPENAI_API_KEY=your-openai-api-key-here
```

### 3. 启动开发服务器

```bash
# 同时启动前端和后端
npm run dev

# 或者分别启动
npm run dev:backend  # 后端服务 (http://localhost:3001)
npm run dev:frontend # 前端服务 (http://localhost:3000)
```

### 4. 访问应用

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 功能特性

- 🤖 **智能对话**: 通过自然语言描述需求
- 🎨 **实时预览**: 组件创建后立即显示效果
- 🔄 **WebSocket通信**: 实时双向通信
- 📱 **响应式设计**: 适配不同屏幕尺寸
- 🧩 **组件系统**: 支持多种UI组件

## 使用示例

试试这些对话：
- "创建一个登录按钮"
- "做一个输入框"
- "帮我添加一个标题"
- "需要一个表单"

## 项目结构

```
maker/
├── frontend/          # React前端应用
│   ├── src/
│   │   ├── components/   # React组件
│   │   ├── hooks/        # 自定义Hook
│   │   └── types/        # 类型定义
├── backend/           # Node.js后端服务
│   ├── src/
│   │   ├── controllers/  # 控制器
│   │   ├── services/     # 业务逻辑
│   │   └── types/        # 类型定义
└── shared/            # 共享类型和工具
    ├── types/            # 共享类型定义
    └── utils/            # 共享工具函数
```

## 技术栈

### 前端
- React 18 + TypeScript
- Vite (构建工具)
- Ant Design (UI组件库)
- Zustand (状态管理)

### 后端
- Node.js + TypeScript
- Fastify (Web框架)
- WebSocket (实时通信)
- OpenAI API (LLM集成)

## 开发计划

- [x] 基础对话功能
- [x] 简单组件生成
- [x] 实时预览
- [ ] 复杂组件支持
- [ ] 拖拽编辑
- [ ] 代码导出
- [ ] 部署功能

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT