/* Cosmic and existential horror bank. Opens when the story includes Cosmic horror, Existential
   horror or Weird fiction, or when the central fear is that nothing means anything. */
(function (root) {
  'use strict';
  const COS = { any: ['genre:cosmic', 'genre:existential', 'genre:weird-fiction', 'fear:meaning'] };
  root.AOF.Q.addBank('cosmic', 'Cosmic and existential horror', [
  {
    id: 'X-001', category: 'source', mode: 'single', priority: 5, when: COS,
    prompt: 'What is the vast thing the story brushes against?',
    why: 'Cosmic and existential horror come from scale: something so large, old or indifferent that human meaning shrinks beside it. Naming it, for yourself, keeps it consistent.',
    opportunities: 'The less human its motives, the more frightening. Indifference often frightens more than malice.',
    complications: 'Tentacled gods and forbidden books are familiar. If you use them, find the detail that is yours.',
    options: [
      { id: 'entity', label: 'An entity beyond understanding', detail: 'Something alive, but not on our terms.', emits: ['vast:entity'] },
      { id: 'law', label: 'A law of reality that should not exist', detail: 'Physics, time or logic behaving wrongly.', emits: ['vast:law'] },
      { id: 'time', label: 'Deep time', detail: 'The age of the world, and how briefly we last in it.', emits: ['vast:time'] },
      { id: 'void', label: 'Emptiness', detail: 'Nothing behind the world at all.', emits: ['vast:void'] },
      { id: 'system', label: 'A human system grown too large', detail: 'Bureaucracy, a city, a network no one controls.', emits: ['vast:system'] }
    ],
    fact: { kind: 'rule', subject: 'the vast thing', attribute: 'what it is', statement: 'The vast thing is: {v}.' }
  },
  {
    id: 'X-002', category: 'abnormality', mode: 'single', priority: 10, when: COS,
    prompt: 'How does contact with it first show itself?',
    why: 'The first contact is usually small: a measurement, a dream, a pattern. Starting small keeps the scale believable.',
    opportunities: 'Ground the first sign in the protagonist’s ordinary work or hobby, so the reader learns the world through it.',
    complications: 'Decide how much the first sign tells the reader, and how much is held back.',
    options: [
      { id: 'pattern', label: 'A pattern that should not be there', detail: 'In numbers, stars, sounds, crowds.', emits: ['contact:pattern'] },
      { id: 'dream', label: 'Shared dreams', detail: 'Strangers describing the same place.', emits: ['contact:dream'] },
      { id: 'object', label: 'An object that does not fit', detail: 'Too old, too precise, from nowhere.', emits: ['contact:object'] },
      { id: 'absence', label: 'Something missing', detail: 'A place, a person, a word nobody remembers.', emits: ['contact:absence'] },
      { id: 'text', label: 'A text', detail: 'A document whose content changes its reader.', emits: ['contact:text'] }
    ],
    fact: { kind: 'mechanism', subject: 'first contact', attribute: 'how it shows', statement: 'Contact first shows as: {v}.' }
  },
  {
    id: 'X-003', category: 'belief', mode: 'single', priority: 15, when: COS,
    prompt: 'What does the protagonist believe gives life meaning, before the story begins?',
    why: 'Existential horror needs something to take away. The belief that falls is the measure of the horror.',
    opportunities: 'A modest, sincere belief (my work matters, my children will remember me) can be more moving to lose than a grand one.',
    complications: 'The story does not have to agree that life is meaningless. Decide whether the belief is destroyed, changed or tested and kept.',
    options: [
      { id: 'faith', label: 'Faith', detail: 'A god or order that cares.', emits: ['meaning:faith'] },
      { id: 'knowledge', label: 'Knowledge', detail: 'Understanding things is worth it.', emits: ['meaning:knowledge'] },
      { id: 'love', label: 'Love and family', detail: 'Other people make it matter.', emits: ['meaning:love'] },
      { id: 'legacy', label: 'Legacy', detail: 'Something will last after them.', emits: ['meaning:legacy'] },
      { id: 'self', label: 'Being a coherent self', detail: 'Knowing who they are.', emits: ['meaning:self'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'source of meaning', statement: 'The protagonist finds meaning in: {v}.' }
  },
  {
    id: 'X-004', category: 'abnormality', mode: 'text', priority: 15, when: COS,
    prompt: 'What is the one thing about it that the story will treat as certain?',
    why: 'Even incomprehensible things need rules, or the reader stops believing in the danger. One firm rule makes everything else more frightening.',
    opportunities: 'A rule that is simple to state and impossible to avoid (it notices whoever counts it) can carry a whole story.',
    complications: 'Record the rule in the story bible and confirm it as canon, so later drafts do not break it.',
    blank: { template: 'Whatever else is unknown, it always ___ when ___.' },
    fact: { kind: 'rule', subject: 'the vast thing', attribute: 'its certain rule', statement: 'Its one certain rule: {v}.' }
  },
  {
    id: 'X-005', category: 'manifestation', mode: 'single', priority: 20, when: COS,
    prompt: 'How do you describe what cannot be described?',
    why: 'Writers of cosmic horror face a problem: the thing is beyond language. The strategy you choose decides the book’s texture.',
    opportunities: 'Precise, ordinary details (measurements, colours, the effect on a room) often convey vastness better than piled-up adjectives.',
    complications: 'Words like indescribable, unspeakable and nameless tell the reader you have stopped trying. Use them rarely, if at all.',
    options: [
      { id: 'effects', label: 'Through its effects', detail: 'What it does to light, sound, objects, people.', emits: ['describe:effects'] },
      { id: 'partial', label: 'Through fragments', detail: 'One true detail at a time.', emits: ['describe:fragments'] },
      { id: 'failure', label: 'Through the narrator’s failure', detail: 'Their language breaking down on the page.', emits: ['describe:failure'] },
      { id: 'clinical', label: 'Clinically', detail: 'Measurements and records, calmly wrong.', emits: ['describe:clinical'] },
      { id: 'analogy', label: 'By analogy', detail: 'Comparisons that almost work.', emits: ['describe:analogy'] }
    ],
    fact: { kind: 'style', subject: 'the vast thing', attribute: 'descriptive strategy', statement: 'The story describes it: {v}.' }
  },
  {
    id: 'X-006', category: 'stakes', mode: 'single', priority: 20, when: COS,
    prompt: 'What is at risk, at the human scale?',
    why: 'Vast threats become abstract without a small, specific stake. The reader feels the cosmic through the personal.',
    opportunities: 'Pair the largest possible threat with the smallest possible loss, and let the small one hurt more.',
    complications: 'If the whole world is at risk, readers may not believe the story can end honestly. A local stake gives you more endings.',
    options: [
      { id: 'mind', label: 'The protagonist’s understanding of reality', detail: 'Knowing too much.', emits: ['cstakes:mind'] },
      { id: 'person', label: 'One person they love', detail: 'Taken, changed or forgotten.', emits: ['cstakes:person'] },
      { id: 'place', label: 'A place', detail: 'A town, a house, a coastline.', emits: ['cstakes:place'] },
      { id: 'everyone', label: 'Everyone', detail: 'Humanity’s place in the world.', emits: ['cstakes:all'] }
    ],
    fact: { kind: 'theme', subject: 'the story', attribute: 'human-scale stake', statement: 'What is at risk: {v}.' }
  },
  {
    id: 'X-007', category: 'ending', mode: 'single', priority: 30, when: COS,
    prompt: 'What does the protagonist do with what they have learned?',
    why: 'Cosmic endings are less about defeating the thing than about living with knowledge of it. This choice gives the book its final mood.',
    opportunities: 'An ending of small, deliberate human action against vast indifference can be bleak and moving at once.',
    complications: 'Madness as the default ending is familiar and can stigmatise mental illness. Consider what else knowledge can do to a person.',
    options: [
      { id: 'warn', label: 'Tries to warn others, and is not believed', detail: 'The record left behind.', emits: ['cend:warn'] },
      { id: 'forget', label: 'Chooses to forget', detail: 'Or is made to.', emits: ['cend:forget'] },
      { id: 'join', label: 'Goes toward it', detail: 'Wonder outweighs fear.', emits: ['cend:join'] },
      { id: 'continue', label: 'Carries on with an ordinary life', detail: 'Knowing.', emits: ['cend:continue'] },
      { id: 'guard', label: 'Becomes its guardian or keeper', detail: 'Someone has to.', emits: ['cend:guard'] }
    ],
    fact: { kind: 'event', subject: 'the ending', attribute: 'response to knowledge', statement: 'At the end the protagonist: {v}.' }
  },
  {
    id: 'X-008', category: 'symbolism', mode: 'single', priority: 25,
    when: { all: ['genre:religious'], any: ['genre:cosmic', 'genre:existential', 'genre:weird-fiction'] },
    prompt: 'How does the faith in your story relate to the vast thing?',
    why: 'Where religious and cosmic horror meet, the question is whether faith protects people from the truth, points toward it, or was built around a misunderstanding of it.',
    opportunities: 'A faith that is accurate about the thing but wrong about its meaning gives you both reverence and horror.',
    complications: 'Keep the doctrine invented, or treat any real tradition with care rather than as a disguise for monsters.',
    options: [
      { id: 'worship', label: 'The faith worships it, knowingly', detail: 'The devout know exactly what they serve.', emits: ['faith:worships'] },
      { id: 'shield', label: 'The faith exists to keep it away', detail: 'Ritual as a seal.', emits: ['faith:shield'] },
      { id: 'mistake', label: 'The faith misread it as a god', detail: 'Centuries of devotion to an indifference.', emits: ['faith:mistake'] },
      { id: 'unrelated', label: 'The faith has nothing to do with it', detail: 'And is helpless against it.', emits: ['faith:unrelated'] }
    ],
    fact: { kind: 'theme', subject: 'the faith', attribute: 'relationship to the vast thing', statement: 'The faith and the vast thing: {v}.' }
  }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
