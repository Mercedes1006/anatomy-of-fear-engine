/* Story Construction engine (batch B3).
   A tag-driven pool of questions: answers emit tags, questions declare the tags they need.
   Everything is deterministic: no randomness, no AI. Banks live in js/data/q-*.js. */
(function (root) {
  'use strict';
  const AOF = root.AOF, S = AOF.Story;
  const Q = AOF.Q = {};
  const MAIN = S.MAIN;
  const err = (code, message, extra) => Object.assign(new Error(message), { code }, extra || {});

  // The 27 categories of charter section 4, in the order a story usually needs them.
  Q.CATEGORIES = [
    ['subgenre', 'Horror subgenre'], ['fear', 'Central fear'], ['setting', 'Setting'], ['period', 'Historical period'],
    ['social', 'Social environment'], ['culture', 'Cultural context'], ['protagonist', 'Protagonist'], ['occupation', 'Occupation'],
    ['history', 'Personal history'], ['vulnerability', 'Psychological vulnerabilities'], ['belief', 'Belief systems'],
    ['relationships', 'Relationships'], ['contradiction', 'Internal contradictions'], ['morals', 'Moral boundaries'],
    ['motivation', 'Motivations'], ['secrets', 'Secrets'], ['abnormality', 'Central abnormality'], ['source', 'Source of horror'],
    ['manifestation', 'How the horror shows itself'], ['conflict', 'Narrative conflict'], ['stakes', 'Stakes'],
    ['emotion', 'Emotional progression'], ['revelation', 'Revelation structure'], ['symbolism', 'Symbolism'],
    ['climax', 'Climax'], ['ending', 'Ending'], ['aftermath', 'Aftermath']
  ];
  const CAT_ORDER = {}; Q.CATEGORIES.forEach(([k], i) => { CAT_ORDER[k] = i; });
  Q.categoryLabel = (k) => (Q.CATEGORIES.find((c) => c[0] === k) || [k, k])[1];

  // Project genre labels become tags: "Religious horror" -> genre:religious, "Weird fiction" -> genre:weird-fiction.
  Q.genreTag = (label) => 'genre:' + String(label).toLowerCase().replace(/ horror$/, '').trim().replace(/\s+/g, '-');
  Q.genreFromTag = (tag) => AOF.GENRES.find((g) => Q.genreTag(g) === tag) || null;

  Q.QUESTIONS = [];
  Q.BANKS = {};
  Q.addBank = function (bank, label, questions) {
    Q.BANKS[bank] = { label, count: ((Q.BANKS[bank] || {}).count || 0) + questions.length };
    questions.forEach((q) => { q.bank = bank; Q.QUESTIONS.push(q); });
  };
  Q.get = (id) => Q.QUESTIONS.find((q) => q.id === id) || null;

  Q.answers = (repo, pid, bid) => {
    const out = {};
    S.inBranch(repo, 'answers', pid, bid || S.activeBranch(repo, pid)).forEach((a) => { out[a.questionId] = a; });
    return out;
  };

  Q.tagsFor = (repo, pid, bid) => {
    const p = repo.get('projects', pid);
    const tags = new Set((p && p.genreTags || []).map(Q.genreTag));
    Object.values(Q.answers(repo, pid, bid)).forEach((a) => { if (a.state !== 'skipped') (a.emittedTags || []).forEach((t) => tags.add(t)); });
    return tags;
  };

  Q.passes = (when, tags) => {
    if (!when) return true;
    if (when.all && !when.all.every((t) => tags.has(t))) return false;
    if (when.any && when.any.length && !when.any.some((t) => tags.has(t))) return false;
    if (when.none && when.none.some((t) => tags.has(t))) return false;
    return true;
  };

  const order = (a, b) => (CAT_ORDER[a.category] - CAT_ORDER[b.category]) || ((a.priority || 50) - (b.priority || 50)) || a.id.localeCompare(b.id);

  // Where every question stands for this project version.
  Q.status = (repo, pid, bid) => {
    bid = bid || S.activeBranch(repo, pid);
    const tags = Q.tagsFor(repo, pid, bid), ans = Q.answers(repo, pid, bid);
    const st = { open: [], answered: [], skipped: [], revisit: [], locked: [], tags };
    Q.QUESTIONS.slice().sort(order).forEach((q) => {
      const a = ans[q.id];
      if (a && a.state === 'answered') st.answered.push(q);
      else if (a && a.state === 'skipped') st.skipped.push(q);
      else if (a && a.state === 'revisit') st.revisit.push(q);
      else if (Q.passes(q.when, tags)) st.open.push(q);
      else st.locked.push(q);
    });
    return st;
  };
  // Questions waiting on you, in order: ones you asked to revisit first, then new ones.
  Q.next = (repo, pid, bid) => { const st = Q.status(repo, pid, bid); return st.revisit[0] || st.open[0] || null; };

  const optLabel = (o) => o.value || o.label;
  Q.fillBlank = (template, fills) => {
    let i = 0;
    return String(template).replace(/___/g, () => { const v = String((fills || [])[i++] || '').trim(); return v || '___'; });
  };
  Q.blankSlots = (template) => (String(template).match(/___/g) || []).length;

  // Phase 2 + Wave 1: Resolve skip-safe wording, anti-collision framing, and Turn-the-Knife probes for any question.
  Q.TURN_KNIFE = {
    'past:harm': 'Who still bears the scar—or paid the price—for the harm they caused?',
    'past:failure': 'Who died, vanished, or broke because they froze for three seconds too long?',
    'past:escape': 'What small habit from the place they fled still betrays them when they are tired?',
    'past:gap': 'Who remembers the missing hours—and refuses to tell them why they are smiling?',
    'past:loss': 'What ordinary object belonging to the dead do they still reach for by reflex?',
    'perp:balance': 'What polite slogan printed on walls or forms makes this atrocity sound humane?',
    'perp:love': 'What tender gesture does the perpetrator perform right before doing something unforgivable?',
    'perp:duty': 'Who taught the perpetrator that obedience is a form of kindness?',
    'perp:saving': 'If they stopped doing this tomorrow, what worse catastrophe do they genuinely believe would follow?',
    'perp:progress': 'How many failed earlier prototypes are still locked in the lower archive?',
    'cross:mercy': 'Who looks the protagonist in the eye and begs them to cross the line?',
    'cross:love': 'Would the person they are trying to save forgive what they become to save them?',
    'cross:gradual': 'What was the very first tiny compromise that felt too trivial to refuse?',
    'cross:belonging': 'What compliment from the group made the protagonist stop checking the exits?',
    'cage:nowhere': 'What happened to the last person who tried walking past the perimeter?',
    'cage:bond': 'Who would be punished in the protagonist’s place the moment they run?',
    'cage:belief': 'What terrifying sentence did the protagonist repeat to themselves until it felt like truth?',
    'cage:changed': 'What part of the protagonist’s body or routine now only works inside this place?',
    'contra:fascination': 'What quiet moment makes the protagonist realize how easy it would be to belong here?',
    'contra:devotion': 'What part of the horror still feels strangely like being loved?',
    'contra:obedience': 'When did following the rule start feeling safer than thinking for themselves?',
    'contra:resentment': 'Who do they secretly hope the threat notices next?',
    'fear:autonomy': 'What single involuntary movement proves their body is no longer entirely theirs?',
    'fear:complicity': 'What paperwork, signature, or small errand already binds their hands to the crime?',
    'fear:contamination': 'What harmless daily act—breathing, eating, touching a doorknob—now feels suspect?',
    'fear:identity': 'Which childhood memory no longer sounds like their own voice when they recall it?',
    'fear:perception': 'What piece of physical evidence disagrees with what every other person in the room swears happened?',
    'setting:institution': 'Which corridor smells cleanest—and what stain is that bleach working hardest to erase?',
    'setting:home': 'Which room in the house still looks untouched, as if waiting for someone who never left?',
    'setting:enclosed': 'Where does the air come from—and what happens when someone covers that vent?',
    'inst:logs': 'What happens on the day a line in the log is filled out in someone else’s handwriting?',
    'inst:reclass': 'What euphemistic stamp goes onto a folder the afternoon a staff member stops being staff?',
    'inst:coopted': 'What single phrase does the returned whistleblower repeat with the exact cadence of the director?',
    'euph:medical': 'What everyday surgical or care word makes the protagonist flinch whenever they hear it in a hallway?',
    'ident:speech': 'What do their eyes communicate in the silence after everyone assumes they can no longer understand?',
    'ident:number': 'When does the protagonist accidentally catch themselves referring to a person by their lot or room number?',
    'phil:comfort': 'What small luxury in the protagonist’s own life depends directly on not looking behind the curtain?',
    'phil:mercy': 'At what exact moment does “ending their suffering” become convenient for the people in charge?',
    'consent:pressured': 'What polite silence in the room made saying “no” feel socially impossible?',
    'consent:gladly': 'What did they think they were agreeing to—and which clause in the fine print did they skim?',
    'ending:cyclical': 'What small gesture from Act 1 does the protagonist perform for the new arrival on the final page?',
    'ending:pyrrhic': 'They survived—so why can they no longer bear the sound of a locked door or a quiet room?'
  };
  Q.resolveDisplay = (repo, pid, q, bid) => {
    bid = bid || S.activeBranch(repo, pid);
    const ans = Q.answers(repo, pid, bid), tags = Q.tagsFor(repo, pid, bid);
    let prompt = q.prompt, notice = null, repairQid = null;
    if (q.id === 'C-020' || q.requiresAnswered) {
      const parentId = q.requiresAnswered || 'C-019';
      const pa = ans[parentId];
      if (!pa || pa.state === 'skipped') {
        prompt = q.fallbackPrompt || 'What extreme pressure could push the protagonist across a sacred moral line?';
        notice = 'Skip-safe wording active: you skipped ' + parentId + ' (defining the moral line). Answer ' + parentId + ' anytime to anchor what gets broken.';
        repairQid = parentId;
      }
    }
    if (q.id === 'C-012' && tags.has('prot:servant')) {
      prompt = 'Since they work in a lowly role (C-010), what exact daily task gives them disturbing access to the horror?';
      notice = 'Anti-collision probe active: narrows your lowly role into the specific physical work that puts them inches from the truth.';
    }
    return { prompt, notice, repairQid };
  };

  // Save an answer. Multi-select emits one atomic fact per chosen item so each can be locked/revealed independently.
  Q.answer = async (repo, pid, qid, input) => {
    const q = Q.get(qid); if (!q) throw err('missing', 'Unknown question.');
    input = input || {};
    const bid = S.activeBranch(repo, pid);
    const optionIds = (input.optionIds || []).filter((id) => (q.options || []).some((o) => o.id === id));
    if (q.mode === 'single' && optionIds.length > 1) optionIds.length = 1;
    if (q.max && optionIds.length > q.max) throw err('too_many', 'Choose at most ' + q.max + ' for this question.');
    const customText = String(input.customText || '').trim();
    const blankFills = (input.blankFills || []).map((s) => String(s || '').trim());
    const blankText = q.blank && blankFills.some(Boolean) ? Q.fillBlank(q.blank.template, blankFills) : '';
    if (blankText.includes('___')) throw err('blank_incomplete', 'Fill in every blank, or clear them all.');
    const chosen = optionIds.map((id) => q.options.find((o) => o.id === id));
    const values = chosen.map(optLabel).concat(customText ? [customText] : [], blankText ? [blankText] : []);
    if (!values.length) throw err('empty', 'Choose an option, write your own answer or fill in the blanks. Or skip the question.');

    const emitted = new Set(q.emits || []);
    chosen.forEach((o) => (o.emits || []).forEach((t) => emitted.add(t)));
    if (customText || blankText) (q.emitsOnCustom || []).forEach((t) => emitted.add(t));

    const prev = Q.answers(repo, pid, bid)[qid];
    const result = { kept: [], removed: 0, conflicts: [], facts: [] };
    if (prev) {
      for (const fid of prev.factIds || []) {
        const f = repo.get('facts', fid);
        if (!f || f.deletedAt) continue;
        if (f.status === 'canon') result.kept.push(f);
        else if (f.origin === 'questionnaire:' + qid) { await repo.trash('facts', fid); result.removed++; }
      }
    }
    const factIds = result.kept.map((f) => f.id);
    if (q.fact) {
      // Phase 2: Emit atomic facts for multi-select choices instead of semicolon-gluing them.
      const toEmit = (q.mode === 'multi' && values.length > 1) ? values : [values.join('; ')];
      for (const v of toEmit) {
        let f = await S.newFact(repo, pid, {
          branchId: bid, kind: q.fact.kind || 'other', subject: q.fact.subject || '', attribute: q.fact.attribute || '', value: v,
          statement: (toEmit.length === 1 && values.length === 1 && blankText) ? blankText : (q.fact.statement || '{v}').replace('{v}', v).replace(/([.!?])\.$/, '$1'),
          note: 'From Story construction: ' + q.prompt
        }, { origin: 'questionnaire:' + qid });
        if (input.makeCanon) {
          try { f = await S.editFact(repo, f.id, { status: 'canon' }); }
          catch (e) { if (e.code === 'conflict') result.conflicts = result.conflicts.concat(e.conflicts); else throw e; }
        }
        result.facts.push(f); factIds.push(f.id);
      }
    }
    const genres = chosen.map((o) => o.genre).filter(Boolean);
    if (genres.length) {
      const p = repo.get('projects', pid);
      const merged = Array.from(new Set((p.genreTags || []).concat(genres)));
      if (merged.length !== (p.genreTags || []).length) await repo.save('projects', Object.assign({}, p, { genreTags: merged }));
      genres.forEach((g) => emitted.add(Q.genreTag(g)));
    }
    const rec = Object.assign({}, prev || { id: AOF.newId('ans'), type: 'answer', projectId: pid, branchId: bid, questionId: qid }, {
      state: 'answered', optionIds, customText, blankFills: blankText ? blankFills : [], emittedTags: Array.from(emitted), factIds, answeredAt: AOF.now(), skippedAt: null
    });
    result.answer = await repo.save('answers', rec);
    return result;
  };

  Q.skip = async (repo, pid, qid) => {
    const bid = S.activeBranch(repo, pid);
    const prev = Q.answers(repo, pid, bid)[qid];
    if (prev && prev.state === 'answered') throw err('answered', 'This question already has an answer. Revisit it instead.');
    return repo.save('answers', Object.assign({}, prev || { id: AOF.newId('ans'), type: 'answer', projectId: pid, branchId: bid, questionId: qid, optionIds: [], factIds: [], emittedTags: [], customText: '', blankFills: [] }, { state: 'skipped', skippedAt: AOF.now(), answeredAt: null }));
  };
  // Mark for revisiting. A previous answer stays in force (and keeps its tags) until a new one is saved.
  Q.revisit = async (repo, pid, qid) => {
    const prev = Q.answers(repo, pid, S.activeBranch(repo, pid))[qid];
    if (!prev) throw err('missing', 'There is nothing to revisit yet.');
    if (prev.state === 'skipped') { await repo.trash('answers', prev.id); return null; } // a skipped question simply reopens
    return repo.save('answers', Object.assign({}, prev, { state: 'revisit' }));
  };
  Q.keepAnswer = async (repo, pid, qid) => {
    const prev = Q.answers(repo, pid, S.activeBranch(repo, pid))[qid];
    if (prev && prev.state === 'revisit') return repo.save('answers', Object.assign({}, prev, { state: 'answered' }));
    return prev;
  };

  // Plain-language summary of an answer, for lists.
  Q.describe = (q, a) => {
    if (!a || a.state === 'skipped') return '';
    const parts = (a.optionIds || []).map((id) => { const o = (q.options || []).find((x) => x.id === id); return o ? o.label : null; }).filter(Boolean);
    if (a.customText) parts.push('“' + a.customText + '”');
    if (q.blank && (a.blankFills || []).some(Boolean)) parts.push('“' + Q.fillBlank(q.blank.template, a.blankFills) + '”');
    return parts.join('; ');
  };

  // Bank checks used by the tests (design 5.6).
  Q.validateBanks = () => {
    const problems = [], ids = new Set(), emitted = new Set(AOF.GENRES.map(Q.genreTag)), needed = new Set();
    Q.QUESTIONS.forEach((q) => {
      if (ids.has(q.id)) problems.push('duplicate id ' + q.id); ids.add(q.id);
      if (!(q.category in CAT_ORDER)) problems.push(q.id + ': unknown category ' + q.category);
      if (!q.prompt || !q.why) problems.push(q.id + ': needs a prompt and a why');
      if (!q.opportunities || !q.complications) problems.push(q.id + ': needs opportunities and complications');
      if (!['single', 'multi', 'text'].includes(q.mode)) problems.push(q.id + ': unknown mode');
      if (q.mode !== 'text' && (q.options || []).length < 4) problems.push(q.id + ': fewer than four options');
      const labels = new Set();
      (q.options || []).forEach((o) => {
        if (!o.id || !o.label) problems.push(q.id + ': option without id or label');
        if (labels.has(o.label)) problems.push(q.id + ': duplicate label ' + o.label); labels.add(o.label);
        (o.emits || []).forEach((t) => emitted.add(t));
        if (o.genre && !AOF.GENRES.includes(o.genre)) problems.push(q.id + ': unknown genre ' + o.genre);
      });
      (q.emits || []).concat(q.emitsOnCustom || []).forEach((t) => emitted.add(t));
      if (q.blank && !Q.blankSlots(q.blank.template)) problems.push(q.id + ': blank template has no ___');
      ['all', 'any'].forEach((k) => ((q.when || {})[k] || []).forEach((t) => needed.add(t + '|' + q.id)));
    });
    needed.forEach((s) => { const [t, id] = s.split('|'); if (!emitted.has(t)) problems.push(id + ': needs tag ' + t + ' that nothing emits'); });
    return problems;
  };
})(typeof window !== 'undefined' ? window : globalThis);
