/* The sample story (charter section 27): a guided walkthrough, not a finished story.
   Three things are decided for you; the big decisions are left open on purpose. */
(function (root) {
  'use strict';
  const AOF = root.AOF;
  AOF.SAMPLE = {
    key: 'house-of-the-second-skin',
    title: 'Untitled: The House of the Second Skin',
    logline: 'In an isolated religious community, a sacred ritual has a purpose nobody will name, and the protagonist’s body has begun to change.',
    notes: 'This is the sample story. It is yours to change, rename, delete or duplicate. The working title is only a placeholder.\n\nDecided for you: horror kinds (religious and body horror), the central fear (losing control of your own body) and the setting (a small, isolated community).\n\nLeft open on purpose: what the ritual is really for, who controls the changing body, whether the protagonist consented, when the story takes place, and how it ends.',
    genreTags: ['Religious horror', 'Body horror'],
    prefilled: [
      { qid: 'C-001', optionIds: ['religious-horror', 'body-horror'], why: 'Two genres together unlock questions that neither would ask alone.' },
      { qid: 'C-003', optionIds: ['autonomy'], why: 'The central fear shapes which body questions matter most.' },
      { qid: 'C-004', optionIds: ['settlement'], why: 'A small community means everyone knows, and nobody leaves easily.' }
    ],
    // The open decisions the walkthrough points to, in a sensible order.
    open: [
      { qid: 'R-005', label: 'What the ritual is really for', tip: 'Try the wildcard panel on this question for an unexpected purpose. The lesson on rituals with a hidden purpose helps here.', lesson: 'L-13' },
      { qid: 'B-009', label: 'Who controls the body now', tip: 'This decides who benefits from the change, and so who the story’s antagonist really is.', lesson: 'L-11' },
      { qid: 'B-004', label: 'Whether the protagonist consented', tip: 'Consent given, taken back or never asked changes the whole moral shape of the story.', lesson: 'L-10' },
      { qid: 'C-006', label: 'When the story takes place', tip: 'Choosing a historical period unlocks questions about the beliefs and medicine of that time.', lesson: 'L-04' },
      { qid: 'C-038', label: 'How it ends', tip: 'You can leave this until last, or decide it first and work backwards.', lesson: 'L-15' }
    ],
    // Questions that appear only because both genres were chosen (shown in the walkthrough).
    unlockedByPair: ['R-011', 'R-012', 'R-013']
  };

  AOF.findSample = (repo) => repo.list('projects').find((p) => p.sampleKey === AOF.SAMPLE.key) || null;

  AOF.createSample = async function (repo) {
    const S = AOF.SAMPLE;
    const p = await repo.save('projects', { id: AOF.newId('prj'), title: S.title, logline: S.logline, genreTags: S.genreTags.slice(), notes: S.notes, mode: 'apprentice', sampleKey: S.key });
    for (const a of S.prefilled) await AOF.Q.answer(repo, p.id, a.qid, { optionIds: a.optionIds });
    return repo.get('projects', p.id);
  };
})(typeof window !== 'undefined' ? window : globalThis);
