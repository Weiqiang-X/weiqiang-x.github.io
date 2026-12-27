// A single top-level tag owns both pages and the same-origin simulation viewers.
(() => {
  'use strict';
  if (location.origin !== 'https://weiqiang-x.github.io' || window.top !== window) return;

  const id = 'G-SW83304Q6W';
  const preference = 'research-analytics-v1';
  const lifetime = 180 * 86400;
  const settings = document.getElementById('analytics-settings');
  const panel = document.createElement('section');
  panel.id = 'analytics-choice';
  panel.setAttribute('aria-labelledby', 'analytics-title');
  panel.innerHTML = `
    <div>
      <h2 id="analytics-title">Allow analytics cookies?</h2>
      <p>Google Analytics measures visits by country, CV clicks and simulation use.</p>
      <details>
        <summary>Privacy details</summary>
        <p>With your permission, Google sets cookies and receives page visits, device information and interactions. It estimates location from your IP address. I use these reports to improve the site. Advertising features are off.</p>
        <p>Either choice keeps the site fully functional. This browser remembers your choice for six months. Change it anytime under Analytics settings in the footer. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a></p>
      </details>
    </div>
    <div class="analytics-actions">
      <button type="button" id="analytics-decline">Decline</button>
      <button type="button" id="analytics-allow">Allow</button>
    </div>`;
  document.body.append(panel);
  const allow = panel.querySelector('#analytics-allow');
  const decline = panel.querySelector('#analytics-decline');
  let active = false, loaded = false, reviewing = false;

  function choice() {
    try {
      const saved = JSON.parse(localStorage.getItem(preference));
      if (saved?.until > Date.now()) return saved.allow;
    } catch { /* Storage may be unavailable in private browsing. */ }
    return null;
  }
  function gtag() { window.dataLayer.push(arguments); }
  function configure(enabled) {
    active = enabled;
    window['ga-disable-' + id] = !enabled;
    if (!enabled) {
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        const expire = name + '=; Max-Age=0; Path=/; Secure';
        document.cookie = expire;
        document.cookie = expire + '; Domain=' + location.hostname;
      }
      return;
    }
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {
      analytics_storage:'granted', ad_storage:'denied',
      ad_user_data:'denied', ad_personalization:'denied'
    });
    gtag('set', {
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_domain:'none', cookie_expires:lifetime, cookie_update:false,
      page_location:location.origin + location.pathname,
      page_referrer:document.referrer ? new URL(document.referrer).origin : ''
    });
    gtag('js', new Date());
    gtag('config', id);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function display(show) {
    panel.hidden = !show;
    settings.setAttribute('aria-expanded', String(show));
    if (!show) {
      panel.querySelector('details').open = false;
      if (reviewing) settings.focus({preventScroll:true});
      reviewing = false;
    }
  }
  function select(enabled) {
    try {
      localStorage.setItem(preference, JSON.stringify({allow:enabled, until:Date.now()+lifetime*1000}));
    } catch { /* Apply this choice for the current page. */ }
    configure(enabled);
    display(false);
  }
  settings.hidden = false;
  settings.onclick = () => {
    reviewing = true;
    display(true);
    (active ? allow : decline).focus({preventScroll:true});
  };
  panel.onkeydown = e => { if (e.key === 'Escape') display(false); };
  allow.onclick = () => select(true);
  decline.onclick = () => select(false);
  function restoreChoice() {
    const saved = choice();
    if (saved !== null || active) configure(saved === true);
    display(saved === null);
  }
  restoreChoice();
  addEventListener('storage', e => { if (e.key === preference || !e.key) restoreChoice(); });
  addEventListener('pageshow', e => { if (e.persisted) restoreChoice(); });

  function report(event, params) {
    if (active) gtag('event', event, params);
  }
  // A download means following a CV link. There is no signal for a local save.
  function cvClick(e) {
    if (!e.isTrusted || (e.type === 'auxclick' && e.button !== 1)) return;
    const link = e.target.closest('a[href^="assets/Weiqiang-Liu-CV.pdf"]');
    if (!link) return;
    const where = link.closest('#education') ? 'Education' :
      document.body.classList.contains('personal') ? 'Personal navigation' : 'Main navigation';
    report('cv_download', {cv_location:where});
  }
  document.addEventListener('click', cvClick);
  document.addEventListener('auxclick', cvClick);

  function interaction(simulation_name, interaction_type) {
    report('simulation_interaction', {simulation_name, interaction_type});
  }
  // One event per completed gesture, with no pointer coordinates sent.
  function rotation(element, name, toggleOnTap=false) {
    let start;
    element.addEventListener('pointerdown', e => {
      if (e.isTrusted && e.isPrimary && e.button === 0 && active)
        start = {x:e.clientX, y:e.clientY, id:e.pointerId};
    });
    element.addEventListener('pointermove', e => {
      if (start?.id === e.pointerId && Math.hypot(e.clientX-start.x,e.clientY-start.y) >= 4)
        start.moved = true;
    });
    element.addEventListener('pointercancel', () => { start = null; });
    element.addEventListener('pointerup', e => {
      if (!e.isTrusted || start?.id !== e.pointerId) return;
      const moved = start.moved;
      start = null;
      if (moved && !element.matches('.recorded,.sampled') && element.style.cursor !== 'default')
        interaction(name,'Rotate');
      else if (!moved && toggleOnTap) interaction(name,'Toggle playback');
    });
  }
  function listen(element, type, callback) {
    element?.addEventListener(type, e => {
      if (active && e.isTrusted && !e.repeat) callback(e);
    }, true);
  }
  const tissue = document.querySelector('#tissue .object');
  if (!tissue) return;
  const tissueAction = action => interaction('Tissue structure', action);
  rotation(tissue,'Tissue structure',true);
  listen(tissue,'keydown', e => {
    if ([' ', 'Enter'].includes(e.key)) tissueAction('Toggle playback');
    else if (!tissue.classList.contains('recorded')) {
      if (e.key.startsWith('Arrow')) tissueAction('Rotate');
      if (e.key === 'Home') tissueAction('Reset view');
    }
  });
  listen(document.querySelector('#depth'),'change', () => tissueAction('Cross-section'));
  listen(document.querySelector('#tissue .restore'),'click', () => tissueAction('Reset view'));
  const video = document.querySelector('#vascular video');
  const videoAction = () => interaction('Carotid flow', video.paused ? 'Play' : 'Pause');
  listen(video,'click', () => {
    if (video.controls) interaction('Carotid flow','Video controls');
    else videoAction();
  });
  listen(video,'keydown', e => { if ([' ', 'Enter'].includes(e.key)) videoAction(); });

  function watchViewer(doc, section) {
    const name = {binding:'Diffusion and binding', diffusion:'PI-RBF method', heart:'Cardiac mechanics'}[section];
    const action = type => interaction(name,type);
    const player = doc.getElementById('play');
    const playback = () => action(player.getAttribute('aria-label').startsWith('Pause') ? 'Pause' : 'Play');
    listen(player,'click', playback);
    listen(doc.querySelector('#time[type=range], #frame[type=range]'),'change', () => action('Seek'));
    const targets = {binding:'#stage', diffusion:'.stage:not(.still)', heart:'canvas#heart'};
    for (const model of doc.querySelectorAll(targets[section])) {
      rotation(model,name);
      if (section !== 'heart') listen(model,'dblclick', () => {
        if (!model.classList.contains('sampled')) action('Reset view');
      });
    }
    if (section === 'binding') {
      listen(doc.getElementById('reset'),'click', () => action('Reset view'));
      listen(doc.getElementById('chart'),'pointerup', e => {
        if (e.button === 0 && e.currentTarget.hasPointerCapture(e.pointerId)) action('Chart seek');
      });
      for (const button of doc.querySelectorAll('#measure button')) {
        listen(button,'click', () => {
          if (button.getAttribute('aria-pressed') === 'false')
            action(button.id === 'bound' ? 'Bound amount' : 'Unbound concentration');
        });
      }
    } else if (section === 'diffusion') {
      for (const tick of doc.querySelectorAll('.tick[data-hour]')) listen(tick,'click', () => action('Select time'));
      listen(doc,'keydown', e => {
        if (e.code === 'Space' && !e.target.matches('button,input[type=checkbox]')) playback();
        else if (['ArrowLeft','ArrowRight'].includes(e.key)) action('Seek');
      });
    } else if (section === 'heart') {
      listen(doc.getElementById('benchmark-info'),'click', e => {
        if (e.currentTarget.getAttribute('aria-expanded') === 'false') action('Benchmark details');
      });
      listen(doc.getElementById('pv'),'click', e => {
        if (e.currentTarget._k != null) action('Pressure-volume point');
      });
      listen(doc,'keydown', e => {
        if (e.code === 'Space' && !e.target.matches('input,select,button,textarea,summary')) playback();
      });
    }
  }
  // The viewers are lazy loaded. Only explicit controls count, never the animation loop.
  for (const frame of document.querySelectorAll('#research iframe[data-src]')) {
    frame.addEventListener('load', () => {
      const doc = frame.contentDocument;
      if (doc?.getElementById('play')) watchViewer(doc, frame.closest('section').id);
    });
  }
})();
