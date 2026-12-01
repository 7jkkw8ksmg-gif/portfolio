/* =========================================================
   js/theme-init.js
   在首屏渲染前同步执行：应用主题 + 标记 JS 可用，避免暗黑模式闪烁
   ========================================================= */
(function () {
  var root = document.documentElement;

  // 1. 标记 JS 可用（CSS 据此决定是否启用滚动入场动画的初始隐藏态）
  root.classList.add('js');

  // 2. 主题：localStorage 优先，其次跟随系统
  var isDark = false;
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') {
      isDark = saved === 'dark';
    } else if (window.matchMedia) {
      isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
  } catch (e) {
    isDark = false;
  }

  if (isDark) {
    root.classList.add('dark');
  }
  root.style.colorScheme = isDark ? 'dark' : 'light';

  // 3. 同步浏览器地址栏 / 状态栏颜色
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', isDark ? '#0a0a0b' : '#ffffff');
  }
})();
