/* Store buttons. Fill in SnapCart's store URL; until then the button shows but links nowhere. */
var STORE_URLS = {
  appStore: '',   // e.g. https://apps.apple.com/app/snap-cart/id0000000000
  googlePlay: ''  // e.g. https://play.google.com/store/apps/details?id=...
};
(function () {
  var buttons = document.querySelectorAll('[data-store]');
  for (var i = 0; i < buttons.length; i++) {
    var url = STORE_URLS[buttons[i].getAttribute('data-store')];
    if (!url) continue;
    buttons[i].href = url;
    buttons[i].removeAttribute('aria-disabled');
    buttons[i].setAttribute('aria-label', buttons[i].getAttribute('aria-label').replace(' (coming soon)', ''));
  }
})();

/* Liquid glass on the header (same settings as arvalo.be). Chromium refracts the backdrop through an SVG filter;
   other browsers keep the frosted look from styles.css. */
(function () {
  var el = document.querySelector('.topbar__inner.glass');
  if (!el || !window.LiquidGlass) return;
  var handle = null;
  function apply() {
    if (handle) { handle.destroy(); el.classList.remove('lg-on'); }
    // The library reads border-radius literally; the pill uses 999px, so pass what is actually rendered.
    var radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, el.clientHeight / 2, el.clientWidth / 2);
    try {
      handle = window.LiquidGlass.createLiquidGlass(el, {
        radius: radius, refractiveIndex: 2.05, glassThickness: 50, bezelWidth: 20, profile: 'convexSquircle',
        blur: 0.8, saturation: 1.75, specularSlope: 0.6, filterMode: 'screen'
      });
      el.classList.add('lg-on');
    } catch (e) { handle = null; }
  }
  apply(); // the library follows size changes itself (ResizeObserver)
})();

/* Phone menu: below 761px the header links fold into a menu button. The panel is built from the header's
   own links, so every page keeps one list of links. */
(function () {
  var bar = document.querySelector('.topbar__inner');
  var nav = document.querySelector('.topbar__nav');
  if (!bar || !nav) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'topbar__toggle';
  btn.setAttribute('aria-label', 'Menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'site-menu');
  btn.innerHTML = '<span></span><span></span>';
  bar.appendChild(btn);

  var menu = document.createElement('nav');
  menu.className = 'topbar__menu glass';
  menu.id = 'site-menu';
  menu.setAttribute('aria-label', 'Menu');
  menu.hidden = true;
  Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) { menu.appendChild(a.cloneNode(true)); });
  bar.parentNode.appendChild(menu);

  function set(open) {
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('menu-open', open);
  }
  btn.addEventListener('click', function () { set(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
  document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) set(false); });
  window.matchMedia('(min-width: 761px)').addEventListener('change', function (m) { if (m.matches) set(false); });
})();
