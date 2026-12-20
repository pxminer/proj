/* Рендер контенту, вкладки, локації, модалка/форма */
(function () {
  var D = window.DESSERTY, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var state = { cat: 'all', loc: D.locations[0].id };

  function pic(n, alt, pos) {
    return '<img src="' + D.img(n) + '" alt="' + alt + '" loading="lazy" decoding="async"' + (pos ? ' style="--pos:' + pos + '"' : '') + '>';
  }
  function tabs(el, list, key, on) {
    el.innerHTML = list.map(function (c) {
      return '<button role="tab" data-k="' + c.id + '" class="' + (c.id === state[key] ? 'on' : '') + '" aria-selected="' + (c.id === state[key]) + '">' + c.label + '</button>';
    }).join('');
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      state[key] = b.dataset.k; $$('button', el).forEach(function (x) { var s = x === b; x.classList.toggle('on', s); x.setAttribute('aria-selected', s); });
      on();
    });
  }

  /* МЕНЮ */
  var grid = $('#grid');
  grid.innerHTML = D.items.map(function (it) {
    var inner = it.list
      ? '<div class="card text tilt" data-tilt><span class="tag" style="position:static;justify-self:start;margin-bottom:10px">' + it.tag + '</span><h3>' + it.title + '</h3><ul>' + it.list.map(function (l) { return '<li>• ' + l + '</li>'; }).join('') + '</ul></div>'
      : '<article class="card tilt" data-tilt><div class="face">' + pic(it.photo, it.title, it.pos) + '</div><span class="pop tag">' + it.tag + '</span><div class="meta"><h3>' + it.title + '</h3><p>' + it.text + '</p></div></article>';
    return '<div class="cell" data-cat="' + it.cat + '" data-r>' + inner + '</div>';
  }).join('');
  function filter() {
    var n = 0;
    $$('.cell', grid).forEach(function (c) {
      var show = state.cat === 'all' || c.dataset.cat === state.cat;
      c.hidden = !show; c.classList.remove('swap'); c.classList.add('in');
      if (show) { c.style.setProperty('--d', Math.min(n++, 8) * 0.04 + 's'); void c.offsetWidth; c.classList.add('swap'); }
    });
  }
  tabs($('#tabs'), D.cats, 'cat', filter);

  /* ЛОКАЦІЇ */
  function route(a) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(a + ', ' + D.config.city); }
  $('#locs').innerHTML = D.locations.map(function (l) {
    return '<div class="cell" data-r><article class="loc tilt" data-tilt data-id="' + l.id + '"><div class="face">' + pic(l.photo, 'Локація ' + l.name, l.pos) + '</div><span class="pop tag">' + D.config.city + '</span>' +
      '<div class="meta"><h3>' + l.name + '</h3><p>' + D.config.city + '</p><div class="cta"><a class="btn" target="_blank" rel="noopener" href="' + route(l.name) + '">Маршрут</a>' +
      '<button class="btn alt" data-open="modal" data-loc="' + l.id + '">Написати</button><button class="btn ghost" data-copy="' + l.name + ', ' + D.config.city + '">Копіювати адресу</button></div></div></article></div>';
  }).join('');
  function markLoc() {
    $$('.loc').forEach(function (e) { e.classList.toggle('on', e.dataset.id === state.loc); });
    $('#locSel').value = state.loc;
  }
  tabs($('#locTabs'), D.locations.map(function (l) { return { id: l.id, label: l.name.replace('вул. ', '') }; }), 'loc', markLoc);
  $('#locSel').innerHTML = D.locations.map(function (l) { return '<option value="' + l.id + '">' + l.name + '</option>'; }).join('');
  $('#locs').addEventListener('click', function (e) {
    var c = e.target.closest('.loc'); if (!c || e.target.closest('a,button')) return;
    state.loc = c.dataset.id; $$('#locTabs button').forEach(function (b) { var s = b.dataset.k === state.loc; b.classList.toggle('on', s); b.setAttribute('aria-selected', s); }); markLoc();
  });
  markLoc();

  /* АТМОСФЕРА */
  $('#mosaic').innerHTML = D.gallery.map(function (g, i) {
    return '<div class="par m" data-speed="' + (i % 2 ? '.06' : '-.03') + '"><div class="tilt" data-tilt><div class="face">' + pic(g.photo, g.alt, g.pos) + '</div></div></div>';
  }).join('');
  $('#snap').innerHTML = D.voices.map(function (v) {
    return '<div class="q"><div class="tilt" data-tilt><div class="face">' + pic(v.photo, 'Фото закладу', v.pos) + '<blockquote>' + v.text + '</blockquote></div></div></div>';
  }).join('');
  $('#ig').href = D.config.directUrl; $('#dm').href = D.config.directUrl;

  /* НАВІГАЦІЯ */
  var nav = $('#nav'), burger = $('#burger');
  function toggle(open) { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); }
  burger.addEventListener('click', function () { toggle(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a,button')) toggle(false); });

  /* МОДАЛКА / ФОРМА-КОНЦЕПТ */
  var modal = $('#modal'), form = $('#form'), done = $('#done');
  function open(topic, loc) {
    form.hidden = false; done.hidden = true;
    if (topic) form.topic.value = topic;
    if (loc) { state.loc = loc; }
    form.loc.value = state.loc;
    if (modal.showModal) modal.showModal(); else modal.setAttribute('open', '');
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open="modal"]'); if (o) { toggle(false); open(o.dataset.topic, o.dataset.loc); return; }
    var c = e.target.closest('[data-copy]'); if (c) copy(c.dataset.copy, c);
    if (e.target === modal) { var r = modal.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close(); }
  });
  function copy(text, btn) {
    var ok = function () { if (btn) { var t = btn.textContent; btn.textContent = 'Скопійовано ✓'; setTimeout(function () { btn.textContent = t; }, 1600); } };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(ok, ok);
    else { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (_) {} ta.remove(); ok(); }
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.who.value.trim()) { form.who.classList.add('bad'); form.who.focus(); return; }
    form.who.classList.remove('bad');
    var loc = D.locations.filter(function (l) { return l.id === form.loc.value; })[0];
    var t = 'Вітаю! Мене звати ' + form.who.value.trim() + '.\nТема: ' + form.topic.value + '\nЛокація: ' + loc.name + ', ' + D.config.city +
      (form.date.value ? '\nБажана дата: ' + form.date.value : '') + (form.msg.value.trim() ? '\n' + form.msg.value.trim() : '');
    $('#out').textContent = t; form.hidden = true; done.hidden = false;
    $('#copy').onclick = function () { copy(t, this); };
  });
})();
