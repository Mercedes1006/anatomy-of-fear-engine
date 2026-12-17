/* Copy AI Prompt (AOF.P). Builds a plain-text prompt the author pastes into their own Claude, ChatGPT or Gemini chat.
   Nothing is sent anywhere by this app. Only what the author selects is included. */
(function (root) {
  'use strict';
  const AOF = root.AOF;
  const S = AOF.Story;
  const P = (AOF.P = {});

  P.LEVELS = {
    1: 'Give me a fill-in-the-blank scaffold, not finished prose: a sentence pattern with blanks and a short note on what each blank needs.',
    2: 'Give me a word bank (about 15 precise words) and four or five sentence starters. Do not write the passage.',
    3: 'Guide me through writing it myself: ask me three to five questions, one at a time, and wait for each answer.',
    4: 'Write a short original example, then explain in two or three sentences which techniques it uses so I can write my own.',
    5: 'Write polished, usable prose that I can edit.',
    6: 'Do not write it. Explain how to write this component well, with the pitfalls to avoid, so I can do it on my own.'
  };
  P.CONTROLS = {
    pov: ['first person', 'close third person', 'distant third person', 'second person', 'shifting'],
    tense: ['past', 'present'],
    length: ['one sentence', 'two or three sentences', 'one paragraph', 'about 300 words', 'about 600 words'],
    intensity: ['subtle', 'unsettling', 'disturbing', 'grotesque'],
    explicitness: ['implied only', 'restrained', 'direct'],
    distance: ['intimate', 'neutral', 'detached, almost clinical'],
    complexity: ['plain', 'varied', 'ornate']
  };

  function storyBlock(repo, pid, opts) {
    const p = repo.get('projects', pid);
    const bid = S.activeBranch(repo, pid);
    const lines = ['STORY', 'Title: ' + p.title];
    if (p.logline) lines.push('Premise: ' + p.logline);
    if ((p.genreTags || []).length) lines.push('Genres: ' + p.genreTags.join(', '));
    if (bid !== S.MAIN) lines.push('Version: ' + S.branchName(repo, pid, bid));
    const facts = S.inBranch(repo, 'facts', pid, bid);
    const canon = facts.filter((f) => f.status === 'canon');
    if (canon.length) { lines.push('', 'CONFIRMED CANON (do not contradict or change any of these):'); canon.forEach((f) => lines.push('- ' + f.statement)); }
    if (opts.possibilities) {
      const poss = facts.filter((f) => f.status === 'proposed' || f.status === 'open');
      if (poss.length) { lines.push('', 'POSSIBILITIES I am still considering (not settled; you may use or ignore them):'); poss.slice(0, 25).forEach((f) => lines.push('- ' + f.statement)); }
    }
    if (opts.rejected) {
      const rej = facts.filter((f) => f.status === 'rejected');
      if (rej.length) { lines.push('', 'IDEAS I HAVE REJECTED (do not bring these back):'); rej.slice(0, 15).forEach((f) => lines.push('- ' + f.statement)); }
    }
    if (opts.characters) {
      const cs = S.inBranch(repo, 'characters', pid, bid);
      if (cs.length) { lines.push('', 'CHARACTERS:'); cs.slice(0, 12).forEach((c) => lines.push('- ' + c.name + (c.role ? ' (' + c.role + ')' : '') + (c.history ? ': ' + String(c.history).slice(0, 160) : ''))); }
    }
    return lines.join('\n');
  }

  // opts: { task (string), controls {pov, tense, ...}, atmosphere, variations, level (1-6),
  //         possibilities, rejected, characters (booleans), excerpt (text the author chose), extra (string) }
  P.build = function (repo, pid, opts) {
    opts = opts || {};
    const out = [];
    out.push('I am writing an original horror story and would like help with one specific part. I keep full creative control: offer options, do not decide for me, and keep my confirmed facts unchanged.');
    out.push('', storyBlock(repo, pid, opts));
    out.push('', 'TASK', opts.task || 'Help me with the next part of this story.');
    const c = opts.controls || {};
    const ctl = [];
    if (c.pov) ctl.push('Point of view: ' + c.pov);
    if (c.tense) ctl.push('Tense: ' + c.tense);
    if (c.length) ctl.push('Length: ' + c.length);
    if (c.intensity) ctl.push('Horror intensity: ' + c.intensity);
    if (c.explicitness) ctl.push('Explicitness: ' + c.explicitness);
    if (c.distance) ctl.push('Narrative distance: ' + c.distance);
    if (c.complexity) ctl.push('Sentence style: ' + c.complexity);
    if (opts.atmosphere) ctl.push('Atmosphere: ' + opts.atmosphere);
    if (ctl.length) out.push('', 'STYLE', ctl.map((x) => '- ' + x).join('\n'));
    const level = Number(opts.level) || 5;
    out.push('', 'HOW TO HELP', P.LEVELS[level] || P.LEVELS[5]);
    if (level === 4 || level === 5) out.push('Give ' + Math.max(1, Math.min(5, Number(opts.variations) || 2)) + ' distinct variations, numbered, so I can compare them.');
    if (opts.excerpt && String(opts.excerpt).trim()) out.push('', 'EXCERPT FROM MY MANUSCRIPT (for voice and context only; do not rewrite it unless the task asks):', '"""', String(opts.excerpt).trim().slice(0, 12000), '"""');
    if (opts.extra && String(opts.extra).trim()) out.push('', 'ALSO', String(opts.extra).trim());
    out.push('', 'RULES',
      '- Use original wording. Do not imitate a named living author or quote published books.',
      '- If your answer would add a new fact about the story, label it "New fact:" so I can decide whether to keep it.',
      '- Avoid generic horror words such as creepy, eerie, ominous and unsettling; show it through concrete detail instead.');
    return out.join('\n');
  };

  P.forWildcard = (repo, w) => P.build(repo, w.projectId, {
    task: 'Develop this idea into three different directions the story could take, each in two or three sentences, and say what each would change: "' + (w.editedText || w.text) + '"',
    level: 4, variations: 3, possibilities: true, characters: true
  });

  P.forQuestion = (repo, pid, q) => P.build(repo, pid, {
    task: 'Help me answer this story-development question: "' + q.prompt + '" Why it matters: ' + q.why + (q.options && q.options.length ? ' Standard answers I have been offered: ' + q.options.map((o) => o.label).join('; ') + '. Suggest three answers that are not on this list and fit my story, each with one sentence on what it opens up.' : ' Suggest three possible answers, each with one sentence on what it opens up.'),
    level: 4, variations: 3, possibilities: true, characters: true
  });
})(typeof window !== 'undefined' ? window : globalThis);
