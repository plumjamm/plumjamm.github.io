// 网站进入动画：短暂显示启动画面后淡出移除
(function () {
  var splash = document.getElementById('site-splash');
  if (!splash) return;

  function dismiss() {
    splash.classList.add('fade-out');
    setTimeout(function () {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    }, 750);
  }

  // 等页面资源加载完成 + 最短展示时间
  if (document.readyState === 'complete') {
    setTimeout(dismiss, 900);
  } else {
    window.addEventListener('load', function () {
      setTimeout(dismiss, 900);
    });
    // 兜底：最多 3.5 秒后一定消失，避免阻塞页面
    setTimeout(dismiss, 3500);
  }
})();