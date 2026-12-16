(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var q = new URLSearchParams(location.search).get('lang');
  var lang = q || saved || ((navigator.language || 'th').toLowerCase().indexOf('th') === 0 ? 'th' : 'en');
  setLang(lang);

  function setLang(l) {
    l = l === 'en' ? 'en' : 'th';
    root.lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    document.querySelectorAll('.lang').forEach(function (b) { b.textContent = l === 'th' ? 'EN' : 'ไทย'; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setLang(root.lang);
    document.querySelectorAll('.lang').forEach(function (b) {
      b.addEventListener('click', function () { setLang(root.lang === 'th' ? 'en' : 'th'); });
    });
    var mb = document.querySelector('.menu-btn'), nav = document.querySelector('.nav');
    if (mb && nav) {
      mb.addEventListener('click', function () { nav.classList.toggle('open'); });
      nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); }); });
    }
    var lb = document.querySelector('.lightbox');
    if (lb) {
      var big = lb.querySelector('img');
      document.querySelectorAll('.gallery figure, .shots figure').forEach(function (f) {
        f.addEventListener('click', function () { var i = f.querySelector('img'); big.src = i.src; big.alt = i.alt; lb.classList.add('open'); });
      });
      lb.addEventListener('click', function () { lb.classList.remove('open'); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('open'); });
    }
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  });
})();
window.addEventListener('load', function () {
  if (location.hash && document.documentElement.lang === 'en') {
    var t = document.getElementById(location.hash.slice(1) + '-en');
    if (t) t.scrollIntoView();
  }
});
