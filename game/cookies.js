/* Jednoduchá lišta se souhlasem s analytickými cookies (Google Consent Mode v2).
 * Výchozí stav (vše zamítnuto, případně uložená volba) nastavuje inline skript
 * v <head> každé stránky ještě před načtením GTM. Tenhle soubor jen ukáže lištu
 * a po kliknutí pošle gtag('consent', 'update', …).
 * Volbu lze změnit odkazem s atributem data-cookies-nastaveni. */
(function () {
  var KEY = 'vz-cookies';
  var lista;

  function ulozena() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function zvol(hodnota) {
    try { localStorage.setItem(KEY, hodnota); } catch (e) { /* soukromé okno – volba platí do zavření */ }
    var stav = hodnota === 'granted' ? 'granted' : 'denied';
    // gtag() definuje inline skript v <head>; Consent Mode čte jen objekt arguments, ne pole
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: stav });
    // GA4 tag v GTM se spouští při inicializaci (to ještě souhlas nebyl) a navíc touhle událostí,
    // aby se návštěva započítala hned po kliknutí, ne až na další stránce
    if (stav === 'granted') { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: 'vz_souhlas_analytika' }); }
    zavri();
  }

  function zavri() {
    if (lista) { lista.remove(); lista = null; }
  }

  function otevri() {
    if (lista) return;
    if (!document.getElementById('vz-cookies-styl')) {
      var st = document.createElement('style');
      st.id = 'vz-cookies-styl';
      st.textContent =
        '#vz-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:640px;margin:0 auto;' +
        'box-sizing:border-box;padding:16px 18px;background:#1b1b1b;color:#fbf8f1;border:2px solid #f07c1b;' +
        'box-shadow:6px 6px 0 #1f5fa8;font:14px/1.5 "IBM Plex Mono",ui-monospace,monospace;}' +
        '#vz-cookies p{margin:0 0 12px;}' +
        '#vz-cookies .vz-tl{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;}' +
        '#vz-cookies button{cursor:pointer;font:inherit;font-weight:700;text-transform:uppercase;letter-spacing:.05em;' +
        'padding:6px 16px;border:2px solid #f07c1b;}' +
        '#vz-cookies .vz-ne{background:transparent;color:#fbf8f1;border-color:#fbf8f1;}' +
        '#vz-cookies .vz-ano{background:#f07c1b;color:#1b1b1b;}' +
        '#vz-cookies button:hover{filter:brightness(1.15);}' +
        '@media print{#vz-cookies{display:none!important;}}';
      document.head.appendChild(st);
    }
    lista = document.createElement('div');
    lista.id = 'vz-cookies';
    lista.setAttribute('role', 'dialog');
    lista.setAttribute('aria-label', 'Souhlas s cookies');
    lista.innerHTML =
      '<p>Rádi bychom pomocí Google Analytics věděli, kolik lidí web navštíví a hru si stáhne. ' +
      'Analytické cookies použijeme jen s vaším souhlasem. Reklamní cookies nepoužíváme.</p>' +
      '<div class="vz-tl"><button type="button" class="vz-ne">Odmítnout</button>' +
      '<button type="button" class="vz-ano">Povolit</button></div>';
    lista.querySelector('.vz-ne').addEventListener('click', function () { zvol('denied'); });
    lista.querySelector('.vz-ano').addEventListener('click', function () { zvol('granted'); });
    document.body.appendChild(lista);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cookies-nastaveni]');
    if (a) { e.preventDefault(); otevri(); }
  });

  window.vzCookies = { otevri: otevri };

  function start() { if (!ulozena()) otevri(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
