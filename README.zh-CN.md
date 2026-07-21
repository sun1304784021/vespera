# Vespera — 电影级太空旅行落地页

[English](./README.md)

基于 React 18 的响应式落地页：使用 `requestAnimationFrame` 驱动的循环视频交叉淡入淡出、Framer Motion 入场动画、液态玻璃 UI，以及透视投影的 Canvas 粒子星空。

**在线访问：** https://sun1304784021.github.io/vespera/

## 功能特性

- 全幅电影感 Hero，循环视频交叉淡化
- Framer Motion 入场动画，支持减少动效（reduced motion）
- 液态玻璃导航与操作按钮
- Canvas 透视星空粒子场
- 动画参数集中在 `src/motion.config.ts` 统一配置
- 技术栈：Vite + React 18 + TypeScript + Tailwind CSS

## 环境要求

- Node.js `>= 18.18.0`
- npm（随 Node.js 安装）

## 快速开始

```bash
npm install
npm run dev
```

在浏览器打开 Vite 输出的本地地址（通常为 `http://localhost:5173`）。

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 类型检查并打包生产构建 |
| `npm run preview` | 预览生产构建结果 |

## 部署（GitHub Pages）

推送到 `main` 后，GitHub Actions 会自动构建并发布静态站点。

1. 仓库设置：**Settings → Pages → Build and deployment → Source 选择 GitHub Actions**
2. 工作流成功后访问：https://sun1304784021.github.io/vespera/

也可在 **Actions** 页手动重新运行 `Deploy to GitHub Pages`。

## 项目结构

```text
vespera/
├── public/                 # 静态资源
├── src/
│   ├── components/         # UI 与动画组件
│   ├── App.tsx             # 主落地页
│   ├── index.css           # 全局样式
│   ├── main.tsx            # 应用入口
│   └── motion.config.ts    # 共享动画常量
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## 文档

- English: [README.md](./README.md)
- 中文: [README.zh-CN.md](./README.zh-CN.md)

## Git 提交文件限制

仓库通过 `.gitignore` 限制以下内容进入版本库：

- `node_modules/` 及包管理器缓存
- 构建产物（`dist/`、`build/`、`.vite/`）
- 环境密钥（`.env*`、私钥、凭证文件）
- 日志、测试覆盖率、系统与 IDE 杂项

**请勿**提交密钥或生成的构建产物。优先只提交源码、配置与文档。

## 许可证

私有项目。除非另有说明，保留所有权利。
