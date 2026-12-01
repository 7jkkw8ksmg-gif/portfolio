---
AIGC:
    Label: "1"
    ContentProducer: 001191440300708461136T1XGW3
    ProduceID: e2213c5a509546f42d21aa7aa7f86bbc_82b40531ed6111f1a20652540072b1e8
    ReservedCode1: y408gfU3Lt6qbq4vIrmvn15PqS4uUzXCbQF86mvCGsHXGkUDJXzMJssK00nS66zj9lhwhhbQv0iKR6YQS9+Di/6ItMKAaJCDnc2FxS308en+jd6qapuaSOXdmOkf+MpY/Eb/x2J9ShUYI9g6wJyXwTx4NTw6VWPbRLF2/ep2wGvHNim164yixfQIEzk=
    ContentPropagator: 001191440300708461136T1XGW3
    PropagateID: e2213c5a509546f42d21aa7aa7f86bbc_82b40531ed6111f1a20652540072b1e8
    ReservedCode2: y408gfU3Lt6qbq4vIrmvn15PqS4uUzXCbQF86mvCGsHXGkUDJXzMJssK00nS66zj9lhwhhbQv0iKR6YQS9+Di/6ItMKAaJCDnc2FxS308en+jd6qapuaSOXdmOkf+MpY/Eb/x2J9ShUYI9g6wJyXwTx4NTw6VWPbRLF2/ep2wGvHNim164yixfQIEzk=
---

# 林知夏 · 设计师作品集（静态站点）

现代简约苹果风的单页作品集，纯 HTML + CSS + JavaScript，样式层使用 Tailwind CSS（Play CDN）。

## 文件结构

```
D:\website
├─ index.html                  页面结构（Hero / 简介 / 作品 / 社交 / 底部）
├─ css
│  └─ style.css                设计令牌、布局、交互与响应式样式
├─ js
│  ├─ theme-init.js            首屏前执行，避免暗黑模式闪烁
│  └─ main.js                  主题切换、平滑滚动、入场动画、菜单、回到顶部
├─ assets
│  └─ images
│     ├─ hood.svg              作品一示意图：极简系列油烟机
│     └─ jewelry.svg           作品二示意图：星芒钻石戒指
└─ README.md
```

## 本地预览

方式一（推荐，走 http 协议）：

```powershell
cd D:\website
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```

方式二（最简）：

直接双击 `D:\website\index.html`，浏览器以 `file://` 打开即可。

方式三（VS Code）：

安装 Live Server 插件 → 右键 `index.html` → Open with Live Server。

> 注意：Tailwind CSS 通过 CDN 引入，预览时需要联网。

## 已实现效果

- 图片 hover 放大（`transform: scale(1.07)`，1s 缓动）+ 悬浮遮罩淡入
- 平滑滚动（CSS `scroll-behavior` + JS 补偿固定导航高度）
- 暗黑模式切换（`html.dark` 类 + CSS 变量，localStorage 持久化，未手动设置时跟随系统）
- 移动端自适应（768px 断点，汉堡菜单、单列布局）
- 滚动入场动画、当前区块导航高亮、回到顶部按钮

## 替换为真实作品图

把 `assets/images/` 下的两张 SVG 换成自己的图片，并同步修改 `index.html` 中两处 `<img>` 的 `src`（以及外层 `<a>` 的大图链接）即可。
*（内容由AI生成，仅供参考）*
