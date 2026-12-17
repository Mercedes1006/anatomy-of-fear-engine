/* Version 4.0 Phase 2: Visual Setting & Claustrophobia Architect (V.setting).
   - Interactive pointer-draggable SVG Floorplan & Trap Map Sketcher (rooms, typed passages, lighting, containment, scene pins)
   - Light & Isolation Decay SVG Curve across story phases
   - Persists cleanly inside the active branch's Forge record (floorplan, lightDecay). */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;

  const selRoom = {}; // pid -> roomId

  const LIGHTING = [
    ['fluorescent', 'Fluorescent (Sterile)', '#8fd3df'],
    ['flickering', 'Flickering Ballast', '#e0a35a'],
    ['dim', 'Dim / Shadowed', '#8c7aa6'],
    ['blackout', 'Blackout / Unlit', '#d65c5c']
  ];
  const EXITS = [
    ['open', 'Open Access'],
    ['monitored', 'Monitored / Logged'],
    ['sealed', 'Sealed / Locked']
  ];
  const EDGE_TYPES = [
    ['open', 'Open Corridor', 'var(--muted)', ''],
    ['locked', 'Locked Gate', 'var(--bad)', '6 4'],
    ['oneway', 'One-Way Chute', 'var(--warn)', '10 3'],
    ['sightline', 'Glass Sightline', 'var(--ox)', '2 4']
  ];

  function starterFloorplan() {
    return {
      rooms: [
        { id: 'rm-gate', name: 'Perimeter Gate', x: 105, y: 190, light: 'dim', exit: 'monitored', sensory: 'Cold rain on chain-link; badge reader beep', sceneIds: [] },
        { id: 'rm-intake', name: 'Intake Wing', x: 265, y: 115, light: 'fluorescent', exit: 'monitored', sensory: 'Bleach, wet tile, brass shift bell', sceneIds: [] },
        { id: 'rm-office', name: 'Director’s Office', x: 265, y: 275, light: 'dim', exit: 'open', sensory: 'Warm cedar, polite tea, locked carbon ledger', sceneIds: [] },
        { id: 'rm-bay', name: 'Weighing Bay', x: 455, y: 190, light: 'flickering', exit: 'sealed', sensory: 'Stainless drain, warm copper under disinfectant', sceneIds: [] },
        { id: 'rm-cold', name: 'Cold Storage', x: 615, y: 190, light: 'blackout', exit: 'sealed', sensory: 'Sub-zero condensation; heavy bolt from outside', sceneIds: [] }
      ],
      edges: [
        { id: 'ed-1', from: 'rm-gate', to: 'rm-intake', kind: 'locked' },
        { id: 'ed-2', from: 'rm-intake', to: 'rm-office', kind: 'open' },
        { id: 'ed-3', from: 'rm-intake', to: 'rm-bay', kind: 'oneway' },
        { id: 'ed-4', from: 'rm-office', to: 'rm-bay', kind: 'sightline' },
        { id: 'ed-5', from: 'rm-bay', to: 'rm-cold', kind: 'locked' }
      ]
    };
  }

  function defaultLightDecay() {
    return [
      { id: 'p1', label: 'Opening', light: 8, exits: 4 },
      { id: 'p2', label: 'First Crack', light: 6, exits: 3 },
      { id: 'p3', label: 'Midpoint', light: 4, exits: 2 },
      { id: 'p4', label: 'Escalation', light: 2, exits: 1 },
      { id: 'p5', label: 'Climax', light: 1, exits: 0 }
    ];
  }

  function svgEl(tag, attrs, kids) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) Object.keys(attrs).forEach((k) => { if (attrs[k] != null) el.setAttribute(k, String(attrs[k])); });
    const list = Array.isArray(kids) ? kids : (kids != null ? [kids] : []);
    list.forEach((c) => { if (c != null) el.append(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }

  function lightMeta(id) { return LIGHTING.find((x) => x[0] === id) || LIGHTING[0]; }
  function edgeMeta(id) { return EDGE_TYPES.find((x) => x[0] === id) || EDGE_TYPES[0]; }

  function renderDecaySvg(phases) {
    const W = 680, H = 190, padL = 42, padR = 24, padT = 20, padB = 30;
    const iw = W - padL - padR, ih = H - padT - padB;
    const step = iw / Math.max(1, phases.length - 1);
    const kids = [];

    [0, 5, 10].forEach((v) => {
      const y = padT + ih - (v / 10) * ih;
      kids.push(svgEl('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: 'var(--rule)', 'stroke-dasharray': '3 4' }));
      kids.push(svgEl('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', fill: 'var(--muted)', 'font-size': 10 }, String(v)));
    });

    const ptsLight = phases.map((p, i) => (padL + i * step).toFixed(1) + ',' + (padT + ih - (p.light / 10) * ih).toFixed(1)).join(' ');
    const ptsExits = phases.map((p, i) => (padL + i * step).toFixed(1) + ',' + (padT + ih - ((p.exits * 2) / 10) * ih).toFixed(1)).join(' ');
    kids.push(svgEl('polyline', { points: ptsLight, fill: 'none', stroke: 'var(--ox)', 'stroke-width': 2.5 }));
    kids.push(svgEl('polyline', { points: ptsExits, fill: 'none', stroke: 'var(--bad)', 'stroke-width': 2.5, 'stroke-dasharray': '6 3' }));

    phases.forEach((p, i) => {
      const x = padL + i * step;
      const yL = padT + ih - (p.light / 10) * ih;
      const yE = padT + ih - ((p.exits * 2) / 10) * ih;
      kids.push(svgEl('circle', { cx: x, cy: yL, r: 4.5, fill: 'var(--ox)' }, [svgEl('title', null, p.label + ' · Light ' + p.light + '/10')]));
      kids.push(svgEl('circle', { cx: x, cy: yE, r: 4.5, fill: 'var(--bad)' }, [svgEl('title', null, p.label + ' · Exits ' + p.exits + '/5')]));
      kids.push(svgEl('text', { x, y: H - 8, 'text-anchor': 'middle', fill: 'var(--muted)', 'font-size': 11 }, p.label));
    });

    return h('div', { class: 'aof-svg-wrap' },
      svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'dread-svg', role: 'img', 'aria-label': 'Light and isolation decay curve across story phases' }, kids));
  }

  V.setting = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'setting'); if (!ctx) return;
    const R = repo(), F = AOF.Forge;
    const fg = F.get(R, pid, ctx.bid);
    const fp = fg.floorplan && Array.isArray(fg.floorplan.rooms) ? fg.floorplan : starterFloorplan();
    const decay = Array.isArray(fg.lightDecay) && fg.lightDecay.length ? fg.lightDecay : defaultLightDecay();
    const scenes = AOF.M ? AOF.M.ordered(R, pid) : [];

    if (!selRoom[pid] || !fp.rooms.some((r) => r.id === selRoom[pid])) {
      selRoom[pid] = fp.rooms[0] ? fp.rooms[0].id : null;
    }

    const persistFp = AOF.debounce(() => F.save(R, pid, ctx.bid, { floorplan: fp }), 300);
    const persistDecay = AOF.debounce(() => F.save(R, pid, ctx.bid, { lightDecay: decay }), 300);
    app().onLeave(() => { persistFp.flush(); persistDecay.flush(); });

    // Interactive SVG Floorplan Canvas (720x380)
    const W = 720, H = 380;
    const svgKids = [];
    // Blueprint subtle grid
    for (let gx = 40; gx < W; gx += 40) svgKids.push(svgEl('line', { x1: gx, y1: 0, x2: gx, y2: H, stroke: 'var(--rule)', 'stroke-opacity': '0.28' }));
    for (let gy = 40; gy < H; gy += 40) svgKids.push(svgEl('line', { x1: 0, y1: gy, x2: W, y2: gy, stroke: 'var(--rule)', 'stroke-opacity': '0.28' }));

    // Edges
    fp.edges.forEach((ed) => {
      const a = fp.rooms.find((r) => r.id === ed.from);
      const b = fp.rooms.find((r) => r.id === ed.to);
      if (!a || !b) return;
      const em = edgeMeta(ed.kind);
      svgKids.push(svgEl('line', {
        x1: a.x, y1: a.y, x2: b.x, y2: b.y,
        stroke: em[2], 'stroke-width': 2.6, 'stroke-dasharray': em[3] || null
      }));
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const glyph = ed.kind === 'locked' ? '🔒' : ed.kind === 'oneway' ? '➔' : ed.kind === 'sightline' ? '◉' : '·';
      svgKids.push(svgEl('circle', { cx: mx, cy: my, r: 10, fill: 'var(--panel)', stroke: em[2], 'stroke-width': 1.2 }));
      svgKids.push(svgEl('text', { x: mx, y: my + 4, 'text-anchor': 'middle', fill: 'var(--ink)', 'font-size': 10 }, glyph));
    });

    // Room Nodes
    const svgNode = svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'dread-svg map-svg', role: 'img', 'aria-label': 'Interactive horror setting floorplan' }, svgKids);

    let dragRoom = null;
    function svgPoint(ev) {
      const rect = svgNode.getBoundingClientRect ? svgNode.getBoundingClientRect() : { left: 0, top: 0, width: W, height: H };
      const sx = W / (rect.width || W), sy = H / (rect.height || H);
      return {
        x: Math.max(55, Math.min(W - 55, Math.round((ev.clientX - rect.left) * sx))),
        y: Math.max(35, Math.min(H - 35, Math.round((ev.clientY - rect.top) * sy)))
      };
    }

    fp.rooms.forEach((rm) => {
      const lm = lightMeta(rm.light);
      const isSel = rm.id === selRoom[pid];
      const g = svgEl('g', { style: 'cursor:grab' }, [
        svgEl('rect', {
          x: rm.x - 62, y: rm.y - 26, width: 124, height: 52, rx: 4,
          fill: 'var(--panel)',
          stroke: isSel ? 'var(--ox)' : (rm.exit === 'sealed' ? 'var(--bad)' : 'var(--rule)'),
          'stroke-width': isSel ? 3 : 1.6
        }),
        svgEl('circle', { cx: rm.x - 48, cy: rm.y - 12, r: 4.5, fill: lm[2] }),
        svgEl('text', { x: rm.x + 4, y: rm.y - 6, 'text-anchor': 'middle', fill: 'var(--ink)', 'font-size': 11.5, 'font-weight': 700 }, String(rm.name || 'Room').slice(0, 16)),
        svgEl('text', { x: rm.x, y: rm.y + 12, 'text-anchor': 'middle', fill: 'var(--muted)', 'font-size': 9.5 },
          String(rm.exit || 'open').toUpperCase() + ((rm.sceneIds && rm.sceneIds.length) ? ' · ' + rm.sceneIds.length + ' sc' : ''))
      ]);
      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        selRoom[pid] = rm.id;
        dragRoom = rm;
        if (svgNode.setPointerCapture && e.pointerId != null) { try { svgNode.setPointerCapture(e.pointerId); } catch (er) {} }
      });
      svgNode.append(g);
    });

    svgNode.addEventListener('pointermove', (e) => {
      if (!dragRoom) return;
      const pt = svgPoint(e);
      dragRoom.x = pt.x; dragRoom.y = pt.y;
      persistFp();
    });
    svgNode.addEventListener('pointerup', () => {
      if (dragRoom) {
        dragRoom = null;
        persistFp.flush();
        app().rerender();
      }
    });
    svgNode.addEventListener('click', async (e) => {
      if (e.target !== svgNode) return;
      const pt = svgPoint(e);
      const nr = { id: AOF.newId('rm'), name: 'Room ' + (fp.rooms.length + 1), x: pt.x, y: pt.y, light: 'dim', exit: 'open', sensory: '', sceneIds: [] };
      fp.rooms.push(nr);
      selRoom[pid] = nr.id;
      await F.save(R, pid, ctx.bid, { floorplan: fp });
      UI.toast('Added “' + nr.name + '” to the blueprint.');
      app().rerender();
    });

    // Selected Room Inspector
    const active = fp.rooms.find((r) => r.id === selRoom[pid]) || null;
    let inspector = h('div', { class: 'empty' }, 'Click any room on the floorplan to edit its lighting, containment, passages, and linked scenes.');
    if (active) {
      const nmInp = h('input', { type: 'text', value: active.name || '' });
      nmInp.addEventListener('input', () => { active.name = nmInp.value; persistFp(); });
      const lgSel = h('select', null, LIGHTING.map(([k, l]) => h('option', { value: k, selected: active.light === k }, l)));
      lgSel.addEventListener('change', async () => { active.light = lgSel.value; await F.save(R, pid, ctx.bid, { floorplan: fp }); app().rerender(); });
      const exSel = h('select', null, EXITS.map(([k, l]) => h('option', { value: k, selected: active.exit === k }, l)));
      exSel.addEventListener('change', async () => { active.exit = exSel.value; await F.save(R, pid, ctx.bid, { floorplan: fp }); app().rerender(); });
      const senTa = h('textarea', { rows: 2, placeholder: 'Smell, sound, lighting cue, or trap feature in this room…' }, active.sensory || '');
      senTa.addEventListener('input', () => { active.sensory = senTa.value; persistFp(); });

      // Add passage connection from active room to another room
      const others = fp.rooms.filter((r) => r.id !== active.id);
      const destSel = h('select', { style: 'width:auto;min-width:150px' }, others.map((r) => h('option', { value: r.id }, r.name)));
      const kindSel = h('select', { style: 'width:auto;min-width:150px' }, EDGE_TYPES.map(([k, l]) => h('option', { value: k }, l)));

      const roomEdges = fp.edges.filter((ed) => ed.from === active.id || ed.to === active.id);
      const roomName = (id) => ((fp.rooms.find((r) => r.id === id) || {}).name || 'Room');

      const nudge = async (dx, dy) => {
        active.x = Math.max(55, Math.min(W - 55, active.x + dx));
        active.y = Math.max(35, Math.min(H - 35, active.y + dy));
        await F.save(R, pid, ctx.bid, { floorplan: fp });
        app().rerender();
      };

      const sceneChips = scenes.length ? h('div', { class: 'chips' }, scenes.map((sc) => {
        const linked = (active.sceneIds || []).includes(sc.id);
        const cb = h('input', { type: 'checkbox', checked: linked });
        cb.addEventListener('change', async () => {
          active.sceneIds = active.sceneIds || [];
          if (cb.checked && !active.sceneIds.includes(sc.id)) active.sceneIds.push(sc.id);
          if (!cb.checked) active.sceneIds = active.sceneIds.filter((x) => x !== sc.id);
          await F.save(R, pid, ctx.bid, { floorplan: fp });
          app().rerender();
        });
        return h('label', { class: 'chip' }, cb, sc.title);
      })) : h('p', { class: 'hint' }, 'No Manuscript scenes yet.');

      inspector = h('section', { class: 'qcard' },
        h('div', { class: 'row wrap', style: 'justify-content:space-between;margin-bottom:8px' },
          h('h3', { style: 'margin:0' }, 'Room Inspector: ' + (active.name || 'Room')),
          h('div', { class: 'row wrap' },
            h('button', { type: 'button', style: 'min-height:34px;padding:3px 8px', title: 'Move left', onclick: () => nudge(-30, 0) }, '←'),
            h('button', { type: 'button', style: 'min-height:34px;padding:3px 8px', title: 'Move up', onclick: () => nudge(0, -25) }, '↑'),
            h('button', { type: 'button', style: 'min-height:34px;padding:3px 8px', title: 'Move down', onclick: () => nudge(0, 25) }, '↓'),
            h('button', { type: 'button', style: 'min-height:34px;padding:3px 8px', title: 'Move right', onclick: () => nudge(30, 0) }, '→'),
            h('button', { type: 'button', class: 'danger', style: 'min-height:34px;padding:3px 10px', onclick: async () => {
              fp.rooms = fp.rooms.filter((r) => r.id !== active.id);
              fp.edges = fp.edges.filter((ed) => ed.from !== active.id && ed.to !== active.id);
              selRoom[pid] = fp.rooms[0] ? fp.rooms[0].id : null;
              await F.save(R, pid, ctx.bid, { floorplan: fp });
              app().rerender();
            } }, 'Delete Room'))),
        h('div', { class: 'compare' },
          h('div', { class: 'field' }, h('label', null, 'Room / Zone Name'), nmInp),
          h('div', { class: 'field' }, h('label', null, 'Lighting Condition'), lgSel),
          h('div', { class: 'field' }, h('label', null, 'Containment / Exit State'), exSel)),
        h('div', { class: 'field' }, h('label', null, 'Sensory Anchors & Spatial Traps'), senTa),
        others.length ? h('div', { class: 'field' },
          h('label', null, 'Connect Passage / Sightline'),
          h('div', { class: 'row wrap' },
            destSel, kindSel,
            h('button', { type: 'button', onclick: async () => {
              fp.edges.push({ id: AOF.newId('ed'), from: active.id, to: destSel.value, kind: kindSel.value });
              await F.save(R, pid, ctx.bid, { floorplan: fp });
              app().rerender();
            } }, '+ Connect'))) : null,
        roomEdges.length ? h('ul', { class: 'hist' }, roomEdges.map((ed) => h('li', null,
          h('strong', null, edgeMeta(ed.kind)[1]), ': ', roomName(ed.from), ' ↔ ', roomName(ed.to), ' ',
          h('button', { type: 'button', class: 'link', style: 'min-height:24px;padding:0 6px', onclick: async () => {
            fp.edges = fp.edges.filter((x) => x.id !== ed.id);
            await F.save(R, pid, ctx.bid, { floorplan: fp });
            app().rerender();
          } }, 'remove')))) : null,
        h('div', { class: 'field', style: 'margin-top:10px' }, h('label', null, 'Manuscript Scenes Set in This Room'), sceneChips));
    }

    // Spatial Claustrophobia Telemetry
    const sealedCount = fp.rooms.filter((r) => r.exit === 'sealed').length;
    const lockedEdges = fp.edges.filter((e) => e.kind === 'locked' || e.kind === 'oneway').length;
    const darkRooms = fp.rooms.filter((r) => r.light === 'blackout' || r.light === 'flickering').length;

    // Light & Isolation Decay Controls
    const decaySliders = h('div', { class: 'cards' }, decay.map((ph) => {
      const lVal = h('span', { class: 'badge b-canon' }, 'Light ' + ph.light + '/10');
      const eVal = h('span', { class: 'badge b-unresolved' }, 'Exits ' + ph.exits + '/5');
      const lSl = h('input', { type: 'range', min: 0, max: 10, step: 1, value: ph.light, style: 'width:100%' });
      const eSl = h('input', { type: 'range', min: 0, max: 5, step: 1, value: ph.exits, style: 'width:100%' });
      lSl.addEventListener('input', () => { ph.light = Number(lSl.value); lVal.textContent = 'Light ' + ph.light + '/10'; persistDecay(); });
      lSl.addEventListener('change', () => app().rerender());
      eSl.addEventListener('input', () => { ph.exits = Number(eSl.value); eVal.textContent = 'Exits ' + ph.exits + '/5'; persistDecay(); });
      eSl.addEventListener('change', () => app().rerender());
      return h('article', { class: 'card' },
        h('strong', null, ph.label),
        h('div', { class: 'row', style: 'justify-content:space-between' }, lVal, eVal),
        h('label', { class: 'hint' }, 'Available Light', lSl),
        h('label', { class: 'hint' }, 'Viable Exits', eSl));
    }));

    const tightens = decay[0].light > decay[decay.length - 1].light && decay[0].exits > decay[decay.length - 1].exits;

    UI.put(main,
      h('p', { class: 'specimen' }, 'Version 4.0 · Visual Setting & Claustrophobia Architect'),
      h('p', { class: 'lede' }, 'Sketch your story’s physical cage—click empty grid space to add rooms, drag rooms to arrange corridors, lock chokepoints, and pin Manuscript scenes directly to each space.'),
      h('section', { class: 'forge-dash' },
        h('div', { class: 'row wrap', style: 'justify-content:space-between' },
          h('div', null,
            h('strong', null, fp.rooms.length + ' Rooms · ' + sealedCount + ' Sealed Zones · ' + lockedEdges + ' Locked/One-Way Chokepoints · ' + darkRooms + ' Flickering/Blackout Spaces'),
            h('div', { class: 'hint' }, lockedEdges === 0 ? 'Tip: add at least one Locked Gate or One-Way Chute so escape routes visibly fail.' : 'Claustrophobia architecture active—click any room to inspect or drag to reposition.')),
          h('div', { class: 'row wrap' },
            h('button', { type: 'button', onclick: async () => {
              const nr = { id: AOF.newId('rm'), name: 'Zone ' + (fp.rooms.length + 1), x: 140 + ((fp.rooms.length * 85) % 480), y: 110 + ((fp.rooms.length * 60) % 190), light: 'dim', exit: 'open', sensory: '', sceneIds: [] };
              fp.rooms.push(nr); selRoom[pid] = nr.id;
              await F.save(R, pid, ctx.bid, { floorplan: fp });
              app().rerender();
            } }, '+ Add Room'),
            h('button', { type: 'button', onclick: async () => {
              const st = starterFloorplan();
              selRoom[pid] = st.rooms[0].id;
              await F.save(R, pid, ctx.bid, { floorplan: st });
              UI.toast('Loaded Institutional Facility Starter Floorplan.');
              app().rerender();
            } }, 'Load Facility Starter Blueprint')))),
      h('div', { class: 'aof-svg-wrap' }, svgNode),
      h('div', { class: 'row wrap', style: 'margin:6px 0 16px' },
        EDGE_TYPES.map(([, l, col]) => h('span', { class: 'hint' }, h('span', { style: 'display:inline-block;width:14px;height:3px;vertical-align:middle;margin-right:5px;background:' + col }), l))),
      inspector,
      h('h2', { style: 'margin-top:28px' }, 'II. Light & Isolation Decay Curve'),
      h('div', { class: 'banner ' + (tightens ? 'ok' : '') },
        tightens ? 'The physical cage tightens cleanly: Light drops (' + decay[0].light + ' → ' + decay[decay.length - 1].light + ') and viable exits seal (' + decay[0].exits + ' → ' + decay[decay.length - 1].exits + ').'
          : 'Consider lowering Available Light or Viable Exits toward the Climax so the environment actively closes in.'),
      renderDecaySvg(decay),
      h('div', { class: 'row wrap', style: 'margin:6px 0 14px' },
        h('span', { class: 'hint' }, h('span', { style: 'display:inline-block;width:14px;height:3px;vertical-align:middle;margin-right:5px;background:var(--ox)' }), 'Available Light (0–10)'),
        h('span', { class: 'hint' }, h('span', { style: 'display:inline-block;width:14px;height:3px;vertical-align:middle;margin-right:5px;background:var(--bad)' }), 'Viable Exits (0–5, scaled)')),
      decaySliders);
  };
})(typeof window !== 'undefined' ? window : globalThis);
