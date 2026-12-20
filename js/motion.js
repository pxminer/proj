/* Моушн. Легкі речі (reveal, прогрес, шапка) — скрізь; паралакс і 3D-tilt — лише для миші на десктопі.
   На touch-пристроях картки не нахиляються і не рухаються під пальцем: скрол залишається нативним. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches && !rm;
  var de = document.documentElement, bar = $('#bar'), hdr = $('#hdr'), stage = $('#stage');

  /* 1. Scroll reveal (opacity + transform, одноразово) */
  var rv = $$('[data-r]');
  if (rm || !('IntersectionObserver' in window)) rv.forEach(function (e) { e.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: .05 });
    rv.forEach(function (e) { if (!e.classList.contains('in')) io.observe(e); });
  }

  /* 2. Прогрес + стан шапки (один rAF, лише composited-властивості) */
  var par = fine && 'IntersectionObserver' in window ? $$('[data-speed]').map(function (el) { return { el: el, k: parseFloat(el.dataset.speed), vis: false }; }) : [];
  if (par.length) {
    var po = new IntersectionObserver(function (es) {
      es.forEach(function (e) { par.forEach(function (p) { if (p.el === e.target) p.vis = e.isIntersecting; }); });
    }, { rootMargin: '120px 0px' });
    par.forEach(function (p) { po.observe(p.el); });
  }
  var tick = false, scrolled = false;
  function frame() {
    tick = false;
    if (document.body.classList.contains('lock')) return;   // сторінку зафіксовано під модалкою — нічого не перераховуємо
    var y = window.pageYOffset, h = de.scrollHeight - innerHeight, vh = innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0).toFixed(4) + ')';
    var s = y > 24; if (s !== scrolled) { scrolled = s; hdr.classList.toggle('scrolled', s); }
    if (!fine) return;
    stage.style.setProperty('--sy', Math.min(y / vh, 1).toFixed(3));
    par.forEach(function (p) {            // 3. паралакс — тільки десктоп із мишею
      if (!p.vis) return;
      var r = p.el.getBoundingClientRect();
      p.el.style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * p.k).toFixed(1) + 'px');
    });
  }
  function onScroll() { if (!tick) { tick = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); frame();

  /* Активний розділ у меню */
  if ('IntersectionObserver' in window) {
    var links = $$('#nav a'), so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { so.observe(s); });
  }

  /* 4. 3D-tilt — лише mouse (hover:hover + pointer:fine); на touch нічого не навішується */
  if (!fine) return;
  $$('[data-tilt]').forEach(function (el) {
    var raf = 0, max = el.classList.contains('card') || el.classList.contains('loc') ? 8 : 11;
    el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') el.classList.add('tilting'); });
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0; var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ry', ((x - .5) * max * 2).toFixed(1) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * max * 2).toFixed(1) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(0) + '%'); el.style.setProperty('--my', (y * 100).toFixed(0) + '%');
      });
    });
    el.addEventListener('pointerleave', function () {
      el.classList.remove('tilting'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg');
    });
  });
})();
