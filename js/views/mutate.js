/* Version 3.0 Phase 2 UI: The Prose Mutation Chamber (V.mutate).
   Interactive 6-lens rewriting laboratory with live before/after Microscope score delta,
   word-level A/B diff, lens chaining, safe Manuscript revision apply, Fragment save,
   and $0 Copy-Paste / BYOK AI Mutation Prompt handoff. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;

  const state = {}; // pid -> { sceneId, text, lens, intensity, viewMode, editedAfter }

  V.mutateOpen = function (pid, sceneId, text, lensKey) {
    state[pid] = Object.assign({ lens: 'strip', intensity: 2, viewMode: 'diff' }, state[pid] || {}, {
      sceneId: sceneId || '',
      text: text != null ? text : '',
      lens: lensKey || (state[pid] && state[pid].lens) || 'strip',
      editedAfter: null
    });
    location.hash = '#mutate-' + pid;
  };

  V.mutate = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'mutate'); if (!ctx) return;
    const R = repo();
    const scenes = AOF.M ? AOF.M.ordered(R, pid) : [];
    const st = state[pid] = state[pid] || {
      sceneId: scenes[0] ? scenes[0].id : '',
      text: scenes[0] ? (scenes[0].text || '') : '',
      lens: 'strip',
      intensity: 2,
      viewMode: 'diff',
      compareKeys: ['strip', 'visceral', 'understate'],
      editedAfter: null
    };
    if (!Array.isArray(st.compareKeys) || st.compareKeys.length < 3) st.compareKeys = ['strip', 'visceral', 'understate'];
    if (st.sceneId && !st.text) {
      const sc = R.get('scenes', st.sceneId);
      if (sc && sc.text) st.text = sc.text;
    }

    const sceneSel = h('select', { 'aria-label': 'Target manuscript scene', style: 'width:auto;min-width:220px' },
      [h('option', { value: '' }, '— Scratchpad / Pasted Passage —')].concat(
        scenes.map((s) => h('option', { value: s.id, selected: st.sceneId === s.id }, s.title + ' (' + (s.wordCount || 0) + ' w)'))
      )
    );
    const inputTa = h('textarea', { rows: 6, placeholder: 'Choose a Manuscript scene above, paste a passage, or load the sample horror passage to experiment…' }, st.text || '');
    const intensitySel = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': 'Mutation intensity' },
      [[1, '1 · Subtle'], [2, '2 · Sharp'], [3, '3 · Ruthless']].map(([v, lbl]) => {
        const inp = h('input', { type: 'radio', name: 'mut-int', value: String(v), checked: st.intensity === v });
        inp.addEventListener('change', () => { st.intensity = v; st.editedAfter = null; drawChamber(); });
        return h('label', { class: 'chip' + (st.intensity === v ? ' on' : '') }, inp, lbl);
      }));

    const lensHost = h('div', { class: 'lens-grid' });
    const outHost = h('div');

    function drawLenses() {
      UI.put(lensHost, AOF.Mutate.LENSES.map((l) => {
        const active = st.lens === l.key;
        return h('button', {
          type: 'button',
          class: 'lens-card' + (active ? ' on' : ''),
          'aria-pressed': String(active),
          onclick: () => { st.lens = l.key; st.editedAfter = null; drawLenses(); drawChamber(); }
        },
          h('div', { class: 'row', style: 'justify-content:space-between;width:100%' },
            h('strong', null, l.name),
            h('span', { class: 'badge' + (active ? ' b-canon' : '') }, l.tag)),
          h('span', { class: 'hint' }, l.desc));
      }));
    }

    function drawChamber() {
      const raw = inputTa.value;
      st.text = raw;
      if (!raw.trim()) {
        UI.put(outHost, h('div', { class: 'empty', style: 'margin-top:16px' },
          h('p', null, 'Load a Manuscript scene or paste a horror paragraph above to test all ' + AOF.Mutate.LENSES.length + ' mutation lenses—or compare 3 lenses side-by-side.'),
          h('button', { type: 'button', class: 'primary', onclick: () => {
            inputTa.value = AOF.Microscope ? AOF.Microscope.SAMPLE_PASSAGE : 'She saw the heavy steel latch click shut and felt very terrified.';
            st.sceneId = ''; sceneSel.value = ''; st.editedAfter = null; drawChamber();
          } }, 'Load Sample Horror Passage')));
        return;
      }

      const res = AOF.Mutate.mutate(raw, st.lens, st.intensity);
      const finalOut = st.editedAfter != null ? st.editedAfter : res.after;

      // Before vs After Microscope score delta
      let deltaStrip = null;
      if (AOF.Microscope) {
        const mBefore = AOF.Microscope.analyze(res.before, { repo: R, pid, bid: ctx.bid });
        const mAfter = AOF.Microscope.analyze(finalOut, { repo: R, pid, bid: ctx.bid });
        const fmtDelta = (a, b) => {
          const d = b - a;
          return d === 0 ? '±0' : (d > 0 ? '+' + d : String(d));
        };
        deltaStrip = h('div', { class: 'readiness-grid' }, [
          ['Overall Tension', mBefore.scores.overall, mAfter.scores.overall, '%'],
          ['Psychic Immediacy', mBefore.scores.pillars[2].pct, mAfter.scores.pillars[2].pct, '%'],
          ['Rhythm Variance', mBefore.rhythm.rhythmStd, mAfter.rhythm.rhythmStd, 'w'],
          ['Filter + Tell Count', mBefore.hits.filter.length + mBefore.hits.tell.length, mAfter.hits.filter.length + mAfter.hits.tell.length, '']
        ].map(([lbl, a, b, unit]) => {
          const improved = lbl === 'Filter + Tell Count' ? b < a : b > a;
          return h('div', { class: 'card', style: 'padding:10px 12px' },
            h('span', { class: 'hint' }, lbl),
            h('div', { class: 'row', style: 'justify-content:space-between' },
              h('strong', null, a + unit + ' → ' + b + unit),
              h('span', { class: 'badge ' + (improved ? 'b-canon' : '') }, fmtDelta(+(a), +(b)) + unit)));
        }));
      }

      // Diff vs Clean vs Edit vs 3-Lens Side-by-Side Compare tabs
      const modeBtns = h('div', { class: 'row wrap', style: 'margin-bottom:10px' },
        [['diff', 'Word-Level Diff'], ['clean', 'Before / After'], ['compare3', 'Compare 3 Lenses Side-by-Side'], ['edit', 'Polish Output']].map(([m, lbl]) =>
          h('button', { type: 'button', class: 'chip' + (st.viewMode === m ? ' on' : ''), onclick: () => { st.viewMode = m; drawChamber(); } }, lbl)));

      let panel;
      if (st.viewMode === 'diff') {
        const toks = AOF.Mutate.diffWords(res.before, finalOut);
        const box = h('div', { class: 'diff-box' });
        toks.forEach((tk) => {
          if (tk.type === 'same') box.append(tk.text);
          else if (tk.type === 'del') box.append(h('del', { class: 'diff-del' }, tk.text));
          else box.append(h('ins', { class: 'diff-ins' }, tk.text));
        });
        panel = box;
      } else if (st.viewMode === 'clean') {
        panel = h('div', { class: 'compare' },
          h('div', { class: 'card' }, h('h3', null, 'Original (' + res.beforeWords + ' words)'), h('div', { class: 'ftext' }, res.before)),
          h('div', { class: 'card', style: 'border-left:4px solid var(--ox)' }, h('h3', null, 'Mutated · ' + res.lens.name + ' (' + AOF.countWords(finalOut) + ' words)'), h('div', { class: 'ftext' }, finalOut)));
      } else if (st.viewMode === 'compare3') {
        const runs = AOF.Mutate.compareLenses(raw, st.compareKeys, st.intensity, { repo: R, pid, bid: ctx.bid });
        panel = h('div', null,
          h('p', { class: 'hint', style: 'margin-bottom:8px' }, 'Compare three horror lenses simultaneously at intensity ' + st.intensity + '—swap any column below, then click “Adopt This Version” to polish or apply it.'),
          h('div', { class: 'cards', style: 'grid-template-columns:repeat(auto-fit,minmax(240px,1fr))' }, runs.map((cr, idx) => {
            const pickSel = h('select', { 'aria-label': 'Comparison lens ' + (idx + 1), style: 'margin-bottom:8px', onchange: (e) => {
              st.compareKeys[idx] = e.target.value; drawChamber();
            } }, AOF.Mutate.LENSES.map((l) => h('option', { value: l.key, selected: l.key === cr.lens.key }, l.name)));
            const deltaTxt = cr.scoreDelta == null ? '' : ('Tension ' + cr.nextScore + '% (' + (cr.scoreDelta >= 0 ? '+' : '') + cr.scoreDelta + ')');
            return h('article', { class: 'card', style: 'border-top:3px solid ' + (cr.scoreDelta > 0 ? 'var(--ok)' : 'var(--ox)') },
              pickSel,
              h('div', { class: 'row wrap', style: 'justify-content:space-between;margin-bottom:6px' },
                h('span', { class: 'badge' + (cr.scoreDelta > 0 ? ' b-canon' : '') }, deltaTxt || cr.lens.tag),
                h('span', { class: 'hint' }, cr.afterWords + 'w')),
              h('div', { class: 'ftext', style: 'font-size:.93rem;max-height:260px;overflow:auto;margin-bottom:10px' }, cr.after),
              h('div', { class: 'row wrap' },
                h('button', { type: 'button', class: 'primary', style: 'min-height:32px;padding:3px 10px;font-size:.85rem', onclick: () => {
                  st.lens = cr.lens.key; st.editedAfter = cr.after; st.viewMode = 'edit'; drawLenses(); drawChamber();
                  UI.toast('Adopted ' + cr.lens.name + ' into Polish Output.');
                } }, 'Adopt This Version →')));
          })));
      } else {
        const editTa = h('textarea', { rows: 8, 'aria-label': 'Polish mutated prose before applying' }, finalOut);
        editTa.addEventListener('input', () => { st.editedAfter = editTa.value; });
        panel = editTa;
      }

      const targetScene = st.sceneId ? R.get('scenes', st.sceneId) : null;

      UI.put(outHost,
        h('section', { class: 'forge-dash', style: 'margin-top:18px' },
          h('div', { class: 'row wrap', style: 'justify-content:space-between' },
            h('h2', { style: 'margin:0' }, st.viewMode === 'compare3' ? '3-Lens Side-by-Side Comparison' : res.lens.name),
            h('span', { class: 'hint' }, res.beforeWords + 'w → ' + AOF.countWords(finalOut) + 'w')),
          st.viewMode !== 'compare3' ? h('ul', { class: 'hist', style: 'margin:8px 0 12px' }, res.notes.map((n) => h('li', null, n))) : null,
          st.viewMode !== 'compare3' ? deltaStrip : null,
          modeBtns,
          panel,
          h('div', { class: 'row wrap', style: 'margin-top:14px' },
            targetScene ? h('button', { type: 'button', class: 'primary', onclick: async () => {
              if (!(await UI.confirm('Apply mutation to “' + targetScene.title + '”?', 'Your current scene text will be saved automatically as a Revision first so you can undo anytime.', 'Apply to Scene'))) return;
              try {
                await AOF.Mutate.applyToScene(R, targetScene.id, finalOut, res.lens.name);
                inputTa.value = finalOut; st.editedAfter = null;
                UI.toast('Applied to “' + targetScene.title + '” (previous version preserved in Revisions).');
                drawChamber();
              } catch (e) { UI.toast(e.message); }
            } }, 'Apply to “' + targetScene.title + '” (Safe Revision)') : null,
            h('button', { type: 'button', onclick: () => {
              inputTa.value = finalOut; st.editedAfter = null;
              UI.toast('Fed mutated text back into input—pick another lens to stack mutations!');
              drawChamber();
            } }, 'Chain Another Lens ↻'),
            h('button', { type: 'button', onclick: async () => {
              try {
                await AOF.Mutate.saveAsFragment(R, pid, finalOut, res.lens.name);
                UI.toast('Saved as a candidate in the Fragments tab.');
              } catch (e) { UI.toast(e.message); }
            } }, 'Save as Fragment Candidate'),
            h('button', { type: 'button', onclick: () => {
              const prompt = AOF.Mutate.aiPrompt(R, pid, ctx.bid, raw, st.lens, st.intensity);
              UI.copyBox('AI Mutation Prompt · ' + res.lens.name, 'Paste into Claude/ChatGPT/Gemini for a deeper literary rewrite—or click Run Live if BYOK/Ollama is configured in Preferences.', prompt);
            } }, 'Copy AI Mutation Prompt'),
            h('button', { type: 'button', onclick: () => {
              if (V.microscopeOpen) V.microscopeOpen(pid, st.sceneId, finalOut);
              else location.hash = '#microscope-' + pid;
            } }, 'Inspect Result in Microscope'))));
    }

    sceneSel.addEventListener('change', () => {
      st.sceneId = sceneSel.value;
      const sc = st.sceneId ? R.get('scenes', st.sceneId) : null;
      if (sc) inputTa.value = sc.text || '';
      st.editedAfter = null;
      drawChamber();
    });
    const debounced = AOF.debounce(() => { st.editedAfter = null; drawChamber(); }, 250);
    inputTa.addEventListener('input', debounced);

    UI.put(main,
      h('p', { class: 'specimen' }, 'Version 5.2 · Prose Mutation Laboratory (10 Lenses)'),
      h('p', { class: 'lede' }, 'Experiment on any paragraph or scene through ten horror rewriting lenses—compare word-by-word diffs, view three lenses side-by-side, stack lenses, and apply safely with automatic Manuscript Revisions.'),
      h('div', { class: 'row wrap', style: 'margin-bottom:10px' },
        sceneSel,
        h('button', { type: 'button', onclick: () => {
          inputTa.value = AOF.Microscope ? AOF.Microscope.SAMPLE_PASSAGE : 'She saw the heavy steel latch click shut and felt very terrified.';
          st.sceneId = ''; sceneSel.value = ''; st.editedAfter = null; drawChamber();
        } }, 'Load Sample Horror Passage'),
        h('button', { type: 'button', onclick: () => { st.viewMode = 'compare3'; drawChamber(); } }, 'Compare 3 Lenses Side-by-Side'),
        st.sceneId ? h('a', { class: 'btn', href: '#write-' + pid }, 'Back to Manuscript') : null),
      inputTa,
      h('h3', { style: 'margin:16px 0 8px' }, '1. Choose a Horror Mutation Lens (' + AOF.Mutate.LENSES.length + ')'),
      lensHost,
      h('div', { class: 'row wrap', style: 'margin-top:12px' }, h('strong', null, '2. Intensity:'), intensitySel),
      outHost
    );

    drawLenses();
    drawChamber();
  };
})(typeof window !== 'undefined' ? window : globalThis);
