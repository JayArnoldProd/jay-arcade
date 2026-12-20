(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const canvas = get('canvas'), gate = get('gate'), play = get('play'), full = get('full');
  const touch = navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches;
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);
  const bench = loopback && new URLSearchParams(location.search).get('bench') === '1';
  let manifest, audio, timeout, failed = false;

  // Measure visible browser frame callbacks independently from in-game steps.
  // Start a new series on each run or visibility change. Storage is bounded.
  function benchmark() {
    const state = {phase: 'gate', startMs: null, firstFrameMs: null, menuMs: null, runMs: null};
    const frames = new Float64Array(7200);
    let lastFrame, count, lastTick, lastSteps;
    function reset() {
      count = 0;
      lastFrame = lastTick = lastSteps = null;
      state.stepsPerSecond = null;
    }
    function sample(now) {
      if (!document.hidden && state.firstFrameMs !== null) {
        if (lastFrame !== null && now > lastFrame) frames[count++ % frames.length] = now - lastFrame;
        lastFrame = now;
      }
      if (!failed) requestAnimationFrame(sample);
    }
    const round = n => Math.round(n * 100) / 100;
    function snapshot(event = 'snapshot', error) {
      const n = Math.min(count, frames.length), times = [];
      let duration = 0, missed60 = 0, second = 1000, calls = 1, worst = Infinity;
      for (let i = count - n; i < count; i++) {
        const ms = frames[i % frames.length];
        times.push(ms);
        duration += ms;
        missed60 += Math.max(0, Math.round(ms * 0.06) - 1);
        while (duration >= second) {
          worst = Math.min(worst, calls);
          calls = 0;
          second += 1000;
        }
        calls++;
      }
      times.sort((a, b) => a - b);
      const percentile = f => n ? round(times[Math.ceil(n * f) - 1]) : null;
      return {event, timeMs: round(performance.now()), ...state, frames: n,
        durationMs: round(duration), fps: duration ? round(n * 1000 / duration) : null,
        p50Ms: percentile(.50), p95Ms: percentile(.95), p99Ms: percentile(.99),
        maxMs: percentile(1), missed60, worstSecondFps: Number.isFinite(worst) ? worst : null,
        width: canvas.width, height: canvas.height, hidden: document.hidden, error};
    }
    function report(event, error) {
      const body = JSON.stringify(snapshot(event, error));
      console.log('YEAN_BENCH ' + body);
      if (loopback) fetch('/__bench', {method: 'POST', headers: {'Content-Type': 'application/json'},
        body, keepalive: true, credentials: 'omit', redirect: 'error'}).catch(() => {});
    }
    function mark(event, {steps, enemies, source} = {}) {
      const now = performance.now();
      if (event === 'YEAN_WEB_TICK') {
        if (lastTick !== null && steps >= lastSteps && now > lastTick) {
          state.stepsPerSecond = round((steps - lastSteps) * 1000 / (now - lastTick));
        }
        lastTick = now;
        lastSteps = state.steps = steps;
        state.enemies = enemies;
      } else {
        if (event === 'start') state.startMs = round(now);
        if (event === 'firstFrame') {
          state.firstFrameMs = round(now);
          state.readySource = source;
        }
        if (event === 'YEAN_WEB_MENU') {
          if (state.phase === event) return;
          state.menuMs = round(now);
        }
        if (event === 'YEAN_WEB_RUN') {
          state.runMs = round(now);
          state.steps = state.enemies = 0;
        }
        state.phase = event;
        reset();
      }
      report(event);
    }
    reset();
    window.yeanBench = {snapshot, reset};
    requestAnimationFrame(sample);
    setInterval(() => { if (!failed && !document.hidden) report('sample'); }, 5000);
    document.addEventListener('visibilitychange', () => { report('visibilitychange'); reset(); });
    return {mark, report};
  }
  const timing = bench ? benchmark() : null;

  function fail(message, detail = message) {
    if (failed) return;
    failed = true;
    clearTimeout(timeout);
    timing?.report('error', String(detail).slice(0, 512));
    gate.hidden = get('failure').hidden = false;
    play.hidden = get('loading').hidden = true;
    get('message').textContent = message;
    get('retry').focus();
  }
  function ready(source) {
    if (failed || gate.hidden) return;
    clearTimeout(timeout);
    gate.hidden = true;
    canvas.focus();
    timing?.mark('firstFrame', {source});
    // GameMaker may still be compiling shaders or uploading textures when
    // the menu state changes. Wait for the browser to repaint the canvas.
    if (timing) requestAnimationFrame(() => requestAnimationFrame(() => timing.report('painted')));
  }
  function print(...args) {
    const text = args.join(' ');
    console.log(text);
    if (text === 'Entering main loop.') requestAnimationFrame(() => ready('mainLoop'));
    if (text.includes('YEAN_WEB_')) {
      const m = /\b(YEAN_WEB_MENU|YEAN_WEB_RUN|YEAN_WEB_TICK)(?:\s+(\d+)\s+(\d+))?/.exec(text);
      if (m) {
        timing?.mark(m[1], {steps: Number(m[2]), enemies: Number(m[3])});
      }
    }
    if (/ERROR in action|FATAL ERROR/.test(text)) fail('The game stopped unexpectedly.', text);
  }
  function setStatus(text) {
    const m = /\(([\d.]+)\s*\/\s*([\d.]+)\)/.exec(text);
    if (m && +m[2] > 0) {
      const pct = Math.min(100, Math.floor(100 * +m[1] / +m[2]));
      get('progress').style.setProperty('--remaining', (100 - pct) + '%');
      get('status').textContent = pct === 100 ? 'Starting…' : 'Loading ' + pct + '%';
    }
  }

  // The exported runner takes ownership of the context unlocked by Play.
  function yeanAudio() {
    if (!audio || audio.state === 'closed') audio = new (window.AudioContext || window.webkitAudioContext)();
    resumeAudio();
    return audio;
  }
  function resumeAudio() {
    if (audio && (audio.state === 'suspended' || audio.state === 'interrupted')) {
      audio.resume().catch(() => {}); // A controller may need a subsequent tap for browser activation.
    }
  }
  for (const name of ['pointerdown', 'touchend', 'keydown']) {
    document.addEventListener(name, resumeAudio, {capture: true, passive: true});
  }

  // Coalesce concurrent GameMaker writes, including writes during a sync.
  let writing = false, dirty = false;
  function yeanPersist(sync) {
    dirty = true;
    if (writing) return;
    writing = true;
    let retries = 0;
    function flush() {
      dirty = false;
      sync(false, error => {
        if (error && retries++ < 2) return setTimeout(flush, 250 * retries);
        writing = false;
        get('storage').hidden = !error;
        if (error) dirty = true;
        else if (dirty) yeanPersist(sync);
      });
    }
    flush();
  }
  window.addEventListener('beforeunload', e => {
    if (writing || dirty) { e.preventDefault(); e.returnValue = true; }
  });

  // GameMaker LTS 2026 Opera GX host API. Do not forward URL parameters as argv.
  window.Module = {
    canvas, preRun: [], postRun: [], print, setStatus, yeanAudio, yeanPersist,
    arguments: [touch ? 'yean-touch' : 'yean-desktop', ...(bench ? ['yean-bench'] : [])],
    printErr: (...args) => {
      console.error(...args);
      if (/ERROR in action|FATAL ERROR|Aborted\(/.test(args.join(' '))) {
        fail('The game stopped unexpectedly.', args.join(' '));
      }
    },
    onAbort: reason => fail('The game stopped unexpectedly.', reason)
  };
  Object.assign(window, {
    g_pWadLoadCallback: undefined, g_pAddAsyncMethod: -1, g_pJSExceptionHandler: undefined,
    setWadLoadCallback: fn => { window.g_pWadLoadCallback = fn; },
    setAddAsyncMethod: fn => { window.g_pAddAsyncMethod = fn; },
    setJSExceptionHandler: fn => { window.g_pJSExceptionHandler = fn; },
    hasJSExceptionHandler: () => typeof window.g_pJSExceptionHandler === 'function',
    doJSExceptionHandler: json => window.g_pJSExceptionHandler?.(JSON.parse(json)),
    manifestFiles: () => manifest.manifestFiles.join(';'),
    manifestFilesMD5: () => manifest.manifestFilesMD5,
    onFirstFrameRendered: () => ready('onFirstFrameRendered'),
    onGameSetWindowSize: () => {}, // CSS keeps the native framebuffer fitted at 16:9.
    triggerAd: () => {}
  });

  window.addEventListener('error', e => {
    if (e.message?.includes('ResizeObserver')) return;
    fail('The game stopped unexpectedly.', e.message);
  });
  window.addEventListener('unhandledrejection', e => fail('The game stopped unexpectedly.', e.reason));
  canvas.addEventListener('webglcontextlost', () => fail('The browser lost its graphics connection.'));
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('pointerdown', () => canvas.focus());
  get('retry').onclick = () => location.reload();
  full.hidden = !(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  full.onclick = async () => {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      } else {
        const root = document.documentElement;
        await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
      }
    } catch { full.hidden = true; }
  };

  play.onclick = async () => {
    if (play.disabled || failed) return;
    play.disabled = play.hidden = true;
    get('loading').hidden = false;
    timing?.mark('start');
    timeout = setTimeout(() => {
      get('message').textContent = 'Loading is taking longer than expected.';
      get('failure').hidden = false;
    }, 150000);
    try {
      if (window.AudioContext || window.webkitAudioContext) yeanAudio();
      const response = await fetch('runner.json');
      if (!response.ok) throw Error('runner.json HTTP ' + response.status);
      manifest = await response.json();
      if (!Array.isArray(manifest.manifestFiles)) throw Error('Invalid runner.json');
      const script = document.createElement('script');
      script.onerror = () => fail('The game files could not be loaded.', 'runner.js');
      script.src = 'runner.js';
      document.head.appendChild(script);
    } catch (error) { fail('The game files could not be loaded.', error); }
  };
  window.addEventListener('keydown', e => {
    if (!gate.hidden && !e.repeat && e.target === document.body && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      play.click();
    }
  });
  function pollGamepad() {
    if (play.disabled || failed) return;
    // Sandboxed embeds may withhold gamepad permission.
    try {
      if (Array.from(navigator.getGamepads()).some(pad => pad?.buttons[0]?.pressed || pad?.buttons[9]?.pressed)) {
        play.click();
      } else requestAnimationFrame(pollGamepad);
    } catch { /* Keyboard and touch are still available. */ }
  }
  if (navigator.getGamepads) requestAnimationFrame(pollGamepad);
})();
