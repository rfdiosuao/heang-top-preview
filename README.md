<p align="center"><strong>简体中文</strong> · <a href="README.en.md">English</a></p>

# Heang.top 本地预览版

Heang.top 个人网站的深色控制台风格重做方案，包含首页、项目、动态、文档、Skills、监控和关于页面。

## 特性

- 原生 HTML、CSS 和 JavaScript，无构建依赖
- Hash 路由的单页导航
- 响应式深色控制台界面
- 项目、文档、动态与个人信息数据展示
- 自带最小 Node.js 静态服务器

## 本地运行

需要 Node.js 18 或更高版本：

```bash
node server.cjs
```

默认访问地址：<http://127.0.0.1:4387/#/home>。

也可以指定端口：

```bash
node server.cjs 8080
```

## 目录

- `index.html`：页面入口和图标定义
- `app.js`：路由、页面数据和渲染逻辑
- `styles.css`：响应式视觉样式
- `assets/`：本地媒体资源
- `server.cjs`：本地静态服务器

## 许可证

仓库目前未提供许可证文件。添加许可证前，默认保留所有权利。
