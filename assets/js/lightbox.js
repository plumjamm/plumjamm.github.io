// 图片点击放大(灯箱)
document.addEventListener('DOMContentLoaded', function () {
  var lightbox = document.createElement('div');
  lightbox.className = 'img-lightbox';
  var lbImg = document.createElement('img');
  lightbox.appendChild(lbImg);
  document.body.appendChild(lightbox);

  function open(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || '';
    lightbox.classList.add('active');
  }

  function close() {
    lightbox.classList.remove('active');
    setTimeout(function () {
      lbImg.src = '';
    }, 250);
  }

  // 给文章/页面内容里的图片绑定点击事件
  var images = document.querySelectorAll('.post-content img, .page-content img');
  images.forEach(function (img) {
    img.addEventListener('click', function () {
      open(img.src, img.alt);
    });
  });

  lightbox.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      close();
    }
  });
});