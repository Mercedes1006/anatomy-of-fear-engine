/* B2 screens: story bible (facts with Canon Lock), characters, relationships, versions and snapshots, checks. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, S = AOF.Story, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;

  // ---------- project header with section tabs and the version switcher ----------
  const TABS = [['project', 'Overview'], ['build', 'Story construction'], ['forge', 'Guided Forge'], ['anatomy', 'Horror Anatomy'], ['craftlab', 'Craft Lab'], ['setting', 'Setting Map'], ['suspense', 'Suspense & Dread'], ['corkboard', 'Corkboard'], ['wild', 'Wildcards'], ['write', 'Manuscript'], ['microscope', 'Microscope'], ['mutate', 'Mutation Chamber'], ['beta', 'Book & Beta'], ['frag', 'Fragments'], ['bible', 'Story bible'], ['cast', 'Characters'], ['bonds', 'Relationships'], ['versions', 'Versions & snapshots'], ['checks', 'Checks'], ['dossier', 'Dossier & Export']];
  UI.projectHeader = function (main, pid, current) {
    const p = repo().get('projects', pid);
    const bid = S.activeBranch(repo(), pid);
    const sel = h('select', { 'aria-label': 'Version of the story', style: 'width:auto;min-width:200px' },
      S.branches(repo(), pid).map((b) => h('option', { value: b.id, selected: b.id === bid }, b.name)));
    sel.addEventListener('change', async () => {
      try { await S.switchBranch(repo(), pid, sel.value); UI.toast('Now working in “' + S.branchName(repo(), pid, sel.value) + '”.'); app().rerender(); }
      catch (e) { UI.toast(e.message); }
    });
    UI.put(main, 
      h('h1', { class: 'ptitle' }, p.title),
      h('div', { class: 'pbar' },
        h('nav', { class: 'tabs', 'aria-label': 'Project sections' }, TABS.map(([k, l]) => h('a', { href: '#' + k + '-' + pid, 'aria-current': k === current ? 'page' : null }, l))),
        h('label', { class: 'vers' }, h('span', { class: 'hint' }, 'Version'), sel)));
    return { p, bid };
  };
  // Shared guard for every project sub-page.
  function openProject(main, pid, tab) {
    const p = repo().get('projects', pid);
    if (!p || p.deletedAt) { UI.put(main, h('h1', null, 'Project not found'), h('p', null, 'It may be in the recycle bin.'), h('a', { class: 'btn', href: '#projects' }, 'All projects')); return null; }
    app().rememberProject(pid);
    return UI.projectHeader(main, pid, tab);
  }
  UI.openProject = openProject;
  const charName = (id) => { const c = repo().get('characters', id); return c && !c.deletedAt ? c.name : 'a missing character'; };
  const linesToList = (s) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean);
  const listToLines = (a) => (a || []).join('\n');

  // ---------- conflict resolution ----------
  async function resolveDialog(f) {
    const others = S.conflictsFor(repo(), f);
    const body = h('div', null,
      h('p', null, 'This possibility:'), h('blockquote', { class: 'q' }, f.statement),
      h('p', null, 'contradicts confirmed canon:'), others.map((o) => h('blockquote', { class: 'q canon' }, o.statement)),
      h('p', { class: 'hint' }, 'Nothing is lost whichever you choose. Rejected facts stay in the story bible under Rejected, with their history.'));
    const choice = await UI.dialog({ title: 'Choose what is true', body, buttons: [
      { label: 'Cancel', value: null },
      { label: 'Explore it in a new version', value: 'branch' },
      { label: 'Replace canon with this', value: 'replace' },
      { label: 'Keep canon', value: 'keep', kind: 'primary' }] });
    if (!choice) return false;
    const r = await S.resolveConflict(repo(), f.id, choice);
    if (choice === 'branch') UI.toast('Made the version “' + r.branch.name + '”. Switch to it with the Version menu.');
    else UI.toast(choice === 'keep' ? 'Canon kept. The possibility is now rejected.' : 'Canon replaced. The old fact is kept under Rejected.');
    return true;
  }

  // ---------- fact editor ----------
  async function factDialog(pid, bid, f) {
    f = f || { kind: 'other', status: 'proposed', knownBy: [], readerKnows: 'unknown' };
    const chars = S.inBranch(repo(), 'characters', pid, bid);
    const st = h('textarea', { rows: 3, id: 'fx-st' }, f.statement || '');
    const kind = h('select', { id: 'fx-kind' }, Object.entries(S.FACT_KINDS).map(([k, l]) => h('option', { value: k, selected: f.kind === k }, l)));
    const status = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': 'Status' }, Object.entries(S.STATUSES).map(([k, s]) =>
      h('label', { class: 'chip', title: s.text }, h('input', { type: 'radio', name: 'fx-status', value: k, checked: f.status === k }), s.name)));
    const subj = h('input', { type: 'text', id: 'fx-s', value: f.subject || '', placeholder: 'the rite' });
    const attr = h('input', { type: 'text', id: 'fx-a', value: f.attribute || '', placeholder: 'who may perform it' });
    const val = h('input', { type: 'text', id: 'fx-v', value: f.value || '', placeholder: 'only those already changed' });
    const knows = h('div', { class: 'chips' }, chars.length ? chars.map((c) => h('label', { class: 'chip' }, h('input', { type: 'checkbox', name: 'fx-k', value: c.id, checked: (f.knownBy || []).includes(c.id) }), c.name)) : h('span', { class: 'hint' }, 'No characters in this version yet.'));
    const reader = h('select', { id: 'fx-r' }, Object.entries(S.READER).map(([k, l]) => h('option', { value: k, selected: f.readerKnows === k }, l)));
    const note = h('textarea', { rows: 2, id: 'fx-n' }, f.note || '');
    const body = h('div', { class: 'fx' },
      f.locked ? h('div', { class: 'banner' }, 'This fact is confirmed canon and locked. You will be asked to confirm before a change to its wording or status is saved.') : null,
      h('div', { class: 'field' }, h('label', { for: 'fx-st' }, 'The fact, in a sentence'), st),
      h('div', { class: 'field' }, h('label', { for: 'fx-kind' }, 'Kind'), kind),
      h('fieldset', null, h('legend', null, 'Status'), status),
      h('details', { open: !!(f.subject || f.attribute) },
        h('summary', null, 'For automatic contradiction checks (optional)'),
        h('p', { class: 'hint' }, 'The app can only compare facts that name what they are about. Two facts with the same subject and the same detail but different answers are flagged. Facts without these are never checked, and the app will not pretend otherwise.'),
        h('div', { class: 'field' }, h('label', { for: 'fx-s' }, 'Subject'), subj),
        h('div', { class: 'field' }, h('label', { for: 'fx-a' }, 'Detail'), attr),
        h('div', { class: 'field' }, h('label', { for: 'fx-v' }, 'Answer'), val)),
      h('fieldset', null, h('legend', null, 'Characters who know it'), knows),
      h('div', { class: 'field' }, h('label', { for: 'fx-r' }, 'What the reader knows'), reader),
      h('div', { class: 'field' }, h('label', { for: 'fx-n' }, 'Note'), note));
    const read = () => ({
      statement: st.value.trim(), kind: kind.value, status: (status.querySelector('input:checked') || {}).value || 'proposed',
      subject: subj.value.trim(), attribute: attr.value.trim(), value: val.value.trim(),
      knownBy: Array.from(knows.querySelectorAll('input:checked')).map((i) => i.value), readerKnows: reader.value, note: note.value.trim()
    });
    const data = await UI.dialog({ title: f.id ? 'Edit fact' : 'Add a fact', body, buttons: [{ label: 'Cancel', value: null }, { label: 'Save', value: read, kind: 'primary' }] });
    if (!data) return;
    if (!data.statement) { UI.toast('A fact needs a sentence. Nothing was saved.'); return; }
    try {
      if (!f.id) await S.newFact(repo(), pid, Object.assign(data, { branchId: bid }));
      else await saveEdit(f, data);
      app().rerender();
    } catch (e) {
      if (e.code === 'conflict') {
        if (f.id) { UI.toast('Not saved: this change would contradict confirmed canon (' + e.conflicts.map((c) => c.statement).join('; ') + ').'); return; }
        const saved = await S.newFact(repo(), pid, Object.assign({}, data, { status: 'proposed', branchId: bid }));
        UI.toast('It contradicts confirmed canon, so it was saved as a possibility.');
        await resolveDialog(repo().get('facts', saved.id));
        app().rerender();
      } else UI.toast('Not saved. ' + e.message);
    }
  }
  async function saveEdit(f, data) {
    try { return await S.editFact(repo(), f.id, data); }
    catch (e) {
      if (e.code !== 'locked') throw e;
      const ok = await UI.confirm('Change a locked fact?', 'This fact is confirmed canon. The change will be saved, and the old wording kept in the fact’s history.', 'Change it');
      if (!ok) { UI.toast('Locked fact left unchanged.'); return null; }
      return S.editFact(repo(), f.id, data, { confirmLocked: true });
    }
  }

  // ---------- story bible ----------
  V.bible = function (main, pid) {
    const ctx = openProject(main, pid, 'bible'); if (!ctx) return;
    const facts = S.inBranch(repo(), 'facts', pid, ctx.bid).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const filter = h('select', { 'aria-label': 'Show kind', style: 'width:auto' }, h('option', { value: '' }, 'All kinds'), Object.entries(S.FACT_KINDS).map(([k, l]) => h('option', { value: k }, l)));
    const catFilter = h('select', { 'aria-label': 'Canon layer', style: 'width:auto' },
      h('option', { value: '' }, 'Diegetic & Craft'), h('option', { value: 'diegetic' }, 'Diegetic Canon only'), h('option', { value: 'craft' }, 'Craft Briefs only'));
    const list = h('div');
    function card(f) {
      const kb = (f.knownBy || []).map(charName);
      const isCraft = S.isCraftFact ? S.isCraftFact(f) : false;
      return h('article', { class: 'fact s-' + f.status },
        h('div', { class: 'fact-top' },
          h('span', { class: 'badge b-' + f.status }, S.STATUSES[f.status].name),
          h('span', { class: 'badge' }, isCraft ? 'Craft Brief' : 'Diegetic'),
          f.locked ? h('span', { class: 'badge lock' }, 'Locked') : null,
          h('span', { class: 'hint' }, S.FACT_KINDS[f.kind] || 'Other')),
        h('p', { class: 'stmt' }, f.statement),
        S.isCheckable(f) ? h('p', { class: 'hint' }, f.subject + ' · ' + f.attribute + ': ' + (f.value || '(no answer)')) : null,
        isCraft ? h('p', { class: 'hint' }, 'Non-diegetic craft/design guideline.') : h('p', { class: 'hint' }, (kb.length ? 'Known by ' + kb.join(', ') + '. ' : 'No character knows this. ') + S.READER[f.readerKnows || 'unknown'] + '.'),
        f.note ? h('p', { class: 'hint' }, f.note) : null,
        h('div', { class: 'row' },
          h('button', { type: 'button', onclick: () => factDialog(pid, ctx.bid, f) }, 'Edit'),
          f.status !== 'canon' ? h('button', { type: 'button', onclick: async () => {
            try { await S.editFact(repo(), f.id, { status: 'canon' }); UI.toast('Confirmed as canon and locked.'); }
            catch (e) { if (e.code === 'conflict') await resolveDialog(f); else UI.toast(e.message); }
            app().rerender();
          } }, 'Confirm as canon') : null,
          f.status !== 'rejected' ? h('button', { type: 'button', onclick: async () => { await saveEdit(f, { status: 'rejected' }); app().rerender(); } }, 'Reject') : null,
          h('button', { type: 'button', onclick: () => historyDialog(f) }, 'History'),
          h('button', { type: 'button', class: 'danger', onclick: async () => {
            if (f.locked && !(await UI.confirm('Delete a locked fact?', 'It goes to the recycle bin, where you can restore it.', 'Move to bin', true))) return;
            await repo().trash('facts', f.id); app().rerender();
            UI.toast('Fact moved to the recycle bin.', { label: 'Undo', run: async () => { await repo().restore('facts', f.id); app().rerender(); } });
          } }, 'Delete')));
    }
    function draw() {
      list.replaceChildren();
      const shown = facts.filter((f) => (!filter.value || f.kind === filter.value) && (!catFilter.value || (catFilter.value === 'craft' ? S.isCraftFact(f) : !S.isCraftFact(f))));
      if (!facts.length) { list.append(h('div', { class: 'empty' }, 'No facts yet. A fact is anything that is true, possible, open or rejected in this story: a rule of the horror, a place, a secret, a symbol.')); return; }
      for (const st of ['canon', 'unresolved', 'proposed', 'rejected']) {
        const group = shown.filter((f) => f.status === st);
        if (!group.length) continue;
        list.append(h('h2', null, S.STATUSES[st].name + ' (' + group.length + ')'), h('p', { class: 'hint' }, S.STATUSES[st].text), h('div', { class: 'facts' }, group.map(card)));
      }
    }
    filter.addEventListener('change', draw);
    catFilter.addEventListener('change', draw);
    const chk = S.check(repo(), pid, ctx.bid);
    const conflicts = chk.findings.filter((x) => x.kind === 'conflict').length;
    const bundled = facts.filter((f) => f.status !== 'rejected' && String(f.value || '').includes(';')).length;
    UI.put(main,
      h('p', { class: 'lede' }, 'The story bible separates Diegetic World Canon from Craft Briefs. Confirmed facts are locked: nothing changes them without your say-so.'),
      conflicts ? h('div', { class: 'banner bad' }, conflicts + ' contradiction(s) need a decision. ', h('a', { href: '#checks-' + pid }, 'Open checks')) : null,
      h('div', { class: 'row', style: 'margin-bottom:12px' },
        h('button', { type: 'button', class: 'primary', onclick: () => factDialog(pid, ctx.bid) }, 'Add a fact'),
        bundled ? h('button', { type: 'button', onclick: async () => { const n = await S.splitBundledFacts(repo(), pid, ctx.bid); UI.toast('Split ' + n + ' semicolon-bundled fact(s) into atomic facts!'); app().rerender(); } }, 'Split ' + bundled + ' Bundled Multi-Select Facts') : null,
        facts.length > 2 ? catFilter : null,
        facts.length > 4 ? filter : null),
      list);
    draw();
  };

  function historyDialog(f) {
    const rows = (f.history || []).slice().reverse().map((e) => h('li', null, h('b', null, AOF.formatDate(e.at)), ': ',
      e.from && e.to ? S.STATUSES[e.from].name + ' → ' + S.STATUSES[e.to].name + '. ' : e.to && !e.from ? 'Created as ' + S.STATUSES[e.to].name + '. ' : '',
      e.before && e.before.statement ? 'Earlier wording: “' + e.before.statement + '”. ' : '',
      e.before && 'locked' in e.before && !e.before.locked ? 'Locked. ' : e.before && e.before.locked ? 'Unlocked. ' : '',
      e.note || ''));
    return UI.dialog({ title: 'History of this fact', body: h('ul', { class: 'hist' }, rows), buttons: [{ label: 'Close', value: null, kind: 'primary' }] });
  }

  // ---------- characters ----------
  const CHAR_FIELDS = [
    ['role', 'Role in the story', 'input'], ['occupation', 'Occupation', 'input'], ['history', 'Personal history', 'text'],
    ['vulnerabilities', 'Psychological vulnerabilities', 'list'], ['beliefs', 'Beliefs', 'list'], ['contradictions', 'Internal contradictions', 'list'],
    ['moralLimits', 'Moral limits', 'list'], ['motivations', 'Motivations', 'list'], ['secrets', 'Secrets', 'list'],
    ['habits', 'Habits, gestures and private rituals', 'list'], ['notes', 'Notes', 'text']];

  V.cast = function (main, pid) {
    const ctx = openProject(main, pid, 'cast'); if (!ctx) return;
    const chars = S.inBranch(repo(), 'characters', pid, ctx.bid).sort((a, b) => a.name.localeCompare(b.name));
    async function add() {
      const name = h('input', { type: 'text', id: 'ch-name', maxlength: 120 });
      const v = await UI.dialog({ title: 'Add a character', body: h('div', { class: 'field' }, h('label', { for: 'ch-name' }, 'Name'), name), buttons: [{ label: 'Cancel', value: null }, { label: 'Add', value: () => name.value.trim(), kind: 'primary' }] });
      if (!v) return;
      const c = await repo().save('characters', { id: AOF.newId('chr'), type: 'character', projectId: pid, branchId: ctx.bid, name: v, knows: [] });
      location.hash = '#character-' + c.id;
    }
    UI.put(main,
      h('div', { class: 'row', style: 'margin-bottom:12px' },
        h('button', { type: 'button', class: 'primary', onclick: add }, 'Add a character'),
        AOF.Forge ? h('button', { type: 'button', onclick: async () => { const res = await AOF.Forge.seedCast(repo(), pid, ctx.bid); UI.toast('Seeded ' + res.characters.length + ' characters & 3 asymmetric bonds; bound ' + res.bound + ' facts!'); app().rerender(); } }, chars.length ? 'Sync & Bind Protagonist Facts' : 'Auto-Seed Cast & Bonds from Answers') : null),
      chars.length ? h('div', { class: 'cards' }, chars.map((c) => h('article', { class: 'card' },
        h('h3', null, h('a', { href: '#character-' + c.id }, c.name)),
        c.role || c.occupation ? h('p', { class: 'hint' }, [c.role, c.occupation].filter(Boolean).join(' · ')) : null,
        (c.secrets || []).length ? h('p', { class: 'hint' }, (c.secrets.length) + ' secret(s)') : null)))
        : h('div', { class: 'empty' }, 'No characters in this version yet. Click Auto-Seed Cast & Bonds above to promote the roles implied by your questionnaire.'));
  };

  V.character = function (main, cid) {
    const c0 = repo().get('characters', cid);
    if (!c0 || c0.deletedAt) { UI.put(main, h('h1', null, 'Character not found'), h('a', { class: 'btn', href: '#projects' }, 'All projects')); return; }
    const pid = c0.projectId;
    const ctx = openProject(main, pid, 'cast'); if (!ctx) return;
    if ((c0.branchId || 'main') !== ctx.bid) UI.put(main, h('div', { class: 'banner' }, 'This character belongs to the version “' + S.branchName(repo(), pid, c0.branchId || 'main') + '”, not the one you are working in.'));
    const status = h('span', { class: 'hint', 'aria-live': 'polite' });
    const name = h('input', { type: 'text', id: 'cf-name', value: c0.name, maxlength: 120 });
    const fields = {};
    CHAR_FIELDS.forEach(([k, , t]) => {
      fields[k] = t === 'input' ? h('input', { type: 'text', id: 'cf-' + k, value: c0[k] || '' }) : h('textarea', { id: 'cf-' + k, rows: t === 'list' ? 3 : 4 }, t === 'list' ? listToLines(c0[k]) : (c0[k] || ''));
    });
    const facts = S.inBranch(repo(), 'facts', pid, c0.branchId || 'main').filter((f) => f.status !== 'rejected' && !S.isCraftFact(f));
    const knows = h('div', { class: 'chips' }, facts.length ? facts.map((f) => h('label', { class: 'chip' }, h('input', { type: 'checkbox', name: 'cf-k', value: f.id, checked: (c0.knows || []).includes(f.id) }), f.statement.length > 70 ? f.statement.slice(0, 68) + '…' : f.statement)) : h('span', { class: 'hint' }, 'No diegetic facts in this version yet.'));
    async function persist() {
      const cur = repo().get('characters', cid); if (!cur || cur.deletedAt) return;
      if (!name.value.trim()) { status.textContent = 'Not saved: the name is empty.'; return; }
      const oldName = cur.name;
      cur.name = name.value.trim();
      CHAR_FIELDS.forEach(([k, , t]) => { cur[k] = t === 'list' ? linesToList(fields[k].value) : fields[k].value; });
      cur.knows = Array.from(knows.querySelectorAll('input:checked')).map((i) => i.value);
      status.textContent = 'Saving…';
      try {
        await repo().save('characters', cur);
        if (oldName !== cur.name) {
          for (const f of S.inBranch(repo(), 'facts', pid, cur.branchId || 'main')) {
            if (f.subjectRef && f.subjectRef.id === cur.id) await S.editFact(repo(), f.id, { subject: cur.name }, { confirmLocked: true, allowConflict: true });
          }
        }
        status.textContent = 'Saved';
      } catch (e) { status.textContent = 'Not saved. ' + e.message; }
    }
    const save = AOF.debounce(persist, 700);
    app().onLeave(() => save.flush());
    knows.addEventListener('change', () => save());
    const rels = S.inBranch(repo(), 'relationships', pid, c0.branchId || 'main').filter((r) => r.a === cid || r.b === cid);
    UI.put(main,
      h('p', null, h('a', { href: '#cast-' + pid }, '← All characters')),
      h('div', { class: 'split' },
        h('section', { oninput: (e) => { if (e.target.id && e.target.id.startsWith('cf-')) { status.textContent = 'Editing…'; save(); } } },
          h('div', { class: 'field' }, h('label', { for: 'cf-name' }, 'Name'), name),
          CHAR_FIELDS.map(([k, l, t]) => h('div', { class: 'field' }, h('label', { for: 'cf-' + k }, l, t === 'list' ? h('span', { class: 'hint' }, ' (one per line)') : null), fields[k])),
          h('fieldset', null, h('legend', null, 'Diegetic facts this character knows'), knows)),
        h('aside', { class: 'side' }, h('p', null, status),
          h('h3', null, 'Relationships'),
          rels.length ? h('ul', null, rels.map((r) => h('li', null, charName(r.a === cid ? r.b : r.a), ': ', r.kind || 'related'))) : h('p', { class: 'hint' }, 'None yet.'),
          h('a', { class: 'btn', href: '#bonds-' + pid }, 'Edit relationships'),
          h('p', null),
          h('button', { type: 'button', class: 'danger', onclick: async () => {
            save.flush(); await repo().trash('characters', cid); location.hash = '#cast-' + pid;
            UI.toast('Character moved to the recycle bin.', { label: 'Undo', run: async () => { await repo().restore('characters', cid); location.hash = '#character-' + cid; } });
          } }, 'Move to recycle bin'))));
  };

  // ---------- relationships (+ Phase 3 Visual Relationship Fracture Web) ----------
  const KINDS = ['family', 'spouse or partner', 'lovers', 'friends', 'mentor and pupil', 'superior and subordinate', 'rivals', 'enemies', 'confessor and penitent', 'keeper and kept', 'strangers bound by an event'];
  V.bonds = function (main, pid) {
    const ctx = openProject(main, pid, 'bonds'); if (!ctx) return;
    const chars = S.inBranch(repo(), 'characters', pid, ctx.bid);
    const rels = S.inBranch(repo(), 'relationships', pid, ctx.bid);
    async function edit(r) {
      if (chars.length < 2) { UI.toast('Add at least two characters first.'); return; }
      r = r || { a: chars[0].id, b: chars[1].id, kind: '', tension: 2, note: '' };
      const opt = (sel) => chars.map((c) => h('option', { value: c.id, selected: c.id === sel }, c.name));
      const a = h('select', { id: 'rl-a' }, opt(r.a)), b = h('select', { id: 'rl-b' }, opt(r.b));
      const kind = h('input', { type: 'text', id: 'rl-k', value: r.kind || '', list: 'rl-kinds' });
      const ten = h('input', { type: 'range', id: 'rl-t', min: 0, max: 5, step: 1, value: r.tension || 0, style: 'width:100%' });
      const note = h('textarea', { id: 'rl-n', rows: 3 }, r.note || '');
      const body = h('div', null, h('datalist', { id: 'rl-kinds' }, KINDS.map((k) => h('option', { value: k }))),
        h('div', { class: 'field' }, h('label', { for: 'rl-a' }, 'Between'), a), h('div', { class: 'field' }, h('label', { for: 'rl-b' }, 'And'), b),
        h('div', { class: 'field' }, h('label', { for: 'rl-k' }, 'Kind of bond'), kind),
        h('div', { class: 'field' }, h('label', { for: 'rl-t' }, 'Tension, 0 (calm) to 5 (breaking)'), ten),
        h('div', { class: 'field' }, h('label', { for: 'rl-n' }, 'What lies between them'), note));
      const v = await UI.dialog({ title: r.id ? 'Edit relationship' : 'Add a relationship', body, buttons: [{ label: 'Cancel', value: null }, { label: 'Save', value: () => ({ a: a.value, b: b.value, kind: kind.value.trim(), tension: Number(ten.value), note: note.value.trim() }), kind: 'primary' }] });
      if (!v) return;
      if (v.a === v.b) { UI.toast('Choose two different characters. Nothing was saved.'); return; }
      await repo().save('relationships', Object.assign({ id: AOF.newId('rel'), type: 'relationship', projectId: pid, branchId: ctx.bid }, r, v));
      app().rerender();
    }
    UI.put(main,
      h('div', { class: 'row', style: 'margin-bottom:12px' },
        h('button', { type: 'button', class: 'primary', onclick: () => edit() }, 'Add a relationship'),
        chars.length < 2 && AOF.Forge ? h('button', { type: 'button', onclick: async () => { await AOF.Forge.seedCast(repo(), pid, ctx.bid); UI.toast('Seeded cast and 3 asymmetric horror bonds!'); app().rerender(); } }, 'Auto-Seed Cast & Bonds') : null),
      chars.length >= 2 && V.relationshipWebSvg ? h('div', { style: 'margin-bottom:16px' }, h('h3', null, 'Relationship Fracture Web'), V.relationshipWebSvg(chars, rels)) : null,
      rels.length ? h('table', { class: 'ledger' }, h('thead', null, h('tr', null, h('th', null, 'Between'), h('th', null, 'Bond'), h('th', null, 'Tension'), h('th', null, ''))),
        h('tbody', null, rels.map((r) => h('tr', null, h('td', null, charName(r.a) + ' and ' + charName(r.b)), h('td', null, r.kind || '', r.note ? h('div', { class: 'hint' }, r.note) : null),
          h('td', null, String(r.tension || 0) + ' of 5'),
          h('td', null, h('div', { class: 'row' }, h('button', { type: 'button', onclick: () => edit(r) }, 'Edit'),
            h('button', { type: 'button', class: 'danger', onclick: async () => { await repo().trash('relationships', r.id); app().rerender(); UI.toast('Relationship moved to the recycle bin.', { label: 'Undo', run: async () => { await repo().restore('relationships', r.id); app().rerender(); } }); } }, 'Delete')))))))
        : h('div', { class: 'empty' }, chars.length < 2 ? 'Add at least two characters, then record what binds them.' : 'No relationships in this version yet.'));
  };

  // ---------- versions (What-If Lab + Diff + Selective Merge) and Delta Snapshots ----------
  const REASONS = { manual: 'Saved by you', 'before-rollback': 'Made automatically before a roll-back', 'before-merge': 'Made automatically before a branch merge' };
  V.versions = function (main, pid) {
    const ctx = openProject(main, pid, 'versions'); if (!ctx) return;
    const brs = S.branches(repo(), pid);
    async function newVersion(presetName, presetNote) {
      let name = presetName;
      if (!name) {
        const nm = h('input', { type: 'text', id: 'vr-n', maxlength: 120, placeholder: 'What if the protagonist is an enforcer' });
        name = await UI.dialog({ title: 'Start a parallel version', body: h('div', null, h('p', null, 'Copies every fact, character, relationship and Forge workbench of “' + S.branchName(repo(), pid, ctx.bid) + '” into a new version.'), h('div', { class: 'field' }, h('label', { for: 'vr-n' }, 'Name of the new version'), nm)), buttons: [{ label: 'Cancel', value: null }, { label: 'Create and switch to it', value: () => nm.value.trim() || 'Untitled version', kind: 'primary' }] });
      }
      if (!name) return;
      const br = await S.forkBranch(repo(), pid, ctx.bid, name, presetNote || '');
      await S.switchBranch(repo(), pid, br.id);
      UI.toast('Now working in “' + br.name + '”.'); app().rerender();
    }
    async function rename(b) {
      const nm = h('input', { type: 'text', id: 'vr-r', value: b.name, maxlength: 120 });
      const v = await UI.dialog({ title: 'Rename version', body: h('div', { class: 'field' }, h('label', { for: 'vr-r' }, 'Name'), nm), buttons: [{ label: 'Cancel', value: null }, { label: 'Save', value: () => nm.value.trim(), kind: 'primary' }] });
      if (!v) return; const cur = repo().get('branches', b.id); cur.name = v; await repo().save('branches', cur); app().rerender();
    }
    async function binVersion(b) {
      if (!(await UI.confirm('Move this version to the recycle bin?', 'Its facts, characters and relationships stay saved and come back if you restore it.', 'Move to bin', true))) return;
      if (ctx.bid === b.id) await S.switchBranch(repo(), pid, S.MAIN);
      await repo().trash('branches', b.id); app().rerender();
    }
    async function diffDialog(b) {
      const d = S.diffBranches(repo(), pid, S.MAIN, b.id);
      const body = h('div', null,
        h('p', null, 'Main: ' + d.countsA.facts + ' facts (' + d.countsA.canon + ' canon), ' + d.countsA.characters + ' characters · “' + b.name + '”: ' + d.countsB.facts + ' facts (' + d.countsB.canon + ' canon), ' + d.countsB.characters + ' characters.'),
        d.factDiffs.length ? h('ul', { class: 'hist' }, d.factDiffs.slice(0, 15).map((x) => h('li', null,
          h('strong', null, x.kind === 'changed' ? 'Changed: ' : x.kind === 'only-a' ? 'Only in Main: ' : 'Only in “' + b.name + '”: '),
          x.a ? 'Main: “' + x.a.statement + '” ' : '', x.b ? '→ Fork: “' + x.b.statement + '”' : '')))
          : h('p', { class: 'hint' }, 'No fact differences yet. Switch into “' + b.name + '” and edit answers, facts or workbenches to compare!'));
      const act = await UI.dialog({ title: 'Compare Main vs. “' + b.name + '”', body, buttons: [
        { label: 'Close', value: null },
        { label: 'Merge Facts → Main', value: 'facts' },
        { label: 'Merge Forge Workbenches → Main', value: 'forge' },
        { label: 'Promote All → Main', value: 'all', kind: 'primary' }
      ] });
      if (!act) return;
      const res = await S.mergeBranchToMain(repo(), pid, b.id, act);
      UI.toast('Merged ' + res.merged + ' change(s) into Main (automatic safety snapshot saved).');
      app().rerender();
    }
    const snaps = S.snapshots(repo(), pid);
    async function snapNow() {
      const lb = h('input', { type: 'text', id: 'sn-l', maxlength: 120, placeholder: 'Before I change the ending' });
      const v = await UI.dialog({ title: 'Take a delta snapshot', body: h('div', null, h('p', null, 'Saves a compact structural delta (and skips duplicates automatically) with SHA-256 verification.'), h('div', { class: 'field' }, h('label', { for: 'sn-l' }, 'Label'), lb)), buttons: [{ label: 'Cancel', value: null }, { label: 'Take snapshot', value: () => lb.value.trim() || 'Snapshot', kind: 'primary' }] });
      if (!v) return;
      try {
        const sn = await S.takeSnapshot(repo(), pid, v, 'manual');
        UI.toast(sn.deduplicated ? 'No changes since your latest snapshot—duplicate skipped!' : 'Saved ' + (sn.kind || 'base') + ' snapshot (' + (sn.storedBytes || 0).toLocaleString() + ' B).');
      } catch (e) { UI.toast(e.message); }
      app().rerender();
    }
    async function rollBack(s) {
      if (!(await UI.confirm('Roll back to “' + s.label + '”?', 'The project returns to how it was on ' + AOF.formatDate(s.createdAt) + '. A snapshot of how it is now is taken first, and anything made since goes to the recycle bin.', 'Roll back'))) return;
      try { const r = await S.rollBack(repo(), s.id); UI.toast('Rolled back.' + (r.binned ? ' ' + r.binned + ' newer item(s) are in the recycle bin.' : '')); } catch (e) { UI.toast(e.message); }
      app().rerender();
    }
    async function asNew(s) {
      try { const np = await S.snapshotAsNewProject(repo(), s.id); UI.toast('Opened the snapshot as a new project.'); location.hash = '#project-' + np.id; } catch (e) { UI.toast(e.message); }
    }
    const cnt = (b) => S.inBranch(repo(), 'facts', pid, b.id).length + ' facts, ' + S.inBranch(repo(), 'characters', pid, b.id).length + ' characters';
    UI.put(main,
      h('h2', null, 'What-If Branching Lab (Parallel Versions)'),
      h('p', { class: 'hint' }, 'Fork bold horror experiments safely, compare side-by-side diffs against Main, and cherry-pick winning facts or workbenches back.'),
      h('table', { class: 'ledger' }, h('tbody', null, brs.map((b) => h('tr', null,
        h('td', null, h('b', null, b.name), b.id === ctx.bid ? h('span', { class: 'badge b-canon', style: 'margin-left:8px' }, 'Working here') : null, b.note ? h('div', { class: 'hint' }, b.note) : null, b.parentBranchId ? h('div', { class: 'hint' }, 'Started from ' + S.branchName(repo(), pid, b.parentBranchId)) : null),
        h('td', { class: 'hint' }, cnt(b)),
        h('td', null, h('div', { class: 'row' },
          b.id !== ctx.bid ? h('button', { type: 'button', onclick: async () => { await S.switchBranch(repo(), pid, b.id); app().rerender(); } }, 'Work here') : null,
          b.implicit ? null : h('button', { type: 'button', onclick: () => diffDialog(b) }, 'Diff & Merge'),
          b.implicit ? null : h('button', { type: 'button', onclick: () => rename(b) }, 'Rename'),
          b.implicit ? null : h('button', { type: 'button', class: 'danger', onclick: () => binVersion(b) }, 'Delete'))))))),
      h('div', { class: 'row wrap', style: 'margin-bottom:12px' },
        h('button', { type: 'button', class: 'primary', onclick: () => newVersion() }, 'Start a parallel version'),
        h('button', { type: 'button', onclick: () => newVersion('What if: Enforcer Protagonist', 'Protagonist enforces the institution’s rules instead of working a lowly role.') }, 'Fork: Enforcer Protagonist'),
        h('button', { type: 'button', onclick: () => newVersion('What if: Beloved Already Converted', 'Partner/beloved is already inside the conversion pens on Page 1.') }, 'Fork: Beloved Already Converted'),
        h('button', { type: 'button', onclick: () => newVersion('What if: Dark Assimilation Ending', 'Protagonist accepts the white coat and becomes the next authority.') }, 'Fork: Dark Assimilation')),
      h('h2', { style: 'margin-top:32px' }, 'Delta Snapshots (SHA-256 Verified)'),
      h('p', { class: 'hint' }, 'After your first baseline snapshot, subsequent snapshots store only structural diffs and skip identical no-op saves automatically.'),
      h('button', { type: 'button', class: 'primary', onclick: snapNow, style: 'margin-bottom:12px' }, 'Take a snapshot now'),
      snaps.length ? h('table', { class: 'ledger' }, h('tbody', null, snaps.map((s) => h('tr', null,
        h('td', null, h('b', null, s.label), ' ', h('span', { class: 'badge' }, (s.kind || 'base').toUpperCase()),
          h('div', { class: 'hint' }, AOF.formatDate(s.createdAt) + ' · ' + (REASONS[s.reason] || s.reason) + (s.storedBytes ? ' · ' + s.storedBytes.toLocaleString() + ' B' + (s.fullBytes && s.storedBytes < s.fullBytes ? ' (' + Math.round((1 - s.storedBytes / s.fullBytes) * 100) + '% smaller)' : '') : '') + (s.sha256 ? ' · sha256:' + s.sha256.slice(0, 10) : ''))),
        h('td', null, h('div', { class: 'row' }, h('button', { type: 'button', onclick: () => rollBack(s) }, 'Roll back'), h('button', { type: 'button', onclick: () => asNew(s) }, 'Open as new project'),
          h('button', { type: 'button', class: 'danger', onclick: async () => { if (await UI.confirm('Delete this snapshot?', 'This cannot be undone. Any dependent delta snapshots are preserved automatically.', 'Delete', true)) { await S.deleteSnapshot(repo(), s.id); app().rerender(); } } }, 'Delete'))))))) : h('div', { class: 'empty' }, 'No snapshots yet.'));
  };

  // ---------- checks (Mechanical + Phase 4 6-Rule Horror Health Audit & Collision Synthesizer) ----------
  V.checks = function (main, pid) {
    const ctx = openProject(main, pid, 'checks'); if (!ctx) return;
    const r = S.check(repo(), pid, ctx.bid);
    const conflicts = r.findings.filter((x) => x.kind === 'conflict'), notices = r.findings.filter((x) => x.kind === 'notice');
    const rd = AOF.Forge ? AOF.Forge.readiness(repo(), pid, ctx.bid) : null;
    const audit = AOF.Forge ? AOF.Forge.audit(repo(), pid, ctx.bid) : [];
    const fg = AOF.Forge ? AOF.Forge.get(repo(), pid, ctx.bid) : null;
    const cols = AOF.Forge ? AOF.Forge.collisions(repo(), pid, ctx.bid) : [];
    const saveCols = AOF.debounce(async () => { if (fg) await AOF.Forge.save(repo(), pid, ctx.bid, { collisions: fg.collisions }); }, 500);
    app().onLeave(() => saveCols.flush());

    UI.put(main,
      h('p', { class: 'lede' }, 'Combines mechanical canon checks with a 6-Rule Horror Health Audit and Dramatic Collision Synthesizer—100% deterministic and offline.'),
      rd ? h('section', { class: 'forge-dash' },
        h('h2', null, 'Horror Readiness Score: ' + rd.overall + '%'),
        h('div', { class: 'readiness-grid' }, rd.pillars.map((pl) => h('div', { class: 'card', style: 'padding:10px 12px' },
          h('div', { class: 'row', style: 'justify-content:space-between' }, h('span', { class: 'hint' }, pl.label), h('strong', null, pl.pct + '%')),
          h('div', { class: 'rbar' }, h('span', { style: 'width:' + pl.pct + '%' })))))) : null,
      h('h2', null, '6-Rule Horror Health Audit (' + audit.length + ' open)'),
      audit.length ? audit.map((al) => h('div', { class: 'banner ' + (al.sev === 'bad' ? 'bad' : '') },
        h('p', null, h('span', { class: 'badge' }, al.rule), ' ', h('strong', null, al.title)),
        h('p', null, al.text),
        h('a', { class: 'btn', href: al.href }, al.cta + ' →')))
        : h('div', { class: 'banner ok' }, 'All 6 Horror Health Rules passed!'),
      h('h2', { style: 'margin-top:28px' }, 'Dramatic Collision Synthesizer'),
      h('p', { class: 'hint' }, 'Cross-wires your emitted horror tags into high-voltage scene sparks.'),
      h('div', { class: 'cards', style: 'margin-bottom:24px' }, cols.map((c) => {
        const ta = h('textarea', { rows: 3, placeholder: 'Sketch the scene turn or line of dialogue…' }, (fg && fg.collisions && fg.collisions[c.id]) || '');
        ta.addEventListener('input', () => { fg.collisions[c.id] = ta.value; saveCols(); });
        return h('article', { class: 'card' },
          h('span', { class: 'specimen' }, c.tags),
          h('h3', null, c.title),
          h('p', { class: 'hint' }, c.prompt),
          ta,
          h('button', { type: 'button', onclick: () => UI.copyBox('Collision Coach: ' + c.title, 'Paste into your AI chat (or run live with BYOK/Ollama).', c.prompt + '\n\nGive 2 unbearable 3-beat scene sketches using uncanny restraint.') }, 'Copy / Ask AI Coach'));
      })),
      h('h2', null, 'Mechanical Canon Checks'),
      h('table', { class: 'ledger' }, h('tbody', null,
        h('tr', null, h('th', null, 'In this version'), h('td', null, r.counts.facts + ' facts, ' + r.counts.characters + ' characters, ' + r.counts.relationships + ' relationships')),
        h('tr', null, h('th', null, 'Contradictions'), h('td', null, String(conflicts.length))),
        h('tr', null, h('th', null, 'Things worth a look'), h('td', null, String(notices.length))),
        h('tr', null, h('th', null, 'Facts that cannot be checked'), h('td', null, r.unkeyed ? r.unkeyed + ' (no subject & detail)' : 'None')))),
      conflicts.map((x) => h('div', { class: 'banner bad' }, h('b', null, x.title), h('p', null, x.text),
        x.proposedId ? h('button', { type: 'button', onclick: async () => { if (await resolveDialog(repo().get('facts', x.proposedId))) app().rerender(); } }, 'Decide') : null)),
      notices.map((x) => h('div', { class: 'banner' }, h('b', null, x.title), h('p', null, x.text))),
      !r.findings.length ? h('div', { class: 'banner ok' }, 'No mechanical contradictions in this version.') : null);
  };
})(typeof window !== 'undefined' ? window : globalThis);
