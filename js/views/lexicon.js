/* B6 screens: the Lexicon of Fear (search with filters, favorites, word bank), the word page
   (documented facts kept apart from interpretive guidance, with your review marks), and a small
   "find a word" panel used inside the Manuscript and Fragments tabs. */
(function (root) {
  'use strict';
  const AOF = root.AOF, UI = AOF.UI, h = UI.h, L = AOF.LEX, V = AOF.VIEWS;
  const app = () => AOF.app;
  const repo = () => app().repo;
  const st = { q: '', library: '', pos: '', register: '', genre: '', minI: 0, maxI: 0, favOnly: false, shown: 40 };
  V.lexPreset = (o) => { Object.assign(st, { q: '', library: '', pos: '', register: '', genre: '', minI: 0, maxI: 0, favOnly: false, shown: 40 }, o || {}); };
  const STATUS_SHORT = { draft: 'Draft', reviewed: 'Reviewed', flagged: 'Flagged' };

  async function run(fn, okMsg, rerender) {
    try { const r = await fn(); if (okMsg) UI.toast(okMsg); if (rerender !== false) app().rerender(); return r; }
    catch (e) { UI.toast(e.message); return null; }
  }

  V.insertAtCursor = function (ta, text) {
    const s = ta.selectionStart != null ? ta.selectionStart : ta.value.length, e = ta.selectionEnd != null ? ta.selectionEnd : s;
    const before = ta.value.slice(0, s), after = ta.value.slice(e);
    const pad = before && !/\s$/.test(before) ? ' ' : '';
    ta.value = before + pad + text + after;
    const pos = (before + pad + text).length; ta.selectionStart = ta.selectionEnd = pos;
    ta.dispatchEvent(new Event('input')); ta.focus();
  };

  const intensityText = (n) => n + ' of 5, ' + L.INTENSITY[n];
  const firstSentence = (s) => { const m = String(s).match(/^.*?[.!?](\s|$)/); return m ? m[0].trim() : s; };

  function opts() {
    return { library: st.library || null, pos: st.pos || null, register: st.register || null, genre: st.genre || null,
      minI: st.minI || null, maxI: st.maxI || null, only: st.favOnly ? L.favorites(repo()) : null };
  }

  function resultItem(e, favs) {
    const R = repo(), on = favs.has(e.id), status = L.status(R, e);
    const fav = h('button', { type: 'button', class: 'fav', 'aria-pressed': String(on), 'aria-label': (on ? 'Remove ' : 'Add ') + e.term + (on ? ' from' : ' to') + ' favorites',
      onclick: async () => { await run(() => L.toggleFavorite(R, e.id), null, false); const now = L.favorites(R).has(e.id); fav.setAttribute('aria-pressed', String(now)); fav.textContent = now ? '★' : '☆'; fav.setAttribute('aria-label', (now ? 'Remove ' : 'Add ') + e.term + (now ? ' from' : ' to') + ' favorites'); } }, on ? '★' : '☆');
    return h('li', { class: 'lexitem' },
      fav,
      h('div', null,
        h('a', { href: '#word-' + e.id, class: 'lexterm' }, e.term), ' ',
        h('span', { class: 'hint' }, e.pos + ' · ' + L.libraryLabel(e.library) + ' · intensity ' + e.intensity), ' ',
        h('span', { class: 'badge' + (status === 'flagged' ? ' warn' : '') }, STATUS_SHORT[status]),
        h('div', null, firstSentence(e.definition))));
  }

  function select(label, key, choices) {
    return h('label', null, label + ' ', h('select', { 'aria-label': label, onchange: (ev) => { st[key] = key === 'minI' || key === 'maxI' ? Number(ev.target.value) : ev.target.value; st.shown = 40; app().rerender(); } },
      choices.map(([v, t]) => h('option', { value: v, selected: String(st[key]) === String(v) }, t))));
  }

  // ---------- the lexicon ----------
  V.lexicon = function (main) {
    const R = repo(), c = L.counts(R), favs = L.favorites(R);
    const results = h('ul', { class: 'lexlist', 'aria-live': 'polite' });
    const count = h('p', { class: 'hint', role: 'status' });
    const fill = () => {
      const list = L.search(st.q, opts());
      count.textContent = list.length === 1 ? '1 entry matches.' : list.length + ' entries match.';
      results.replaceChildren(...list.slice(0, st.shown).map((e) => resultItem(e, favs)));
      if (list.length > st.shown) results.append(h('li', null, h('button', { type: 'button', onclick: () => { st.shown += 40; fill(); } }, 'Show more (' + (list.length - st.shown) + ' more)')));
      if (!list.length) results.append(h('li', { class: 'hint' }, 'Nothing matches. Try fewer words, a related word, or clear the filters.'));
    };
    const search = h('input', { type: 'search', value: st.q, 'aria-label': 'Search the lexicon', placeholder: 'A word, a meaning, a feeling or a sensation, e.g. cold, smell, waiting',
      oninput: AOF.debounce((ev) => { st.q = ev.target.value; st.shown = 40; fill(); }, 200) });
    const anyFilter = st.library || st.pos || st.register || st.genre || st.minI || st.maxI || st.favOnly;

    UI.put(main,
      h('p', { class: 'specimen' }, 'Reference library'),
      h('h1', null, 'The Lexicon of Fear'),
      h('p', { class: 'lede' }, 'Words for fear, the body, sacred places, decay and the uncanny, each with a definition, the shades that separate it from its near neighbours, an original example and notes on how writers can use it.'),
      h('section', { class: 'lexcounts', 'aria-label': 'Entry counts' },
        h('p', null, h('strong', null, c.total + ' entries'), ' in ' + L.LIBRARIES.length + ' libraries. ',
          'Reviewed by you: ' + c.byStatus.reviewed + '. Flagged for a fix: ' + c.byStatus.flagged + '. Still drafts: ' + c.byStatus.draft + '.'),
        h('p', { class: 'hint' }, 'Every entry was written for this app by Claude and starts as a draft. Definitions are meant to be accurate, but nothing has been checked by a person yet. Mark an entry reviewed once you are happy with it, or flag it with a note. Only reviewed entries count toward the charter’s target of 200 to 300 entries for Version 1.')),
      h('div', { class: 'lexsearch' }, search),
      h('details', { class: 'lexfilters', open: anyFilter ? true : null },
        h('summary', null, 'Filters' + (anyFilter ? ' (some are on)' : '')),
        h('div', { class: 'row wrap' },
          select('Library', 'library', [['', 'All libraries']].concat(L.LIBRARIES.map(([k, l]) => [k, l + ' (' + c.byLibrary[k] + ')']))),
          select('Part of speech', 'pos', [['', 'Any']].concat(L.partsOfSpeech().map((p) => [p, p]))),
          select('Register', 'register', [['', 'Any']].concat(Object.entries(L.REGISTERS))),
          select('Genre', 'genre', [['', 'Any']].concat(Object.entries(L.GENRES).filter(([k]) => k !== 'any'))),
          select('Intensity from', 'minI', [[0, 'Any']].concat([1, 2, 3, 4, 5].map((n) => [n, n + ', ' + L.INTENSITY[n]]))),
          select('to', 'maxI', [[0, 'Any']].concat([1, 2, 3, 4, 5].map((n) => [n, n + ', ' + L.INTENSITY[n]]))),
          h('label', { class: 'chip' }, h('input', { type: 'checkbox', checked: st.favOnly, onchange: (ev) => { st.favOnly = ev.target.checked; app().rerender(); } }), ' Favorites only (' + favs.size + ')')),
        anyFilter ? h('button', { type: 'button', onclick: () => { Object.assign(st, { library: '', pos: '', register: '', genre: '', minI: 0, maxI: 0, favOnly: false }); app().rerender(); } }, 'Clear filters') : null,
        h('p', { class: 'hint' }, 'A genre filter also keeps words marked for any kind of horror.')),
      count, results,
      h('section', null,
        h('h2', null, 'Your favorites'),
        favs.size
          ? h('div', { class: 'row wrap' },
            h('button', { type: 'button', onclick: () => app().saveText('favorite-words.txt', L.wordBank(L.entries.filter((e) => favs.has(e.id)), 'My favorite words'), 'Word bank') }, 'Save favorites as a word bank (.txt)'),
            h('button', { type: 'button', onclick: () => UI.copyBox('Word bank', 'Your favorite words, grouped by library. Copy them into a note or a prompt.', L.wordBank(L.entries.filter((e) => favs.has(e.id)), 'My favorite words')) }, 'Copy favorites'))
          : h('p', { class: 'hint' }, 'Tap the star beside any word to keep it here. Favorites are saved with your projects and included in full backups.')),
      h('section', null,
        h('h2', null, 'The libraries'),
        h('ul', { class: 'liblist' }, L.LIBRARIES.map(([k, label, desc]) => h('li', null,
          h('button', { type: 'button', class: 'linklike', onclick: () => { Object.assign(st, { library: k, q: '', shown: 40 }); app().rerender(); } }, label), ' (' + c.byLibrary[k] + '): ' + (desc || '')))),
        h('p', { class: 'hint' }, 'More libraries (emotions, materials, movement, dialogue, colour and light, historical vocabulary) come in Version 2.'))
    );
    fill();
  };

  // ---------- one word ----------
  function field(label, value) {
    if (value == null || (Array.isArray(value) && !value.length) || value === '') return null;
    return h('div', { class: 'lexfield' }, h('dt', null, label), h('dd', null, Array.isArray(value) ? value.join('; ') : value));
  }
  function termLink(t) {
    const m = L.byTerm(t)[0];
    return m ? h('a', { href: '#word-' + m.id }, t) : h('span', null, t);
  }

  V.word = function (main, id) {
    const R = repo(), e = L.get(id);
    if (!e) { UI.put(main, h('h1', null, 'Word not found'), h('p', null, 'This entry is not in the lexicon. ', h('a', { href: '#lexicon' }, 'Back to the lexicon'))); return; }
    const u = L.user(R, e.id) || {}, status = L.status(R, e), fav = !!u.favorite;
    const note = h('textarea', { rows: 3, 'aria-label': 'Your note on this entry', placeholder: 'What should change? A wrong sense, a better example, a missing nuance.' }, u.note || '');
    const rel = L.related(e);

    UI.put(main,
      h('p', { class: 'specimen' }, h('a', { href: '#lexicon' }, 'The Lexicon of Fear'), ' · ' + L.libraryLabel(e.library)),
      h('h1', null, e.term),
      h('p', { class: 'lede' }, h('em', null, e.pos), e.pronunciation ? ' · say it: ' + e.pronunciation : ''),
      h('div', { class: 'row wrap' },
        h('button', { type: 'button', 'aria-pressed': String(fav), onclick: () => run(() => L.toggleFavorite(R, e.id), fav ? 'Removed from favorites.' : 'Added to favorites.') }, fav ? '★ In favorites' : '☆ Add to favorites'),
        h('span', { class: 'badge' + (status === 'flagged' ? ' warn' : '') }, L.REVIEW[status])),
      h('section', { class: 'lexsec' },
        h('h2', null, 'Definition'),
        h('p', null, e.definition),
        h('p', { class: 'hint' }, 'The definition and part of speech are meant as plain fact. Check anything you will rely on.'),
        h('dl', null,
          field('Etymology', 'Not given. Word origins are only added from a checked source, never from memory.'))),
      h('section', { class: 'lexsec' },
        h('h2', null, 'Guidance for writers'),
        h('p', { class: 'hint' }, 'Everything below is literary judgment, not fact: how the word tends to feel, and how you might use it. Feelings and bodies vary, so treat physical responses as possibilities, not rules.'),
        h('dl', null,
          field('Connotation', e.connotation),
          field('Intensity', intensityText(e.intensity)),
          field('Register', L.REGISTERS[e.register]),
          field('Genres', e.genres.map((g) => L.GENRES[g])),
          e.synonyms.length ? h('div', { class: 'lexfield' }, h('dt', null, 'Near words and how they differ'),
            h('dd', null, h('ul', null, e.synonyms.map((s) => h('li', null, termLink(s.term), s.nuance ? ': ' + s.nuance : ''))))) : null,
          e.contrasts.length ? h('div', { class: 'lexfield' }, h('dt', null, 'Opposites and contrasts'), h('dd', null, ...e.contrasts.flatMap((t, i) => (i ? [', ', termLink(t)] : [termLink(t)])))) : null,
          field('Example (original)', e.examples),
          field('How to use it', e.applications),
          field('Watch out for', e.misuses),
          field('Typical contexts', e.contexts),
          field('What a character might do', e.behavioral),
          field('Possible physical signs', e.physical),
          field('Senses involved', e.sensory))),
      rel.length ? h('section', { class: 'lexsec' }, h('h2', null, 'Related entries'),
        h('ul', { class: 'liblist' }, rel.map((o) => h('li', null, h('a', { href: '#word-' + o.id }, o.term), ' (' + L.libraryLabel(o.library) + '): ' + firstSentence(o.definition))))) : null,
      h('section', { class: 'lexsec noprint' },
        h('h2', null, 'Your review'),
        h('p', null, 'Status: ' + L.REVIEW[status] + '.'),
        note,
        h('div', { class: 'row wrap' },
          h('button', { type: 'button', class: status === 'reviewed' ? null : 'primary', onclick: () => run(() => L.setReview(R, e.id, 'reviewed', note.value), 'Marked as reviewed.') }, 'Mark reviewed'),
          h('button', { type: 'button', onclick: () => { if (!note.value.trim()) { UI.toast('Add a note saying what needs fixing, then flag it.'); note.focus(); return; } run(() => L.setReview(R, e.id, 'flagged', note.value), 'Flagged with your note.'); } }, 'Flag for a fix'),
          status !== 'draft' ? h('button', { type: 'button', onclick: () => run(() => L.setReview(R, e.id, null, note.value), 'Back to draft.') }, 'Back to draft') : null,
          h('button', { type: 'button', onclick: () => run(() => L.setReview(R, e.id, u.review || null, note.value), 'Note saved.') }, 'Save note only'))),
      h('p', null, h('a', { href: '#lexicon' }, '← Back to the lexicon'))
    );
  };

  // ---------- find-a-word drawer for Manuscript & Fragments (v5.2: category pills + shuffle + 424 entries) ----------
  V.lexSidebar = function (onPick) {
    const out = h('ul', { class: 'lexmini' });
    const input = h('input', { type: 'search', 'aria-label': 'Find a word', placeholder: 'Search 424 words (e.g. smell, fluorescent, evasion, pulse, threshold)…' });
    let activeLib = '';
    let offset = 0;
    const quickLibs = [
      ['', 'All'], ['verbs', 'Verbs'], ['sensory', 'Sensory'], ['visceral', 'Body'],
      ['atmos', 'Places'], ['decay', 'Decay'], ['light', 'Light'], ['dialogue', 'Dialogue'],
      ['behavior', 'Behavior'], ['material', 'Materials'], ['fear', 'Fear'], ['uncanny', 'Uncanny']
    ];
    const pillHost = h('div', { class: 'chips', style: 'margin:8px 0' });
    const shuffleBtn = h('button', { type: 'button', style: 'min-height:28px;padding:2px 9px;font-size:.8rem', onclick: () => { offset += 8; fill(); } }, 'Shuffle ↻');

    const drawPills = () => {
      UI.put(pillHost, quickLibs.map(([k, lbl]) =>
        h('button', { type: 'button', class: 'chip' + (activeLib === k ? ' on' : ''), style: 'min-height:28px;padding:2px 9px;font-size:.8rem', onclick: () => {
          activeLib = k; offset = 0; drawPills(); fill();
        } }, lbl)));
    };

    const fill = () => {
      const q = input.value.trim();
      out.replaceChildren();
      if (!q && !activeLib) {
        out.append(h('li', { class: 'hint' }, 'Type a feeling, sense, or action—or tap any category pill above to browse and 1-click insert words right at your cursor.'));
        return;
      }
      const all = L.search(q, activeLib ? { library: activeLib } : {});
      if (!all.length) { out.append(h('li', { class: 'hint' }, 'No match. Try a broader term or switch category.')); return; }
      const start = all.length > 8 ? (offset % all.length) : 0;
      const slice = [];
      for (let i = 0; i < Math.min(8, all.length); i++) slice.push(all[(start + i) % all.length]);
      slice.forEach((e) => out.append(h('li', null,
        h('button', { type: 'button', style: 'min-height:26px;padding:1px 8px;font-size:.8rem', onclick: () => onPick(e.term), 'aria-label': 'Insert ' + e.term }, '+ Insert'), ' ',
        h('a', { href: '#word-' + e.id, target: null }, h('strong', null, e.term)), ' ',
        h('span', { class: 'badge', style: 'font-size:.72rem' }, e.pos), ' ',
        h('span', { class: 'hint' }, firstSentence(e.definition)))));
    };

    drawPills();
    fill();
    input.addEventListener('input', AOF.debounce(() => { offset = 0; fill(); }, 180));
    return h('details', { class: 'lexside noprint' },
      h('summary', null, 'Inline Lexicon Quick-Drawer (' + L.entries.length + ' horror words · 1-click insert)'),
      h('div', { class: 'row wrap', style: 'margin-top:8px' }, input, shuffleBtn),
      pillHost,
      out,
      h('p', { class: 'hint' }, '“+ Insert” drops the word directly at your cursor without leaving this scene.'));
  };
})(typeof window !== 'undefined' ? window : globalThis);
