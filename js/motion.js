/* Моушн: reveal, прогрес, шапка, паралакс, 3D-tilt. Легкий (rAF + IntersectionObserver), поважає prefers-reduced-motion */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches, de = document.documentElement;
  var bar = $('#bar'), hdr = $('#hdr'), stage = $('#stage');

  /* 1. Scroll reveal */
  var rv = $$('[data-r]');
  if (rm || !('IntersectionObserver' in window)) rv.forEach(function (e) { e.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    rv.forEach(function (e) { if (!e.classList.contains('in')) io.observe(e); });
  }

  /* 2–3. Прогрес, шапка, паралакс (один rAF) */
  var par = $$('[data-speed]').map(function (el) { return { el: el, k: parseFloat(el.dataset.speed), vis: false }; });
  if (!rm && 'IntersectionObserver' in window) {
    var po = new IntersectionObserver(function (es) { es.forEach(function (e) { par.forEach(function (p) { if (p.el === e.target) p.vis = e.isIntersecting; }); }); }, { rootMargin: '120px 0px' });
    par.forEach(function (p) { po.observe(p.el); });
  }
  var tick = false;
  function frame() {
    tick = false;
    var y = window.pageYOffset, h = de.scrollHeight - innerHeight, vh = innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0).toFixed(4) + ')';
    hdr.classList.toggle('scrolled', y > 24);
    if (rm) return;
    stage.style.setProperty('--sy', Math.min(y / vh, 1).toFixed(3));
    par.forEach(function (p) {
      if (!p.vis) return;
      var r = p.el.getBoundingClientRect();
      p.el.style.setProperty('--py', ((r.top + r.height / 2 - vh / 2) * p.k).toFixed(1) + 'px');
    });
  }
  function onScroll() { if (!tick) { tick = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); frame();

  /* Підсвітка активного розділу в меню */
  if ('IntersectionObserver' in window) {
    var links = $$('#nav a'), so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { so.observe(s); });
  }

  /* 4. 3D-tilt: наведення (десктоп) і дотик/тап (мобільні) */
  if (rm) return;
  $$('[data-tilt]').forEach(function (el) {
    var raf = 0, t = 0, max = el.classList.contains('card') || el.classList.contains('loc') ? 9 : 12;
    function set(e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0; var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ry', ((x - .5) * max * 2).toFixed(1) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * max * 2).toFixed(1) + 'deg');
        el.style.setProperty('--mx', (x * 100).toFixed(0) + '%'); el.style.setProperty('--my', (y * 100).toFixed(0) + '%');
      });
    }
    function end() { clearTimeout(t); el.classList.remove('tilting'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); }
    el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') el.classList.add('tilting'); });
    el.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' || el.classList.contains('tilting')) set(e); });
    el.addEventListener('pointerleave', end);
    el.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') { clearTimeout(t); el.classList.add('tilting'); set(e); } });
    el.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') t = setTimeout(end, 450); });
    el.addEventListener('pointercancel', end);
  });
})();
