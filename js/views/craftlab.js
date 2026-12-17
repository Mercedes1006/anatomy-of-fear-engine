/* Version 4.0 Phase 1 UI: The Craft Lab (V.craftlab).
   Houses three deep horror craft engines in one unified Midnight Reliquary workbench:
   I. Threat Autopsy Lab + "Too Much Light" Over-Exposure Meter
   II. Motif & Symbolism Echo Tracker (SVG Frequency & Evolution Matrix)
   III. Dialogue & Subtext Dissector (Voice Distinctiveness + On-the-Nose X-Ray) */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;

  const uiState = {}; // pid -> { tab: 'threat'|'motifs'|'dialogue', sceneId, dialText }

  function svgEl(tag, attrs, kids) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) Object.keys(attrs).forEach((k) => { if (attrs[k] != null) el.setAttribute(k, String(attrs[k])); });
    const list = Array.isArray(kids) ? kids : (kids != null ? [kids] : []);
    list.forEach((c) => { if (c != null) el.append(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }

  function motifMatrixSvg(scan) {
    const scs = scan.scenes;
    const rows = scan.rows;
    if (!scs.length || !rows.length) return null;
    const labelW = 148, colW = Math.max(46, Math.min(78, Math.floor(520 / scs.length))), rowH = 38, padT = 32;
    const W = labelW + scs.length * colW + 20;
    const H = padT + rows.length * rowH + 14;
    const kids = [];

    // Column headers (Scene 1..N)
    scs.forEach((s, ci) => {
      const cx = labelW + ci * colW + colW / 2;
      kids.push(svgEl('text', { x: cx, y: 18, 'text-anchor': 'middle', fill: 'var(--muted)', 'font-size': 10 }, 'S' + (ci + 1)));
    });

    rows.forEach((r, ri) => {
      const y = padT + ri * rowH;
      kids.push(svgEl('line', { x1: 0, y1: y, x2: W, y2: y, stroke: 'var(--rule)', 'stroke-opacity': '0.5' }));
      kids.push(svgEl('text', { x: 6, y: y + 23, fill: 'var(--ink)', 'font-size': 12, 'font-weight': 600 }, String(r.motif.term || 'Motif').slice(0, 20)));
      r.counts.forEach((cnt, ci) => {
        const cx = labelW + ci * colW + colW / 2;
        const cy = y + rowH / 2;
        if (cnt > 0) {
          const rad = Math.min(14, 6 + cnt * 2.2);
          const col = cnt >= 4 ? 'var(--bad)' : cnt >= 2 ? 'var(--ox)' : 'var(--ok)';
          kids.push(svgEl('circle', { cx, cy, r: rad.toFixed(1), fill: col, opacity: '0.82' }, [
            svgEl('title', null, r.motif.term + ' in “' + scs[ci].title + '”: ' + cnt + ' mention(s)')
          ]));
          kids.push(svgEl('text', { x: cx, y: cy + 4, 'text-anchor': 'middle', fill: 'var(--ox-ink)', 'font-size': 10, 'font-weight': 700 }, String(cnt)));
        } else {
          kids.push(svgEl('circle', { cx, cy, r: 3, fill: 'var(--rule)', opacity: '0.6' }));
        }
      });
    });

    return h('div', { class: 'aof-svg-wrap' },
      svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'dread-svg', role: 'img', 'aria-label': 'Motif frequency matrix across manuscript scenes' }, kids));
  }

  function renderThreatTab(pid, ctx, R, CL, scenes) {
    const data = CL.get(R, pid, ctx.bid);
    const th = data.threat;
    const meterHost = h('div');

    const save = AOF.debounce(async () => {
      await CL.saveThreat(R, pid, ctx.bid, th);
      drawMeter();
    }, 350);
    app().onLeave(() => save.flush());

    function drawMeter() {
      const ev = CL.evaluateExposure(th, scenes);
      UI.put(meterHost,
        h('section', { class: 'forge-dash' },
          h('div', { class: 'row wrap', style: 'justify-content:space-between' },
            h('div', null,
              h('h2', { style: 'margin:0' }, '“Too Much Light” Over-Exposure Meter: ' + ev.score + '%'),
              h('span', { class: 'badge ' + (ev.zone.cls === 'bad' ? 'b-unresolved' : 'b-canon') }, ev.zone.label)),
            h('div', { class: 'row wrap' },
              h('button', { type: 'button', onclick: async () => {
                await CL.saveThreat(R, pid, ctx.bid, CL.tenderThreatPreset());
                UI.toast('Loaded Institutional Horror Threat Autopsy preset!');
                app().rerender();
              } }, 'Load Institutional Preset'),
              h('button', { type: 'button', class: 'primary', onclick: () => {
                UI.copyBox('Threat Autopsy Stress-Test Prompt', 'Paste into Claude/ChatGPT/Gemini (or click Run Live if BYOK/Ollama is configured).', CL.threatPrompt(R, pid, ctx.bid, th));
              } }, 'Copy Threat AI Prompt'))),
          h('div', { class: 'rbar', style: 'height:9px;margin:10px 0' },
            h('span', { style: 'width:' + ev.score + '%;background:' + (ev.score > 65 ? 'var(--bad)' : ev.score > 35 ? 'var(--warn)' : 'var(--ok)') })),
          h('ul', { class: 'hist' }, ev.notes.map((n) => h('li', null, n)))));
    }

    const field = (label, key, multiline, ph) => {
      const el = multiline
        ? h('textarea', { rows: 3, placeholder: ph || '' }, th[key] || '')
        : h('input', { type: 'text', value: th[key] || '', placeholder: ph || '' });
      el.addEventListener('input', () => { th[key] = el.value; save(); });
      return h('div', { class: 'field' }, h('label', null, label), el);
    };

    const catSel = h('select', null, CL.THREAT_CATEGORIES.map(([k, l]) => h('option', { value: k, selected: th.category === k }, l)));
    catSel.addEventListener('change', () => { th.category = catSel.value; save(); });

    const revSel = h('select', null, CL.REVEAL_PHASES.map(([k, l]) => h('option', { value: k, selected: th.revealPhase === k }, l)));
    revSel.addEventListener('change', () => { th.revealPhase = revSel.value; save(); drawMeter(); });

    const depVal = h('span', { class: 'badge' }, th.explanationDepth + '/5');
    const depSl = h('input', { type: 'range', min: 1, max: 5, step: 1, value: th.explanationDepth, style: 'width:100%' });
    depSl.addEventListener('input', () => { th.explanationDepth = Number(depSl.value); depVal.textContent = th.explanationDepth + '/5'; save(); drawMeter(); });

    drawMeter();

    return h('div', null,
      meterHost,
      h('div', { class: 'split' },
        h('div', null,
          field('True Name of the Threat / System', 'name', false, 'e.g., The Reclassification Charter, The Hollow Choir…'),
          field('Polite Surface Euphemism / Mask', 'euphemism', false, 'What ordinary people or officials call it'),
          h('div', { class: 'field' }, h('label', null, 'Threat Taxonomy'), catSel),
          field('Sensory Tells (Before Anyone Sees It)', 'sensoryTells', true, 'Smell, low hum, temperature drop, or sound that announces its proximity…'),
          field('Inescapable Rules & Hidden Costs', 'rulesAndCosts', true, 'What feeds it, what triggers it, and what breaking a rule costs…')),
        h('aside', { class: 'side' },
          h('div', { class: 'field' }, h('label', null, 'When Is It Shown in Full Light?'), revSel),
          h('div', { class: 'field' },
            h('div', { class: 'row', style: 'justify-content:space-between' }, h('label', { style: 'margin:0' }, 'Explanation Depth (1 = Mystery, 5 = Lore Dump)'), depVal),
            depSl),
          field('The False Defeat (Act II Trap)', 'falseDefeat', true, 'How the protagonist thinks they stopped it—and why that makes it worse…'),
          field('What It Cannot Tolerate', 'cannotTolerate', true, 'The quiet human truth, flaw, or ritual that threatens the threat…'))));
  }

  function renderMotifsTab(pid, ctx, R, CL, scenes) {
    const data = CL.get(R, pid, ctx.bid);
    const motifs = data.motifs;
    const scan = CL.scanMotifs(motifs, scenes);

    const persist = AOF.debounce(() => CL.saveMotifs(R, pid, ctx.bid, motifs), 400);
    app().onLeave(() => persist.flush());

    const cards = scan.rows.map((row, idx) => {
      const m = row.motif;
      const termInp = h('input', { type: 'text', value: m.term || '', placeholder: 'Motif name (e.g., Brass Bell)' });
      const aliasInp = h('input', { type: 'text', value: m.aliases || '', placeholder: 'Comma-separated words to track in Manuscript…' });
      const openInp = h('input', { type: 'text', value: m.openMeaning || '', placeholder: 'Opening meaning (innocent/ordinary)' });
      const midInp = h('input', { type: 'text', value: m.midCorruption || '', placeholder: 'Midpoint corruption (uncanny)' });
      const finInp = h('input', { type: 'text', value: m.finalHorror || '', placeholder: 'Climax horror meaning (inescapable)' });

      termInp.addEventListener('input', () => { m.term = termInp.value; persist(); });
      aliasInp.addEventListener('input', () => { m.aliases = aliasInp.value; persist(); });
      openInp.addEventListener('input', () => { m.openMeaning = openInp.value; persist(); });
      midInp.addEventListener('input', () => { m.midCorruption = midInp.value; persist(); });
      finInp.addEventListener('input', () => { m.finalHorror = finInp.value; persist(); });

      const badgeCls = row.health === 'ghost' || row.health === 'heavy' ? 'b-unresolved' : row.health === 'healthy' ? 'b-canon' : '';
      return h('article', { class: 'qcard' },
        h('div', { class: 'row wrap', style: 'justify-content:space-between;margin-bottom:8px' },
          h('div', { class: 'row wrap' },
            h('strong', null, m.term || 'Unnamed Motif'),
            h('span', { class: 'badge ' + badgeCls }, row.total + ' mention' + (row.total === 1 ? '' : 's') + ' · ' + row.health.toUpperCase())),
          h('button', { type: 'button', class: 'danger', style: 'min-height:34px;padding:3px 10px', onclick: async () => {
            motifs.splice(idx, 1);
            await CL.saveMotifs(R, pid, ctx.bid, motifs);
            app().rerender();
          } }, 'Remove')),
        h('p', { class: 'hint' }, row.note),
        h('div', { class: 'compare' },
          h('div', { class: 'field' }, h('label', null, 'Motif Name'), termInp),
          h('div', { class: 'field' }, h('label', null, 'Tracked Keywords (comma-separated)'), aliasInp)),
        h('div', { class: 'compare' },
          h('div', { class: 'field' }, h('label', null, 'Act I · Ordinary Meaning'), openInp),
          h('div', { class: 'field' }, h('label', null, 'Act II · Corruption'), midInp),
          h('div', { class: 'field' }, h('label', null, 'Act III · Final Horror'), finInp)));
    });

    return h('div', null,
      h('div', { class: 'row wrap', style: 'justify-content:space-between;margin-bottom:12px' },
        h('p', { class: 'hint', style: 'margin:0' }, 'Tracks every motif and its keywords across all ' + scenes.length + ' Manuscript scene(s), flagging Ghost Motifs that vanish mid-draft.'),
        h('div', { class: 'row wrap' },
          h('button', { type: 'button', class: 'primary', onclick: async () => {
            motifs.push({ id: AOF.newId('mtf'), term: 'New Motif', aliases: '', openMeaning: '', midCorruption: '', finalHorror: '' });
            await CL.saveMotifs(R, pid, ctx.bid, motifs);
            app().rerender();
          } }, '+ Add Motif'),
          h('button', { type: 'button', onclick: () => app().rerender() }, 'Re-Scan Manuscript'))),
      scenes.length ? motifMatrixSvg(scan) : h('div', { class: 'banner' }, 'Create or seed Manuscript scenes to see the SVG Motif Echo Heatmap populate across chapters.'),
      cards);
  }

  function renderDialogueTab(pid, ctx, R, CL, scenes, st) {
    const chars = AOF.Story ? AOF.Story.inBranch(R, 'characters', pid, ctx.bid) : [];
    const castNames = chars.map((c) => c.name);
    const scSel = h('select', { 'aria-label': 'Choose scene to dissect', style: 'width:auto;min-width:220px' },
      [h('option', { value: '' }, '— Scratchpad / Sample Dialogue —')].concat(
        scenes.map((s) => h('option', { value: s.id, selected: st.sceneId === s.id }, s.title + ' (' + (s.wordCount || 0) + ' w)'))
      ));
    const ta = h('textarea', { rows: 6, placeholder: 'Pick a Manuscript scene above, paste a dialogue exchange in “quotes”, or load the sample exchange…' }, st.dialText || '');
    const out = h('div');

    function draw() {
      st.dialText = ta.value;
      const rep = CL.analyzeDialogue(ta.value, castNames);
      if (!rep.lines.length) {
        UI.put(out, h('div', { class: 'empty', style: 'margin-top:14px' },
          h('p', null, 'No quoted dialogue lines detected yet. Wrap spoken lines in “...” or "..." quotes, or load a sample scene.'),
          h('button', { type: 'button', class: 'primary', onclick: () => { ta.value = CL.SAMPLE_DIALOGUE; st.sceneId = ''; scSel.value = ''; draw(); } }, 'Load Sample Horror Dialogue')));
        return;
      }

      UI.put(out,
        h('section', { class: 'forge-dash', style: 'margin-top:14px' },
          h('h2', { style: 'margin:0 0 6px' }, rep.lines.length + ' Spoken Line' + (rep.lines.length === 1 ? '' : 's') + ' · ' + rep.voices.length + ' Voice' + (rep.voices.length === 1 ? '' : 's') + ' · ' + rep.totalFlags + ' On-the-Nose Flag' + (rep.totalFlags === 1 ? '' : 's')),
          rep.voiceWarning ? h('div', { class: 'banner' }, h('strong', null, 'Voice Overlap Warning: '), rep.voiceWarning) : h('p', { class: 'hint', style: 'margin:0' }, 'Spoken cadences show healthy separation across speakers.')),
        h('h3', null, 'Voice Distinctiveness Profile'),
        h('div', { class: 'table-scroll' },
          h('table', { class: 'ledger' },
            h('thead', null, h('tr', null, h('th', null, 'Speaker'), h('th', null, 'Lines'), h('th', null, 'Avg Words'), h('th', null, 'Questions'), h('th', null, 'Polite / Hedge Rate'), h('th', null, 'Interruptions'), h('th', null, 'On-the-Nose'))),
            h('tbody', null, rep.voices.map((v) => h('tr', null,
              h('td', null, h('strong', null, v.speaker)),
              h('td', null, String(v.lines)),
              h('td', null, v.avgWords + 'w'),
              h('td', null, v.questionPct + '%'),
              h('td', null, String(v.hedgeRate)),
              h('td', null, String(v.interrupted)),
              h('td', null, v.flags ? h('span', { class: 'badge b-unresolved' }, String(v.flags)) : h('span', { class: 'badge b-canon' }, '0'))))))),
        h('h3', { style: 'margin-top:20px' }, 'Line-by-Line Subtext Dissection'),
        rep.lines.map((l) => h('div', { class: 'fact' + (l.flags.length ? '' : ' s-canon'), style: 'margin-bottom:10px' + (l.flags.length ? ';border-left:4px solid var(--bad)' : '') },
          h('div', { class: 'row wrap', style: 'justify-content:space-between' },
            h('strong', null, '#' + l.index + ' · ' + l.speaker),
            h('span', { class: 'hint' }, l.words + ' words' + (l.isQuestion ? ' · Question' : '') + (l.isInterrupted ? ' · Cut-off/Pause' : '') + (l.hedges ? ' · ' + l.hedges + ' hedge(s)' : ''))),
          h('blockquote', { class: 'q', style: 'margin:6px 0' }, '“' + l.text + '”'),
          l.flags.length
            ? l.flags.map((f) => h('p', { class: 'hint', style: 'color:var(--bad);margin:4px 0 0' }, '⚠ ' + f))
            : h('p', { class: 'hint', style: 'color:var(--ok);margin:4px 0 0' }, '✓ Clean subtext—no obvious on-the-nose emotion announcement or exposition dump.'))));
    }

    scSel.addEventListener('change', () => {
      st.sceneId = scSel.value;
      const sc = st.sceneId ? R.get('scenes', st.sceneId) : null;
      if (sc) ta.value = sc.text || '';
      draw();
    });
    ta.addEventListener('input', AOF.debounce(draw, 250));
    draw();

    return h('div', null,
      h('div', { class: 'row wrap', style: 'margin-bottom:10px' },
        scSel,
        h('button', { type: 'button', onclick: () => { ta.value = CL.SAMPLE_DIALOGUE; st.sceneId = ''; scSel.value = ''; draw(); } }, 'Load Sample Horror Dialogue')),
      ta,
      out);
  }

  V.craftlab = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'craftlab'); if (!ctx) return;
    const R = repo();
    const CL = AOF.CraftLab;
    const scenes = AOF.M ? AOF.M.ordered(R, pid) : [];
    const st = uiState[pid] = uiState[pid] || { tab: 'threat', sceneId: scenes[0] ? scenes[0].id : '', dialText: scenes[0] ? (scenes[0].text || '') : '' };

    const nav = h('div', { class: 'row wrap', style: 'margin-bottom:16px' },
      [['threat', 'I. Threat Autopsy & Exposure'], ['motifs', 'II. Motif Echo Tracker'], ['dialogue', 'III. Dialogue & Subtext']].map(([k, lbl]) =>
        h('button', { type: 'button', class: st.tab === k ? 'primary' : '', onclick: () => { st.tab = k; app().rerender(); } }, lbl)));

    const body = st.tab === 'threat' ? renderThreatTab(pid, ctx, R, CL, scenes)
      : st.tab === 'motifs' ? renderMotifsTab(pid, ctx, R, CL, scenes)
      : renderDialogueTab(pid, ctx, R, CL, scenes, st);

    UI.put(main,
      h('p', { class: 'specimen' }, 'Version 4.0 · Deep Horror Craft Engines'),
      h('p', { class: 'lede' }, 'Autopsy your central threat without over-exposing it, track symbolic motifs across every chapter, and dissect dialogue voice & subtext—100% offline.'),
      nav,
      body);
  };
})(typeof window !== 'undefined' ? window : globalThis);
