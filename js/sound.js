/* Archival Foley Sound Engine (v2.0):
   100% Web Audio API synthesis (zero audio files, zero network calls, iOS Safari friendly).
   Provides antique tactile clicks, brass clasp confirms, soft ticks, and heavy parchment page-flip sounds. */
(function (root) {
  'use strict';
  const AOF = root.AOF = root.AOF || {};
  const STORE_KEY = 'aof-sound-v2';

  let ctx = null;
  let noiseBuf = null;
  let lastClickAt = 0;
  let lastFlipAt = 0;

  function loadCfg() {
    try {
      const raw = root.localStorage && root.localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          enabled: parsed.enabled !== false,
          volume: typeof parsed.volume === 'number' ? Math.min(1, Math.max(0.1, parsed.volume)) : 0.72
        };
      }
    } catch (e) { /* ignore */ }
    return { enabled: true, volume: 0.72 };
  }

  let cfg = loadCfg();

  function saveCfg() {
    try {
      if (root.localStorage) root.localStorage.setItem(STORE_KEY, JSON.stringify(cfg));
    } catch (e) { /* ignore */ }
    updateButton();
  }

  function ensureContext() {
    if (!cfg.enabled) return null;
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      try { ctx = new AC(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') {
      try { ctx.resume().catch(() => {}); } catch (e) { /* ignore */ }
    }
    if (!noiseBuf && ctx) {
      const len = Math.floor(ctx.sampleRate * 0.65);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      // Pink-tinted noise (warmer and more papery than raw harsh white noise)
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.36) * 0.55;
      }
    }
    return ctx;
  }

  const jitter = (pct) => 1 + (Math.random() * 2 - 1) * pct;

  // 1. Tactile antique mechanical click (wood/brass latch transient)
  function playClick(force) {
    if (!cfg.enabled && !force) return;
    const nowMs = Date.now();
    if (!force && nowMs - lastClickAt < 35) return;
    lastClickAt = nowMs;
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const vol = cfg.volume;

    // Short filtered noise snap
    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2350 * jitter(0.08), t);
    bp.Q.setValueAtTime(2.4, t);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(0.18 * vol, t + 0.003);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.024);
    src.connect(bp); bp.connect(ng); ng.connect(c.destination);
    src.start(t, Math.random() * 0.25, 0.032);

    // Subtle warm body tap
    const osc = c.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(480 * jitter(0.06), t);
    osc.frequency.exponentialRampToValueAtTime(135, t + 0.022);
    const og = c.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.085 * vol, t + 0.002);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
    osc.connect(og); og.connect(c.destination);
    osc.start(t); osc.stop(t + 0.03);
  }

  // 2. Delicate brass escapement tick (checkboxes, chips, toggles)
  function playTick() {
    if (!cfg.enabled) return;
    const nowMs = Date.now();
    if (nowMs - lastClickAt < 30) return;
    lastClickAt = nowMs;
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const vol = cfg.volume;

    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    const hp = c.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(3400 * jitter(0.07), t);
    hp.Q.setValueAtTime(3.0, t);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.12 * vol, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);
    src.connect(hp); hp.connect(g); g.connect(c.destination);
    src.start(t, Math.random() * 0.3, 0.022);
  }

  // 3. Weighted brass clasp (primary confirm / save / lock buttons)
  function playClasp() {
    if (!cfg.enabled) return;
    const nowMs = Date.now();
    if (nowMs - lastClickAt < 40) return;
    lastClickAt = nowMs;
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const vol = cfg.volume;

    [0, 0.028].forEach((offset, idx) => {
      const osc = c.createOscillator();
      osc.type = 'triangle';
      const f0 = (idx === 0 ? 360 : 540) * jitter(0.05);
      osc.frequency.setValueAtTime(f0, t + offset);
      osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 115 : 190, t + offset + 0.032);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t + offset);
      g.gain.exponentialRampToValueAtTime((idx === 0 ? 0.1 : 0.075) * vol, t + offset + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + offset + 0.038);
      osc.connect(g); g.connect(c.destination);
      osc.start(t + offset); osc.stop(t + offset + 0.042);
    });

    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1900 * jitter(0.06), t);
    bp.Q.setValueAtTime(1.8, t);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(0.15 * vol, t + 0.003);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    src.connect(bp); bp.connect(ng); ng.connect(c.destination);
    src.start(t, Math.random() * 0.25, 0.055);
  }

  // 4. Heavy archival parchment sheet flip (3-stage paper turn: lift -> whoosh/curl -> settle)
  function playPageFlip(force) {
    if (!cfg.enabled && !force) return;
    const nowMs = Date.now();
    if (!force && nowMs - lastFlipAt < 140) return;
    lastFlipAt = nowMs;
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime;
    const vol = cfg.volume;
    const dur = 0.29 * jitter(0.07);

    // Stage A & B: Main parchment body sweep (lifted edge -> curved turn)
    const body = c.createBufferSource();
    body.buffer = noiseBuf;
    const sweep = c.createBiquadFilter();
    sweep.type = 'bandpass';
    sweep.Q.setValueAtTime(1.15, t);
    sweep.frequency.setValueAtTime(620 * jitter(0.08), t);
    sweep.frequency.exponentialRampToValueAtTime(2250 * jitter(0.08), t + dur * 0.38);
    sweep.frequency.exponentialRampToValueAtTime(780 * jitter(0.08), t + dur * 0.88);

    const bg = c.createGain();
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.linearRampToValueAtTime(0.11 * vol, t + dur * 0.16);
    bg.gain.exponentialRampToValueAtTime(0.24 * vol, t + dur * 0.42);
    bg.gain.exponentialRampToValueAtTime(0.07 * vol, t + dur * 0.78);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    body.connect(sweep); sweep.connect(bg); bg.connect(c.destination);
    body.start(t, Math.random() * 0.15, dur + 0.02);

    // Stage B2: Crisp high-paper fiber rustle / edge flick
    const rustle = c.createBufferSource();
    rustle.buffer = noiseBuf;
    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(2600 * jitter(0.08), t + dur * 0.18);
    const rg = c.createGain();
    rg.gain.setValueAtTime(0.0001, t + dur * 0.16);
    rg.gain.exponentialRampToValueAtTime(0.095 * vol, t + dur * 0.36);
    rg.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.68);
    rustle.connect(hp); hp.connect(rg); rg.connect(c.destination);
    rustle.start(t + dur * 0.16, Math.random() * 0.2, dur * 0.56);

    // Stage C: Soft folio landing puff (sheet settling flat on paper stack)
    const settleAt = t + dur * 0.72;
    const land = c.createBufferSource();
    land.buffer = noiseBuf;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(480 * jitter(0.08), settleAt);
    const lg = c.createGain();
    lg.gain.setValueAtTime(0.0001, settleAt);
    lg.gain.exponentialRampToValueAtTime(0.16 * vol, settleAt + 0.02);
    lg.gain.exponentialRampToValueAtTime(0.0001, settleAt + 0.11);
    land.connect(lp); lp.connect(lg); lg.connect(c.destination);
    land.start(settleAt, Math.random() * 0.2, 0.13);
  }

  function updateButton() {
    const btn = root.document && root.document.getElementById('sound-toggle');
    if (!btn) return;
    btn.setAttribute('aria-pressed', cfg.enabled ? 'true' : 'false');
    btn.setAttribute('title', cfg.enabled ? 'Sound effects on (click to mute)' : 'Sound effects muted (click to enable)');
    btn.textContent = cfg.enabled ? '🔊' : '🔇';
  }

  // Automatic global tactile click delegation
  function wireListeners() {
    if (!root.document) return;
    // Unlock AudioContext cleanly on the very first touch/pointer gesture (required on iOS Safari)
    const unlock = () => { if (cfg.enabled) ensureContext(); };
    root.document.addEventListener('pointerdown', unlock, { passive: true, once: true });

    root.document.addEventListener('click', (e) => {
      if (!cfg.enabled) return;
      const el = e.target && e.target.closest ? e.target.closest('button, a, summary, label.chip, label.mode, label.qopt, input[type=checkbox], input[type=radio], select') : null;
      if (!el) return;
      if (el.id === 'sound-toggle' || (el.dataset && el.dataset.sound === 'none')) return; // handled explicitly
      if (el.disabled) return;

      // Internal hash navigation links trigger a clean parchment pageFlip on route(), so don't double-fire click
      if (el.tagName === 'A') {
        const href = el.getAttribute('href') || '';
        if (href.startsWith('#') && href !== '#main') {
          ensureContext(); // unlock inside gesture so hashchange's pageFlip always plays on iOS
          return;
        }
        playClick();
        return;
      }

      if (el.matches && (el.matches('input[type=checkbox], input[type=radio], label.chip, label.mode, label.qopt, .epi-btn'))) {
        playTick();
        return;
      }

      if (el.classList && el.classList.contains('primary')) {
        playClasp();
        return;
      }

      playClick();
    }, true);

    // Wire masthead mute/unmute toggle if present
    const wireBtn = () => {
      const btn = root.document.getElementById('sound-toggle');
      if (!btn || btn._aofWired) return;
      btn._aofWired = true;
      updateButton();
      btn.addEventListener('click', () => {
        cfg.enabled = !cfg.enabled;
        saveCfg();
        if (cfg.enabled) playClick(true);
      });
    };
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', wireBtn);
    else wireBtn();
  }

  AOF.Sound = {
    isEnabled: () => cfg.enabled,
    volume: () => cfg.volume,
    setEnabled(v) { cfg.enabled = !!v; saveCfg(); },
    setVolume(v) { cfg.volume = Math.min(1, Math.max(0.1, Number(v) || 0.72)); saveCfg(); },
    click: playClick,
    tick: playTick,
    clasp: playClasp,
    pageFlip: playPageFlip,
    syncButton: updateButton
  };

  wireListeners();
})(typeof window !== 'undefined' ? window : globalThis);
