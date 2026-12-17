/* Psychological horror bank. Opens when the story includes Psychological horror, or when the
   central fear is not being able to trust one's own mind. The bank keeps the horror in uncertainty,
   pressure and self-deception, not in mental illness itself. */
(function (root) {
  'use strict';
  const PSY = { any: ['genre:psychological', 'fear:perception'] };
  root.AOF.Q.addBank('psychological', 'Psychological horror', [
  {
    id: 'P-001', category: 'revelation', mode: 'single', priority: 5, when: PSY,
    prompt: 'Is the threat real?',
    why: 'Psychological horror lives in the space between what is happening and what the protagonist believes. Deciding the truth for yourself, even if you never reveal it, keeps the story consistent.',
    opportunities: 'A threat that is real but also misread is often stronger than one that is simply imagined.',
    complications: '“It was all in their head” can feel like a cheat, and can imply that mental illness is itself the monster. Give the uncertainty other sources: pressure, manipulation, missing information.',
    options: [
      { id: 'real', label: 'Yes, and nobody believes them', detail: 'The horror is being disbelieved.', emits: ['truth:real'] },
      { id: 'misread', label: 'Something is real, but not what they think', detail: 'The truth is different and worse.', emits: ['truth:misread'] },
      { id: 'made', label: 'Someone is making them doubt it', detail: 'Deliberate manipulation.', emits: ['truth:manipulated'] },
      { id: 'unknown', label: 'The story never says', detail: 'Two readings that both hold.', emits: ['truth:ambiguous'] }
    ],
    fact: { kind: 'rule', subject: 'the threat', attribute: 'is it real', statement: 'The truth about the threat: {v}.' }
  },
  {
    id: 'P-002', category: 'vulnerability', mode: 'single', priority: 10, when: PSY,
    prompt: 'What makes it hard for the protagonist to trust their own perception right now?',
    why: 'A specific pressure makes doubt believable and sympathetic. It also tells the reader why this person, now.',
    opportunities: 'Choose something ordinary and relatable, so the reader recognises how certainty can wear away.',
    complications: 'Avoid presenting a diagnosis as the explanation for everything. If you include a mental health condition, research lived experience and write the person, not the label.',
    options: [
      { id: 'sleep', label: 'Exhaustion and lack of sleep', detail: 'A new baby, a night shift, insomnia.', emits: ['pressure:sleep'] },
      { id: 'grief', label: 'Recent grief', detail: 'Loss blurs memory and time.', emits: ['pressure:grief'] },
      { id: 'isolation', label: 'Isolation', detail: 'Nobody nearby to check against.', emits: ['pressure:isolation'] },
      { id: 'told', label: 'Being told repeatedly that they are wrong', detail: 'By people with authority over them.', emits: ['pressure:told'] },
      { id: 'past', label: 'A past mistake that others remember', detail: 'They have been wrong before, and everyone knows it.', emits: ['pressure:past'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'source of doubt', statement: 'What undermines the protagonist’s trust in themselves: {v}.' }
  },
  {
    id: 'P-003', category: 'contradiction', mode: 'text', priority: 15, when: PSY,
    prompt: 'What does the protagonist believe about themselves that the story will test?',
    why: 'Psychological horror is often a siege on a self-image. Naming the belief tells you which scenes will hurt most.',
    opportunities: 'A flattering belief (I am a good parent, I am rational, I would never) makes the most painful target.',
    complications: 'Decide whether the belief is broken, confirmed at a cost, or replaced.',
    blank: { template: 'They believe they are ___, and the story will show ___.' },
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'self-belief under test', statement: 'The self-belief the story tests: {v}.' }
  },
  {
    id: 'P-004', category: 'manifestation', mode: 'single', priority: 15, when: PSY,
    prompt: 'What keeps happening that should not?',
    why: 'Repetition with variation is the engine of psychological dread. Each return of the same event can change a little, and the change is what frightens.',
    opportunities: 'Let the reader notice a variation that the protagonist misses.',
    complications: 'Plan the variations in advance (in the escalation notes or story bible) so they build rather than wander.',
    options: [
      { id: 'lost-time', label: 'Lost time', detail: 'Gaps of minutes or hours.', emits: ['repeat:time'] },
      { id: 'messages', label: 'Messages or notes they do not remember writing', detail: 'In their own hand, or voice.', emits: ['repeat:messages'] },
      { id: 'encounter', label: 'The same encounter, again', detail: 'A person, a phrase, a meeting.', emits: ['repeat:encounter'] },
      { id: 'objects', label: 'Objects return or move', detail: 'Thrown away, and back again.', emits: ['repeat:objects'] },
      { id: 'others', label: 'Others remember things differently', detail: 'Everyone agrees on a version they do not.', emits: ['repeat:memory'] }
    ],
    fact: { kind: 'mechanism', subject: 'the story', attribute: 'what repeats', statement: 'What keeps happening: {v}.' }
  },
  {
    id: 'P-005', category: 'relationships', mode: 'single', priority: 20, when: PSY,
    prompt: 'Who is the protagonist’s last reliable witness?',
    why: 'One person the protagonist can check reality against is a lifeline. Threatening that person, or that trust, is one of the strongest moves in the genre.',
    opportunities: 'Make the reader trust the witness as much as the protagonist does, then let a small detail cast doubt.',
    complications: 'If the witness is revealed as false, plant evidence early so the reveal feels fair.',
    options: [
      { id: 'partner', label: 'A partner or close friend', detail: 'Love and dependence.', emits: ['witness:close'] },
      { id: 'child', label: 'A child', detail: 'Honest, but easily dismissed.', emits: ['witness:child'] },
      { id: 'stranger', label: 'A stranger', detail: 'No reason to lie, or so it seems.', emits: ['witness:stranger'] },
      { id: 'record', label: 'A record they keep themselves', detail: 'A diary, photographs, recordings.', emits: ['witness:record'] },
      { id: 'none', label: 'Nobody', detail: 'They have only themselves.', emits: ['witness:none'] }
    ],
    fact: { kind: 'knowledge', subject: 'the protagonist', attribute: 'reliable witness', statement: 'The protagonist’s reliable witness: {v}.' }
  },
  {
    id: 'P-006', category: 'emotion', mode: 'single', priority: 20, when: PSY,
    prompt: 'How should the reader feel about the narrator?',
    why: 'The reader’s relationship with the narrator is the main instrument of psychological horror. Choose it deliberately.',
    opportunities: 'Shift the relationship partway through, so the reader re-reads everything before.',
    complications: 'If the reader stops caring about the narrator, the doubt stops mattering. Keep something sympathetic.',
    options: [
      { id: 'trust', label: 'Trust them completely', detail: 'Then share their fall.', emits: ['reader:trust'] },
      { id: 'worry', label: 'Worry for them', detail: 'See the danger they cannot.', emits: ['reader:worry'] },
      { id: 'suspect', label: 'Suspect them', detail: 'Something in their account does not fit.', emits: ['reader:suspect'] },
      { id: 'torn', label: 'Be unable to decide', detail: 'Both readings stay alive.', emits: ['reader:torn'] }
    ],
    fact: { kind: 'voice', subject: 'the narrator', attribute: 'reader’s relationship', statement: 'The reader should feel this way about the narrator: {v}.' }
  },
  {
    id: 'P-007', category: 'climax', mode: 'single', priority: 30, when: PSY,
    prompt: 'At the height of the story, what does the protagonist have to accept?',
    why: 'The climax of psychological horror is often a recognition rather than a fight. Deciding what they must accept shapes every scene that leads there.',
    opportunities: 'The most powerful acceptance is one the protagonist resisted from page one.',
    complications: 'Avoid a recognition that only works as a twist. It should also make emotional sense.',
    options: [
      { id: 'right', label: 'That they were right all along', detail: 'And what that costs.', emits: ['accept:right'] },
      { id: 'wrong', label: 'That they were wrong, and others paid for it', detail: 'Guilt as the final horror.', emits: ['accept:wrong'] },
      { id: 'part', label: 'That they are part of the threat', detail: 'Complicity revealed.', emits: ['accept:complicit'] },
      { id: 'never', label: 'That they will never know', detail: 'Living with uncertainty.', emits: ['accept:unknown'] }
    ],
    fact: { kind: 'event', subject: 'the climax', attribute: 'what is accepted', statement: 'At the climax the protagonist accepts: {v}.' }
  },
  {
    id: 'P-008', category: 'history', mode: 'text', priority: 25,
    when: { all: ['genre:psychological'], any: ['genre:religious', 'genre:domestic', 'genre:body'] },
    prompt: 'Which authority insists that the protagonist is mistaken?',
    why: 'When an institution, family or doctor has the power to define what is real, doubt becomes political. This is where psychological horror meets the other genres in your story.',
    opportunities: 'Let the authority be kind and certain. Kindness makes it harder for the protagonist, and the reader, to resist.',
    complications: 'Give the authority real reasons, so it is a person or system, not a cartoon.',
    blank: { template: '___ insists they are mistaken, because ___.' },
    fact: { kind: 'character', subject: 'the authority', attribute: 'who denies the protagonist', statement: 'The authority that denies the protagonist’s account: {v}.' }
  }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
