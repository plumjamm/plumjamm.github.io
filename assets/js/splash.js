// 网站进入动画：随机水涟漪圆环 + 短暂展示后淡出移除
(function () {
  var splash = document.getElementById('site-splash');
  if (!splash) return;

  // 生成随机水涟漪圆环（数量 9±3，即 6~12 个，位置随机，每组 3-4 个顺序出现）
  function buildRipples() {
    var host = splash.querySelector('.ripples');
    if (!host) return;
    // 6 + [0..6] → 6~12
    var count = 6 + Math.floor(Math.random() * 7);
    var groupSize = 3;        // 每组 3 个
    var groupInterval = 0.55; // 组间间隔：提前，前一组未消失就出现（重叠）
    var inGroupStep = 0.18;   // 组内逐个连续出现（第一个扩散后再出第二个）
    for (var i = 0; i < count; i++) {
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      // 第一个圆环从正中心扩散，其余随机位置
      if (i === 0) {
        ripple.style.left = '50%';
        ripple.style.top = '50%';
      } else {
        ripple.style.left = (5 + Math.random() * 90).toFixed(1) + '%';
        ripple.style.top = (5 + Math.random() * 90).toFixed(1) + '%';
      }
      var ring = document.createElement('span');
      ring.className = 'ring';
      // 每圈速度不同（0.7s ~ 1.3s）
      ring.style.animationDuration = (0.7 + Math.random() * 0.6).toFixed(2) + 's';
      // 组内连续 + 各组重叠出现
      var group = Math.floor(i / groupSize);
      var order = i % groupSize;
      ring.style.animationDelay = (order * inGroupStep + group * groupInterval).toFixed(2) + 's';
      ripple.appendChild(ring);
      host.appendChild(ripple);
    }
  }
  buildRipples();

  function dismiss() {
    splash.classList.add('fade-out');
    setTimeout(function () {
      if (splash.parentNode) splash.parentNode.removeChild(splash);
    }, 750);
  }

  // 等页面资源加载完成 + 最短展示时间（让分组涟漪播几组）
  if (document.readyState === 'complete') {
    setTimeout(dismiss, 1800);
  } else {
    window.addEventListener('load', function () {
      setTimeout(dismiss, 1800);
    });
    // 兜底：最多 3.5 秒后一定消失，避免阻塞页面
    setTimeout(dismiss, 3500);
  }
})();