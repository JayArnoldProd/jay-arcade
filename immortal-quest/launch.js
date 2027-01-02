(() => {
  'use strict';
  // GameMaker asks the driver for the clear colour once a frame and checks a
  // framebuffer on every surface switch. Each question stalls the page until
  // the GPU process has worked through all queued drawing. Answer repeats from
  // what the page already set. Any resource change goes back to the driver.
  const answerLocally = GL => {
    if (!GL) return;
    const proto = GL.prototype, native = {};
    const states = new WeakMap(), ids = new WeakMap();
    let nextId = 0;
    const idOf = object => {
      if (!object) return 0;
      if (!ids.has(object)) ids.set(object, ++nextId);
      return ids.get(object);
    };
    const stateOf = gl => {
      let state = states.get(gl);
      if (!state) {
        state = {clear:null, draw:undefined, parts:new WeakMap(), good:new Set()};
        states.set(gl, state);
        gl.canvas?.addEventListener?.('webglcontextlost', () => states.delete(gl));
        gl.canvas?.addEventListener?.('webglcontextrestored', () => states.delete(gl));
      }
      return state;
    };
    const wrap = (name, make) => {
      if (typeof proto[name] !== 'function') return;
      native[name] = proto[name];
      proto[name] = make(native[name]);
    };
    const FRAMEBUFFER = 0x8D40, DRAW = 0x8CA9, COMPLETE = 0x8CD5, CLEAR_COLOUR = 0x0C22;
    wrap('clearColor', call => function (...rgba) {
      // The driver may clamp values outside this range. Let it answer those.
      stateOf(this).clear = rgba.length === 4 && rgba.every(v => v >= 0 && v <= 1) ? rgba : null;
      return call.apply(this, rgba);
    });
    wrap('getParameter', call => function (name) {
      const clear = name === CLEAR_COLOUR && stateOf(this).clear;
      return clear && !this.isContextLost() ? new Float32Array(clear) : call.call(this, name);
    });
    wrap('bindFramebuffer', call => function (target, buffer) {
      if (target === FRAMEBUFFER || target === DRAW) stateOf(this).draw = buffer;
      return call.call(this, target, buffer);
    });
    const attach = (name, describe) => wrap(name, call => function (...args) {
      const state = stateOf(this);
      if ((args[0] === FRAMEBUFFER || args[0] === DRAW) && state.draw) {
        const parts = state.parts.get(state.draw) ?? new Map();
        parts.set(args[1], describe(args));
        state.parts.set(state.draw, parts);
      } else state.good.clear();
      return call.apply(this, args);
    });
    attach('framebufferTexture2D', a => 't' + a[2] + ':' + idOf(a[3]) + ':' + a[4]);
    attach('framebufferRenderbuffer', a => 'r' + idOf(a[3]));
    attach('framebufferTextureLayer', a => 'l' + idOf(a[2]) + ':' + a[3] + ':' + a[4]);
    // Storage and deletion can change whether an attachment is still usable.
    for (const name of ['texImage2D', 'texStorage2D', 'texImage3D', 'texStorage3D', 'copyTexImage2D',
        'compressedTexImage2D', 'compressedTexImage3D', 'renderbufferStorage', 'renderbufferStorageMultisample',
        'deleteTexture', 'deleteRenderbuffer', 'deleteFramebuffer', 'drawBuffers']) {
      wrap(name, call => function (...args) {
        stateOf(this).good.clear();
        return call.apply(this, args);
      });
    }
    wrap('checkFramebufferStatus', call => function (target) {
      const state = stateOf(this);
      const parts = state.draw && state.parts.get(state.draw);
      if (!parts || (target !== FRAMEBUFFER && target !== DRAW)) return call.call(this, target);
      const key = idOf(state.draw) + '|' + [...parts].map(part => part.join('=')).sort().join('|');
      if (state.good.has(key) && !this.isContextLost()) return COMPLETE;
      const status = call.call(this, target);
      if (status === COMPLETE) state.good.add(key);
      return status;
    });
  };
  answerLocally(window.WebGLRenderingContext);
  answerLocally(window.WebGL2RenderingContext);
  // The browser runner throws away the text of every refused request, and that
  // text holds the server's reason. Hand a refusal from the game server over as
  // a plain reply that starts with its real number. web_refusal in realm_client
  // puts the number back, so the game sees what every other build sees.
  const keepRefusals = page => {
    const ours = url => {
      try { return new URL(url, page.location.href).pathname.startsWith('/v1/'); } catch { return false; }
    };
    const refused = status => status >= 400 && status < 500;
    const marked = (status, text) => 'HTTP ' + status + '\n' + text;
    const proto = page.XMLHttpRequest?.prototype;
    if (proto) {
      const asked = new WeakSet(), {open} = proto;
      const native = name => Object.getOwnPropertyDescriptor(proto, name).get;
      const status = native('status'), response = native('response');
      const swap = (name, make) => {
        const field = Object.getOwnPropertyDescriptor(proto, name);
        Object.defineProperty(proto, name, {...field, get() {
          const code = asked.has(this) ? status.call(this) : 0;
          return refused(code) ? make(this, code, field.get) : field.get.call(this);
        }});
      };
      proto.open = function (method, url, ...rest) {
        asked[ours(url) ? 'add' : 'delete'](this);
        return open.call(this, method, url, ...rest);
      };
      const text = (request, code, read) => request.readyState === 4 ? marked(code, read.call(request)) : read.call(request);
      swap('status', () => 200);
      swap('statusText', () => 'OK');
      swap('responseText', text);
      swap('response', (request, code) => {
        const body = response.call(request);
        if (request.readyState !== 4) return body;
        if (request.responseType === '' || request.responseType === 'text') return marked(code, body);
        if (request.responseType !== 'arraybuffer') return body;
        return new TextEncoder().encode(marked(code, body ? new TextDecoder().decode(body) : '')).buffer;
      });
    }
    const send = page.fetch;
    if (send) page.fetch = async function (target, ...rest) {
      const reply = await send.call(page, target, ...rest);
      if (!refused(reply.status) || !ours(target?.url ?? target)) return reply;
      return new Response(marked(reply.status, await reply.text()), {headers:{'Content-Type':'text/plain; charset=utf-8'}});
    };
  };
  keepRefusals(window);
  // A browser opens a page only from a real press. The game hears a touch before
  // the finger lifts, so a refused page waits a moment for the lift and tries
  // again. A controller press never counts. The game shows the address as well.
  const keepLinks = page => {
    const {open} = page;
    let refused = null, until = 0;
    page.open = (...link) => {
      const opened = open.apply(page, link);
      refused = opened ? null : link;
      until = page.performance.now() + 1500;
      return opened;
    };
    for (const name of ['pointerup', 'touchend']) {
      page.addEventListener(name, () => {
        const link = refused;
        refused = null;
        if (link && page.performance.now() < until) open.apply(page, link);
      }, true);
    }
  };
  keepLinks(window);
  // "Mute when unfocused" in the browser. A hidden page stops running the game,
  // and the game only learns of lost focus for one step, so the page has to do
  // the muting. Everything the engine plays passes through one gain per context.
  // Only a page that had focus and lost it counts as away. A frame that never
  // had focus keeps its sound, and any sign of the player brings it back.
  const followFocus = () => {
    let wanted = false, away = false, timer = 0;
    const gains = new Set(), masters = new WeakMap();
    const level = () => wanted && (document.hidden || away) ? 0 : 1;
    const apply = () => {
      for (const gain of gains) {
        if (gain.context.state === 'closed') gains.delete(gain);
        else gain.gain.value = level();
      }
    };
    const back = () => {
      away = false;
      clearInterval(timer);
      apply();
    };
    // A controller works without focus, so a page being played is not away.
    const padUsed = () => {
      try {
        return [...navigator.getGamepads()].some(pad => pad &&
          (pad.buttons.some(b => b.pressed) || Math.abs(pad.axes[0]) > .5 || Math.abs(pad.axes[1]) > .5));
      } catch { return false; }
    };
    // Entering full screen can drop focus for a moment. Moving into a frame on
    // this page also blurs it, but the document still reports focus.
    window.addEventListener('blur', () => setTimeout(() => {
      if (document.hasFocus()) return;
      away = true;
      clearInterval(timer);
      timer = setInterval(() => { if (document.hasFocus() || padUsed()) back(); }, 200);
      apply();
    }, 150));
    for (const name of ['focus', 'pageshow', 'pointerdown', 'touchstart', 'keydown']) {
      window.addEventListener(name, back, true);
    }
    document.addEventListener('visibilitychange', () => document.hidden ? apply() : back());
    // The host's own full screen button keeps the focus on the host.
    window.matchMedia?.('(display-mode: fullscreen)').addEventListener?.('change', e => { if (e.matches) back(); });
    const proto = window.AudioNode?.prototype;
    if (proto) {
      const {connect, disconnect} = proto;
      const live = target => target instanceof AudioDestinationNode &&
        !(window.OfflineAudioContext && target.context instanceof OfflineAudioContext);
      const master = target => {
        let gain = masters.get(target);
        if (!gain) {
          gain = target.context.createGain();
          gain.gain.value = level();
          connect.call(gain, target);
          masters.set(target, gain);
          gains.add(gain);
        }
        return gain;
      };
      proto.connect = function (target, ...ports) {
        if (!live(target)) return connect.call(this, target, ...ports);
        connect.call(this, master(target), ...ports);
        return target;
      };
      proto.disconnect = function (...args) {
        if (live(args[0])) args[0] = master(args[0]);
        return disconnect.apply(this, args);
      };
    }
    return on => { wanted = on; apply(); };
  };
  const muteAway = followFocus();
  // The site's host takes no file over 100 MB, so package.py ships the game file
  // in pieces. Fetch them side by side, check the length and give the engine the
  // joined file under the name it asks for. A piece gets three tries. Blobs keep
  // the pieces out of script memory, which a phone has little of.
  const gameFile = (page, names, size, show) => {
    const got = names.map(() => 0);
    const ask = (name, at) => new Promise((done, lost) => {
      const request = new page.XMLHttpRequest();
      request.open('GET', name);
      request.responseType = 'blob';
      request.onprogress = e => {
        got[at] = e.loaded;
        show(Math.min(100, 100 * got.reduce((a, b) => a + b, 0) / size));
      };
      request.onload = () => request.status === 200 ? done(request.response) : lost(new Error(name + ' ' + request.status));
      request.onerror = () => lost(new Error(name + ' is out of reach'));
      request.send();
    });
    const piece = (name, at, tries = 3) => ask(name, at).catch(error => {
      if (tries < 2) throw error;
      return piece(name, at, tries - 1);
    });
    return Promise.all(names.map((name, at) => piece(name, at))).then(pieces => {
      const whole = new page.Blob(pieces);
      if (whole.size !== size) throw new Error('The game file has ' + whole.size + ' of ' + size + ' bytes');
      const proto = page.XMLHttpRequest.prototype, {open} = proto, url = page.URL.createObjectURL(whole);
      proto.open = function (method, target, ...rest) {
        return open.call(this, method, target === 'game.unx' ? url : target, ...rest);
      };
      return () => { proto.open = open; page.URL.revokeObjectURL(url); };
    });
  };
  // "Update needed" in the game asks for this page again. The game file has its
  // checksum in its name, but the small files keep theirs, and a browser may hold
  // those for ten minutes. So ask the site about each one first. A new address gets
  // past any copy of the page on the way here. In a frame only the frame loads again.
  // Returns false and leaves the game running if the site is out of reach.
  const loadAgain = async (page, saved, wait = 15000) => {
    const here = new URL('.', page.location.href).href;
    const fresh = new URL(page.location.pathname, page.location.href);
    fresh.searchParams.set('v', Date.now().toString(36));
    try {
      const reply = await page.fetch(fresh.href, {cache:'no-store'});
      if (!reply.ok) return false;
    } catch { return false; }
    const names = new Set(page.performance.getEntriesByType('resource').map(entry => entry.name)
      .filter(name => name.startsWith(here) && !/\.unx$/.test(name)));
    const check = async () => {
      for (const name of names) {
        try { await (await page.fetch(name, {cache:'no-cache'})).blob(); } catch { /* The new page asks again. */ }
      }
    };
    // A save on its way to the disk comes first, or the browser asks about leaving.
    const settle = async () => { while (!saved()) await new Promise(done => page.setTimeout(done, 100)); };
    await Promise.race([Promise.all([check(), settle()]), new Promise(done => page.setTimeout(done, wait))]);
    page.location.replace(fresh.href);
    return true;
  };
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
  // Escape opens the game's menu but also ends full screen. Chrome and Edge can
  // hand a short press to the game, and holding the key still leaves full screen.
  // Other browsers and most frames refuse, so the menu also opens with I or M.
  const keepEscape = () => {
    const keys = navigator.keyboard;
    if (!keys?.lock) return;
    if (document.fullscreenElement) keys.lock(['Escape']).catch(() => {});
    else keys.unlock();
  };
  document.addEventListener('fullscreenchange', () => { keepEscape(); screenState(); });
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
    dropFile();
    get('canvas').focus();
  };
  window.onFirstFrameRendered = ready;
  const log = Module.print;
  let reloading = false;
  Module.print = function(...args) {
    log(...args);
    // client.py makes the game print its setting at startup and on each change.
    const mute = /^IQ mute unfocused=([01])/.exec(args[0]);
    if (mute) muteAway(mute[1] === '1');
    // scripts/realm_news asks for the newest version.
    if (args[0] === 'IQ reload' && !reloading) {
      reloading = true;
      loadAgain(window, () => !writing && !dirty).then(went => {
        reloading = false;
        if (!went) tell('The new version could not be loaded. Check your connection, or close this tab and open the game again.');
      });
    }
    if (args[0] === 'Entering main loop.') requestAnimationFrame(ready);
  };
  // The engine counts its own files again after the pieces. The bar never goes back.
  let most = 0, dropFile = () => {};
  const show = pct => {
    most = Math.max(most, Math.min(100, Math.floor(pct)));
    loading.querySelector('i').style.width = Math.max(4, most) + '%';
    label.textContent = most < 100 ? 'Opening the book · ' + most + '%' : 'Waking the forest…';
  };
  const status = Module.setStatus;
  Module.setStatus = function(text) {
    status(text);
    const m = /\(([0-9.]+)\s*\/\s*([0-9.]+)\)/.exec(text || '');
    if (m && +m[2] > 0) show(100 * Number(m[1]) / Number(m[2]));
  };
  Module.onAbort = () => fail('The game could not start. Check your connection and try again.');
  play.onclick = () => {
    if (play.disabled) return;
    play.disabled = true;
    play.parentElement.hidden = true;
    loading.hidden = false;
    captions.textContent = touch ? 'For the widest view, turn your device sideways.' : 'Move with WASD · Interact with E · Hold F to attack · Menu with M';
    gameFile(window, play.dataset.game.split(' '), Number(play.dataset.size), show).then(drop => {
      dropFile = drop;
      const script = document.createElement('script');
      script.src = 'runner.js';
      script.onerror = () => fail('The game files could not be loaded.');
      document.head.appendChild(script);
    }).catch(error => {
      console.error(error);
      fail('The game files could not be loaded. Check your connection and try again.');
    });
    setTimeout(() => {
      if (!gate.hidden) fail('Loading is taking longer than expected. You can retry.');
    }, 150000);
  };
  window.addEventListener('keydown', e => {
    if (!gate.hidden && !e.altKey && e.key === 'Enter' && !e.repeat && !get('iq-player') &&
        (e.target === document.body || e.target === get('canvas'))) play.click();
  });
})();
