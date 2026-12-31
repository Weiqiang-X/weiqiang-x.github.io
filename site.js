'use strict';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const figures = [...document.querySelectorAll('iframe[data-src]')];
const profile = document.querySelector('#profile');

function sectionNavigation() {
  const rail = document.querySelector('.shortcuts');
  const header = document.querySelector('#mainNav .navbar-brand');
  const links = [...rail.querySelectorAll('a')];
  const panels = [...document.querySelectorAll('#profile, #tissue, .showcase, #publications, #education')];
  const dark = [...document.querySelectorAll('#binding, #cine')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current;

  for (const link of links) {
    link.addEventListener('click', () => link.classList.add('dismissed'));
    link.addEventListener('pointerleave', () => link.classList.remove('dismissed'));
  }

  function indicate() {
    const middle = (innerHeight + header.offsetHeight) / 2;
    const panel = panels.find(section => section.getBoundingClientRect().bottom > middle);
    const id = panel?.closest('#delivery') ? 'tissue' : panel === profile ? 'page-top' :
      panel?.id === 'cine' ? 'heart' : panel?.id;
    const bands = dark.map(section => section.getBoundingClientRect());
    const bounds = rail.getBoundingClientRect();
    const step = bounds.height / links.length;
    links.forEach((link, i) => {
      const y = bounds.top + (i + .5) * step;
      link.classList.toggle('on-dark', bands.some(band => y >= band.top && y < band.bottom));
    });
    if (id !== current) {
      current = id;
      for (const link of links) {
        if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }

  // Let the browser handle the gesture. Only finish a forward movement
  // after it comes to rest, and leave room to read oversized sections.
  let origin = null, lastY = scrollY, destination = null, timer;
  let touching = false, fromTouch = false;
  function interrupt() {
    clearTimeout(timer);
    origin = null;
    if (destination !== null) {
      destination = null;
      window.scrollTo({top:scrollY, behavior:'instant'});
    }
  }
  function settle() {
    const start = origin;
    origin = null;
    const top = header.offsetHeight, height = innerHeight - top;
    if (reduced.matches || height < 360 || (fromTouch && scrollY - start < 2)) return;
    const next = panels.findIndex(panel => panel.getBoundingClientRect().top > top + 1);
    if (next < 1) return;
    const target = scrollY + panels[next].getBoundingClientRect().top - top;
    const panel = panels[next - 1];
    const panelTop = Math.max(0, scrollY + panel.getBoundingClientRect().top - top);

    // Use the portion of the next section already visible, not the length of
    // a wheel burst. Trackpads can send many small events for a single swipe.
    const visible = scrollY + height - target;
    const crossed = start < panelTop - 2;
    const longPanel = target - panelTop > height * 1.2 || panel.classList.contains('chapter');
    const threshold = fromTouch ? Math.min(160, height * .25) : 40;
    // A flick that already crossed a heading should not skip a second page.
    if (visible < (crossed || longPanel ? height * .8 : threshold)) return;
    destination = Math.round(target);
    window.scrollTo({top:destination, behavior:'smooth'});
  }
  function queue() {
    clearTimeout(timer);
    if (!touching && origin !== null) timer = setTimeout(settle, 140);
  }
  function listen(view) {
    // Wheel and touch events over the embedded simulations stay in their frame.
    view.addEventListener('wheel', e => {
      if (e.ctrlKey || e.deltaY < 0) return interrupt();
      if (e.deltaY <= Math.abs(e.deltaX)) return;
      if (destination !== null) interrupt();
      touching = fromTouch = false;
      origin ??= lastY;
      queue();
    }, {passive:true});
    view.addEventListener('pointerdown', interrupt, {passive:true});
    view.addEventListener('keydown', interrupt);
    view.addEventListener('touchstart', () => {
      interrupt();
      touching = fromTouch = true;
      origin = scrollY;
    }, {passive:true});
    view.addEventListener('touchend', () => {touching = false; queue()}, {passive:true});
    view.addEventListener('touchcancel', () => {touching = false; interrupt()}, {passive:true});
  }
  listen(window);
  for (const frame of figures) frame.addEventListener('load', () => listen(frame.contentWindow));
  window.addEventListener('scroll', () => {
    if (scrollY < lastY) interrupt();
    if (destination !== null && Math.abs(scrollY - destination) <= 1) destination = null;
    lastY = scrollY;
    queue();
    indicate();
  }, {passive:true});
  // Collapsing mobile browser bars changes height during a swipe.
  window.addEventListener('resize', () => { if (!fromTouch) interrupt() });
  window.addEventListener('hashchange', interrupt);
  reduced.addEventListener('change', interrupt);
  new ResizeObserver(indicate).observe(document.body);
  indicate();
}
sectionNavigation();

// Measure the unscaled labels so the pointer effect never moves its own target.
function highlightNearby(section, list) {
  const words = [...list.querySelectorAll('li > span')];
  let highlighting = false;
  function clear() {
    if (!highlighting) return;
    highlighting = false;
    for (const word of words) word.style.removeProperty('--proximity');
  }
  section.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const box = list.getBoundingClientRect();
    const x = event.clientX - box.left, y = event.clientY - box.top;
    if (x < -30 || x > box.width + 30 || y < -24 || y > box.height + 24) return clear();
    const levels = words.map(word => {
      const left = word.offsetLeft, height = word.offsetHeight;
      const dx = Math.max(0, left - x, x - left - word.offsetWidth);
      const dy = Math.max(0, Math.abs(y - word.offsetTop - height / 2) - height * .2);
      const d = Math.min(1, Math.hypot(dx / 30, dy / (height * .75)));
      return 1 - d * d * (3 - 2 * d);
    });
    highlighting = true;
    words.forEach((word, i) => word.style.setProperty('--proximity', levels[i].toFixed(2)));
  });
  section.addEventListener('pointerleave', clear);
  window.addEventListener('scroll', clear);
  window.addEventListener('blur', clear);
}
highlightNearby(profile, profile.querySelector('.interests'));
highlightNearby(document.querySelector('#tissue'), document.querySelector('.challenges'));

// Load each simulation a little before it enters view. Keep mobile figures
// at their intrinsic height so that the page has just one scrollbar.
addEventListener('message', event => {
  const height = event.data?.figureHeight;
  if (!Number.isFinite(height) || height < 0 || height > 3000) return;
  const figure = figures.find(f => f.contentWindow === event.source);
  if (figure) figure.style.height = height ? height + 'px' : '';
});
const nearby = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting) continue;
    nearby.unobserve(target);
    target.src = target.dataset.src;
  }
}, {rootMargin:'650px 0px'});
figures.forEach(f => nearby.observe(f));

