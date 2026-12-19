# <img src="public/icons/icon_48.png" width="36" align="left"> Chrome Extension Template

通用 Chrome 浏览器插件（Manifest V3）开发模板，基于 **React 19 + TypeScript + Vite 8 + CRXJS + Tailwind CSS 4** 构建，支持开箱即用的热更新（HMR）与类型安全的消息通信/存储封装。

## 特性

- **Manifest V3**：通过 `manifest.config.ts` 集中管理配置，版本号自动与 `package.json` 同步
- **现代前端栈**：React 19 + TypeScript + Tailwind CSS 4 + `@/` 路径别名
- **极速开发体验**：Vite + `@crxjs/vite-plugin` 支持 Popup / Options / Content Script 热重载
- **类型安全封装**：
  - `src/shared/storage.ts`：封装 `chrome.storage.sync` 及实时同步 Hook `useSettings()`
  - `src/shared/messaging.ts`：统一管理 Popup / Options / Background / Content Script 之间的消息类型

## 快速开始

```bash
npm install

# 开发模式（自动输出到 dist/ 并支持热更新）
npm run dev

# 生产构建（输出独立的 dist/）
npm run build
```

在 Chrome 打开 `chrome://extensions/` → 开启「开发者模式」→ 点击「加载已解压的扩展程序」→ 选择 `dist` 目录即可。
