// 右侧"本页目录"：从文章/页面内容里提取 h2/h3，生成目录，滚动高亮
document.addEventListener('DOMContentLoaded', function () {
  var content = document.querySelector('.post-content, .page-content');
  var toc = document.getElementById('toc');
  var tocSection = document.getElementById('toc-section');
  if (!content || !toc || !tocSection) return;

  var headings = content.querySelectorAll('h2, h3');
  if (!headings.length) {
    tocSection.style.display = 'none';
    return;
  }

  var list = document.createElement('ul');
  headings.forEach(function (h, i) {
    var id = h.id || 'toc-heading-' + i;
    if (!h.id) h.id = id;
    var li = document.createElement('li');
    li.className = 'toc-' + h.tagName.toLowerCase();
    var a = document.createElement('a');
    a.href = '#' + id;
    a.textContent = h.textContent;
    li.appendChild(a);
    list.appendChild(li);
  });
  toc.appendChild(list);

  var links = list.querySelectorAll('a');
  function onScroll() {
    var current = headings[0];
    var mark = window.scrollY + 120;
    headings.forEach(function (h) {
      if (h.offsetTop <= mark) current = h;
    });
    links.forEach(function (a) {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current.id) a.classList.add('active');
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});

// 回到顶部
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('back-top');
  if (!btn) return;
  btn.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});