/* Version 3.0 Phase 5: Visual Scene Corkboard & Dual Timeline (V.corkboard).
   - Drag-and-drop (plus touch-friendly button) Scene Index Card Corkboard synced live to AOF.M
   - Per-scene Dread Intensity ribbon (1-10), inline notes/synopsis, POV/word badges, and chronology era tags
   - Dual Timeline: True Story Chronology vs. Reader Discovery Order (synced with Epistemic Matrix) */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;

  const viewState = {}; // pid -> { mode: 'board'|'timeline' }
  let dragSceneId = null;

  const ERAS = [
    ['backstory', 'Deep Backstory / Charter Origin'],
    ['pre', 'Before Page 1'],
    ['act1', 'Act I · Arrival & Normalcy'],
    ['act2', 'Act II · Escalation & Doubt'],
    ['act3', 'Act III · Rupture & Climax'],
    ['aftermath', 'Aftermath & Scar']
  ];

  function dreadColor(n) {
    const v = Number(n) || 5;
    if (v >= 9) return 'var(--bad)';
    if (v >= 7) return 'var(--warn)';
    if (v >= 4) return 'var(--ox)';
    return 'var(--muted)';
  }

  async function reorderDrop(R, pid, draggedId, targetSceneId, targetChapterId) {
    if (!draggedId || draggedId === targetSceneId) return;
    const dragged = R.get('scenes', draggedId);
    if (!dragged) return;
    const destChId = targetChapterId || (targetSceneId && (R.get('scenes', targetSceneId) || {}).chapterId);
    if (!destChId) return;
    if (dragged.chapterId !== destChId) {
      await AOF.M.moveSceneTo(R, draggedId, destChId);
    }
    const sibs = AOF.M.scenes(R, pid, destChId).map((s) => s.id).filter((id) => id !== draggedId);
    const idx = targetSceneId ? sibs.indexOf(targetSceneId) : -1;
    if (idx >= 0) sibs.splice(idx, 0, draggedId);
    else sibs.push(draggedId);
    for (let i = 0; i < sibs.length; i++) {
      await AOF.M.setField(R, 'scenes', sibs[i], 'order', i + 1);
    }
    if (AOF.Sound) AOF.Sound.clasp();
    UI.toast('Scene card moved.');
    app().rerender();
  }

  function renderCorkboard(pid, ctx, R) {
    const M = AOF.M;
    const chs = M.chapters(R, pid);
    const cnt = M.counts(R, pid);

    if (!chs.length) {
      return h('div', { class: 'empty' },
        h('p', null, 'No chapters or scenes exist yet. Seed your 7-Beat Escalation Spine or start your first chapter board.'),
        h('div', { class: 'row', style: 'justify-content:center' },
          AOF.Forge ? h('button', { type: 'button', class: 'primary', onclick: async () => {
            const n = await AOF.Forge.generateManuscriptScenes(R, pid, ctx.bid);
            UI.toast('Seeded ' + n + ' scene cards from your 7-Beat Dread Blueprint!');
            app().rerender();
          } }, 'Seed 7 Scene Cards from Dread Curve') : null,
          h('button', { type: 'button', onclick: async () => {
            const c = await M.addChapter(R, pid, 'Chapter 1');
            await M.addScene(R, pid, c.id, 'Scene 1');
            app().rerender();
          } }, '+ Start Chapter 1')));
    }

    const addChapterBtn = h('button', { type: 'button', onclick: async () => {
      const inp = h('input', { type: 'text', value: 'Chapter ' + (chs.length + 1) });
      const title = await UI.dialog({ title: 'Add chapter column', body: h('label', null, 'Chapter title ', inp), buttons: [{ label: 'Cancel', value: null }, { label: 'Create', value: () => inp.value.trim(), kind: 'primary' }] });
      if (!title) return;
      const c = await M.addChapter(R, pid, title);
      await M.addScene(R, pid, c.id, 'Opening scene');
      app().rerender();
    } }, '+ Add Chapter Board');

    const columns = chs.map((ch) => {
      const scs = M.scenes(R, pid, ch.id);
      const chWords = scs.reduce((n, s) => n + (s.wordCount || 0), 0);
      const colEl = h('section', { class: 'cork-col', 'data-ch': ch.id },
        h('div', { class: 'cork-col-head' },
          h('div', null, h('h3', { style: 'margin:0' }, ch.title), h('span', { class: 'hint' }, scs.length + ' scene' + (scs.length === 1 ? '' : 's') + ' · ' + chWords.toLocaleString() + 'w')),
          h('button', { type: 'button', style: 'min-height:34px;padding:3px 10px;font-size:.85rem', onclick: async () => {
            await M.addScene(R, pid, ch.id, 'Scene ' + (scs.length + 1));
            UI.toast('Added scene card to ' + ch.title + '.');
            app().rerender();
          } }, '+ Scene')));

      colEl.addEventListener('dragover', (e) => { e.preventDefault(); colEl.classList.add('drag-over'); });
      colEl.addEventListener('dragleave', () => colEl.classList.remove('drag-over'));
      colEl.addEventListener('drop', (e) => {
        e.preventDefault();
        colEl.classList.remove('drag-over');
        if (dragSceneId) reorderDrop(R, pid, dragSceneId, null, ch.id);
        dragSceneId = null;
      });

      const listEl = h('div', { class: 'cork-cards' }, scs.length ? scs.map((s, sIdx) => {
        const dread = typeof s.dread === 'number' ? s.dread : Math.min(10, 3 + sIdx);
        const era = s.era || (sIdx === 0 ? 'act1' : sIdx >= scs.length - 1 ? 'act3' : 'act2');
        const notesTa = h('textarea', { class: 'cork-note', rows: 2, placeholder: 'Scene goal, twist, or sensory anchor…' }, s.notes || '');
        const saveNote = AOF.debounce(() => M.setField(R, 'scenes', s.id, 'notes', notesTa.value), 500);
        notesTa.addEventListener('input', saveNote);

        const dreadVal = h('span', { class: 'badge', style: 'border-color:' + dreadColor(dread) + ';color:' + dreadColor(dread) }, 'Dread ' + dread + '/10');
        const dreadSl = h('input', { type: 'range', min: 1, max: 10, step: 1, value: dread, 'aria-label': 'Dread intensity for ' + s.title, style: 'width:100%;margin:4px 0' });
        const ribbon = h('div', { class: 'cork-ribbon', style: 'background:' + dreadColor(dread) });
        dreadSl.addEventListener('input', () => {
          const v = Number(dreadSl.value);
          dreadVal.textContent = 'Dread ' + v + '/10';
          dreadVal.style.borderColor = dreadColor(v);
          dreadVal.style.color = dreadColor(v);
          ribbon.style.background = dreadColor(v);
        });
        dreadSl.addEventListener('change', () => M.setField(R, 'scenes', s.id, 'dread', Number(dreadSl.value)));

        const eraSel = h('select', { 'aria-label': 'Chronological era', style: 'padding:4px 6px;font-size:.82rem' },
          ERAS.map(([k, lbl]) => h('option', { value: k, selected: era === k }, lbl)));
        eraSel.addEventListener('change', () => M.setField(R, 'scenes', s.id, 'era', eraSel.value));

        const card = h('article', { class: 'cork-card', draggable: 'true', 'data-sc': s.id },
          ribbon,
          h('div', { class: 'row', style: 'justify-content:space-between;align-items:flex-start' },
            h('strong', { style: 'font-size:1.06rem' }, s.title),
            dreadVal),
          h('div', { class: 'row wrap', style: 'gap:6px;margin:4px 0' },
            h('span', { class: 'hint' }, (s.wordCount || 0).toLocaleString() + ' words'),
            s.pov ? h('span', { class: 'badge' }, s.pov) : null,
            s.tense ? h('span', { class: 'badge' }, s.tense) : null,
            s.ambiencePreset ? h('span', { class: 'badge b-canon' }, '🎧 ' + s.ambiencePreset) : null),
          dreadSl,
          eraSel,
          notesTa,
          h('div', { class: 'row wrap', style: 'gap:6px;margin-top:6px' },
            h('button', { type: 'button', class: 'primary', style: 'min-height:34px;padding:3px 10px;font-size:.84rem', onclick: () => {
              if (V.writeOpen) V.writeOpen(pid, s.id);
              else location.hash = '#write-' + pid;
            } }, 'Write →'),
            V.microscopeOpen ? h('button', { type: 'button', style: 'min-height:34px;padding:3px 9px;font-size:.84rem', onclick: () => V.microscopeOpen(pid, s.id, s.text || '') }, 'Microscope') : null,
            h('button', { type: 'button', disabled: sIdx === 0, title: 'Move up', style: 'min-height:34px;padding:3px 8px', onclick: async () => { await M.move(R, 'scenes', s.id, -1); app().rerender(); } }, '↑'),
            h('button', { type: 'button', disabled: sIdx === scs.length - 1, title: 'Move down', style: 'min-height:34px;padding:3px 8px', onclick: async () => { await M.move(R, 'scenes', s.id, 1); app().rerender(); } }, '↓'),
            chs.length > 1 ? h('button', { type: 'button', style: 'min-height:34px;padding:3px 8px;font-size:.82rem', onclick: async () => {
              const others = chs.filter((x) => x.id !== ch.id);
              const sel = h('select', null, others.map((x) => h('option', { value: x.id }, x.title)));
              const dest = await UI.dialog({ title: 'Move “' + s.title + '” to chapter', body: h('label', null, 'Destination chapter ', sel), buttons: [{ label: 'Cancel', value: null }, { label: 'Move', value: () => sel.value, kind: 'primary' }] });
              if (dest) { await M.moveSceneTo(R, s.id, dest); UI.toast('Moved card.'); app().rerender(); }
            } }, 'Move…') : null));

        card.addEventListener('dragstart', (e) => {
          dragSceneId = s.id;
          card.classList.add('dragging');
          if (e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', s.id); }
        });
        card.addEventListener('dragend', () => { card.classList.remove('dragging'); dragSceneId = null; });
        card.addEventListener('dragover', (e) => { e.preventDefault(); e.stopPropagation(); card.classList.add('drag-over'); });
        card.addEventListener('dragleave', () => card.classList.remove('drag-over'));
        card.addEventListener('drop', (e) => {
          e.preventDefault(); e.stopPropagation();
          card.classList.remove('drag-over');
          if (dragSceneId && dragSceneId !== s.id) reorderDrop(R, pid, dragSceneId, s.id, ch.id);
          dragSceneId = null;
        });

        return card;
      }) : [h('div', { class: 'empty', style: 'padding:14px' }, 'Drag a scene card here or click + Scene.')]);

      colEl.append(listEl);
      return colEl;
    });

    return h('div', null,
      h('div', { class: 'row wrap', style: 'justify-content:space-between;margin-bottom:14px' },
        h('p', { class: 'hint', style: 'margin:0' }, cnt.scenes + ' scene cards across ' + chs.length + ' chapter boards (' + cnt.words.toLocaleString() + ' total words). Drag cards to reorder or move between chapters.'),
        addChapterBtn),
      h('div', { class: 'cork-grid' }, columns));
  }

  function renderDualTimeline(pid, ctx, R) {
    const M = AOF.M, S = AOF.Story, F = AOF.Forge;
    const scenes = M.ordered(R, pid);
    const facts = S ? S.inBranch(R, 'facts', pid, ctx.bid).filter((f) => f.status === 'canon' && !S.isCraftFact(f)) : [];
    const fg = F ? F.get(R, pid, ctx.bid) : null;
    const epiRows = (fg && fg.epistemicRows) || [];
    const phases = (F && F.EPISTEMIC_PHASES) || [
      { id: 'p1', label: 'Opening' }, { id: 'p2', label: 'First Crack' }, { id: 'p3', label: 'Midpoint' }, { id: 'p4', label: 'Escalation' }, { id: 'p5', label: 'Climax' }
    ];

    // Left: True Story Chronology grouped by Era
    const backstoryFacts = facts.filter((f) => ['world', 'history', 'source', 'rule'].includes(f.kind));
    const eraGroups = ERAS.map(([eraKey, eraLabel]) => {
      const items = [];
      if (eraKey === 'backstory') {
        backstoryFacts.slice(0, 8).forEach((f) => items.push({ kind: 'Canon Backstory', title: f.statement, color: 'var(--ox)' }));
      }
      scenes.forEach((s, idx) => {
        const sEra = s.era || (idx === 0 ? 'act1' : idx >= scenes.length - 1 ? 'act3' : 'act2');
        if (sEra === eraKey) {
          items.push({ kind: 'Scene #' + (idx + 1) + ' (' + (s.wordCount || 0) + 'w)', title: s.title, note: s.notes, color: dreadColor(s.dread || 5), sceneId: s.id });
        }
      });
      return h('div', { class: 'tl-era' },
        h('h3', { class: 'specimen', style: 'margin:0 0 8px' }, eraLabel),
        items.length ? items.map((it) => h('div', { class: 'tl-node', style: 'border-left-color:' + it.color },
          h('span', { class: 'badge' }, it.kind),
          h('div', { style: 'margin-top:4px;font-weight:600' }, it.title),
          it.note ? h('div', { class: 'hint' }, it.note) : null))
          : h('p', { class: 'hint', style: 'margin:0 0 8px' }, 'No scenes tagged in this era yet (assign eras on the Corkboard).'));
    });

    // Right: Reader Discovery Order (synced with Epistemic Matrix)
    const stateLabel = (id) => {
      const st = F && F.EPISTEMIC_STATES && F.EPISTEMIC_STATES.find((x) => x.id === id);
      return st ? st : { id, label: String(id || 'HIDDEN').toUpperCase(), cls: 'ep-hidden' };
    };
    const discoveryPhases = phases.map((ph) => {
      const events = epiRows.map((row) => {
        const stId = (row.cells && row.cells[ph.id]) || 'hidden';
        return { label: row.label, lie: row.believedLie, st: stateLabel(stId) };
      }).filter((e) => e.st.id !== 'hidden');

      return h('div', { class: 'tl-era' },
        h('h3', { class: 'specimen', style: 'margin:0 0 8px' }, ph.label + ' — Reader Knowledge'),
        events.length ? events.map((ev) => h('div', { class: 'tl-node ' + ev.st.cls },
          h('span', { class: 'badge' }, ev.st.label),
          h('div', { style: 'margin-top:4px' }, ev.label),
          ev.st.id === 'gaslit' && ev.lie ? h('div', { class: 'hint' }, 'Institutional Lie masking truth: “' + ev.lie + '”') : null))
          : h('p', { class: 'hint', style: 'margin:0 0 8px' }, 'All tracked secrets remain concealed in this phase.'));
    });

    const gaslitCount = epiRows.reduce((n, r) => n + Object.values(r.cells || {}).filter((v) => v === 'gaslit').length, 0);
    const dreadCount = epiRows.reduce((n, r) => n + Object.values(r.cells || {}).filter((v) => v === 'dread').length, 0);

    return h('div', null,
      h('div', { class: 'forge-dash' },
        h('div', { class: 'row wrap', style: 'justify-content:space-between' },
          h('div', null,
            h('strong', null, 'Chronology vs. Disclosure Asymmetry'),
            h('div', { class: 'hint' }, 'Left: when events actually happened in your world. Right: when the reader uncovers them (' + gaslitCount + ' Gaslit beats · ' + dreadCount + ' Dramatic-Irony Dread beats).')),
          h('a', { class: 'btn', href: '#suspense-' + pid }, 'Edit Epistemic Matrix'))),
      h('div', { class: 'compare' },
        h('div', null, h('h2', null, 'I. True Story Chronology'), eraGroups),
        h('div', null, h('h2', null, 'II. Reader Discovery Order'), discoveryPhases)));
  }

  V.corkboard = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'corkboard'); if (!ctx) return;
    const R = repo();
    const st = viewState[pid] = viewState[pid] || { mode: 'board' };

    const toggle = h('div', { class: 'row wrap', style: 'margin-bottom:16px' },
      h('button', { type: 'button', class: st.mode === 'board' ? 'primary' : '', onclick: () => { st.mode = 'board'; app().rerender(); } }, 'Index Card Corkboard'),
      h('button', { type: 'button', class: st.mode === 'timeline' ? 'primary' : '', onclick: () => { st.mode = 'timeline'; app().rerender(); } }, 'Chronology vs. Reader Discovery Timeline'));

    UI.put(main,
      h('p', { class: 'specimen' }, 'Version 3.0 · Visual Plotting & Dual Timeline'),
      h('p', { class: 'lede' }, 'Arrange scenes visually with dread intensity ribbons, or compare true story chronology side-by-side against reader disclosure.'),
      toggle,
      st.mode === 'board' ? renderCorkboard(pid, ctx, R) : renderDualTimeline(pid, ctx, R));
  };
})(typeof window !== 'undefined' ? window : globalThis);
