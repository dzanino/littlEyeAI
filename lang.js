/* Prepínanie jazyka (SK / EN / DE). Voľba sa pamätá, takže platí naprieč všetkými stránkami. */
(function () {
  var root = document.documentElement;

  function setLang(code) {
    root.setAttribute('data-lang', code);
    root.setAttribute('lang', code);
    document.querySelectorAll('.langbar button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.set === code));
    });
    var t = root.getAttribute('data-title-' + code);
    if (t) document.title = t;
    try { localStorage.setItem('littleye-lang', code); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('littleye-lang'); } catch (e) {}
  // ?lang=en / ?lang=sk / ?lang=de v odkaze má prednosť (napr. odkaz z anglického App Store).
  var q = (location.search.match(/[?&]lang=(sk|en|de)\b/) || [])[1];
  // Bez voľby sa riadime jazykom prehliadača: slovenský -> sk, nemecký -> de, inak en.
  var nav = (navigator.language || 'en').toLowerCase();
  setLang(q || saved || (nav.indexOf('sk') === 0 ? 'sk' : nav.indexOf('de') === 0 ? 'de' : 'en'));

  document.querySelectorAll('.langbar button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.set); });
  });
})();
