/* B4 screen: Wildcards tab, plus the small wildcard panel used inside each question. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, W = AOF.W, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;
  const current = {};   // panel key -> wildcard id on show (memory only)
  const chosen = {};    // project id -> Set of ids picked for combining
  const prefs = {};     // panel key -> { category, intensity }

  const pref = (key) => (prefs[key] = prefs[key] || { category: 'random', intensity: 2, pack: 'all' });

  async function run(fn, okMsg) {
    try { const r = await fn(); if (okMsg) UI.toast(typeof okMsg === 'function' ? okMsg(r) : okMsg); app().rerender(); return r; }
    catch (e) { UI.toast(e.message); return null; }
  }

  async function editDialog(r) {
    const ta = h('textarea', { rows: 5, 'aria-label': 'Wildcard text' }, W.text(r));
    const v = await UI.dialog({ title: 'Edit wildcard', body: h('div', null, h('p', { class: 'hint' }, 'Rewrite it in your own words. The original stays in the record.'), ta),
      buttons: [{ label: 'Cancel', value: null }, { label: 'Save', value: () => ta.value, kind: 'primary' }] });
    if (v != null) await run(() => W.edit(repo(), r.id, v), 'Edited.');
  }

  async function branchDialog(r) {
    const inp = h('input', { type: 'text', 'aria-label': 'Version name', value: ('What if: ' + W.text(r)).slice(0, 60) });
    const v = await UI.dialog({ title: 'Explore in a new version', body: h('div', null,
      h('p', null, 'This makes a copy of your current version and adds the wildcard there as a possibility. The version you are in now does not change.'),
      h('label', null, 'Name the new version ', inp)),
      buttons: [{ label: 'Cancel', value: null }, { label: 'Make the version', value: () => inp.value, kind: 'primary' }] });
    if (v != null) await run(() => W.branch(repo(), r.id, v), (x) => 'Made the version “' + x.branch.name + '”. Switch to it with the Version menu.');
  }

  function slotControls(r) {
    const names = Object.keys(r.slots || {});
    if (!names.length || r.category === 'combination') return null;
    return h('div', { class: 'wslots' }, h('span', { class: 'hint' }, 'Keep a part when you reroll: '),
      names.map((s) => h('label', { class: 'check wslot' },
        h('input', { type: 'checkbox', checked: !!(r.slotLocks || {})[s], disabled: r.locked, onchange: (e) => run(() => W.lockSlot(repo(), r.id, s, e.target.checked)) }),
        ' ', String(r.slots[s]).length > 60 ? String(r.slots[s]).slice(0, 57) + '…' : r.slots[s])));
  }

  function card(r, opts) {
    opts = opts || {};
    const stateLabel = { shown: 'New draw', saved: 'Saved', rejected: 'Rejected', accepted: 'Used', branched: 'Explored in a version' }[r.state];
    return h('article', { class: 'wcard' + (r.locked ? ' locked' : ''), 'aria-label': W.categoryLabel(r.category) + ' wildcard' },
      h('p', { class: 'hint' }, h('span', { class: 'badge' }, W.categoryLabel(r.category)), ' ', h('span', { class: 'badge' }, 'Intensity ' + r.intensity + ': ' + W.INTENSITY[r.intensity]),
        ' ', h('span', { class: 'badge' }, stateLabel), r.locked ? h('span', { class: 'badge b-canon' }, 'Locked') : null),
      h('p', { class: 'wtext' }, W.text(r)),
      r.editedText ? h('p', { class: 'hint' }, 'Edited. Original: ', r.text) : null,
      r.historical ? h('div', { class: 'banner hist' }, h('p', null, h('strong', null, 'Documented: '), r.historical.documented), h('p', { class: 'hint' }, r.historical.caution)) : null,
      r.move ? h('details', null, h('summary', null, 'Why this move works: ' + r.move), h('p', null, r.teach)) : null,
      opts.full !== false ? slotControls(r) : null,
      opts.actions ? h('div', { class: 'row wrap' }, opts.actions) : null);
  }

  // Actions for a draw on show.
  function drawActions(r, key, mode) {
    const R = repo();
    const a = [];
    a.push(h('button', { type: 'button', disabled: r.locked, onclick: async () => { const n = await run(() => W.reroll(R, r.id)); if (n) current[key] = n.id; app().rerender(); } }, 'Reroll'));
    a.push(h('button', { type: 'button', 'aria-pressed': String(!!r.locked), onclick: () => run(() => W.lock(R, r.id, !r.locked), r.locked ? 'Unlocked.' : 'Locked. It will not change when you reroll.') }, r.locked ? 'Unlock' : 'Lock'));
    a.push(r.state === 'saved' ? h('button', { type: 'button', disabled: true }, 'Saved') : h('button', { type: 'button', onclick: () => run(() => W.save(R, r.id), 'Saved to your wildcard list.') }, 'Save'));
    if (mode === 'question') {
      a.push(h('button', { type: 'button', class: 'primary', onclick: () => { if (opts_use[key]) opts_use[key](W.text(r), r); } }, 'Use as my answer'));
    } else {
      a.push(h('button', { type: 'button', onclick: () => editDialog(r) }, 'Edit'));
      a.push(h('button', { type: 'button', class: 'primary', onclick: () => run(() => W.accept(R, r.id), 'Added to the story bible as a possibility.') }, 'Add to story bible'));
      a.push(h('button', { type: 'button', onclick: () => branchDialog(r) }, 'Explore in a new version'));
      a.push(promptBtn(r));
    }
    a.push(h('button', { type: 'button', disabled: r.locked, onclick: async () => { await run(() => W.reject(R, r.id), 'Rejected. It will not be drawn again; find it under Rejected.'); delete current[key]; app().rerender(); } }, 'Reject'));
    return a;
  }
  const opts_use = {};
  const promptBtn = (r) => (AOF.P ? h('button', { type: 'button', onclick: () => UI.copyBox('Copy AI Prompt', 'Paste this into your own AI chat to develop the wildcard. Nothing is sent from this app.', AOF.P.forWildcard(repo(), r)) }, 'Copy AI Prompt') : null);

  function controls(pid, key, q) {
    const p = pref(key, q);
    const sel = h('select', { 'aria-label': 'Kind of wildcard', onchange: (e) => { p.category = e.target.value; } },
      W.CATEGORIES.map(([k, label]) => h('option', { value: k, selected: k === p.category }, label)));
    const packSel = W.PACKS ? h('select', { 'aria-label': 'Subgenre pack', onchange: (e) => { p.pack = e.target.value; } },
      W.PACKS.map(([k, label]) => h('option', { value: k, selected: k === (p.pack || 'all') }, label))) : null;
    const slider = h('input', { type: 'range', min: 1, max: 5, step: 1, value: p.intensity, 'aria-label': 'Intensity',
      oninput: (e) => { p.intensity = Number(e.target.value); out.textContent = p.intensity + ': ' + W.INTENSITY[p.intensity]; } });
    const out = h('output', null, p.intensity + ': ' + W.INTENSITY[p.intensity]);
    const desc = W.CATEGORIES.find((c) => c[0] === p.category);
    return h('div', { class: 'wcontrols' },
      h('label', null, 'Kind ', sel),
      packSel ? h('label', null, 'Flavor pack ', packSel) : null,
      h('label', null, 'Intensity ', slider, ' ', out),
      h('button', { type: 'button', class: 'primary', onclick: async () => {
        const prev = current[key] && repo().get('wildcards', current[key]);
        const n = await run(() => W.draw(repo(), pid, { category: p.category, pack: p.pack || 'all', intensity: p.intensity, questionId: q ? q.id : null }));
        if (n) {
          if (prev && prev.state === 'shown' && !prev.locked) await repo().purge('wildcards', prev.id);
          current[key] = n.id; app().rerender();
        }
      } }, 'Draw a wildcard'),
      desc ? h('p', { class: 'hint' }, desc[2]) : null);
  }

  // Small panel inside a question card. onUse(text) fills the custom answer box.
  V.wildPanel = function (pid, q, onUse) {
    const key = pid + ':' + q.id;
    opts_use[key] = async (text, r) => { onUse(text); await W.markUsed(repo(), r.id); UI.toast('Put into your own answer box. Edit it, then save your answer.'); };
    const r = current[key] && repo().get('wildcards', current[key]);
    const live = r && !r.deletedAt && r.state !== 'rejected' ? r : null;
    return h('details', { class: 'wpanel', open: !!live },
      h('summary', null, 'Wildcard for this question'),
      controls(pid, key, q),
      live ? card(live, { actions: drawActions(live, key, 'question') }) : null);
  };

  V.wild = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'wild'); if (!ctx) return;
    const R = repo(), key = pid + ':tab';
    const r = current[key] && R.get('wildcards', current[key]);
    const live = r && !r.deletedAt && r.state !== 'rejected' ? r : null;
    const all = W.list(R, pid);
    const saved = all.filter((x) => x.state === 'saved');
    const used = all.filter((x) => x.state === 'accepted' || x.state === 'branched');
    const rejected = all.filter((x) => x.state === 'rejected');
    const pick = (chosen[pid] = chosen[pid] || new Set());
    Array.from(pick).forEach((id) => { if (!saved.some((s) => s.id === id)) pick.delete(id); });

    UI.put(main,
      h('p', { class: 'lede' }, 'Draw an unexpected possibility, keep what sparks something, and throw the rest away. Wildcards never change your story by themselves: anything you add arrives in the story bible as a possibility, and contradiction wildcards never touch confirmed canon.'),
      controls(pid, key, null),
      live ? card(live, { actions: drawActions(live, key, 'tab') }) : h('p', { class: 'hint' }, 'No wildcard drawn yet. Choose a kind and an intensity, then draw.'));

    UI.put(main, h('h2', null, 'Saved wildcards (' + saved.length + ')'));
    if (!saved.length) UI.put(main, h('p', { class: 'hint' }, 'Wildcards you save appear here. Choose two or three to combine them.'));
    else {
      UI.put(main,
        h('div', { class: 'row' },
          h('button', { type: 'button', disabled: pick.size < 2 || pick.size > 3, onclick: async () => {
            const n = await run(() => W.combine(R, pid, Array.from(pick)), 'Combined into a new saved wildcard.');
            if (n) { pick.clear(); current[key] = n.id; app().rerender(); }
          } }, 'Combine selected (' + pick.size + ')'),
          h('span', { class: 'hint' }, ' Pick two or three.')),
        saved.map((x) => card(x, { full: false, actions: [
          h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: pick.has(x.id), onchange: (e) => { if (e.target.checked) pick.add(x.id); else pick.delete(x.id); app().rerender(); } }), ' Combine'),
          h('button', { type: 'button', onclick: () => editDialog(x) }, 'Edit'),
          h('button', { type: 'button', class: 'primary', onclick: () => run(() => W.accept(R, x.id), 'Added to the story bible as a possibility.') }, 'Add to story bible'),
          h('button', { type: 'button', onclick: () => branchDialog(x) }, 'Explore in a new version'),
          promptBtn(x),
          h('button', { type: 'button', onclick: () => run(() => W.reject(R, x.id), 'Rejected.') }, 'Reject'),
          h('button', { type: 'button', onclick: () => run(() => R.trash('wildcards', x.id), 'Moved to the recycle bin.') }, 'Delete')
        ] })));
    }
    if (used.length) UI.put(main, h('details', null, h('summary', null, 'Used (' + used.length + ')'),
      used.map((x) => card(x, { full: false, actions: [
        h('span', { class: 'hint' }, x.state === 'branched' ? 'Explored in the version “' + AOF.Story.branchName(R, pid, x.targetBranchId) + '”.' : x.factId ? 'In the story bible as a possibility.' : 'Used in an answer.'),
        h('button', { type: 'button', onclick: () => run(() => W.save(R, x.id), 'Back in your saved list.') }, 'Keep in saved list')] }))));
    if (rejected.length) UI.put(main, h('details', null, h('summary', null, 'Rejected (' + rejected.length + ')'),
      h('p', { class: 'hint' }, 'Rejected wildcards are not drawn again. Restore one if you change your mind.'),
      rejected.map((x) => card(x, { full: false, actions: [h('button', { type: 'button', onclick: () => run(() => W.restore(R, x.id), 'Restored to your saved list.') }, 'Restore')] }))));
    UI.put(main, h('p', { class: 'hint' }, 'Library: ' + W.TEMPLATES.length + ' wildcard patterns and ' + W.COMBINERS.length + ' ways to combine, plus ' + W.HISTORY.length + ' documented historical seeds. Historical wildcards show what is documented and mark where fiction begins.'));
  };
})(typeof window !== 'undefined' ? window : globalThis);
