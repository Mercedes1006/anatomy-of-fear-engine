/* Version 3.0 Phase 1 UI: The Narrative Microscope (V.microscope).
   Visualizes sentence rhythm heartbeat SVG, 5-sense density radar, interactive X-Ray prose highlighting,
   Canon & Epistemic leak diagnostics, and 1-click handoff to the Prose Mutation Chamber. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;

  const state = {}; // pid -> { sceneId, text, layers }

  function svgEl(tag, attrs, kids) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) Object.keys(attrs).forEach((k) => { if (attrs[k] != null) el.setAttribute(k, String(attrs[k])); });
    const list = Array.isArray(kids) ? kids : (kids != null ? [kids] : []);
    list.forEach((c) => { if (c != null) el.append(typeof c === 'string' ? document.createTextNode(c) : c); });
    return el;
  }

  // Interactive Sentence Rhythm & Breath Heartbeat SVG
  function rhythmSvg(sentences, onSelect) {
    const W = 680, H = 175, padL = 34, padR = 16, padT = 18, padB = 26;
    const innerW = W - padL - padR, innerH = H - padT - padB;
    const list = sentences.slice(0, 48);
    const maxW = Math.max(24, ...list.map((s) => s.words));
    const step = innerW / Math.max(1, list.length);
    const barW = Math.max(5, Math.min(22, step * 0.72));

    const colorFor = (tag) => tag === 'shock' ? 'var(--bad)'
      : tag === 'monotony' ? 'var(--warn)'
      : tag === 'long' ? 'var(--ox)'
      : tag === 'short' ? 'var(--ok)'
      : 'color-mix(in srgb, var(--ink) 52%, var(--ox))';

    const kids = [];
    // Reference grid lines (6w shock, 15w mid, 25w long)
    [6, 15, 25].forEach((ref) => {
      if (ref > maxW) return;
      const y = padT + innerH - (ref / maxW) * innerH;
      kids.push(svgEl('line', { x1: padL, y1: y, x2: W - padR, y2: y, stroke: 'var(--rule)', 'stroke-dasharray': '3 4', 'stroke-width': 1 }));
      kids.push(svgEl('text', { x: padL - 6, y: y + 3, 'text-anchor': 'end', fill: 'var(--muted)', 'font-size': 10 }, String(ref) + 'w'));
    });

    // Breath connecting waveform polyline
    if (list.length > 1) {
      const pts = list.map((s, i) => {
        const x = padL + i * step + step / 2;
        const y = padT + innerH - (s.words / maxW) * innerH;
        return x.toFixed(1) + ',' + y.toFixed(1);
      }).join(' ');
      kids.push(svgEl('polyline', { points: pts, fill: 'none', stroke: 'var(--ox)', 'stroke-opacity': '0.38', 'stroke-width': 1.5 }));
    }

    // Sentence bars
    list.forEach((s, i) => {
      const x = padL + i * step + (step - barW) / 2;
      const bh = Math.max(4, (s.words / maxW) * innerH);
      const y = padT + innerH - bh;
      const r = svgEl('rect', {
        x: x.toFixed(1), y: y.toFixed(1), width: barW.toFixed(1), height: bh.toFixed(1), rx: 2,
        fill: colorFor(s.tag), opacity: '0.88', style: 'cursor:pointer'
      }, [svgEl('title', null, 'Sentence ' + (i + 1) + ' (' + s.words + ' words · ' + s.tag + '): ' + s.text.slice(0, 90))]);
      r.addEventListener('click', () => onSelect && onSelect(s, i));
      kids.push(r);
      if (i % Math.max(1, Math.ceil(list.length / 10)) === 0 || i === list.length - 1) {
        kids.push(svgEl('text', { x: (x + barW / 2).toFixed(1), y: H - 8, 'text-anchor': 'middle', fill: 'var(--muted)', 'font-size': 10 }, '#' + (i + 1)));
      }
    });

    return h('div', { class: 'aof-svg-wrap' },
      svgEl('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'dread-svg', role: 'img', 'aria-label': 'Sentence rhythm heartbeat chart' }, kids));
  }

  // Public helper for other screens (like Manuscript) to open Microscope pre-loaded with a scene
  V.microscopeOpen = function (pid, sceneId, text) {
    state[pid] = Object.assign({ layers: { cliche: true, filter: true, tell: true, weak: true, passive: true, echo: true } }, state[pid] || {}, { sceneId: sceneId || '', text: text != null ? text : '' });
    location.hash = '#microscope-' + pid;
  };

  V.microscope = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'microscope'); if (!ctx) return;
    const R = repo();
    const scenes = AOF.M ? AOF.M.ordered(R, pid) : [];
    const st = state[pid] = state[pid] || {
      sceneId: scenes[0] ? scenes[0].id : '',
      text: scenes[0] ? (scenes[0].text || '') : '',
      layers: { cliche: true, filter: true, tell: true, weak: true, passive: true, echo: true }
    };
    if (st.layers && st.layers.cliche == null) st.layers.cliche = true;
    if (st.sceneId && !st.text) {
      const found = R.get('scenes', st.sceneId);
      if (found && found.text) st.text = found.text;
    }

    const sceneSel = h('select', { 'aria-label': 'Inspect scene from manuscript', style: 'width:auto;min-width:220px' },
      [h('option', { value: '' }, '— Scratchpad / Pasted Passage —')].concat(
        scenes.map((s) => h('option', { value: s.id, selected: st.sceneId === s.id }, s.title + ' (' + (s.wordCount || 0) + ' w)'))
      )
    );
    const ta = h('textarea', { rows: 7, placeholder: 'Choose a Manuscript scene above, paste a horror passage here, or click “Load Sample Horror Passage” to see the Microscope in action…' }, st.text || '');
    const resultsHost = h('div');
    const tipBar = h('div', { class: 'banner', style: 'display:none;margin-top:10px' });

    function showTip(title, detail) {
      tipBar.style.display = 'block';
      UI.put(tipBar, h('strong', null, title + ': '), detail);
    }

    function renderAnalysis() {
      const text = ta.value;
      st.text = text;
      const rep = AOF.Microscope.analyze(text, { repo: R, pid, bid: ctx.bid, scene: st.sceneId ? R.get('scenes', st.sceneId) : null });

      if (!rep.wordCount) {
        UI.put(resultsHost, h('div', { class: 'empty', style: 'margin-top:14px' },
          h('p', null, 'No prose loaded yet. Pick a scene from your Manuscript, paste a paragraph above, or load a horror sample to inspect rhythm, sensory density, clichés, echoes, and Canon leaks.'),
          h('button', { type: 'button', class: 'primary', onclick: () => { ta.value = AOF.Microscope.SAMPLE_PASSAGE; st.sceneId = ''; sceneSel.value = ''; renderAnalysis(); } }, 'Load Sample Horror Passage')));
        return;
      }

      // Layer filter checkboxes (6 layers including Clichés)
      const layerMeta = [
        ['cliche', 'Clichés / Purple (' + (rep.hits.cliche || []).length + ')', 'xr-cliche'],
        ['filter', 'Filter Verbs (' + rep.hits.filter.length + ')', 'xr-filter'],
        ['tell', 'Emotion Tells (' + rep.hits.tell.length + ')', 'xr-tell'],
        ['weak', 'Weak Intensifiers (' + rep.hits.weak.length + ')', 'xr-weak'],
        ['passive', 'Passive Drag (' + rep.hits.passive.length + ')', 'xr-passive'],
        ['echo', 'Word Echoes (' + rep.hits.echo.length + ')', 'xr-echo']
      ];
      const layerBar = h('div', { class: 'chips' }, layerMeta.map(([k, lbl, cls]) => {
        const cb = h('input', { type: 'checkbox', checked: !!st.layers[k] });
        cb.addEventListener('change', () => { st.layers[k] = cb.checked; renderAnalysis(); });
        return h('label', { class: 'chip' }, cb, h('span', { class: 'xr-dot ' + cls }), lbl);
      }));

      // Annotated X-Ray Prose
      const segs = AOF.Microscope.buildSegments(text, rep.hits.all, st.layers);
      const xrayBox = h('div', { class: 'xray-prose' });
      segs.forEach((sg) => {
        if (sg.type === 'text') xrayBox.append(sg.text);
        else {
          const mk = h('mark', { class: 'xr-' + sg.kind, tabindex: 0, title: sg.tip }, sg.text);
          mk.addEventListener('click', () => showTip(sg.kind.toUpperCase() + ' · “' + sg.text + '”', sg.tip));
          xrayBox.append(mk);
        }
      });

      // Sentence selection detail
      const sentInfo = h('p', { class: 'hint' }, 'Click any bar on the heartbeat chart to inspect that sentence’s exact wording and pacing tag.');

      // 5-Sense Density Bars
      const maxSense = Math.max(3, ...Object.values(rep.senses.counts));
      const senseRows = Object.keys(rep.senses.meta).map((k) => {
        const cnt = rep.senses.counts[k];
        const pct = Math.min(100, Math.round((cnt / maxSense) * 100));
        const words = rep.senses.matches[k];
        return h('div', { class: 'sense-row' },
          h('div', { class: 'row', style: 'justify-content:space-between' },
            h('strong', null, rep.senses.meta[k].label),
            h('span', { class: 'hint' }, cnt ? cnt + ' cue' + (cnt === 1 ? '' : 's') + (words.length ? ' (' + words.join(', ') + ')' : '') : 'Starved — 0 cues')),
          h('div', { class: 'rbar' }, h('span', { style: 'width:' + pct + '%;background:' + (cnt ? 'var(--ox)' : 'var(--bad)') })));
      });

      const wk = rep.weakestParagraph;

      UI.put(resultsHost,
        // 1. Score Card + Top Surgical Fixes
        h('section', { class: 'forge-dash', style: 'margin-top:16px' },
          h('div', { class: 'row wrap', style: 'justify-content:space-between' },
            h('div', null,
              h('h2', { style: 'margin:0' }, 'Horror Prose Tension Score: ' + rep.scores.overall + '%'),
              h('p', { class: 'hint', style: 'margin:4px 0 0' },
                rep.wordCount + ' words · ' + rep.sentenceCount + ' sentences · avg ' + rep.rhythm.avgLen + 'w (±' + rep.rhythm.rhythmStd + 'w) · ' + rep.rhythm.shockCuts + ' shock cut(s) · ' + (rep.dialoguePct || 0) + '% dialogue')),
            h('div', { class: 'row wrap' },
              wk ? h('button', { type: 'button', onclick: () => {
                if (V.mutateOpen) V.mutateOpen(pid, '', wk.text, wk.recommendedLens);
                else location.hash = '#mutate-' + pid;
              } }, 'Mutate Weakest ¶' + wk.index + ' (' + wk.score + '%) →') : null,
              h('button', { type: 'button', class: 'primary', onclick: () => {
                if (V.mutateOpen) V.mutateOpen(pid, st.sceneId, text);
                else location.hash = '#mutate-' + pid;
              } }, 'Send Full Passage to Mutation Chamber →'))),
          h('div', { class: 'readiness-grid' }, rep.scores.pillars.map((pl) => h('div', { class: 'card', style: 'padding:10px 12px' },
            h('div', { class: 'row', style: 'justify-content:space-between' }, h('span', { class: 'hint' }, pl.label), h('strong', null, pl.pct + '%')),
            h('div', { class: 'rbar' }, h('span', { style: 'width:' + pl.pct + '%' }))))),
          h('h3', { style: 'margin-top:12px' }, 'Top Surgical Fixes'),
          rep.fixes.map((fx) => h('div', { class: 'banner ' + (fx.sev === 'bad' ? 'bad' : fx.sev === 'ok' ? 'ok' : ''), style: 'margin-bottom:8px' },
            h('div', { class: 'row wrap', style: 'justify-content:space-between' },
              h('div', null, h('strong', null, fx.title), h('div', { class: 'hint' }, fx.detail)),
              fx.lens ? h('button', { type: 'button', onclick: () => V.mutateOpen && V.mutateOpen(pid, st.sceneId, text, fx.lens) }, 'Fix in Mutation Chamber') : null)))),

        // 2. Sentence Rhythm & Breath Heartbeat SVG
        h('h2', null, 'Sentence Rhythm & Breath Heartbeat'),
        h('p', { class: 'hint' }, 'Gold = hypnotic buildup (20+w) · Crimson = shock cut (long buildup → ≤6w snap) · Green = short punch · Amber = monotonous run. Great horror breathes long, then snaps short.'),
        rhythmSvg(rep.sentences, (s, idx) => {
          sentInfo.textContent = 'Sentence #' + (idx + 1) + ' (' + s.words + ' words · ' + s.tag.toUpperCase() + '): “' + s.text + '”';
        }),
        sentInfo,

        // 3. Paragraph-by-Paragraph Tension Heatmap
        rep.paragraphs && rep.paragraphs.length > 1 ? h('section', { style: 'margin-top:24px' },
          h('h2', null, 'Paragraph Tension Heatmap (' + rep.paragraphs.length + ' paragraphs)'),
          h('p', { class: 'hint' }, 'Spot flat or cliché-heavy paragraphs at a glance and send any single paragraph straight to the Mutation Chamber with its recommended lens.'),
          h('div', { class: 'cards', style: 'grid-template-columns:repeat(auto-fit,minmax(240px,1fr))' }, rep.paragraphs.map((pg) =>
            h('article', { class: 'card', style: 'padding:12px;border-left:4px solid ' + (pg.score < 55 ? 'var(--bad)' : pg.score < 75 ? 'var(--warn)' : 'var(--ok)') },
              h('div', { class: 'row wrap', style: 'justify-content:space-between;margin-bottom:4px' },
                h('strong', null, 'Paragraph ' + pg.index + (wk && wk.index === pg.index ? ' · Weakest' : '')),
                h('span', { class: 'badge' + (pg.score < 55 ? ' b-unresolved' : ' b-canon') }, pg.score + '%')),
              h('p', { class: 'hint', style: 'margin:0 0 6px;font-size:.82rem' }, pg.words + 'w · ' + pg.senseCues + ' sense cue(s) · ' + pg.dragHits + ' drag hit(s)'),
              h('p', { style: 'font-size:.88rem;margin:0 0 8px' }, '“' + pg.snippet + '”'),
              h('button', { type: 'button', style: 'min-height:30px;padding:2px 10px;font-size:.82rem', onclick: () => V.mutateOpen && V.mutateOpen(pid, '', pg.text, pg.recommendedLens) }, 'Mutate ¶' + pg.index + ' (' + pg.recommendedLens + ') →'))))) : null,

        // 4. Interactive X-Ray Annotated Prose
        h('h2', { style: 'margin-top:24px' }, 'Craft X-Ray (Click Any Highlight for a Fix)'),
        layerBar,
        xrayBox,
        tipBar,
        rep.echoSummary && rep.echoSummary.length ? h('div', { class: 'banner', style: 'margin-top:12px' },
          h('strong', null, 'Crutch-Word Echo Radar (excluding Cast & intentional Motifs): '),
          rep.echoSummary.map((e) => e.word + ' (×' + e.count + ')').join(' · ')) : null,

        // 5. 5-Sense Density & Lexicon Prescriptions
        h('div', { class: 'split', style: 'margin-top:24px' },
          h('div', null,
            h('h2', null, '5-Sense Density Radar (' + rep.senses.activeChannels + '/5 Active)'),
            senseRows,
            rep.senses.starvedParagraphs.length ? h('div', { class: 'banner', style: 'margin-top:12px' },
              h('strong', null, 'Sensory Starvation (“Floating Head”) Detected:'),
              h('ul', { class: 'hist' }, rep.senses.starvedParagraphs.map((sp) => h('li', null, 'Paragraph ' + sp.index + ' (' + sp.words + 'w, ' + sp.hits + ' sensory cue): “' + sp.snippet + '”')))) : null),
          h('aside', { class: 'side' },
            h('h3', null, 'Lexicon of Fear Prescriptions'),
            h('p', { class: 'hint' }, 'Targeted words from your 424-entry Lexicon to cure sensory starvation or telling-emotion labels:'),
            rep.prescriptions.length ? h('ul', { class: 'lexmini' }, rep.prescriptions.map((lx) => h('li', null,
              h('a', { href: '#word-' + lx.id }, h('strong', null, lx.term)),
              ' ', h('span', { class: 'badge' }, lx.library),
              h('div', { class: 'hint' }, lx.def)))) : h('p', { class: 'hint' }, 'All sensory channels active!'))),

        // 6. Canon & Epistemic Leak Scanner
        h('h2', { style: 'margin-top:24px' }, 'Canon Lock & Epistemic Leak Scanner'),
        h('div', { class: 'cards' },
          h('article', { class: 'card' },
            h('h3', null, 'Cast Grounding'),
            h('p', null, rep.canon.castPresent.length ? 'Named cast present: ' + rep.canon.castPresent.join(', ') + '.' : 'No named cast characters detected in this passage yet.'),
            rep.canon.placeholders.length ? h('p', { class: 'hint', style: 'color:var(--bad)' }, 'Unreplaced placeholders: ' + rep.canon.placeholders.join(', ')) : null),
          h('article', { class: 'card' },
            h('h3', null, 'Anchored Canon Facts (' + rep.canon.anchored.length + ')'),
            rep.canon.anchored.length ? h('ul', { class: 'hist' }, rep.canon.anchored.slice(0, 5).map((a) => h('li', null, a.statement))) : h('p', { class: 'hint' }, 'No locked Canon fact terms matched yet—weave in concrete rules or sensory details from your Story Bible.')),
          h('article', { class: 'card' },
            h('h3', null, 'Epistemic Secret Leak Check'),
            rep.canon.leaks.length
              ? rep.canon.leaks.map((lk) => h('div', { class: 'banner bad', style: 'margin:6px 0' }, h('strong', null, 'Check secret: '), lk.statement, h('div', { class: 'hint' }, lk.note)))
              : h('p', { class: 'hint' }, 'No accidental hidden-secret leaks detected against your active Epistemic Matrix.')))
      );
    }

    sceneSel.addEventListener('change', () => {
      st.sceneId = sceneSel.value;
      const sc = st.sceneId ? R.get('scenes', st.sceneId) : null;
      if (sc) ta.value = sc.text || '';
      renderAnalysis();
    });
    const debounced = AOF.debounce(renderAnalysis, 250);
    ta.addEventListener('input', debounced);

    UI.put(main,
      h('p', { class: 'specimen' }, 'Version 5.2 · Narrative Microscope & Prose Diagnostics'),
      h('p', { class: 'lede' }, 'Inspect sentence rhythm, horror clichés, crutch-word echoes, dialogue ratio, paragraph tension heatmap, 5-sense density, and live Canon/Epistemic leaks—100% deterministic and offline.'),
      h('div', { class: 'row wrap', style: 'margin-bottom:10px' },
        sceneSel,
        h('button', { type: 'button', onclick: () => { ta.value = AOF.Microscope.SAMPLE_PASSAGE; st.sceneId = ''; sceneSel.value = ''; renderAnalysis(); } }, 'Load Sample Horror Passage'),
        st.sceneId ? h('a', { class: 'btn', href: '#write-' + pid }, 'Back to Manuscript') : null),
      ta,
      resultsHost
    );

    renderAnalysis();
  };
})(typeof window !== 'undefined' ? window : globalThis);
