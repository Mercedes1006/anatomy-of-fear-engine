/* B5 screen: Manuscript tab. Chapters and scenes, autosaving editor, revisions, search and replace, export. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, M = AOF.M, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;
  const sel = {};      // project id -> selected scene id (memory only)
  const findState = {}; // project id -> { term, repl, caseSensitive, wholeWord }

  async function run(fn, okMsg) {
    try { const r = await fn(); if (okMsg) UI.toast(typeof okMsg === 'function' ? okMsg(r) : okMsg); app().rerender(); return r; }
    catch (e) { UI.toast(e.message); return null; }
  }
  async function ask(title, label, value) {
    const inp = h('input', { type: 'text', 'aria-label': label, value: value || '' });
    return UI.dialog({ title, body: h('label', null, label + ' ', inp), buttons: [{ label: 'Cancel', value: null }, { label: 'Save', value: () => inp.value, kind: 'primary' }] });
  }
  const fmtTime = (iso) => { try { return new Date(iso).toLocaleString(); } catch (e) { return iso; } };

  async function revisionsDialog(scene) {
    const revs = M.revisions(repo(), scene.id);
    const body = h('div', null,
      h('p', { class: 'hint' }, 'A revision is a saved copy of this scene. One is kept automatically before your first change after a ten-minute pause, before a replace, and before an insert (the newest 20 automatic ones are kept). Revisions you save by hand are never removed. Restoring keeps a copy of the current text first, so nothing is lost.'),
      revs.length ? revs.map((r) => h('details', { class: 'rev' },
        h('summary', null, (r.label || (r.auto ? 'Automatic' : 'Saved')) + ' · ' + fmtTime(r.createdAt) + ' · ' + AOF.countWords(r.text) + ' words'),
        h('pre', { class: 'revtext' }, r.text || '(empty)'),
        h('button', { type: 'button', onclick: async () => {
          if (!(await UI.confirm('Restore this revision?', 'The scene will show this older text. A copy of the current text is saved as a revision first.', 'Restore'))) return;
          await run(() => M.restoreRevision(repo(), r.id), 'Restored. The text you had is saved as a revision.');
        } }, 'Restore this revision'))) : h('p', null, 'No revisions yet.'));
    await UI.dialog({ title: 'Revisions of “' + scene.title + '”', body, buttons: [{ label: 'Close', value: null, kind: 'primary' }] });
  }

  async function moveToDialog(pid, scene) {
    const chs = M.chapters(repo(), pid).filter((c) => c.id !== scene.chapterId);
    if (!chs.length) { UI.toast('Add another chapter first.'); return; }
    const s = h('select', { 'aria-label': 'Chapter' }, chs.map((c) => h('option', { value: c.id }, c.title)));
    const v = await UI.dialog({ title: 'Move scene to another chapter', body: h('label', null, 'Chapter ', s), buttons: [{ label: 'Cancel', value: null }, { label: 'Move', value: () => s.value, kind: 'primary' }] });
    if (v) await run(() => M.moveSceneTo(repo(), scene.id, v), 'Moved.');
  }

  function outline(pid) {
    const R = repo(), chs = M.chapters(R, pid), cnt = M.counts(R, pid);
    const chWords = Object.fromEntries(cnt.chapters.map((c) => [c.id, c]));
    return h('nav', { class: 'outline', 'aria-label': 'Chapters and scenes' },
      h('p', { class: 'hint' }, cnt.words.toLocaleString() + ' words in ' + cnt.scenes + ' scene' + (cnt.scenes === 1 ? '' : 's') + ', ' + chs.length + ' chapter' + (chs.length === 1 ? '' : 's') + '.'),
      chs.map((c, i) => h('section', { class: 'ochapter' },
        h('div', { class: 'ohead' },
          h('strong', null, c.title), h('span', { class: 'hint' }, ' ' + ((chWords[c.id] || {}).words || 0).toLocaleString() + ' words'),
          h('details', { class: 'omenu' }, h('summary', { 'aria-label': 'Chapter actions for ' + c.title }, 'Chapter…'),
            h('div', { class: 'row wrap' },
              h('button', { type: 'button', onclick: async () => { const sc = await run(() => M.addScene(R, pid, c.id, 'New scene')); if (sc) { sel[pid] = sc.id; app().rerender(); } } }, 'Add scene'),
              h('button', { type: 'button', onclick: async () => { const t = await ask('Rename chapter', 'Title', c.title); if (t != null) run(() => M.rename(R, 'chapters', c.id, t)); } }, 'Rename'),
              h('button', { type: 'button', disabled: i === 0, onclick: () => run(() => M.move(R, 'chapters', c.id, -1)) }, 'Move up'),
              h('button', { type: 'button', disabled: i === chs.length - 1, onclick: () => run(() => M.move(R, 'chapters', c.id, 1)) }, 'Move down'),
              h('button', { type: 'button', class: 'danger', onclick: async () => {
                if (!(await UI.confirm('Delete this chapter?', 'The chapter and its scenes go to the recycle bin. You can restore them from there.', 'Delete', true))) return;
                run(() => M.trashChapter(R, c.id), 'Moved to the recycle bin.');
              } }, 'Delete')))),
        h('ol', { class: 'oscenes' }, M.scenes(R, pid, c.id).map((s) => h('li', null,
          h('button', { type: 'button', class: 'link' + (sel[pid] === s.id ? ' current' : ''), 'aria-current': sel[pid] === s.id ? 'true' : null,
            onclick: () => { sel[pid] = s.id; app().rerender(); } }, s.title),
          h('span', { class: 'hint' }, ' ' + (s.wordCount || 0).toLocaleString())))))),
      h('button', { type: 'button', onclick: async () => {
        const t = await ask('New chapter', 'Title', 'Chapter ' + (chs.length + 1));
        if (t == null) return;
        const c = await run(() => M.addChapter(R, pid, t));
        if (c) { const sc = await M.addScene(R, pid, c.id, 'Scene 1'); sel[pid] = sc.id; app().rerender(); }
      } }, 'Add chapter'));
  }

  function editor(pid, scene) {
    const R = repo();
    const status = h('span', { class: 'hint', role: 'status' }, 'Saved');
    const words = h('span', { class: 'hint' });
    const ta = h('textarea', { class: 'mstext', rows: 22, 'aria-label': 'Scene text', spellcheck: 'true' }, scene.text || '');
    const notes = h('textarea', { rows: 4, 'aria-label': 'Scene notes' }, scene.notes || '');
    const showWords = () => { words.textContent = AOF.countWords(ta.value).toLocaleString() + ' words'; };
    const saveText = AOF.debounce(async () => {
      try { await M.saveText(R, scene.id, ta.value); status.textContent = 'Saved'; }
      catch (e) { status.textContent = 'Not saved. ' + e.message; }
    }, 800);
    const saveNotes = AOF.debounce(async () => { try { await M.setField(R, 'scenes', scene.id, 'notes', notes.value); status.textContent = 'Saved'; } catch (e) { status.textContent = 'Not saved. ' + e.message; } }, 800);
    app().onLeave(() => { saveText.flush(); saveNotes.flush(); document.body.classList.remove('focus'); });
    ta.addEventListener('input', () => { status.textContent = 'Editing…'; showWords(); saveText(); });
    notes.addEventListener('input', () => { status.textContent = 'Editing…'; saveNotes(); });
    showWords();
    const flush = () => { saveText.flush(); saveNotes.flush(); };
    const pov = h('input', { type: 'text', value: scene.pov || '', 'aria-label': 'Point of view', placeholder: 'e.g. Ilse, first person',
      onchange: (e) => M.setField(R, 'scenes', scene.id, 'pov', e.target.value).catch((er) => UI.toast(er.message)) });
    const tense = h('select', { 'aria-label': 'Tense', onchange: (e) => M.setField(R, 'scenes', scene.id, 'tense', e.target.value).catch((er) => UI.toast(er.message)) },
      ['', 'past', 'present'].map((t) => h('option', { value: t, selected: (scene.tense || '') === t }, t || 'Not set')));
    const focusBtn = h('button', { type: 'button', 'aria-pressed': String(document.body.classList.contains('focus')), onclick: () => {
      const on = document.body.classList.toggle('focus'); focusBtn.setAttribute('aria-pressed', String(on)); focusBtn.textContent = on ? 'Leave focus mode' : 'Focus mode'; ta.focus();
    } }, document.body.classList.contains('focus') ? 'Leave focus mode' : 'Focus mode');

    // Phase 3 (v3 + v4): Unforgiving No-Backspace Sprint Mode + Mechanical Typewriter Foley
    let sprintSecs = 15 * 60, sprintTotal = 15 * 60, sprintTimer = null, sprintStartWords = AOF.countWords(ta.value), blockedEdits = 0;
    const unforgivingCb = h('input', { type: 'checkbox' });
    const blockedHint = h('span', { class: 'hint' }, '');
    ta.addEventListener('keydown', (e) => {
      if (sprintTimer && unforgivingCb.checked && (e.key === 'Backspace' || e.key === 'Delete')) {
        e.preventDefault();
        blockedEdits++;
        blockedHint.textContent = 'Inner critic blocked: ' + blockedEdits + '×';
        ta.classList.add('unforgiving-pulse');
        setTimeout(() => ta.classList.remove('unforgiving-pulse'), 220);
        if (AOF.Sound) AOF.Sound.clasp();
        return;
      }
      if (!AOF.Sound || !AOF.Sound.isTypewriter()) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Enter') AOF.Sound.typeKey(true);
      else if (e.key.length === 1 || e.key === 'Backspace' || e.key === 'Tab') AOF.Sound.typeKey(false);
    });

    // Phase 3 (v4.0): Auto-crossfade Soundscape if this scene has a pinned preset and Ambience is playing
    if (scene.ambiencePreset && AOF.Sound && AOF.Sound.Ambience && AOF.Sound.Ambience.crossfadePreset(scene.ambiencePreset)) {
      const pMeta = AOF.Sound.PRESETS[scene.ambiencePreset];
      if (pMeta) UI.toast('Crossfaded soundscape → ' + pMeta.label);
    }
    const ambPinSel = h('select', { 'aria-label': 'Scene linked soundscape preset', style: 'width:auto;min-width:170px;padding:4px 8px;font-size:.85rem' },
      [['', 'Soundscape: No change'], ['clinical', 'Pin: Clinical Ward'], ['reliquary', 'Pin: Midnight Reliquary'], ['archive', 'Pin: Empty Archive'], ['silence', 'Pin: Silence']].map(([k, l]) =>
        h('option', { value: k, selected: (scene.ambiencePreset || '') === k }, l)));
    ambPinSel.addEventListener('change', async () => {
      try {
        await M.setField(R, 'scenes', scene.id, 'ambiencePreset', ambPinSel.value);
        if (ambPinSel.value && AOF.Sound && AOF.Sound.Ambience && AOF.Sound.Ambience.isPlaying()) {
          AOF.Sound.Ambience.crossfadePreset(ambPinSel.value);
        }
        UI.toast(ambPinSel.value ? 'Pinned soundscape to this scene.' : 'Cleared scene soundscape pin.');
      } catch (er) { UI.toast(er.message); }
    });

    // Horror Writing Sprint HUD (stays alive in Focus Mode)
    const sprintDisp = h('strong', { class: 'sprint-time' }, '15:00');
    const sprintDelta = h('span', { class: 'hint' }, '+0 words this sprint');
    const sprintBarFill = h('span', { style: 'width:0%' });
    const sprintGoBtn = h('button', { type: 'button', style: 'min-height:36px;padding:4px 12px' }, 'Start Sprint');
    const fmtClock = (sec) => String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
    function updateSprintWords() {
      const diff = Math.max(0, AOF.countWords(ta.value) - sprintStartWords);
      sprintDelta.textContent = '+' + diff.toLocaleString() + ' words this sprint';
    }
    ta.addEventListener('input', updateSprintWords);
    function stopSprintTimer() {
      if (sprintTimer) { clearInterval(sprintTimer); sprintTimer = null; }
      ta.classList.remove('unforgiving-active');
      sprintGoBtn.textContent = sprintSecs < sprintTotal && sprintSecs > 0 ? 'Resume' : 'Start Sprint';
    }
    function setSprintMins(m) {
      stopSprintTimer();
      sprintTotal = m * 60; sprintSecs = sprintTotal;
      sprintStartWords = AOF.countWords(ta.value);
      blockedEdits = 0; blockedHint.textContent = '';
      sprintDisp.textContent = fmtClock(sprintSecs);
      sprintBarFill.style.width = '0%';
      updateSprintWords();
    }
    unforgivingCb.addEventListener('change', () => {
      ta.classList.toggle('unforgiving-active', !!(sprintTimer && unforgivingCb.checked));
    });
    sprintGoBtn.addEventListener('click', () => {
      if (sprintTimer) { stopSprintTimer(); return; }
      if (sprintSecs <= 0) { sprintSecs = sprintTotal; sprintStartWords = AOF.countWords(ta.value); blockedEdits = 0; blockedHint.textContent = ''; }
      sprintGoBtn.textContent = 'Pause';
      ta.classList.toggle('unforgiving-active', !!unforgivingCb.checked);
      sprintTimer = setInterval(() => {
        sprintSecs--;
        sprintDisp.textContent = fmtClock(Math.max(0, sprintSecs));
        sprintBarFill.style.width = Math.min(100, Math.round(((sprintTotal - Math.max(0, sprintSecs)) / sprintTotal) * 100)) + '%';
        updateSprintWords();
        if (sprintSecs <= 0) {
          stopSprintTimer();
          if (AOF.Sound) AOF.Sound.bell(true);
          const gained = Math.max(0, AOF.countWords(ta.value) - sprintStartWords);
          UI.toast('Writing sprint complete! +' + gained + ' words drafted' + (blockedEdits ? ' (' + blockedEdits + ' backspace impulses conquered!)' : '.'));
        }
      }, 1000);
    });
    app().onLeave(() => { stopSprintTimer(); });

    const sanctuaryHud = h('section', { class: 'sanctuary-hud noprint', 'aria-label': 'Writing Sanctuary Sprint HUD' },
      h('div', { class: 'row wrap', style: 'justify-content:space-between' },
        h('div', { class: 'row wrap' },
          h('span', { class: 'badge b-canon' }, 'Sanctuary Sprint'),
          sprintDisp,
          sprintDelta),
        h('div', { class: 'row wrap' },
          [10, 15, 25, 45].map((m) => h('button', { type: 'button', style: 'min-height:34px;padding:3px 9px;font-size:.85rem', onclick: () => setSprintMins(m) }, m + 'm')),
          sprintGoBtn,
          h('button', { type: 'button', style: 'min-height:34px;padding:3px 10px;font-size:.85rem', onclick: () => AOF.Sound && AOF.Sound.toggleDrawer() }, '🎧 Soundscape'))),
      h('div', { class: 'row wrap', style: 'justify-content:space-between;margin-top:8px' },
        h('div', { class: 'row wrap' },
          h('label', { class: 'check', style: 'margin:0;font-size:.88rem' }, unforgivingCb, 'Unforgiving Mode (lock Backspace during sprint)'),
          blockedHint),
        ambPinSel),
      h('div', { class: 'rbar', style: 'margin-top:8px' }, sprintBarFill));

    // Wave 2 (v5.2): Scene Word-Goal Progress Bar (persisted per scene in localStorage)
    const goalKey = 'aof_scene_goal_' + scene.id;
    let sceneGoal = 1000;
    try { sceneGoal = Math.max(100, Number(localStorage.getItem(goalKey)) || 1000); } catch (_) {}
    const goalFill = h('span', { style: 'width:0%;transition:width .25s ease' });
    const goalTxt = h('span', { class: 'hint', style: 'font-size:.82rem' });
    const updateGoal = () => {
      const wc = AOF.countWords(ta.value || '');
      const pct = Math.min(100, Math.round((wc / sceneGoal) * 100));
      goalFill.style.width = pct + '%';
      goalFill.style.background = pct >= 100 ? 'var(--ok)' : 'var(--ox)';
      goalTxt.textContent = wc.toLocaleString() + ' / ' + sceneGoal.toLocaleString() + 'w (' + pct + '%)';
    };
    const goalSel = h('select', { 'aria-label': 'Scene word goal', style: 'width:auto;min-height:28px;padding:1px 8px;font-size:.82rem', onchange: (e) => {
      sceneGoal = Number(e.target.value) || 1000;
      try { localStorage.setItem(goalKey, String(sceneGoal)); } catch (_) {}
      updateGoal();
    } }, [500, 1000, 1500, 2000, 3000].map((n) => h('option', { value: String(n), selected: sceneGoal === n }, 'Goal: ' + n.toLocaleString() + 'w')));
    ta.addEventListener('input', updateGoal);
    updateGoal();
    const goalStrip = h('div', { class: 'noprint', style: 'margin:6px 0 10px' },
      h('div', { class: 'row wrap', style: 'justify-content:space-between;margin-bottom:4px' }, goalTxt, goalSel),
      h('div', { class: 'rbar' }, goalFill));

    // Wave 2 (v5.2): 4-Tab Story Bible, Cast, Threat & Floorplan Peek Drawer (1-click insert at cursor)
    const bid = AOF.Story ? AOF.Story.activeBranch(R, pid) : 'main';
    const canonFacts = AOF.Story ? AOF.Story.inBranch(R, 'facts', pid, bid).filter((f) => f.status === 'canon' && !AOF.Story.isCraftFact(f)).slice(0, 10) : [];
    const castList = AOF.Story ? AOF.Story.inBranch(R, 'characters', pid, bid) : [];
    const fg = AOF.Forge ? AOF.Forge.get(R, pid, bid) : null;
    const beats = (fg && Array.isArray(fg.beats) && fg.beats.length) ? fg.beats : [];
    const motifs = (fg && Array.isArray(fg.motifs)) ? fg.motifs : [];
    const rooms = (fg && fg.floorplan && Array.isArray(fg.floorplan.rooms)) ? fg.floorplan.rooms : [];
    const threat = (fg && fg.threatAutopsy) ? fg.threatAutopsy : null;
    const sceneBetaNotes = (fg && Array.isArray(fg.betaNotes)) ? fg.betaNotes.filter((n) => !n.resolved && n.sceneId === scene.id) : [];

    let peekTab = 'canon';
    const peekTabsHost = h('div', { class: 'chips', style: 'margin:8px 0' });
    const peekBody = h('div');
    const drawPeek = () => {
      const tabs = [
        ['canon', 'Canon & Beats (' + canonFacts.length + ')'],
        ['cast', 'Cast (' + castList.length + ')'],
        ['threat', 'Threat & Motifs (' + motifs.length + ')'],
        ['rooms', 'Rooms (' + rooms.length + ')']
      ];
      UI.put(peekTabsHost, tabs.map(([k, lbl]) =>
        h('button', { type: 'button', class: 'chip' + (peekTab === k ? ' on' : ''), style: 'min-height:28px;padding:2px 9px;font-size:.82rem', onclick: () => { peekTab = k; drawPeek(); } }, lbl)));

      if (peekTab === 'canon') {
        UI.put(peekBody,
          h('div', { class: 'row wrap', style: 'margin-bottom:8px' },
            scene.pov ? h('span', { class: 'badge' }, 'POV: ' + scene.pov) : null,
            scene.tense ? h('span', { class: 'badge' }, 'Tense: ' + scene.tense) : null),
          sceneBetaNotes.length ? h('div', { style: 'margin-bottom:10px' },
            h('strong', null, 'Open Beta Reader Margin Notes for This Scene:'),
            h('ul', { class: 'hist' }, sceneBetaNotes.map((n) => h('li', null, h('span', { class: 'badge b-unresolved' }, String(n.tag || 'note').toUpperCase()), ' ', n.comment || n.snippet)))) : null,
          beats.length ? h('div', { style: 'margin-bottom:10px' },
            h('strong', null, 'Active 7-Beat Dread Spine:'),
            h('div', { class: 'chips', style: 'margin-top:6px' }, beats.map((b, i) => h('span', { class: 'badge' }, (i + 1) + '. ' + (b.label || b.title || 'Beat') + ' (' + (b.dread || 5) + '/10)')))) : null,
          canonFacts.length ? h('ul', { class: 'hist' }, canonFacts.map((f) => h('li', null, f.statement))) : h('p', { class: 'hint' }, 'No locked Canon facts in this version yet.'));
      } else if (peekTab === 'cast') {
        UI.put(peekBody, castList.length
          ? h('div', null,
              h('p', { class: 'hint', style: 'margin:0 0 6px' }, 'Tap any character to insert their name directly at your cursor:'),
              h('div', { class: 'chips' }, castList.map((c) => h('button', { type: 'button', class: 'chip', style: 'min-height:28px;padding:2px 9px;font-size:.84rem', onclick: () => V.insertAtCursor(ta, c.name) }, '+ ' + c.name + (c.role ? ' · ' + c.role : '')))))
          : h('p', { class: 'hint' }, 'No characters added yet—seed your Cast in Guided Forge or Story Bible.'));
      } else if (peekTab === 'threat') {
        UI.put(peekBody,
          threat && (threat.name || threat.euphemism || threat.rules)
            ? h('div', { style: 'margin-bottom:10px' },
                threat.name ? h('p', { style: 'margin:0 0 4px' }, h('strong', null, 'Threat: '), threat.name, ' ', h('button', { type: 'button', style: 'min-height:24px;padding:1px 7px;font-size:.78rem', onclick: () => V.insertAtCursor(ta, threat.name) }, '+ Insert')) : null,
                threat.euphemism ? h('p', { style: 'margin:0 0 4px' }, h('strong', null, 'Polite Euphemism: '), threat.euphemism, ' ', h('button', { type: 'button', style: 'min-height:24px;padding:1px 7px;font-size:.78rem', onclick: () => V.insertAtCursor(ta, threat.euphemism) }, '+ Insert')) : null,
                threat.rules ? h('p', { class: 'hint', style: 'margin:0' }, 'Rules: ' + threat.rules) : null)
            : h('p', { class: 'hint', style: 'margin:0 0 8px' }, 'Configure your Threat Autopsy in Craft Lab to pin its rules & euphemisms here.'),
          motifs.length
            ? h('div', null,
                h('strong', null, 'Recurring Motifs (tap to insert):'),
                h('div', { class: 'chips', style: 'margin-top:6px' }, motifs.map((m) => h('button', { type: 'button', class: 'chip', style: 'min-height:28px;padding:2px 9px;font-size:.84rem', onclick: () => V.insertAtCursor(ta, m.term) }, '+ ' + m.term))))
            : h('p', { class: 'hint' }, 'No motifs tracked yet—add them in Craft Lab.'));
      } else {
        UI.put(peekBody, rooms.length
          ? h('div', null,
              h('p', { class: 'hint', style: 'margin:0 0 6px' }, 'Setting Architect floorplan rooms (tap to insert at cursor):'),
              h('div', { class: 'chips' }, rooms.map((rm) => h('button', { type: 'button', class: 'chip', style: 'min-height:28px;padding:2px 9px;font-size:.84rem', onclick: () => V.insertAtCursor(ta, rm.name) }, '+ ' + rm.name + ' [' + String(rm.exit || 'open').toUpperCase() + ']'))))
          : h('p', { class: 'hint' }, 'No rooms mapped yet—sketch your floorplan in the Setting Map tab.'));
      }
    };
    drawPeek();

    const canonPin = h('details', { class: 'canon-pin noprint' },
      h('summary', null, 'Story Bible, Cast, Threat & Room Peek (' + canonFacts.length + ' canon · ' + castList.length + ' cast' + (sceneBetaNotes.length ? ' · ' + sceneBetaNotes.length + ' beta' : '') + ')'),
      peekTabsHost,
      peekBody);

    const telem = h('div', { class: 'ms-telemetry noprint', 'aria-live': 'polite' });
    const updateTelem = AOF.debounce(() => {
      if (!AOF.Microscope) return;
      const txt = ta.value || '';
      if (!txt.trim()) { telem.textContent = ''; return; }
      const r = AOF.Microscope.analyze(txt, { repo: R, pid });
      const clicheN = (r.hits.cliche || []).length;
      const wk = r.weakestParagraph;
      UI.put(telem,
        h('span', { class: 'badge b-canon' }, 'Tension ' + r.scores.overall + '%'),
        h('span', { class: 'hint' }, 'Avg ' + r.rhythm.avgLen + 'w (±' + r.rhythm.rhythmStd + 'w)'),
        h('span', { class: 'hint' }, 'Senses ' + r.senses.activeChannels + '/5'),
        h('span', { class: 'hint' }, (r.dialoguePct || 0) + '% dialogue'),
        h('span', { class: 'hint' }, 'Filters ' + r.hits.filter.length + ' · Tells ' + r.hits.tell.length + (clicheN ? ' · Clichés ' + clicheN : '')),
        wk && r.paragraphs && r.paragraphs.length > 1 ? h('button', { type: 'button', style: 'min-height:26px;padding:1px 8px;font-size:.78rem', onclick: () => { flush(); V.mutateOpen && V.mutateOpen(pid, '', wk.text, wk.recommendedLens); } }, 'Mutate weakest ¶' + wk.index + ' →') : null);
    }, 350);
    ta.addEventListener('input', updateTelem);
    updateTelem();

    const selectedOrAll = () => {
      const s0 = ta.selectionStart, s1 = ta.selectionEnd;
      if (typeof s0 === 'number' && typeof s1 === 'number' && s1 > s0) return ta.value.slice(s0, s1);
      return ta.value;
    };

    return h('section', { class: 'meditor', 'aria-label': 'Scene editor' },
      h('div', { class: 'row wrap mshead' },
        h('h2', null, scene.title),
        h('button', { type: 'button', onclick: async () => { flush(); const t = await ask('Rename scene', 'Title', scene.title); if (t != null) run(() => M.rename(R, 'scenes', scene.id, t)); } }, 'Rename'),
        focusBtn),
      h('div', { class: 'row wrap' }, status, ' · ', words),
      goalStrip,
      sanctuaryHud,
      canonPin,
      ta,
      telem,
      V.lexSidebar((t) => V.insertAtCursor(ta, t)),
      h('div', { class: 'row wrap noprint' },
        h('button', { type: 'button', class: 'primary', onclick: () => { flush(); V.microscopeOpen && V.microscopeOpen(pid, scene.id, selectedOrAll()); } }, 'Microscope X-Ray'),
        h('button', { type: 'button', onclick: () => { flush(); V.mutateOpen && V.mutateOpen(pid, scene.id, selectedOrAll()); } }, 'Mutate Prose'),
        h('button', { type: 'button', onclick: async () => {
          flush(); const l = await ask('Save a revision', 'Label (optional)', 'Draft ' + (M.revisions(R, scene.id).filter((r) => !r.auto).length + 1));
          if (l != null) run(() => M.saveRevision(R, scene.id, l, false), 'Revision saved.');
        } }, 'Save revision'),
        h('button', { type: 'button', onclick: () => { flush(); revisionsDialog(scene); } }, 'Revisions (' + M.revisions(R, scene.id).length + ')'),
        h('button', { type: 'button', onclick: async () => { flush(); const c = await run(() => M.duplicateScene(R, scene.id), 'Duplicated. The copy is right after this scene.'); if (c) { sel[pid] = c.id; app().rerender(); } } }, 'Duplicate'),
        h('button', { type: 'button', onclick: () => { flush(); run(() => M.move(R, 'scenes', scene.id, -1)); } }, 'Move up'),
        h('button', { type: 'button', onclick: () => { flush(); run(() => M.move(R, 'scenes', scene.id, 1)); } }, 'Move down'),
        h('button', { type: 'button', onclick: () => { flush(); moveToDialog(pid, scene); } }, 'Move to chapter…'),
        h('button', { type: 'button', onclick: () => { flush(); app().saveText(M.filename(scene.title, 'txt'), M.sceneText(R.get('scenes', scene.id), 'txt'), 'Scene'); } }, 'Save scene as text'),
        h('a', { class: 'btn', href: '#frag-' + pid }, 'Fragments for this scene'),
        h('button', { type: 'button', class: 'danger', onclick: async () => {
          flush();
          if (!(await UI.confirm('Delete this scene?', 'It goes to the recycle bin, with its revisions kept. You can restore it from there.', 'Delete', true))) return;
          await run(() => R.trash('scenes', scene.id), 'Moved to the recycle bin.'); delete sel[pid]; app().rerender();
        } }, 'Delete')),
      h('details', { class: 'noprint' }, h('summary', null, 'Scene notes, point of view and tense'),
        h('label', null, 'Notes (not part of the manuscript) ', notes),
        h('div', { class: 'row wrap' }, h('label', null, 'Point of view ', pov), h('label', null, 'Tense ', tense))));
  }

  function findPanel(pid) {
    const st = (findState[pid] = findState[pid] || { term: '', repl: '', caseSensitive: false, wholeWord: false });
    const results = h('div', { role: 'status' });
    const term = h('input', { type: 'search', value: st.term, 'aria-label': 'Find', oninput: (e) => { st.term = e.target.value; } });
    const repl = h('input', { type: 'text', value: st.repl, 'aria-label': 'Replace with', oninput: (e) => { st.repl = e.target.value; } });
    const cs = h('input', { type: 'checkbox', checked: st.caseSensitive, onchange: (e) => { st.caseSensitive = e.target.checked; } });
    const ww = h('input', { type: 'checkbox', checked: st.wholeWord, onchange: (e) => { st.wholeWord = e.target.checked; } });
    const opts = () => ({ caseSensitive: st.caseSensitive, wholeWord: st.wholeWord });
    function find() {
      results.textContent = '';
      if (!st.term) { UI.put(results, h('p', { class: 'hint' }, 'Type something to find.')); return; }
      const hits = M.search(repo(), pid, st.term, opts());
      const total = hits.reduce((n, x) => n + x.count, 0);
      UI.put(results, h('p', null, total ? total + ' match' + (total === 1 ? '' : 'es') + ' in ' + hits.length + ' scene' + (hits.length === 1 ? '' : 's') + '.' : 'No matches.'),
        hits.map((x) => h('div', { class: 'hit' },
          h('button', { type: 'button', class: 'link', onclick: () => { sel[pid] = x.sceneId; app().rerender(); } }, x.title + ' (' + x.count + ')'),
          x.hits.slice(0, 3).map((t) => h('p', { class: 'hint' }, '…' + t.snippet + '…')))));
    }
    return h('details', { class: 'findbox noprint' }, h('summary', null, 'Find and replace in the whole manuscript'),
      h('div', { class: 'row wrap' }, h('label', null, 'Find ', term), h('label', null, 'Replace with ', repl)),
      h('div', { class: 'row wrap' }, h('label', { class: 'check' }, cs, ' Match case'), h('label', { class: 'check' }, ww, ' Whole words'),
        h('button', { type: 'button', onclick: find }, 'Find'),
        h('button', { type: 'button', onclick: async () => {
          if (!st.term) { UI.toast('Type something to find first.'); return; }
          const hits = M.search(repo(), pid, st.term, opts()); const total = hits.reduce((n, x) => n + x.count, 0);
          if (!total) { UI.toast('No matches to replace.'); return; }
          if (!(await UI.confirm('Replace ' + total + ' match' + (total === 1 ? '' : 'es') + '?', 'This changes ' + hits.length + ' scene' + (hits.length === 1 ? '' : 's') + '. Each one is saved as a revision first, so you can undo it from Revisions.', 'Replace all'))) return;
          await run(() => M.replaceAll(repo(), pid, st.term, st.repl, opts()), (r) => 'Replaced ' + r.replaced + ' in ' + r.scenes + ' scene' + (r.scenes === 1 ? '' : 's') + '.');
        } }, 'Replace all')),
      results);
  }

  V.writeOpen = function (pid, sceneId) {
    if (sceneId) sel[pid] = sceneId;
    location.hash = '#write-' + pid;
  };

  V.write = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'write'); if (!ctx) return;
    const R = repo();
    const p = R.get('projects', pid);
    const all = M.ordered(R, pid);
    if (sel[pid] && !all.some((s) => s.id === sel[pid])) delete sel[pid];
    if (!sel[pid] && all.length) sel[pid] = all[0].id;
    const scene = sel[pid] ? R.get('scenes', sel[pid]) : null;

    UI.put(main, h('p', { class: 'lede noprint' }, 'Write here, in chapters and scenes. Everything saves as you type. Approved fragments from the Fragments tab are only added when you insert them.'));
    if (!all.length) {
      UI.put(main, h('div', { class: 'empty' },
        h('p', null, 'This manuscript is empty.'),
        h('button', { type: 'button', class: 'primary', onclick: async () => {
          const c = await M.addChapter(R, pid, 'Chapter 1'); const sc = await M.addScene(R, pid, c.id, 'Scene 1');
          sel[pid] = sc.id; app().rerender();
        } }, 'Start the first chapter')));
      return;
    }
    UI.put(main, h('div', { class: 'mslayout' }, outline(pid), scene ? editor(pid, scene) : h('p', null, 'Choose a scene.')));
    UI.put(main, findPanel(pid),
      h('details', { class: 'noprint' }, h('summary', null, 'Save, export or print the manuscript'),
        h('p', { class: 'hint' }, 'Saves every chapter and scene in order. Scene notes are not included.'),
        h('div', { class: 'row wrap' },
          AOF.ExportPro ? h('button', { type: 'button', class: 'primary', onclick: async () => {
            const auth = await ask('Export Native E-Book (.epub)', 'Author name for Title Page & Apple Books / Kindle metadata', 'Author Name');
            if (auth == null) return;
            const ep = AOF.ExportPro.buildEpubBytes(R, pid, { author: auth || 'Author' });
            AOF.ExportPro.downloadBinary(ep.filename, ep.bytes, ep.mime);
            UI.toast('Downloaded ' + ep.filename + '!');
          } }, 'E-Book (.epub)') : null,
          AOF.ExportPro ? h('button', { type: 'button', onclick: async () => {
            const auth = await ask('Export Microsoft Word (.docx)', 'Author name for Title Page', 'Author Name');
            if (auth == null) return;
            const dx = AOF.ExportPro.buildDocxBytes(R, pid, { author: auth || 'Author' });
            AOF.ExportPro.downloadBinary(dx.filename, dx.bytes, dx.mime);
            UI.toast('Downloaded ' + dx.filename + '!');
          } }, 'Word Doc (.docx)') : null,
          h('button', { type: 'button', onclick: async () => {
            const auth = await ask('Standard Manuscript Submission (.rtf)', 'Author name for title page & running header', 'Author Name');
            if (auth == null) return;
            app().saveText(M.filename(p.title, 'rtf'), M.toSubmissionRtf(R, pid, { author: auth || 'Author Name' }), 'Standard Manuscript RTF');
          } }, 'Submission (.rtf)'),
          h('button', { type: 'button', onclick: () => app().saveText(M.filename(p.title, 'xhtml'), M.toCleanXhtml(R, pid), 'Clean ePub XHTML') }, 'Clean XHTML'),
          h('button', { type: 'button', onclick: () => app().saveText(M.filename(p.title, 'txt'), M.assemble(R, pid, 'txt'), 'Manuscript') }, 'Plain text (.txt)'),
          h('button', { type: 'button', onclick: () => app().saveText(M.filename(p.title, 'md'), M.assemble(R, pid, 'md'), 'Manuscript') }, 'Markdown (.md)'),
          h('button', { type: 'button', onclick: () => printManuscript(p, R, pid) }, 'Print'))));
  };

  function printManuscript(p, R, pid) {
    const host = h('div', { class: 'printonly msprint' },
      h('h1', null, p.title),
      M.chapters(R, pid).map((c) => h('section', { class: 'pchapter' }, h('h2', null, c.title),
        M.scenes(R, pid, c.id).map((s) => h('article', null, h('h3', null, s.title), String(s.text || '').split(/\n{2,}/).map((para) => h('p', null, para)))))));
    document.body.append(host);
    document.body.classList.add('printing-ms');
    const done = () => { host.remove(); document.body.classList.remove('printing-ms'); root.removeEventListener('afterprint', done); };
    root.addEventListener('afterprint', done);
    try { root.print(); } catch (e) { done(); UI.toast('Printing is not available here.'); }
    setTimeout(() => { if (document.body.contains(host) && !root.matchMedia('print').matches) done(); }, 60000);
  }
})(typeof window !== 'undefined' ? window : globalThis);
