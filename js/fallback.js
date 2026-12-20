/* Заглушка для бітих зображень: працює до появи <img> у DOM, тому жодна картка не виглядає порожньою */
(function () {
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150"><rect width="120" height="150" fill="#F6D5D2"/>' +
    '<g fill="none" stroke="#8A5A40" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" transform="translate(30 42)">' +
    '<path d="M6 22h42v10a21 21 0 0 1-42 0z"/><path d="M48 26h5a6 6 0 0 1 0 12h-6"/><path d="M2 62h54"/>' +
    '<ellipse cx="28" cy="6" rx="5" ry="8" transform="rotate(25 28 6)"/></g></svg>';
  window.DESSERTY_PH = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  function fix(img) {
    if (img.dataset.fb) return;
    img.dataset.fb = '1'; img.classList.add('ph'); img.src = window.DESSERTY_PH;
  }
  document.addEventListener('error', function (e) { if (e.target && e.target.tagName === 'IMG') fix(e.target); }, true);
  window.addEventListener('load', function () {
    document.querySelectorAll('img').forEach(function (i) { if (i.complete && i.naturalWidth === 0) fix(i); });
  });
})();
