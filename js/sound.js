/* Archival Foley & Procedural Horror Soundscape Engine (v3.0 Phase 3):
   100% Web Audio API synthesis (zero audio files, zero network calls, iOS Safari friendly).
   - UI Foley: antique clicks, escapement ticks, weighted brass clasps, 3-stage parchment page flips
   - Writing Foley: optional mechanical typewriter keystrokes + paragraph carriage bell + sprint chime
   - Procedural Ambience: 5 layerable offline horror soundscapes (Rain, Fluorescent Hum, Reliquary Drone,
     Antique Clock Escapement, Corridor Wind) with smooth gain ramping and presets. */
(function (root) {
  'use strict';
  const AOF = root.AOF = root.AOF || {};
  const STORE_KEY = 'aof-sound-v3';

  let ctx = null;
  let noiseBuf = null;
  let lastClickAt = 0;
  let lastFlipAt = 0;
  let lastKeyAt = 0;

  const CHANNELS = [
    { key: 'rain', label: 'Rain on Slate', desc: 'Filtered rainfall bed with soft intermittent roof droplets.' },
    { key: 'hum', label: 'Fluorescent Institutional Hum', desc: 'Sterile 60Hz/120Hz ballast buzz with faint flicker.' },
    { key: 'drone', label: 'Midnight Reliquary Drone', desc: 'Deep detuned gothic sub-harmonic chord with slow breathing filter.' },
    { key: 'clock', label: 'Antique Clock Escapement', desc: 'Steady 1Hz pendulum tick-tock for inexorable dread.' },
    { key: 'wind', label: 'Corridor Wind', desc: 'Hollow air sweeping slowly through distant stone halls.' }
  ];

  const PRESETS = {
    clinical: { label: 'Clinical Ward (Tender)', levels: { rain: 0.2, hum: 0.48, drone: 0, clock: 0.32, wind: 0 } },
    reliquary: { label: 'Midnight Reliquary', levels: { rain: 0.45, hum: 0, drone: 0.52, clock: 0, wind: 0.28 } },
    archive: { label: 'Empty Archive', levels: { rain: 0.18, hum: 0, drone: 0.15, clock: 0.42, wind: 0.35 } },
    silence: { label: 'Silence All', levels: { rain: 0, hum: 0, drone: 0, clock: 0, wind: 0 } }
  };

  function defaultLevels() { return { rain: 0, hum: 0, drone: 0, clock: 0, wind: 0 }; }

  function loadCfg() {
    try {
      const raw = root.localStorage && (root.localStorage.getItem(STORE_KEY) || root.localStorage.getItem('aof-sound-v2'));
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          enabled: parsed.enabled !== false,
          volume: typeof parsed.volume === 'number' ? Math.min(1, Math.max(0.1, parsed.volume)) : 0.72,
          typewriter: !!parsed.typewriter,
          ambienceVolume: typeof parsed.ambienceVolume === 'number' ? Math.min(1, Math.max(0.1, parsed.ambienceVolume)) : 0.75,
          levels: Object.assign(defaultLevels(), parsed.levels || {})
        };
      }
    } catch (e) { /* ignore */ }
    return { enabled: true, volume: 0.72, typewriter: false, ambienceVolume: 0.75, levels: defaultLevels() };
  }

  let cfg = loadCfg();
  let ambiencePlaying = false;
  const activeNodes = {}; // key -> { gain, stop() }

  function saveCfg() {
    try {
      if (root.localStorage) root.localStorage.setItem(STORE_KEY, JSON.stringify(cfg));
    } catch (e) { /* ignore */ }
    updateButtons();
  }

  function ensureContext(allowWhenUiMuted) {
    if (!cfg.enabled && !allowWhenUiMuted) return null;
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      try { ctx = new AC(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') {
      try { ctx.resume().catch(() => {}); } catch (e) { /* ignore */ }
    }
    if (!noiseBuf && ctx) {
      const len = Math.floor(ctx.sampleRate * 2.5);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.36) * 0.52;
      }
    }
    return ctx;
  }

  const jitter = (pct) => 1 + (Math.random() * 2 - 1) * pct;

  // ---------- UI Foley ----------
  function playClick(force) {
    if (!cfg.enabled && !force) return;
    const nowMs = Date.now();
    if (!force && nowMs - lastClickAt < 35) return;
    lastClickAt = nowMs;
    const c = ensureContext(force);
    if (!c) return;
    const t = c.currentTime, vol = cfg.volume;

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
    src.start(t, Math.random() * 1.4, 0.032);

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

  function playTick() {
    if (!cfg.enabled) return;
    const nowMs = Date.now();
    if (nowMs - lastClickAt < 30) return;
    lastClickAt = nowMs;
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime, vol = cfg.volume;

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
    src.start(t, Math.random() * 1.5, 0.022);
  }

  function playClasp() {
    if (!cfg.enabled) return;
    const nowMs = Date.now();
    if (nowMs - lastClickAt < 40) return;
    lastClickAt = nowMs;
    const c = ensureContext();
    if (!c) return;
    const t = c.currentTime, vol = cfg.volume;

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
    src.start(t, Math.random() * 1.4, 0.055);
  }

  function playPageFlip(force) {
    if (!cfg.enabled && !force) return;
    const nowMs = Date.now();
    if (!force && nowMs - lastFlipAt < 140) return;
    lastFlipAt = nowMs;
    const c = ensureContext(force);
    if (!c) return;
    const t = c.currentTime, vol = cfg.volume;
    const dur = 0.29 * jitter(0.07);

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
    body.start(t, Math.random() * 1.2, dur + 0.02);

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
    rustle.start(t + dur * 0.16, Math.random() * 1.2, dur * 0.56);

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
    land.start(settleAt, Math.random() * 1.2, 0.13);
  }

  // ---------- Typewriter Keystroke Foley & Sprint Bell ----------
  function playTypeKey(isEnter, force) {
    if (!cfg.typewriter && !force) return;
    const nowMs = Date.now();
    if (!force && nowMs - lastKeyAt < 24) return;
    lastKeyAt = nowMs;
    const c = ensureContext(true);
    if (!c) return;
    const t = c.currentTime, vol = cfg.volume * 0.72;

    // Crisp mechanical strike transient
    const src = c.createBufferSource();
    src.buffer = noiseBuf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime((isEnter ? 1750 : 2850) * jitter(0.12), t);
    bp.Q.setValueAtTime(2.6, t);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime((isEnter ? 0.2 : 0.14) * vol, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
    src.connect(bp); bp.connect(g); g.connect(c.destination);
    src.start(t, Math.random() * 1.6, 0.025);

    if (isEnter) {
      // Soft antique carriage return ping
      const bell = c.createOscillator();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(1480 * jitter(0.02), t + 0.015);
      const bg = c.createGain();
      bg.gain.setValueAtTime(0.0001, t + 0.015);
      bg.gain.exponentialRampToValueAtTime(0.06 * vol, t + 0.022);
      bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
      bell.connect(bg); bg.connect(c.destination);
      bell.start(t + 0.015); bell.stop(t + 0.36);
    }
  }

  function playBell(force) {
    if (!cfg.enabled && !force) return;
    const c = ensureContext(true);
    if (!c) return;
    const t = c.currentTime, vol = cfg.volume;
    // Haunted antique brass bell (fundamental + metallic overtone)
    [[440, 0.12, 2.2], [886, 0.045, 1.5], [1318, 0.025, 0.9]].forEach(([freq, amp, dec]) => {
      const osc = c.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(amp * vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
      osc.connect(g); g.connect(c.destination);
      osc.start(t); osc.stop(t + dec + 0.05);
    });
  }

  // ---------- Procedural Horror Soundscape Channels ----------
  function startChannel(key, level) {
    const c = ensureContext(true);
    if (!c) return;
    const t = c.currentTime;
    const masterGain = c.createGain();
    masterGain.gain.setValueAtTime(0.0001, t);
    masterGain.connect(c.destination);
    const disposers = [];

    if (key === 'rain') {
      const src = c.createBufferSource();
      src.buffer = noiseBuf; src.loop = true;
      const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 340;
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
      src.connect(hp); hp.connect(lp); lp.connect(masterGain);
      src.start(t);
      disposers.push(() => { try { src.stop(); } catch (e) {} });
      // Periodic soft rain droplets on slate
      const dropTimer = setInterval(() => {
        if (!activeNodes.rain || c.state !== 'running') return;
        const lv = (cfg.levels.rain || 0) * cfg.ambienceVolume;
        if (lv < 0.02 || Math.random() > 0.55) return;
        const dt = c.currentTime;
        const o = c.createOscillator(); o.type = 'sine';
        const f = 1350 + Math.random() * 1400;
        o.frequency.setValueAtTime(f, dt);
        o.frequency.exponentialRampToValueAtTime(f * 0.58, dt + 0.032);
        const dg = c.createGain();
        dg.gain.setValueAtTime(0.0001, dt);
        dg.gain.exponentialRampToValueAtTime(0.028 * lv, dt + 0.004);
        dg.gain.exponentialRampToValueAtTime(0.0001, dt + 0.038);
        o.connect(dg); dg.connect(c.destination);
        o.start(dt); o.stop(dt + 0.045);
      }, 280);
      disposers.push(() => clearInterval(dropTimer));
    } else if (key === 'hum') {
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 360;
      lp.connect(masterGain);
      [[60, 0.42, 'sawtooth'], [120, 0.28, 'sine'], [180, 0.12, 'triangle']].forEach(([f, amp, type]) => {
        const osc = c.createOscillator(); osc.type = type; osc.frequency.value = f;
        const g = c.createGain(); g.gain.value = amp * 0.14;
        osc.connect(g); g.connect(lp);
        osc.start(t);
        disposers.push(() => { try { osc.stop(); } catch (e) {} });
      });
      // Faint ballast flicker LFO
      const lfo = c.createOscillator(); lfo.frequency.value = 0.27;
      const lfoG = c.createGain(); lfoG.gain.value = 45;
      lfo.connect(lfoG); lfoG.connect(lp.frequency);
      lfo.start(t);
      disposers.push(() => { try { lfo.stop(); } catch (e) {} });
    } else if (key === 'drone') {
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260; lp.Q.value = 1.6;
      lp.connect(masterGain);
      // Dark gothic A1 + E2 + slightly detuned octave shimmer
      [[55, 0.34, 'sawtooth'], [55.35, 0.28, 'triangle'], [82.41, 0.24, 'sine'], [164.81, 0.09, 'sine']].forEach(([f, amp, type]) => {
        const osc = c.createOscillator(); osc.type = type; osc.frequency.value = f;
        const g = c.createGain(); g.gain.value = amp * 0.22;
        osc.connect(g); g.connect(lp);
        osc.start(t);
        disposers.push(() => { try { osc.stop(); } catch (e) {} });
      });
      const lfo = c.createOscillator(); lfo.frequency.value = 0.08;
      const lfoG = c.createGain(); lfoG.gain.value = 120;
      lfo.connect(lfoG); lfoG.connect(lp.frequency);
      lfo.start(t);
      disposers.push(() => { try { lfo.stop(); } catch (e) {} });
    } else if (key === 'clock') {
      let tock = false;
      const timer = setInterval(() => {
        if (!activeNodes.clock || c.state !== 'running') return;
        const lv = (cfg.levels.clock || 0) * cfg.ambienceVolume;
        if (lv < 0.01) return;
        tock = !tock;
        const dt = c.currentTime;
        const src = c.createBufferSource(); src.buffer = noiseBuf;
        const bp = c.createBiquadFilter(); bp.type = 'bandpass';
        bp.frequency.value = (tock ? 1680 : 2280) * jitter(0.02);
        bp.Q.value = 4.2;
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, dt);
        g.gain.exponentialRampToValueAtTime(0.24 * lv, dt + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, dt + 0.022);
        src.connect(bp); bp.connect(g); g.connect(c.destination);
        src.start(dt, Math.random() * 1.4, 0.028);
      }, 1000);
      disposers.push(() => clearInterval(timer));
    } else if (key === 'wind') {
      const src = c.createBufferSource();
      src.buffer = noiseBuf; src.loop = true;
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 390; bp.Q.value = 3.2;
      src.connect(bp); bp.connect(masterGain);
      src.start(t);
      const lfo = c.createOscillator(); lfo.frequency.value = 0.11;
      const lfoG = c.createGain(); lfoG.gain.value = 185;
      lfo.connect(lfoG); lfoG.connect(bp.frequency);
      lfo.start(t);
      disposers.push(() => { try { src.stop(); lfo.stop(); } catch (e) {} });
    }

    const scaleFor = { rain: 0.22, hum: 0.35, drone: 0.36, clock: 0.001, wind: 0.28 };
    const target = Math.max(0.0001, level * cfg.ambienceVolume * (scaleFor[key] || 0.25));
    masterGain.gain.setTargetAtTime(target, t, 0.18);

    activeNodes[key] = {
      gain: masterGain,
      scale: scaleFor[key] || 0.25,
      stop() {
        const now = c.currentTime;
        try { masterGain.gain.setTargetAtTime(0.0001, now, 0.09); } catch (e) {}
        setTimeout(() => {
          disposers.forEach((fn) => { try { fn(); } catch (e) {} });
          try { masterGain.disconnect(); } catch (e) {}
        }, 320);
      }
    };
  }

  function syncAmbience() {
    const anyOn = ambiencePlaying && Object.values(cfg.levels).some((v) => v > 0.005);
    if (!anyOn) {
      Object.keys(activeNodes).forEach((k) => { activeNodes[k].stop(); delete activeNodes[k]; });
      ambiencePlaying = false;
      updateButtons();
      return;
    }
    const c = ensureContext(true);
    if (!c) return;
    CHANNELS.forEach((ch) => {
      const lv = Math.min(1, Math.max(0, Number(cfg.levels[ch.key]) || 0));
      if (lv > 0.005) {
        if (!activeNodes[ch.key]) startChannel(ch.key, lv);
        else {
          const n = activeNodes[ch.key];
          n.gain.gain.setTargetAtTime(Math.max(0.0001, lv * cfg.ambienceVolume * n.scale), c.currentTime, 0.12);
        }
      } else if (activeNodes[ch.key]) {
        activeNodes[ch.key].stop();
        delete activeNodes[ch.key];
      }
    });
    updateButtons();
  }

  function hasAnyLevel() { return Object.values(cfg.levels).some((v) => v > 0.005); }

  // ---------- Masthead UI & Collapsible Atmosphere Drawer ----------
  let drawerEl = null;
  function updateButtons() {
    if (!root.document) return;
    const btn = root.document.getElementById('sound-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', cfg.enabled ? 'true' : 'false');
      btn.setAttribute('title', cfg.enabled ? 'UI sound effects on (click to mute)' : 'UI sound effects muted (click to enable)');
      btn.textContent = cfg.enabled ? '🔊' : '🔇';
    }
    const ambBtn = root.document.getElementById('ambience-toggle');
    if (ambBtn) {
      const live = ambiencePlaying && hasAnyLevel();
      ambBtn.classList.toggle('playing', live);
      ambBtn.setAttribute('aria-pressed', live ? 'true' : 'false');
      ambBtn.textContent = live ? '✦ Ambience On' : '🎧 Ambience';
    }
    if (drawerEl && !drawerEl.hidden) renderDrawerBody();
  }

  function renderDrawerBody() {
    if (!drawerEl || !AOF.UI || !AOF.UI.h) return;
    const h = AOF.UI.h;
    const live = ambiencePlaying && hasAnyLevel();
    const twCb = h('input', { type: 'checkbox', checked: cfg.typewriter });
    twCb.addEventListener('change', () => {
      cfg.typewriter = twCb.checked;
      saveCfg();
      if (cfg.typewriter) playTypeKey(true, true);
    });

    const masterSlider = h('input', { type: 'range', min: 15, max: 100, step: 5, value: Math.round(cfg.ambienceVolume * 100), 'aria-label': 'Ambience master volume', style: 'width:100%' });
    const masterVal = h('span', { class: 'hint' }, masterSlider.value + '%');
    masterSlider.addEventListener('input', () => {
      masterVal.textContent = masterSlider.value + '%';
      cfg.ambienceVolume = Number(masterSlider.value) / 100;
      saveCfg();
      if (ambiencePlaying) syncAmbience();
    });

    const rows = CHANNELS.map((ch) => {
      const valPct = Math.round((cfg.levels[ch.key] || 0) * 100);
      const lbl = h('span', { class: 'hint' }, valPct + '%');
      const rng = h('input', { type: 'range', min: 0, max: 100, step: 5, value: valPct, 'aria-label': ch.label, style: 'width:100%' });
      rng.addEventListener('input', () => {
        const v = Number(rng.value) / 100;
        lbl.textContent = rng.value + '%';
        cfg.levels[ch.key] = v;
        if (v > 0) ambiencePlaying = true;
        saveCfg();
        syncAmbience();
      });
      return h('div', { class: 'amb-row' },
        h('div', { class: 'row', style: 'justify-content:space-between' }, h('strong', null, ch.label), lbl),
        h('div', { class: 'hint', style: 'font-size:.8rem;margin-bottom:4px' }, ch.desc),
        rng);
    });

    AOF.UI.put(drawerEl,
      h('div', { class: 'row', style: 'justify-content:space-between;margin-bottom:8px' },
        h('strong', { style: 'font-family:"Cinzel","Cormorant Garamond",serif;letter-spacing:.06em' }, 'PROCEDURAL SOUNDSCAPE MIXER'),
        h('button', { type: 'button', class: 'sound-btn', 'aria-label': 'Close ambience mixer', onclick: () => { drawerEl.hidden = true; } }, '✕')),
      h('p', { class: 'hint', style: 'margin:0 0 10px' }, '100% offline Web Audio synthesis—plays smoothly across every tab while you write.'),
      h('div', { class: 'row wrap', style: 'margin-bottom:12px' },
        Object.entries(PRESETS).map(([k, p]) => h('button', {
          type: 'button',
          class: k === 'silence' ? 'danger' : '',
          style: 'min-height:36px;padding:4px 10px;font-size:.85rem',
          onclick: () => AOF.Sound.Ambience.preset(k)
        }, p.label))),
      rows,
      h('div', { class: 'amb-row', style: 'border-top:1px solid var(--rule);padding-top:10px;margin-top:8px' },
        h('div', { class: 'row', style: 'justify-content:space-between' }, h('strong', null, 'Ambience Master Volume'), masterVal),
        masterSlider),
      h('label', { class: 'check', style: 'margin-top:10px' }, twCb, 'Mechanical typewriter keystrokes in Manuscript'),
      h('div', { class: 'row', style: 'justify-content:space-between;margin-top:8px' },
        h('button', { type: 'button', class: live ? 'danger' : 'primary', style: 'min-height:38px', onclick: () => {
          if (live) AOF.Sound.Ambience.stop();
          else {
            if (!hasAnyLevel()) cfg.levels = Object.assign({}, PRESETS.reliquary.levels);
            AOF.Sound.Ambience.start();
          }
        } }, live ? 'Pause Soundscape' : 'Start Soundscape'),
        h('button', { type: 'button', 'data-sound': 'none', style: 'min-height:38px', onclick: () => playBell(true) }, 'Test Sprint Bell'))
    );
  }

  function toggleDrawer() {
    if (!root.document) return;
    if (!drawerEl) {
      drawerEl = root.document.createElement('aside');
      drawerEl.id = 'ambience-drawer';
      drawerEl.className = 'amb-drawer noprint';
      drawerEl.setAttribute('aria-label', 'Procedural Horror Soundscape Mixer');
      drawerEl.hidden = true;
      root.document.body.appendChild(drawerEl);
    }
    drawerEl.hidden = !drawerEl.hidden;
    if (!drawerEl.hidden) renderDrawerBody();
  }

  // ---------- Global Delegation ----------
  function wireListeners() {
    if (!root.document) return;
    const unlock = () => { if (cfg.enabled || ambiencePlaying) ensureContext(true); };
    root.document.addEventListener('pointerdown', unlock, { passive: true, once: true });

    root.document.addEventListener('click', (e) => {
      if (!cfg.enabled) return;
      const el = e.target && e.target.closest ? e.target.closest('button, a, summary, label.chip, label.mode, label.qopt, input[type=checkbox], input[type=radio], select') : null;
      if (!el) return;
      if (el.id === 'sound-toggle' || (el.dataset && el.dataset.sound === 'none')) return;
      if (el.disabled) return;

      if (el.tagName === 'A') {
        const href = el.getAttribute('href') || '';
        if (href.startsWith('#') && href !== '#main') { ensureContext(); return; }
        playClick();
        return;
      }
      if (el.matches && el.matches('input[type=checkbox], input[type=radio], label.chip, label.mode, label.qopt, .epi-btn')) {
        playTick(); return;
      }
      if (el.classList && el.classList.contains('primary')) { playClasp(); return; }
      playClick();
    }, true);

    const wireBtns = () => {
      const btn = root.document.getElementById('sound-toggle');
      if (btn && !btn._aofWired) {
        btn._aofWired = true;
        btn.addEventListener('click', () => {
          cfg.enabled = !cfg.enabled;
          saveCfg();
          if (cfg.enabled) playClick(true);
        });
      }
      const ambBtn = root.document.getElementById('ambience-toggle');
      if (ambBtn && !ambBtn._aofWired) {
        ambBtn._aofWired = true;
        ambBtn.addEventListener('click', toggleDrawer);
      }
      updateButtons();
    };
    if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', wireBtns);
    else wireBtns();
  }

  AOF.Sound = {
    CHANNELS,
    PRESETS,
    isEnabled: () => cfg.enabled,
    volume: () => cfg.volume,
    isTypewriter: () => cfg.typewriter,
    setEnabled(v) { cfg.enabled = !!v; saveCfg(); },
    setVolume(v) { cfg.volume = Math.min(1, Math.max(0.1, Number(v) || 0.72)); saveCfg(); },
    setTypewriter(v) { cfg.typewriter = !!v; saveCfg(); },
    click: playClick,
    tick: playTick,
    clasp: playClasp,
    pageFlip: playPageFlip,
    typeKey: playTypeKey,
    bell: playBell,
    syncButton: updateButtons,
    toggleDrawer,
    Ambience: {
      isPlaying: () => ambiencePlaying && hasAnyLevel(),
      levels: () => Object.assign({}, cfg.levels),
      volume: () => cfg.ambienceVolume,
      setLevel(key, val) {
        cfg.levels[key] = Math.min(1, Math.max(0, Number(val) || 0));
        if (cfg.levels[key] > 0) ambiencePlaying = true;
        saveCfg();
        syncAmbience();
      },
      setVolume(v) { cfg.ambienceVolume = Math.min(1, Math.max(0.1, Number(v) || 0.75)); saveCfg(); if (ambiencePlaying) syncAmbience(); },
      preset(name) {
        const p = PRESETS[name];
        if (!p) return;
        cfg.levels = Object.assign(defaultLevels(), p.levels);
        ambiencePlaying = name !== 'silence';
        saveCfg();
        syncAmbience();
      },
      // Phase 3 (v4.0): Smoothly crossfade active Ambience when switching to a scene with a pinned soundscape.
      crossfadePreset(name) {
        if (!name || !PRESETS[name]) return false;
        if (!ambiencePlaying) return false; // Never startle the user if Ambience is currently off
        cfg.levels = Object.assign(defaultLevels(), PRESETS[name].levels);
        if (name === 'silence') ambiencePlaying = false;
        saveCfg();
        syncAmbience();
        return true;
      },
      start() { ambiencePlaying = true; saveCfg(); syncAmbience(); },
      stop() { ambiencePlaying = false; syncAmbience(); }
    }
  };

  wireListeners();
})(typeof window !== 'undefined' ? window : globalThis);
