(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const gate = get('iq-gate'), play = get('play'), full = get('iq-full');
  const loading = get('iq-progress'), label = loading.querySelector('p');
  const hosted = location.origin === 'https://play.jayarnold.ai' && !get('iq-online');
  const touch = navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches;
  // Never pass arbitrary URL parameters or an externally supplied server to the runner.
  Module.arguments = [touch ? 'iq-touch' : 'iq-desktop'];
  if (hosted) Module.arguments.push('iq-realm');
  // Give a single tap that starts and ends between draws a simulation tick.
  // Keep gestures with multiple fingers, drags and real holds at native speed.
  if (touch) {
    let fresh = null, release = null;
    window.addEventListener('touchstart', event => {
      if (release) release();
      fresh = event.target === get('canvas') && event.touches.length === 1 ? event : null;
      requestAnimationFrame(() => { if (fresh === event) fresh = null; });
    }, true);
    window.addEventListener('touchend', event => {
      if (!fresh || event.touches.length || event.target !== fresh.target) return;
      fresh = null;
      if (typeof TouchEvent !== 'function' || !event.cancelable) return;
      let end;
      try {
        end = new TouchEvent('touchend', {bubbles:true, cancelable:true, changedTouches:[...event.changedTouches]});
      } catch { return; }
      event.preventDefault();
      event.stopImmediatePropagation();
      const finish = release = () => {
        if (release !== finish) return;
        release = null;
        event.target.dispatchEvent(end);
      };
      requestAnimationFrame(() => requestAnimationFrame(finish));
    }, {capture:true, passive:false});
    for (const name of ['touchmove', 'touchcancel', 'blur']) {
      window.addEventListener(name, () => { fresh = null; if (release) release(); }, true);
    }
  }
  const captions = get('iq-caption');
  // The itch embed can have its own storage partition. Offer the very same
  // first-party origin the player already linked. Never pass a key via URL.
  if (hosted && window.self !== window.top) {
    const site = document.createElement('a');
    site.href = location.origin + '/immortal-quest/';
    site.target = '_blank';
    site.rel = 'noopener noreferrer';
    site.id = 'iq-linked';
    site.textContent = 'Open site ↗';
    play.parentElement.append(site);
    play.textContent = 'Play here';
    captions.textContent = 'Already linked on play.jayarnold.ai? Open the site to use that profile.';
  } else if (hosted) {
    captions.textContent = 'Returning hero? On the title screen choose Ranks & cloud saves to link your device.';
  }
  if (!hosted && !get('iq-online')) captions.textContent = 'Private preview · Saves stay in this browser';
  const fail = msg => {
    get('iq-failure').hidden = false;
    get('iq-failure').querySelector('p').textContent = msg;
  };
  // GameMaker flushes several files together during a cloud restore.
  // Every later write during a flush is included in one fresh pass.
  let writing = false, dirty = false;
  Module.iqPersist = sync => {
    dirty = true;
    if (writing) return;
    let retries = 0;
    const flush = () => {
      writing = true;
      dirty = false;
      sync(false, error => {
        if (error && retries++ < 2) {
          setTimeout(flush, 250 * retries);
          return;
        }
        writing = false;
        if (error) {
          dirty = true;
          get('iq-storage').hidden = false;
          return;
        }
        retries = 0;
        get('iq-storage').hidden = true;
        if (dirty) flush();
      });
    };
    flush();
  };
  window.addEventListener('beforeunload', e => {
    if (!writing && !dirty) return;
    e.preventDefault();
    e.returnValue = true;
  });
  get('iq-retry').onclick = () => location.reload();
  const hint = get('iq-screen-hint');
  let hintTimer, outerFull = false;
  const tell = text => {
    clearTimeout(hintTimer);
    hint.textContent = text;
    hint.hidden = false;
    hintTimer = setTimeout(() => { hint.hidden = true; }, 5500);
  };
  const screenState = () => {
    const active = !!document.fullscreenElement || outerFull;
    const label = active ? 'Exit full screen' : 'Full screen';
    full.setAttribute('aria-label', label);
    full.setAttribute('aria-pressed', String(active));
    full.querySelector('span').textContent = label;
    full.title = label + ' (F10 or Alt+Enter)';
    full.querySelector('path').setAttribute('d', active ?
      'M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5' :
      'M9 4H4v5M15 4h5v5M4 15v5h5M20 15v5h-5');
    const child = get('iq-player');
    if (child) child.contentWindow.postMessage(active ? 'iq-full' : 'iq-window', new URL(child.src).origin);
  };
  document.addEventListener('fullscreenchange', screenState);
  screenState();
  const toggleScreen = async () => {
    hint.hidden = true;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (outerFull) parent.postMessage('iq-exit-full', '*');
      else await document.documentElement.requestFullscreen();
    } catch {
      tell(window.self !== window.top ?
        'This frame blocks full screen. Use the host’s expand button or open the game in a new tab.' :
        'Full screen is unavailable here. Try your browser’s full screen mode.');
    } finally {
      if (gate.hidden) get('canvas').focus({preventScroll:true});
    }
  };
  full.onclick = toggleScreen;
  window.addEventListener('keydown', e => {
    if (get('iq-player') || e.isComposing || e.ctrlKey || e.metaKey || e.shiftKey ||
        !(e.key === 'F10' || (e.altKey && e.key === 'Enter'))) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!e.repeat) toggleScreen();
  }, true);
  window.addEventListener('message', e => {
    const child = get('iq-player');
    if (child && e.source === child.contentWindow && e.origin === new URL(child.src).origin &&
        e.data === 'iq-exit-full' && document.fullscreenElement) {
      document.exitFullscreen().catch(() => tell('Use Escape to exit full screen.'));
    }
    if (window.self !== window.top && e.source === parent &&
        (e.data === 'iq-full' || e.data === 'iq-window')) {
      outerFull = e.data === 'iq-full';
      screenState();
    }
  });
  if (get('iq-online')) get('iq-online').onclick = event => {
    event.preventDefault();
    if (get('iq-player')) return;
    const frame = document.createElement('iframe');
    frame.id = 'iq-player';
    frame.title = 'Immortal Quest online';
    frame.allow = 'fullscreen; autoplay; gamepad';
    frame.referrerPolicy = 'no-referrer';
    frame.src = event.currentTarget.href;
    frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:none;background:#090c24;z-index:2147483601';
    const back = document.createElement('button');
    back.id = 'iq-back';
    back.textContent = 'Back to solo';
    back.style.cssText = 'position:fixed;bottom:2%;left:2%;z-index:2147483602;color:wheat;background:#182c37;padding:.7em;border:1px solid goldenrod;border-radius:7px';
    const remove = () => {
      window.removeEventListener('message', ready);
      frame.remove();
      back.remove();
    };
    back.onclick = remove;
    const ready = e => {
      if (e.source !== frame.contentWindow || e.origin !== new URL(frame.src).origin || e.data !== 'iq-ready') return;
      window.removeEventListener('message', ready);
      back.remove();
      screenState();
    };
    window.addEventListener('message', ready);
    document.body.append(frame,back);
  };
  if (window.top !== window.self) parent.postMessage('iq-ready', '*');
  const ready = () => {
    if (gate.hidden) return;
    get('iq-failure').hidden = true;
    gate.hidden = true;
    get('canvas').focus();
  };
  window.onFirstFrameRendered = ready;
  const log = Module.print;
  Module.print = function(...args) {
    log(...args);
    if (args[0] === 'Entering main loop.') requestAnimationFrame(ready);
  };
  const status = Module.setStatus;
  Module.setStatus = function(text) {
    status(text);
    const m = /\(([0-9.]+)\s*\/\s*([0-9.]+)\)/.exec(text || '');
    if (m && +m[2] > 0) {
      const pct = Math.max(0, Math.min(100, Math.floor(100 * Number(m[1]) / Number(m[2]))));
      loading.querySelector('i').style.width = Math.max(4,pct) + '%';
      label.textContent = pct < 100 ? 'Opening the book · ' + pct + '%' : 'Waking the forest…';
    }
  };
  Module.onAbort = () => fail('The game could not start. Check your connection and try again.');
  play.onclick = () => {
    if (play.disabled) return;
    play.disabled = true;
    play.parentElement.hidden = true;
    loading.hidden = false;
    captions.textContent = touch ? 'For the widest view, turn your device sideways.' : 'Move with WASD · Interact with E · Hold Space to attack';
    const script = document.createElement('script');
    script.src = 'runner.js';
    script.onerror = () => fail('The game files could not be loaded.');
    document.head.appendChild(script);
    setTimeout(() => {
      if (!gate.hidden) fail('Loading is taking longer than expected. You can retry.');
    }, 150000);
  };
  window.addEventListener('keydown', e => {
    if (!gate.hidden && !e.altKey && e.key === 'Enter' && !e.repeat && !get('iq-player') &&
        (e.target === document.body || e.target === get('canvas'))) play.click();
  });
})();
