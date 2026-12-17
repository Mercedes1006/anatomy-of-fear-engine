/* B7 screens: the lessons list and a lesson page (principle, why it works, an original weaker and
   stronger demonstration, alternatives, pitfalls and an exercise with your own practice notes).
   Also a small "Related lessons" link row used by questions and fragments. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;

  V.lessonLinks = function (kind, key) {
    const ls = AOF.lessonsFor(kind, key);
    if (!ls.length) return null;
    return h('p', { class: 'lessonlinks' }, 'Related lesson' + (ls.length > 1 ? 's' : '') + ': ',
      ...ls.flatMap((l, i) => [i ? ', ' : '', h('a', { href: '#lesson-' + l.id }, l.title)]));
  };

  function termLink(t) {
    const m = AOF.LEX && AOF.LEX.byTerm(t)[0];
    return m ? h('a', { href: '#word-' + m.id }, t) : h('span', null, t);
  }

  V.lessons = function (main) {
    const R = repo(), n = AOF.lessonsStudied(R);
    UI.put(main,
      h('h1', null, 'Lessons'),
      h('p', { class: 'lede' }, AOF.LESSONS.length + ' short lessons on how horror works on the page. Each one explains a technique, shows it in an original example, and ends with an exercise you can save. They are principles to try, not rules.'),
      h('p', { class: 'hint' }, 'Studied: ' + n + ' of ' + AOF.LESSONS.length + '. Lessons also appear beside the guided questions and fragments they relate to.'),
      ...AOF.LESSON_THEMES.map(([k, label]) => {
        const ls = AOF.LESSONS.filter((l) => l.theme === k);
        return h('section', { class: 'card' }, h('h2', null, label),
          h('ul', { class: 'lessonlist' }, ls.map((l) => {
            const u = AOF.lessonUser(R, l.id);
            return h('li', null, h('a', { href: '#lesson-' + l.id }, l.title),
              u && u.studied ? h('span', { class: 'badge' }, 'Studied') : null,
              u && u.practice ? h('span', { class: 'badge' }, 'Practice saved') : null,
              h('div', { class: 'hint' }, l.principle));
          })));
      })
    );
  };

  V.lesson = function (main, id) {
    const l = AOF.lesson(id);
    if (!l) { UI.put(main, h('h1', null, 'Lesson not found'), h('p', null, h('a', { href: '#lessons' }, 'Back to the lessons'))); return; }
    const R = repo(), u = AOF.lessonUser(R, l.id) || { studied: false, practice: '' };
    const i = AOF.LESSONS.indexOf(l), prev = AOF.LESSONS[i - 1], next = AOF.LESSONS[i + 1];
    const theme = (AOF.LESSON_THEMES.find((t) => t[0] === l.theme) || [])[1];
    const ta = h('textarea', { id: 'lesson-practice', rows: 10, 'aria-label': 'Your practice for this exercise' }, u.practice || '');
    const saveNow = async () => { try { await AOF.saveLessonUser(R, l.id, { practice: ta.value }); } catch (e) { UI.toast(e.message); } };
    const autosave = AOF.debounce(saveNow, 800);
    ta.addEventListener('input', autosave);
    app().onLeave(() => autosave.flush && autosave.flush());
    const studied = h('button', { type: 'button', class: u.studied ? '' : 'primary', 'aria-pressed': String(!!u.studied),
      onclick: async () => {
        try { const cur = AOF.lessonUser(R, l.id); await AOF.saveLessonUser(R, l.id, { studied: !(cur && cur.studied) }); app().rerender(); }
        catch (e) { UI.toast(e.message); }
      } }, u.studied ? 'Mark as not studied' : 'Mark as studied');
    const cats = (AOF.Q ? AOF.Q.CATEGORIES : []).filter(([k]) => l.categories.includes(k)).map(([, label]) => label);
    const matchedScaffolds = (AOF.SCAFFOLDS || []).filter((s) => l.scaffolds.includes(s.id));
    const latestProj = R.list('projects')[0] || null;
    UI.put(main,
      h('p', { class: 'crumbs' }, h('a', { href: '#lessons' }, 'Lessons'), ' / ', theme || ''),
      h('h1', null, l.title),
      h('p', { class: 'lede' }, l.principle),
      h('section', { class: 'card' }, h('h2', null, 'Why it tends to work'), h('p', null, l.why)),
      h('section', { class: 'card demo' }, h('h2', null, 'Demonstration'),
        h('p', { class: 'hint' }, 'Both passages are original to this app.'),
        h('p', null, h('b', null, 'Weaker: '), l.demo.weak),
        h('p', null, h('b', null, 'Stronger: '), l.demo.strong),
        h('p', null, h('b', null, 'What changed: '), l.demo.note)),
      h('section', { class: 'card' }, h('h2', null, 'Other ways to do it'), h('ul', null, l.alternatives.map((a) => h('li', null, a)))),
      h('section', { class: 'card' }, h('h2', null, 'Watch out for'), h('ul', null, l.pitfalls.map((a) => h('li', null, a)))),
      h('section', { class: 'card' }, h('h2', null, 'Try it'), h('p', null, l.tryIt),
        h('label', { for: 'lesson-practice' }, 'Your practice (saves as you type)'), ta,
        h('div', { class: 'row wrap' }, studied,
          h('button', { type: 'button', onclick: async () => { await saveNow(); app().saveText('lesson ' + l.id + ' practice.txt', l.title + '\n\nExercise: ' + l.tryIt + '\n\n' + ta.value, 'practice'); } }, 'Save practice as text'),
          latestProj && matchedScaffolds[0] ? h('a', { class: 'btn', href: '#frag-' + latestProj.id, onclick: () => V.fragPreset && V.fragPreset(latestProj.id, matchedScaffolds[0].id) }, 'Practice in Fragments (' + matchedScaffolds[0].label + ') →') : null)),
      h('section', { class: 'card' }, h('h2', null, 'Where this connects'),
        l.terms.length ? h('p', null, 'Words: ', ...l.terms.flatMap((t, k) => [k ? ', ' : '', termLink(t)])) : null,
        cats.length ? h('p', null, 'Guided questions about: ' + cats.join(', ') + '.') : null,
        matchedScaffolds.length ? h('p', null, 'Fragments: ', ...matchedScaffolds.flatMap((sc, k) => [k ? ', ' : '',
          latestProj ? h('a', { href: '#frag-' + latestProj.id, onclick: () => V.fragPreset && V.fragPreset(latestProj.id, sc.id) }, sc.label) : h('span', null, sc.label)])) : null),
      h('p', { class: 'row' },
        prev ? h('a', { href: '#lesson-' + prev.id }, 'Previous: ' + prev.title) : null,
        next ? h('a', { href: '#lesson-' + next.id }, 'Next: ' + next.title) : null)
    );
  };
  // ---------- the sample story walkthrough ----------
  V.sample = function (main) {
    const R = repo(), S = AOF.SAMPLE, p = AOF.findSample(R);
    const Q = AOF.Q;
    if (!p) {
      UI.put(main,
        h('h1', null, 'Try the sample story'),
        h('p', { class: 'lede' }, 'A guided walkthrough that shows how a story grows from a few decisions. It is a starting point, not a finished story.'),
        h('section', { class: 'card' }, h('h2', null, 'What it sets up'),
          h('ul', null, h('li', null, 'Kinds of horror: religious and body horror.'), h('li', null, 'Central fear: losing control of your own body.'), h('li', null, 'Setting: a small, isolated religious community.')),
          h('p', null, 'Everything important is left for you: what the community’s ritual is really for, who controls the changing body, whether the protagonist consented, when it happens, and how it ends.'),
          h('p', { class: 'hint' }, 'It is an ordinary project. You can rename it, change any answer, duplicate it or delete it.'),
          h('button', { type: 'button', class: 'primary', onclick: async () => {
            try { await AOF.createSample(R); UI.toast('Sample story created.'); app().rerender(); } catch (e) { UI.toast(e.message); }
          } }, 'Create the sample story')));
      return;
    }
    const ans = Q.answers(R, p.id), st = Q.status(R, p.id);
    const visible = new Set(st.open.concat(st.answered, st.skipped, st.revisit).map((q) => q.id));
    const goQ = (qid, text) => h('a', { href: '#build-' + p.id, onclick: () => V.buildFocus && V.buildFocus(p.id, qid) }, text);
    const stateOf = (qid) => { const a = ans[qid]; return a ? (a.state === 'answered' ? 'Answered' : a.state === 'skipped' ? 'Skipped' : 'To revisit') : visible.has(qid) ? 'Open' : 'Not unlocked yet'; };
    const doneOpen = S.open.filter((o) => ans[o.qid] && ans[o.qid].state === 'answered').length;
    UI.put(main,
      h('h1', null, 'Sample story walkthrough'),
      h('p', { class: 'lede' }, 'Your sample project is “', h('a', { href: '#project-' + p.id }, p.title), '”. Work through the steps in any order. Answers become possibilities in the story bible; nothing becomes canon until you confirm it.'),
      h('section', { class: 'card' }, h('h2', null, '1. Already decided'),
        h('ul', null, S.prefilled.map((a) => { const q = Q.get(a.qid); return h('li', null, h('b', null, q.prompt + ' '), (ans[a.qid] ? Q.describe(q, ans[a.qid]) || 'skipped' : 'cleared'), h('div', { class: 'hint' }, a.why, ' ', goQ(a.qid, 'Change it'))); }))),
      h('section', { class: 'card' }, h('h2', null, '2. Questions this pairing unlocked'),
        h('p', null, 'These questions appear only because the story is both religious and body horror. A story with just one of those genres would not see them.'),
        h('ul', null, S.unlockedByPair.map((qid) => h('li', null, goQ(qid, Q.get(qid).prompt), ' ', h('span', { class: 'badge' }, stateOf(qid)))))),
      h('section', { class: 'card' }, h('h2', null, '3. The big decisions, left open for you'),
        h('p', { class: 'hint' }, doneOpen + ' of ' + S.open.length + ' answered.'),
        h('ol', null, S.open.map((o) => { const l = AOF.lesson(o.lesson); return h('li', null,
          h('b', null, o.label), ' ', h('span', { class: 'badge' }, stateOf(o.qid)),
          h('div', null, o.tip),
          h('div', { class: 'hint' }, goQ(o.qid, 'Answer this question'), ' · ', h('a', { href: '#wild-' + p.id }, 'Draw a wildcard'), ...(l ? [' · Lesson: ', h('a', { href: '#lesson-' + l.id }, l.title)] : []))); }))),
      h('section', { class: 'card' }, h('h2', null, '4. When you are ready to write'),
        h('ul', null,
          h('li', null, h('a', { href: '#bible-' + p.id }, 'Story bible'), ': confirm the possibilities you want as canon.'),
          h('li', null, h('a', { href: '#frag-' + p.id, onclick: () => V.fragPreset && V.fragPreset(p.id, 'opening-line') }, 'Fragments'), ': try an opening line with as much help as you want.'),
          h('li', null, h('a', { href: '#write-' + p.id }, 'Manuscript'), ': start the first scene.'))),
      h('p', { class: 'hint' }, 'Want a fresh copy later? Delete this sample from its project page (it goes to the recycle bin) and come back here.')
    );
  };
})(typeof window !== 'undefined' ? window : globalThis);