function playback(node, run, threshold=.25) {
  let visible = false, paused = still;
  function refresh(entering=false) { run(visible && !document.hidden && !paused, entering); }
  new IntersectionObserver(([entry]) => {
    const next = entry.intersectionRatio >= (visible ? .1 : threshold);
    if (visible === next) return;
    visible = next;
    refresh(visible);
  }, {threshold:[.1,threshold]}).observe(node);
  document.addEventListener('visibilitychange', () => refresh());
  function toggle() { paused = !paused; refresh(); }
  node.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      toggle();
    }
  });
  return toggle;
}

async function tissue() {
  const box = document.querySelector('#tissue .object');
  const thumb = box.querySelector('img');
  const condition = document.querySelector('#condition');
  const restore = document.querySelector('#tissue .restore');
  const snapshot = box.querySelector('.previous');
  const section = document.querySelector('.section-control');
  const depth = section.querySelector('input');
  const depthLabel = section.querySelector('output');
  const other = new Image();
  const holdMs=4300, sweepMs=1050;
  let model, yaw=0, pitch=0, drag, timer, sweep, captionTimer, running=false, calcified=false;
  const label = () => calcified?'Calcified coronary media':'Healthy coronary media';
  // Both specimens use the same camera and cut plane. A moving mask reveals
  // the second specimen without interpolating between unrelated fibres.
  function recorded(mineralized) {
    const name=mineralized?'mineral':'matrix';
    const percent=100*depth.valueAsNumber/depth.max;
    return percent ? 'viewers/fallback/'+name+'-'+percent+'.webp' : 'assets/'+name+'.webp';
  }
  function draw() {
    if (model) return model.update(calcified,yaw,pitch,depth.valueAsNumber/depth.max);
    thumb.src=recorded(calcified);
    thumb.alt=label();
    other.src=recorded(!calcified);
    return thumb;
  }
  function finishSweep() {
    if (!sweep) return;
    clearTimeout(captionTimer);
    sweep.cancel();
    condition.textContent=label();
    condition.getAnimations().forEach(a=>a.cancel());
    snapshot.hidden=true;
    sweep=null;
  }
  function changeSpecimen() {
    const old=model?draw():thumb;
    if (!model && (!old.complete || !old.naturalWidth || !other.complete || !other.naturalWidth)) return schedule();
    snapshot.width=old.naturalWidth || old.width;
    snapshot.height=old.naturalHeight || old.height;
    const ctx=snapshot.getContext('2d');
    ctx.fillStyle=getComputedStyle(box).getPropertyValue('--tint').trim();
    ctx.fillRect(0,0,snapshot.width,snapshot.height);
    ctx.drawImage(old,0,0);
    calcified=!calcified;
    draw();
    if (!still) {
      snapshot.hidden=false;
      sweep=snapshot.animate([{maskPosition:'100% 0%'},{maskPosition:'0% 0%'}],
        {duration:sweepMs,easing:'cubic-bezier(.32,.15,.68,.85)',fill:'forwards'});
      condition.animate([{opacity:1},{opacity:0,offset:.44},{opacity:0,offset:.56},{opacity:1}],
        {delay:sweepMs/2-310,duration:620});
      captionTimer=setTimeout(()=>{condition.textContent=label()},sweepMs/2);
      sweep.onfinish=()=>{finishSweep();schedule()};
    } else {
      condition.textContent=label();
      schedule();
    }
  }
  function schedule() {
    clearTimeout(timer);
    if (running && !drag && !sweep) timer=setTimeout(changeSpecimen,holdMs);
  }
  try {
    model = await window.mounttissue(box.querySelector('.mount'));
    box.parentElement.style.setProperty('--scale-width', (20/model.viewWidth*100)+'%');
    draw();
    thumb.hidden = true;
    restore.hidden = false;
    new ResizeObserver(()=>{finishSweep();draw();schedule()}).observe(box);
  } catch {
    depth.step=4;
    draw();
    box.classList.add('recorded');
    box.setAttribute('aria-label','Healthy and calcified coronary media. Click or press Space to pause or resume.');
  }
  section.hidden=false;
  function applyDepth() {
    finishSweep();
    depthLabel.value=depth.value+' µm';
    depth.setAttribute('aria-valuetext',depth.valueAsNumber ? depth.value+' micrometres along the fibres' : '0 micrometres, full tissue');
    depth.style.setProperty('--fill',100*depth.valueAsNumber/depth.max+'%');
    if (!model) restore.hidden=!depth.valueAsNumber;
    draw();
    schedule();
  }
  depth.addEventListener('input',applyDepth);
  function reset() {
    yaw=pitch=0;
    depth.value=0;
    applyDepth();
  }
  restore.addEventListener('click',reset);
  const toggle = playback(box, (playing, entering) => {
    running=playing;
    if (!playing) finishSweep();
    if (playing && entering && calcified) {
      calcified=false;
      draw();
      condition.textContent=label();
    }
    schedule();
  }, .4);
  if (!model) {
    box.addEventListener('click',toggle);
    return;
  }
  box.addEventListener('pointerdown',e => {
    if (e.button !== 0 || !e.isPrimary) return;
    finishSweep();
    box.setPointerCapture(e.pointerId);
    drag = {x:e.clientX, y:e.clientY, yaw, pitch};
    clearTimeout(timer);
  });
  box.addEventListener('pointermove',e => {
    if (!drag || !e.isPrimary) return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if (Math.hypot(dx,dy) < 4 && !drag.moved) return;
    drag.moved = true;
    yaw = drag.yaw - dx*.009;
    pitch = Math.max(-1.7,Math.min(1,drag.pitch+dy*.008));
    draw();
  });
  box.addEventListener('pointerup',e => {
    if (!e.isPrimary || !drag) return;
    const moved=drag.moved;
    drag=null;
    if (moved) schedule();
    else toggle();
  });
  box.addEventListener('pointercancel',()=>{drag=null; schedule()});
  box.addEventListener('keydown',e => {
    if (e.key==='Home') { e.preventDefault(); reset(); return; }
    if (!e.key.startsWith('Arrow')) return;
    finishSweep();
    schedule();
    e.preventDefault();
    if (e.key==='ArrowLeft') yaw-=.15;
    if (e.key==='ArrowRight') yaw+=.15;
    if (e.key==='ArrowUp') pitch=Math.min(1,pitch+.12);
    if (e.key==='ArrowDown') pitch=Math.max(-1.7,pitch-.12);
    draw();
  });
}
tissue();
const flow = document.querySelector('#vascular video');
const toggleFlow = playback(flow, (on, entering) => {
  if (on && entering && flow.currentTime) flow.currentTime=0;
  if (on) flow.play().catch(()=>{ flow.controls=true; });
  else flow.pause();
});
flow.addEventListener('click',()=>{ if (!flow.controls) toggleFlow(); });
