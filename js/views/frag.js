/* B5 screen: Fragments tab (the first part of the Literary Fragment Workbench).
   Scaffolds at six assistance levels, Copy AI Prompt, paste-back, approval, comparison and insertion. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, M = AOF.M, F = AOF.F, P = AOF.P, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;
  const st = {}; // project id -> { kind, level, draft, steps, controls, compare:Set }
  const state = (pid) => (st[pid] = st[pid] || { kind: AOF.SCAFFOLDS[0].id, level: 2, draft: '', steps: {}, controls: {}, variations: 2, compare: new Set() });

  async function run(fn, okMsg) {
    try { const r = await fn(); if (okMsg) UI.toast(typeof okMsg === 'function' ? okMsg(r) : okMsg); app().rerender(); return r; }
    catch (e) { UI.toast(e.message); return null; }
  }
  const kindLabel = (k) => (AOF.scaffold(k) || { label: k === 'other' ? 'Other' : k }).label;

  function insertAtCursor(ta, text) {
    const s = ta.selectionStart != null ? ta.selectionStart : ta.value.length, e = ta.selectionEnd != null ? ta.selectionEnd : s;
    const before = ta.value.slice(0, s), after = ta.value.slice(e);
    const pad = before && !/\s$/.test(before) ? ' ' : '';
    ta.value = before + pad + text + after;
    const pos = (before + pad + text).length; ta.selectionStart = ta.selectionEnd = pos;
    ta.dispatchEvent(new Event('input')); ta.focus();
  }

  // Flexible alternate frames so Level 1 Fill-in-the-Blanks is NEVER stuck in one rigid mad-lib skeleton
  const ALT_FRAMES = {
    'opening-line': [
      { label: 'Quiet Routine Broken', template: 'Every shift, ___ ___, until ___.', hints: ['who or what (e.g., Mara)', 'the calm routine', 'the first small wrong detail'] },
      { label: 'Unspoken Rule', template: 'Nobody in ___ talks about ___, even when ___.', hints: ['place or room', 'the forbidden detail', 'what forces it into view'] },
      { label: 'Direct Confession', template: 'I knew ___ was wrong the moment ___.', hints: ['person, rule, or place', 'the concrete sensory trigger'] }
    ],
    'opening-paragraph': [
      { label: 'Polite Institution', template: 'At ___, the rule is simple: ___. Everyone smiles about it, right up until ___.', hints: ['facility / place', 'the routine rule', 'the disturbing crack'] },
      { label: 'Intimate Unease', template: '___ still smells faintly of ___. When ___ walked in, nobody looked up.', hints: ['room or setting', 'a layered smell', 'character name'] }
    ],
    'character-intro': [
      { label: 'Habit & Tell', template: '___ always ___ before speaking, as if checking whether ___.', hints: ['character name', 'small physical habit', 'hidden anxiety or rule'] },
      { label: 'Polite Mask', template: 'Everyone at ___ liked ___; only ___ noticed how still their hands stayed.', hints: ['place', 'character name', 'observant witness'] }
    ],
    'setting': [
      { label: 'Evidence of Use', template: 'Inside ___, the air carried ___. Someone had tried to hide ___, yet ___ remained.', hints: ['room name', 'smell or temperature', 'what was scrubbed/concealed', 'the lingering clue'] },
      { label: 'Clinical Stillness', template: 'The light in ___ made ___ look ___. Only the sound of ___ broke the quiet.', hints: ['room name', 'an object or surface', 'an unsettling visual detail', 'a small background sound'] }
    ],
    'object': [
      { label: 'Evidence in the Hand', template: '___ felt ___ in the palm—too ___ for something kept in ___.', hints: ['object name', 'weight or temperature', 'surprising quality', 'where it was found'] },
      { label: 'Hidden Inscription', template: 'At first glance, ___ looked ordinary, until ___ turned it over and saw ___.', hints: ['object name', 'character', 'hidden mark, date, or damage'] }
    ],
    'sensory': [
      { label: 'Layered Contrast', template: 'The air in ___ smelled first of ___, and underneath that, unmistakably of ___.', hints: ['room or hallway', 'expected clean/familiar smell', 'wrong note beneath'] },
      { label: 'Bodily First Notice', template: '___ felt it in their ___ before seeing anything: ___.', hints: ['character', 'teeth, palms, ears, or throat', 'exact physical texture or pressure'] }
    ],
    'monologue': [
      { label: 'Polite Excuse', template: 'It had to be ___. Everyone here was ___. Still, ___ checked ___ twice.', hints: ['ordinary cause', 'reassuring label', 'character', 'lock, chart, or door'] },
      { label: 'Delayed Realization', template: 'For three days ___ told themselves ___. On the fourth morning, ___ made that impossible.', hints: ['character', 'comforting lie', 'undeniable clue'] }
    ],
    'dialogue': [
      { label: 'Polite Evasion', template: '“___?” ___ asked. ___ did not look up from ___. “___.”', hints: ['the uncomfortable question', 'questioner', 'responder', 'an ordinary object/task', 'a calm deflection'] },
      { label: 'Threat Masked as Care', template: '“You seem tired, ___,” ___ said gently, setting ___ on the table. “We only want ___.”', hints: ['listener name', 'authority figure', 'charged object', 'the polite euphemism'] }
    ],
    'foreshadowing': [
      { label: 'Buried in a Joke', template: '___ laughed and remarked that ___ always ___, before changing the subject to ___.', hints: ['speaker', 'place, object, or rule', 'uncanny detail', 'ordinary distraction'] },
      { label: 'Two Uses', template: 'Beside ___ sat ___, which ___ insisted was only for ___.', hints: ['mundane landmark', 'charged object', 'host/keeper', 'innocent cover purpose'] }
    ],
    'discovery': [
      { label: 'Pattern Clicks', template: '___ opened ___ expecting ___. Instead, every page listed ___.', hints: ['character', 'drawer, file, or door', 'ordinary expectation', 'chilling pattern'] },
      { label: 'Quiet Realization', template: 'Nothing inside ___ looked violent—only ___, which meant ___.', hints: ['room or box', 'one neat wrong detail', 'the quiet dread conclusion'] }
    ],
    'transformation': [
      { label: 'Bloodless Shift', template: 'When ___ touched ___, it no longer felt ___. Worse, ___ felt oddly ___.', hints: ['character', 'skin, scar, or mirror', 'normal sensation', 'character', 'wrong calm emotion'] },
      { label: 'Observed by Another', template: '___ hadn’t noticed ___ until ___ stopped mid-sentence and stared at their ___.', hints: ['character', 'the subtle change', 'witness', 'hands, eyes, or posture'] }
    ],
    'revelation': [
      { label: 'Re-reading Kindness', template: 'Every time ___ had offered ___, it hadn’t been ___; it had been ___.', hints: ['authority/host', 'Act 1 kindness or routine', 'what we thought', 'the terrifying real purpose'] },
      { label: 'The Ledger Truth', template: 'The ___ was never meant to ___. It was built to ___.', hints: ['rule, room, or ritual', 'innocent cover purpose', 'real horrifying function'] }
    ],
    'ending-paragraph': [
      { label: 'Quiet Complicity', template: 'These days, ___ barely notices ___. When newcomers ask about ___, ___ just smiles and says ___.', hints: ['character', 'the Act 1 horror', 'the warning sign', 'character', 'polite reassuring line'] },
      { label: 'False Freedom', template: '___ lives far from ___ now, yet still wakes at ___ to check ___.', hints: ['character', 'old setting', 'specific hour', 'door, lock, or reflection'] }
    ],
    'final-sentence': [
      { label: 'Stark Short Beat', template: 'Nobody has asked about ___ since ___.', hints: ['missing person or rule', 'pivotal event'] },
      { label: 'Chilling Warmth', template: 'It feels almost like ___ now.', hints: ['home, mercy, sleep, or kindness'] }
    ],
    'title-logline': [
      { label: 'Trap Premise', template: 'Trapped inside ___, ___ uncovers ___—and must ___ before ___.', hints: ['setting', 'protagonist', 'dark secret', 'desperate choice', 'ticking clock'] },
      { label: 'Moral Dilemma', template: 'After ___, ___ realizes the only way to save ___ is to ___.', hints: ['inciting event', 'protagonist', 'beloved/self', 'unthinkable cost'] }
    ],
    'synopsis': [
      { label: 'Compact 4-Beat', template: 'Set in ___, ___ follows ___ as they discover ___. When ___, they must ___, ending with ___.', hints: ['setting', 'working title', 'protagonist', 'core horror', 'midpoint twist', 'climax action', 'final fate'] }
    ]
  };

  function storyQuickChips(pid) {
    const R = repo(), S = AOF.Story;
    const bid = S ? S.activeBranch(R, pid) : 'main';
    const out = [];
    if (S) {
      S.inBranch(R, 'characters', pid, bid).slice(0, 6).forEach((c) => out.push({ label: c.name, tag: 'Cast' }));
    }
    const fg = AOF.Forge ? AOF.Forge.get(R, pid, bid) : null;
    if (fg && fg.floorplan && Array.isArray(fg.floorplan.rooms)) {
      fg.floorplan.rooms.slice(0, 6).forEach((r) => out.push({ label: r.name, tag: 'Room' }));
    }
    if (fg && Array.isArray(fg.motifs)) {
      fg.motifs.slice(0, 5).forEach((m) => out.push({ label: m.term.toLowerCase(), tag: 'Motif' }));
    }
    if (fg && fg.threatAutopsy && fg.threatAutopsy.name) {
      out.push({ label: fg.threatAutopsy.name.slice(0, 48), tag: 'Threat' });
    }
    if (fg && fg.threatAutopsy && fg.threatAutopsy.euphemism) {
      out.push({ label: fg.threatAutopsy.euphemism.slice(0, 48), tag: 'Euphemism' });
    }
    if (fg && fg.anatomy && fg.anatomy.sensorySmell) {
      out.push({ label: fg.anatomy.sensorySmell.slice(0, 48), tag: 'Smell' });
    }
    if (fg && fg.anatomy && fg.anatomy.surfaceMask) {
      out.push({ label: fg.anatomy.surfaceMask.slice(0, 48), tag: 'Mask' });
    }
    if (S) {
      S.inBranch(R, 'facts', pid, bid).filter((f) => f.status === 'canon' && f.value && f.value.length <= 44).slice(0, 4)
        .forEach((f) => out.push({ label: f.value, tag: 'Canon' }));
    }
    return out;
  }

  // ---------- assistance levels ----------
  function levelBody(pid, sc, s, draftTa) {
    if (s.level === 1) {
      const frames = Array.isArray(sc.frames) && sc.frames.length
        ? sc.frames
        : [{ label: 'Classic Frame', template: sc.blank.template, hints: sc.blank.hints }].concat(ALT_FRAMES[sc.id] || []);
      s.frameIdx = s.frameIdx || {};
      const fIdx = (s.frameIdx[sc.id] || 0) % frames.length;
      const activeFrame = frames[fIdx];
      const parts = activeFrame.template.split('___');
      let focusedInp = null;
      const inputs = activeFrame.hints.map((hint, idx) => {
        const inp = h('input', { type: 'text', placeholder: hint, 'aria-label': hint, class: 'blank' });
        inp.addEventListener('focus', () => { focusedInp = inp; });
        if (idx === 0) focusedInp = inp;
        return inp;
      });
      const line = [];
      parts.forEach((p, i) => {
        if (p) line.push(h('span', { class: 'blank-text' }, p));
        if (inputs[i]) line.push(inputs[i]);
      });

      const storyChips = storyQuickChips(pid);
      const assemble = () => {
        let out = '';
        parts.forEach((p, i) => { out += p; if (inputs[i]) out += inputs[i].value.trim() || '(' + activeFrame.hints[i] + ')'; });
        return out.replace(/\s+([,.;:?!])/g, '$1').replace(/(^|[.?!]\s+)([a-z])/g, (_, a, b) => a + b.toUpperCase());
      };

      return h('div', null,
        h('div', { class: 'row wrap', style: 'justify-content:space-between;margin-bottom:8px' },
          h('span', { class: 'hint' }, 'Pick a sentence rhythm that fits your scene, or tap your own Cast / Rooms / Motifs below to drop them straight into any blank.'),
          frames.length > 1 ? h('div', { class: 'row wrap' }, frames.map((fr, idx) =>
            h('button', { type: 'button', class: 'chip' + (idx === fIdx ? ' on' : ''), style: 'min-height:32px;padding:2px 10px;font-size:.82rem', onclick: () => { s.frameIdx[sc.id] = idx; app().rerender(); } }, fr.label))) : null),
        h('div', { class: 'blankline' }, line),
        storyChips.length ? h('div', { style: 'margin:10px 0' },
          h('div', { class: 'hint', style: 'margin-bottom:4px' }, 'Your Story Elements (click a blank, then tap to fill):'),
          h('div', { class: 'chips' }, storyChips.map((ch) => h('button', { type: 'button', class: 'chip', style: 'min-height:32px;padding:3px 9px;font-size:.84rem', onclick: () => {
            if (focusedInp) { focusedInp.value = ch.label; focusedInp.focus(); }
          } }, ch.label, ' ', h('span', { class: 'hint', style: 'font-size:.75rem' }, '· ' + ch.tag))))) : null,
        h('div', { class: 'row wrap', style: 'margin-top:8px' },
          h('button', { type: 'button', class: 'primary', onclick: () => { insertAtCursor(draftTa, assemble()); s.used = 'scaffold'; } }, 'Add to my draft'),
          V.mutateOpen ? h('button', { type: 'button', onclick: () => V.mutateOpen(pid, '', assemble(), 'strip') }, 'Smooth & Polish in Mutation Chamber →') : null));
    }
    if (s.level === 2) {
      const storyChips = storyQuickChips(pid);
      return h('div', null,
        h('p', { class: 'hint' }, 'Tap any word, starter, or element from your own Story Bible to drop it at the cursor.'),
        storyChips.length ? h('div', null, h('p', null, h('strong', null, 'From your story')), h('div', { class: 'chips' }, storyChips.map((ch) => h('button', { type: 'button', class: 'chip', onclick: () => { insertAtCursor(draftTa, ch.label); s.used = 'scaffold'; } }, ch.label + ' (' + ch.tag + ')')))) : null,
        h('p', null, h('strong', null, 'Word bank')), h('div', { class: 'chips' }, sc.bank.map((w) => h('button', { type: 'button', class: 'chip', onclick: () => { insertAtCursor(draftTa, w); s.used = 'scaffold'; } }, w))),
        h('p', null, h('strong', null, 'Sentence starters')), h('div', { class: 'chips' }, sc.starters.map((w) => h('button', { type: 'button', class: 'chip', onclick: () => { insertAtCursor(draftTa, w); s.used = 'scaffold'; } }, w))));
    }
    if (s.level === 3) {
      const notes = s.steps[sc.id] = s.steps[sc.id] || {};
      return h('div', null, h('p', { class: 'hint' }, 'Answer each step in a few words. Your notes stay here while you work; then write the passage in the draft box using them.'),
        h('ol', { class: 'steps' }, sc.steps.map((q, i) => h('li', null, h('label', null, q, ' ',
          h('textarea', { rows: 2, 'aria-label': 'Step ' + (i + 1), oninput: (e) => { notes[i] = e.target.value; s.used = 'scaffold'; } }, notes[i] || ''))))));
    }
    if (s.level === 4) {
      return h('div', null, h('p', { class: 'hint' }, 'An original example written for this app, with notes on why it works. Study the move, then write your own version for your story.'),
        h('blockquote', { class: 'q' }, sc.example.text), h('p', null, h('strong', null, 'Why it works: '), sc.example.note));
    }
    if (s.level === 5) return aiPanel(pid, sc, s);
    return h('div', null, h('p', null, h('strong', null, 'What it is for: '), sc.purpose), h('p', null, h('strong', null, 'How to write it yourself: '), sc.howTo));
  }

  function aiPanel(pid, sc, s) {
    const c = s.controls;
    const selects = Object.entries(P.CONTROLS).map(([k, opts]) => h('label', null, ({ pov: 'Point of view', tense: 'Tense', length: 'Length', intensity: 'Horror intensity', explicitness: 'Explicitness', distance: 'Narrative distance', complexity: 'Sentence style' })[k] + ' ',
      h('select', { onchange: (e) => { c[k] = e.target.value; } }, h('option', { value: '' }, 'Leave to the AI'), opts.map((o) => h('option', { value: o, selected: c[k] === o }, o)))));
    const atmos = h('input', { type: 'text', placeholder: 'e.g. tender, clinical, suffocating', value: s.atmosphere || '', 'aria-label': 'Atmosphere', oninput: (e) => { s.atmosphere = e.target.value; } });
    const vars = h('input', { type: 'number', min: 1, max: 5, value: s.variations, 'aria-label': 'Number of variations', style: 'width:5em', oninput: (e) => { s.variations = Number(e.target.value) || 2; } });
    const scenes = M.ordered(repo(), pid);
    const exSel = h('select', { 'aria-label': 'Excerpt to include' }, h('option', { value: '' }, 'No excerpt'), scenes.map((x) => h('option', { value: x.id }, x.title)));
    const poss = h('input', { type: 'checkbox' }), chars = h('input', { type: 'checkbox', checked: true }), rej = h('input', { type: 'checkbox' });
    const extra = h('textarea', { rows: 2, 'aria-label': 'Anything else for the AI', placeholder: 'Optional: anything else the AI should know' });
    const paste = h('textarea', { rows: 6, 'aria-label': 'Paste the AI result here', placeholder: 'Paste one passage from your AI chat here.' });
    return h('div', null,
      h('p', { class: 'hint' }, 'This app does not write prose by itself. It builds a detailed prompt from your story bible (confirmed canon first) that you paste into your own Claude, ChatGPT or Gemini chat. Paste the result back below: it arrives as a candidate and never enters the manuscript until you approve and insert it.'),
      h('div', { class: 'ctlgrid' }, selects, h('label', null, 'Atmosphere ', atmos), h('label', null, 'Variations ', vars)),
      h('div', { class: 'row wrap' },
        h('label', { class: 'check' }, chars, ' Include characters'), h('label', { class: 'check' }, poss, ' Include possibilities'), h('label', { class: 'check' }, rej, ' Include rejected ideas (to avoid)'),
        h('label', null, 'Include an excerpt from ', exSel)),
      extra,
      h('button', { type: 'button', class: 'primary', onclick: () => {
        const ex = exSel.value ? (repo().get('scenes', exSel.value) || {}).text : '';
        const text = P.build(repo(), pid, { task: sc.aiTask + ' (' + sc.label + ': ' + sc.purpose + ')', controls: c, atmosphere: s.atmosphere, variations: s.variations, level: 5,
          characters: chars.checked, possibilities: poss.checked, rejected: rej.checked, excerpt: ex, extra: extra.value });
        UI.copyBox('Copy AI Prompt', 'Copy this into your own AI chat. Nothing is sent from this app, and it costs nothing here.', text);
      } }, 'Copy AI Prompt'),
      h('h3', null, 'Paste the result back'),
      paste,
      h('button', { type: 'button', onclick: async () => {
        const r = await run(() => F.add(repo(), pid, { kind: sc.id, text: paste.value, origin: 'ai-import', level: 5 }), 'Saved as a candidate. Approve it before inserting.');
        if (r) paste.value = '';
      } }, 'Save as a candidate'));
  }

  // ---------- fragment lists ----------
  async function editDialog(f) {
    const ta = h('textarea', { rows: 8, 'aria-label': 'Fragment text' }, f.text);
    const v = await UI.dialog({ title: 'Edit fragment', body: ta, buttons: [{ label: 'Cancel', value: null }, { label: 'Save', value: () => ta.value, kind: 'primary' }] });
    if (v != null) await run(() => F.edit(repo(), f.id, v), 'Saved.');
  }

  async function insertDialog(pid, f) {
    const scenes = M.ordered(repo(), pid);
    if (!scenes.length) { UI.toast('Add a chapter and a scene in the Manuscript tab first.'); return; }
    const sents = F.sentences(f.text);
    const boxes = sents.map((x) => h('input', { type: 'checkbox', checked: true }));
    const sSel = h('select', { 'aria-label': 'Scene' }, scenes.map((x) => h('option', { value: x.id }, x.title)));
    const pos = h('select', { 'aria-label': 'Where' }, h('option', { value: 'end' }, 'At the end'), h('option', { value: 'start' }, 'At the start'));
    const body = h('div', null,
      h('p', { class: 'hint' }, 'Choose the sentences to use. The scene is saved as a revision first, so you can undo this from Revisions.'),
      h('ul', { class: 'sentpick' }, sents.map((x, i) => h('li', null, h('label', { class: 'check' }, boxes[i], ' ', x.text)))),
      h('div', { class: 'row wrap' }, h('label', null, 'Scene ', sSel), h('label', null, 'Where ', pos)));
    const v = await UI.dialog({ title: 'Insert into the manuscript', body, buttons: [{ label: 'Cancel', value: null },
      { label: 'Insert', kind: 'primary', value: () => ({ sceneId: sSel.value, position: pos.value, sentences: boxes.map((b, i) => (b.checked ? i : -1)).filter((i) => i >= 0) }) }] });
    if (v) await run(() => F.insert(repo(), f.id, v.sceneId, v), 'Inserted. Open the Manuscript tab to see it in place.');
  }

  function compareDialog(list) {
    const body = h('div', { class: 'compare' }, list.map((f) => h('section', null,
      h('p', { class: 'hint' }, kindLabel(f.kind) + ' · ' + F.STATUS[f.status] + ' · ' + (F.ORIGIN[f.origin] || f.origin) + ' · ' + AOF.countWords(f.text) + ' words'),
      h('div', { class: 'ftext' }, f.text))));
    return UI.dialog({ title: 'Compare fragments', body, buttons: [{ label: 'Close', value: null, kind: 'primary' }] });
  }

  function fragCard(pid, f, s) {
    const R = repo();
    const scene = f.insertedSceneId && R.get('scenes', f.insertedSceneId);
    const a = [h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: s.compare.has(f.id), onchange: (e) => { if (e.target.checked) s.compare.add(f.id); else s.compare.delete(f.id); app().rerender(); } }), ' Compare')];
    if (f.status !== 'approved') a.push(h('button', { type: 'button', class: 'primary', onclick: () => run(() => F.setStatus(R, f.id, 'approved'), 'Approved. You can now insert it into the manuscript.') }, 'Approve'));
    if (f.status === 'approved') a.push(h('button', { type: 'button', class: 'primary', onclick: () => insertDialog(pid, f) }, 'Insert into a scene…'));
    if (f.status !== 'rejected') a.push(h('button', { type: 'button', onclick: () => run(() => F.setStatus(R, f.id, 'rejected'), 'Rejected. It stays under Rejected.') }, 'Reject'));
    if (f.status !== 'candidate') a.push(h('button', { type: 'button', onclick: () => run(() => F.setStatus(R, f.id, 'candidate'), 'Back to candidates.') }, 'Back to candidates'));
    a.push(h('button', { type: 'button', onclick: () => editDialog(f) }, 'Edit'));
    a.push(h('button', { type: 'button', onclick: () => run(() => R.trash('fragments', f.id), 'Moved to the recycle bin.') }, 'Delete'));
    return h('article', { class: 'fragcard s-' + f.status },
      h('p', { class: 'hint' }, h('span', { class: 'badge' }, kindLabel(f.kind)), ' ', h('span', { class: 'badge b-' + (f.status === 'approved' ? 'canon' : f.status === 'rejected' ? 'rejected' : 'proposed') }, F.STATUS[f.status]), ' ', F.ORIGIN[f.origin] || f.origin),
      h('div', { class: 'ftext' }, f.text),
      scene ? h('p', { class: 'hint' }, 'Inserted into “' + scene.title + '”.') : null,
      h('div', { class: 'row wrap' }, a));
  }

  V.fragPreset = (pid, kind) => { if (AOF.scaffold(kind)) state(pid).kind = kind; };

  V.frag = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'frag'); if (!ctx) return;
    const R = repo(), s = state(pid);
    const sc = AOF.scaffold(s.kind) || AOF.SCAFFOLDS[0];
    const kindSel = h('select', { 'aria-label': 'Kind of fragment', onchange: (e) => { s.kind = e.target.value; app().rerender(); } },
      Array.from(new Set(AOF.SCAFFOLDS.map((x) => x.group))).map((g) => h('optgroup', { label: g }, AOF.SCAFFOLDS.filter((x) => x.group === g).map((x) => h('option', { value: x.id, selected: x.id === sc.id }, x.label)))));
    const levels = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': 'Assistance level' }, AOF.SCAFFOLD_LEVELS.map(([n, label]) =>
      h('label', { class: 'chip' + (s.level === n ? ' on' : '') }, h('input', { type: 'radio', name: 'lvl-' + pid, value: n, checked: s.level === n, onchange: () => { s.level = n; app().rerender(); } }), ' ' + n + '. ' + label)));
    const draftTa = h('textarea', { rows: 7, class: 'fdraft', 'aria-label': 'Your draft', placeholder: 'Write your ' + sc.label.toLowerCase() + ' here.', oninput: (e) => { s.draft = e.target.value; } }, s.draft);

    UI.put(main,
      h('p', { class: 'lede' }, 'Work on one piece of the story at a time: an opening line, a character’s first appearance, a revelation. Choose how much help you want. Everything you save here is a candidate; nothing reaches the manuscript until you approve it and insert it.'),
      h('div', { class: 'row wrap' }, h('label', null, 'Fragment ', kindSel)),
      h('p', null, h('strong', null, sc.label + ': '), sc.purpose),
      V.lessonLinks ? V.lessonLinks('scaffold', sc.id) : null,
      levels,
      h('section', { class: 'levelbox' }, levelBody(pid, sc, s, draftTa)),
      s.level !== 5 ? h('section', null, h('h3', null, 'Your draft'), draftTa, V.lexSidebar((t) => insertAtCursor(draftTa, t)),
        h('div', { class: 'row wrap' },
          h('button', { type: 'button', class: 'primary', onclick: async () => {
            const r = await run(() => F.add(R, pid, { kind: sc.id, text: draftTa.value, origin: s.used || 'author', level: s.level }), 'Saved as a candidate.');
            if (r) { s.draft = ''; s.used = null; app().rerender(); }
          } }, 'Save as a candidate'),
          h('span', { class: 'hint' }, AOF.countWords(s.draft).toLocaleString() + ' words'))) : null);

    const all = F.list(R, pid);
    Array.from(s.compare).forEach((id) => { if (!all.some((f) => f.id === id)) s.compare.delete(id); });
    const groups = [['candidate', 'Candidates'], ['approved', 'Approved'], ['rejected', 'Rejected']];
    UI.put(main, h('h2', null, 'Your fragments (' + all.length + ')'),
      h('div', { class: 'row wrap' },
        h('button', { type: 'button', disabled: s.compare.size < 2 || s.compare.size > 3, onclick: () => compareDialog(all.filter((f) => s.compare.has(f.id))) }, 'Compare selected (' + s.compare.size + ')'),
        h('span', { class: 'hint' }, ' Tick two or three to see them side by side.')));
    if (!all.length) UI.put(main, h('p', { class: 'hint' }, 'No fragments yet.'));
    groups.forEach(([k, label]) => {
      const list = all.filter((f) => f.status === k);
      if (!list.length) return;
      const items = list.map((f) => fragCard(pid, f, s));
      UI.put(main, k === 'rejected' ? h('details', null, h('summary', null, label + ' (' + list.length + ')'), items) : [h('h3', null, label + ' (' + list.length + ')'), items]);
    });
    UI.put(main, h('p', { class: 'hint' }, AOF.SCAFFOLDS.length + ' horror fragment exercises, each with switchable natural sentence frames, live Story Bible quick-fill chips, guided steps, and original examples.'));
  };
})(typeof window !== 'undefined' ? window : globalThis);
