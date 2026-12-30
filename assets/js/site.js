// Highlights the sidebar entry of the section currently in view (home page only).
(function () {
  var navs = [].slice.call(document.querySelectorAll('.navlink[data-section]'));
  var pairs = navs
    .map(function (a) { return { link: a, section: document.getElementById(a.getAttribute('data-section')) }; })
    .filter(function (p) { return p.section; });
  if (!pairs.length) return;

  function update() {
    var current = 0;
    var threshold = window.innerWidth <= 680 ? 140 : 100;
    pairs.forEach(function (p, i) {
      if (p.section.getBoundingClientRect().top <= threshold) current = i;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = pairs.length - 1;
    pairs.forEach(function (p, i) {
      p.link.classList.toggle('active', i === current);
      if (i === current) p.link.setAttribute('aria-current', 'location');
      else p.link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
