/*
 * Privola za kolačiće. Učitava se na svim stranicama (index.html i public/*.html).
 * Google Tag Manager i Google Analytics učitavaju se isključivo nakon privole.
 * Postavke ponovno otvara bilo koji element s atributom data-cookie-settings.
 */
(function () {
  'use strict';

  var GTM_ID = 'GTM-M6GWX9WZ';
  var GA_ID = 'G-6345RPETEL';
  var STORAGE_KEY = 'eduplay_cookie_consent';
  // Povećati kad se promijeni svrha ili popis alata, kako bi se privola ponovno zatražila.
  var CONSENT_VERSION = 1;
  var MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

  var analyticsLoaded = false;
  var banner = null;
  var returnFocusTo = null;

  function readChoice() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || saved.version !== CONSENT_VERSION) return null;
      if (!(Date.now() - saved.savedAt < MAX_AGE_MS)) return null;
      return saved.analytics === true ? 'granted' : 'denied';
    } catch (e) {
      return null;
    }
  }

  function saveChoice(granted) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: CONSENT_VERSION,
        analytics: granted,
        savedAt: Date.now()
      }));
    } catch (e) {
      // Bez pohrane izbor vrijedi samo za ovu stranicu.
    }
  }

  function addScript(src) {
    var script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }

  function loadAnalytics() {
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    window['ga-disable-' + GA_ID] = false;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    // Privola pokriva samo analitiku, pa oglašavanje ostaje isključeno i za oznake unutar GTM-a.
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    addScript('https://www.googletagmanager.com/gtm.js?id=' + GTM_ID);

    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    addScript('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
  }

  function deleteAnalyticsCookies() {
    var hostParts = location.hostname.split('.');
    document.cookie.split(';').forEach(function (entry) {
      var name = entry.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      var expired = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = expired;
      for (var i = 0; i < hostParts.length - 1; i++) {
        document.cookie = expired + '; domain=.' + hostParts.slice(i).join('.');
      }
    });
  }

  function choose(granted) {
    saveChoice(granted);
    closeBanner();
    if (granted) {
      loadAnalytics();
      return;
    }
    window['ga-disable-' + GA_ID] = true;
    deleteAnalyticsCookies();
    // Već učitane skripte ne mogu se ukloniti bez ponovnog učitavanja stranice.
    if (analyticsLoaded) location.reload();
  }

  function closeBanner() {
    if (!banner) return;
    banner.remove();
    banner = null;
    if (returnFocusTo) returnFocusTo.focus();
    returnFocusTo = null;
  }

  function addStyles() {
    if (document.getElementById('cookie-consent-styles')) return;
    var style = document.createElement('style');
    style.id = 'cookie-consent-styles';
    // z-index: iznad navigacije (50), ispod prozora za rezervaciju (100).
    style.textContent =
      '.cc-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:90;max-width:560px;margin:0 auto;padding:24px;' +
      'box-sizing:border-box;max-height:calc(100vh - 32px);overflow-y:auto;background:#fff;color:#4a504d;border:1px solid rgba(95,102,98,.2);' +
      'border-radius:24px;box-shadow:0 12px 40px rgba(0,0,0,.2);font-family:Manrope,Inter,system-ui,sans-serif;font-size:14px;line-height:1.6;text-align:left}' +
      '.cc-banner:focus{outline:none}' +
      '.cc-title{margin:0 0 8px;font-size:18px;font-weight:700;line-height:1.3}' +
      '.cc-text{margin:0 0 16px}' +
      '.cc-text a{color:inherit;font-weight:600;text-decoration:underline}' +
      '.cc-actions{display:flex;flex-wrap:wrap;gap:12px}' +
      '.cc-actions button{flex:1 1 180px;min-height:44px;padding:10px 20px;border:0;border-radius:999px;background:#5F6662;color:#fff;' +
      'font:inherit;font-weight:700;cursor:pointer}' +
      '.cc-actions button:hover{background:#4a504d}' +
      '.cc-actions button:focus-visible,.cc-text a:focus-visible{outline:3px solid #CAA998;outline-offset:2px}';
    document.head.appendChild(style);
  }

  function openBanner(moveFocus) {
    if (!banner) {
      addStyles();
      banner = document.createElement('section');
      banner.className = 'cc-banner';
      banner.tabIndex = -1;
      banner.setAttribute('aria-labelledby', 'cc-title');
      banner.innerHTML =
        '<h2 class="cc-title" id="cc-title">Kolačići na ovoj stranici</h2>' +
        '<p class="cc-text">Uz vašu privolu koristimo Google Analytics kako bismo razumjeli kako se stranica koristi. ' +
        'Analitika se ne učitava dok je ne prihvatite, a izbor možete promijeniti u svakom trenutku putem poveznice ' +
        '„Postavke kolačića” u podnožju. Više u <a href="/politika-privatnosti.html#kolacici">Politici privatnosti</a>.</p>' +
        '<div class="cc-actions">' +
        '<button type="button" data-cc="deny">Odbij analitiku</button>' +
        '<button type="button" data-cc="grant">Prihvati analitiku</button>' +
        '</div>';
      banner.querySelector('[data-cc="deny"]').addEventListener('click', function () { choose(false); });
      banner.querySelector('[data-cc="grant"]').addEventListener('click', function () { choose(true); });
      document.body.appendChild(banner);
    }
    if (moveFocus) banner.focus();
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest && event.target.closest('[data-cookie-settings]');
    if (!trigger) return;
    event.preventDefault();
    returnFocusTo = trigger;
    openBanner(true);
  });

  function init() {
    var choice = readChoice();
    if (choice === 'granted') loadAnalytics();
    if (choice === null) openBanner(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
