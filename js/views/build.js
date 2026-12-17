/* B3 screen: Story construction (guided, branching questions). */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, S = AOF.Story, Q = AOF.Q, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;
  const focus = {}; // project id -> question id being answered (in memory only)
  V.buildFocus = (pid, qid) => { if (Q.get(qid)) focus[pid] = qid; };

  function questionCard(pid, q, prev, st) {
    const repoNow = repo();
    const input = q.mode === 'multi' ? 'checkbox' : 'radio';
    const chosen = new Set(prev ? prev.optionIds || [] : []);
    const opts = (q.options || []).map((o) => h('label', { class: 'qopt' },
      h('input', { type: input, name: 'q-' + q.id, value: o.id, checked: chosen.has(o.id) }),
      h('span', null, h('strong', null, o.label), o.detail ? h('span', { class: 'hint' }, o.detail) : null)));
    const custom = q.allowCustom === false ? null : h('textarea', { rows: 2, 'aria-label': 'Your own answer', placeholder: 'Write your own answer (optional)' }, prev ? prev.customText || '' : '');
    let blanks = [];
    const blankRow = q.blank ? (() => {
      const parts = q.blank.template.split('___'), kids = [];
      parts.forEach((t, i) => {
        kids.push(t);
        if (i < parts.length - 1) { const inp = h('input', { type: 'text', class: 'blank', 'aria-label': 'Blank ' + (i + 1), value: prev && prev.blankFills ? prev.blankFills[i] || '' : '' }); blanks.push(inp); kids.push(inp); }
      });
      return h('div', { class: 'blankrow' }, h('p', { class: 'hint' }, 'Or fill in the blanks:'), h('p', null, kids));
    })() : null;
    const canonBox = q.fact ? h('input', { type: 'checkbox' }) : null;
    const keptCanon = prev ? (prev.factIds || []).map((id) => repoNow.get('facts', id)).filter((f) => f && !f.deletedAt && f.status === 'canon') : [];
    const isRevisit = prev && (prev.state === 'revisit' || prev.state === 'answered');

    async function save() {
      const optionIds = opts.map((l) => l.querySelector('input')).filter((i) => i.checked).map((i) => i.value);
      const lockedBefore = Q.status(repoNow, pid).locked.length;
      try {
        const r = await Q.answer(repoNow, pid, q.id, { optionIds, customText: custom ? custom.value : '', blankFills: blanks.map((b) => b.value), makeCanon: canonBox && canonBox.checked });
        const unlocked = lockedBefore - Q.status(repoNow, pid).locked.length;
        let msg = 'Answer saved' + (r.facts.length ? (r.facts[0].status === 'canon' ? ' and confirmed as canon.' : ' and added to the story bible as a possibility.') : '.');
        if (unlocked > 0) msg += ' ' + unlocked + (unlocked === 1 ? ' new question opened.' : ' new questions opened.');
        if (r.conflicts.length) msg = 'Saved as a possibility, because it contradicts confirmed canon. Open the story bible to decide.';
        delete focus[pid];
        UI.toast(msg);
        app().rerender();
      } catch (e) { UI.toast(e.message); }
    }
    const pNow = repoNow.get('projects', pid);
    const disp = Q.resolveDisplay ? Q.resolveDisplay(repoNow, pid, q) : { prompt: q.prompt };
    const knifeBox = h('div', { class: 'banner', style: 'display:none;margin:10px 0' });
    const updateKnife = () => {
      const checkedIds = opts.map((l) => l.querySelector('input')).filter((i) => i && i.checked).map((i) => i.value);
      const activeTags = [];
      (q.options || []).forEach((o) => { if (checkedIds.includes(o.id)) (o.emits || []).forEach((t) => activeTags.push(t)); });
      if (!activeTags.length && prev && prev.emittedTags) prev.emittedTags.forEach((t) => activeTags.push(t));
      const match = activeTags.find((t) => Q.TURN_KNIFE && Q.TURN_KNIFE[t]);
      knifeBox.innerHTML = '';
      if (!match) { knifeBox.style.display = 'none'; return; }
      knifeBox.style.display = '';
      knifeBox.appendChild(h('strong', null, 'Turn the knife: '));
      knifeBox.appendChild(document.createTextNode(Q.TURN_KNIFE[match]));
      if (custom) {
        knifeBox.appendChild(document.createTextNode(' '));
        knifeBox.appendChild(h('button', { type: 'button', style: 'min-height:28px;padding:2px 9px;font-size:.82rem;margin-left:6px', onclick: () => {
          const cur = custom.value.trim();
          custom.value = (cur ? cur + '\n' : '') + Q.TURN_KNIFE[match] + ' ';
          custom.focus();
        } }, 'Answer this in my note'));
      }
    };
    opts.forEach((l) => { const inp = l.querySelector('input'); if (inp) inp.addEventListener('change', updateKnife); });
    updateKnife();
    const bankNote = q.bank !== 'core' ? h('span', { class: 'badge' }, 'Opened by your ' + Q.BANKS[q.bank].label + ' choices') : null;
    return h('section', { class: 'qcard', 'aria-labelledby': 'qp-' + q.id },
      pNow && pNow.logline ? h('p', { class: 'specimen' }, pNow.title + ' — ' + pNow.logline) : null,
      h('p', { class: 'hint' }, Q.categoryLabel(q.category), ' ', bankNote),
      disp.notice ? h('div', { class: 'banner' }, disp.notice, disp.repairQid ? [' ', h('button', { type: 'button', onclick: async () => { await Q.revisit(repoNow, pid, disp.repairQid).catch(() => {}); focus[pid] = disp.repairQid; app().rerender(); } }, 'Answer ' + disp.repairQid + ' first')] : null) : null,
      h('h2', { id: 'qp-' + q.id }, disp.prompt),
      h('p', { class: 'why' }, h('strong', null, 'Why it matters: '), q.why),
      h('details', null, h('summary', null, 'Opportunities and complications'),
        h('p', null, h('strong', null, 'Opportunities: '), q.opportunities),
        h('p', null, h('strong', null, 'Complications: '), q.complications)),
      V.lessonLinks ? V.lessonLinks('category', q.category) : null,
      keptCanon.length ? h('p', { class: 'banner warn' }, 'Your earlier answer is confirmed canon and stays locked. A new answer is added as a possibility, and the story bible will flag any contradiction.') : null,
      opts.length ? h('fieldset', null, h('legend', null, q.mode === 'multi' ? (q.max ? 'Choose up to ' + q.max + ' (each becomes its own atomic fact)' : 'Choose any that fit (atomic facts)') : 'Choose one'), opts) : null,
      knifeBox,
      custom, custom && V.wildPanel ? V.wildPanel(pid, q, (t) => { custom.value = t; custom.focus(); }) : null, blankRow,
      canonBox ? h('label', { class: 'check' }, canonBox, ' Make this confirmed canon now (otherwise it goes to the story bible as a possibility)') : null,
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'primary', onclick: save }, 'Save answer'),
        AOF.P ? h('button', { type: 'button', onclick: () => UI.copyBox('Copy AI Prompt', 'Paste this into your own AI chat for more answer ideas. Type the one you like into your own answer box.', AOF.P.forQuestion(repoNow, pid, q)) }, 'Copy AI Prompt') : null,
        (!prev || prev.state === 'skipped') ? h('button', { type: 'button', onclick: async () => { await Q.skip(repoNow, pid, q.id); delete focus[pid]; UI.toast('Skipped. You can come back to it from the list below.'); app().rerender(); } }, 'Skip for now') : null,
        isRevisit ? h('button', { type: 'button', onclick: async () => { await Q.keepAnswer(repoNow, pid, q.id); delete focus[pid]; app().rerender(); } }, 'Keep my earlier answer') : null,
        focus[pid] ? h('button', { type: 'button', onclick: () => { delete focus[pid]; app().rerender(); } }, 'Close') : null));
  }

  V.build = function (main, pid) {
    const ctx = UI.openProject(main, pid, 'build'); if (!ctx) return;
    const r = repo(), st = Q.status(r, pid, ctx.bid), ans = Q.answers(r, pid, ctx.bid);
    const fq = focus[pid] && Q.get(focus[pid]);
    const current = fq || Q.next(r, pid, ctx.bid);
    const total = st.open.length + st.answered.length + st.skipped.length + st.revisit.length;
    UI.put(main,
      h('p', { class: 'lede' }, 'Pass 1: Answer adaptive questions to scaffold your horror DNA. When ready, move to Guided Forge to ground your pillars, seed your cast, and lock canon.'),
      h('div', { class: 'row', style: 'justify-content:space-between;margin-bottom:10px' },
        h('p', { class: 'hint', 'aria-live': 'polite', style: 'margin:0' }, st.answered.length + ' answered · ' + st.skipped.length + ' skipped · ' + (st.open.length + st.revisit.length) + ' waiting · ' + total + ' open'),
        st.answered.length >= 3 ? h('a', { class: 'btn primary', href: '#forge-' + pid }, 'Pass 2: Open Guided Forge →') : null),
      current ? questionCard(pid, current, ans[current.id], st)
        : h('section', { class: 'qcard' }, h('h2', null, 'Pass 1 scaffold complete'),
            h('p', null, st.skipped.length ? 'You skipped ' + st.skipped.length + ' question(s). You can revisit them below, or jump straight into Pass 2 Guided Forge to ground your answers and seed your cast.' : 'Every question open to this story has an answer. Ready for Pass 2!'),
            h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#forge-' + pid }, 'Continue to Guided Forge (Pass 2) →'), h('a', { class: 'btn', href: '#anatomy-' + pid }, 'Dissect Horror Anatomy →'))));

    const all = st.revisit.concat(st.open, st.skipped, st.answered);
    if (all.length) {
      const list = h('div', { class: 'qlist' });
      Q.CATEGORIES.forEach(([k, label]) => {
        const qs = all.filter((q) => q.category === k).sort((a, b) => Q.QUESTIONS.indexOf(a) - Q.QUESTIONS.indexOf(b));
        if (!qs.length) return;
        UI.put(list, h('h3', null, label), h('ul', null, qs.map((q) => {
          const a = ans[q.id];
          const state = !a ? 'Not answered' : a.state === 'answered' ? 'Answered' : a.state === 'skipped' ? 'Skipped' : 'Revisiting';
          const btn = !a ? 'Answer' : a.state === 'skipped' ? 'Answer now' : a.state === 'revisit' ? 'Continue' : 'Revisit';
          return h('li', { class: 'qrow' },
            h('div', null, h('span', { class: 'badge' + (a && a.state === 'answered' ? ' b-canon' : '') }, state), ' ', q.prompt,
              a && a.state !== 'skipped' ? h('div', { class: 'hint' }, Q.describe(q, a)) : null),
            h('button', { type: 'button', onclick: async () => {
              if (a && a.state === 'skipped') await Q.revisit(r, pid, q.id);
              else if (a && a.state === 'answered') await Q.revisit(r, pid, q.id);
              focus[pid] = q.id; app().rerender(); window.scrollTo && window.scrollTo(0, 0);
            } }, btn));
        })));
      });
      UI.put(main, h('h2', null, 'All questions for this story'), list);
    }
    if (st.locked.length) UI.put(main, h('p', { class: 'hint' }, st.locked.length + ' more questions open up as your genres and answers call for them.'));
  };
})(typeof window !== 'undefined' ? window : globalThis);
