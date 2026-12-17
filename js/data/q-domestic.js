/* Domestic horror bank. Opens when the story includes Domestic horror or is set in a home. */
(function (root) {
  'use strict';
  const HOME = { any: ['genre:domestic', 'setting:home'] };
  root.AOF.Q.addBank('domestic', 'Domestic horror', [
  {
    id: 'D-001', category: 'setting', mode: 'single', priority: 5, when: HOME,
    prompt: 'What kind of home is it?',
    why: 'A home is defined by who belongs there and how long they have been there. The answer sets whether the threat is something new or something old.',
    opportunities: 'A home that is supposed to be a fresh start puts hope and fear in the same rooms.',
    complications: 'Haunted-house conventions are strong. Decide early which ones you are using on purpose.',
    options: [
      { id: 'family', label: 'The family home, lived in for years', detail: 'Every room holds history.', emits: ['home:family'] },
      { id: 'new', label: 'A new home, just moved into', detail: 'Unfamiliar sounds, other people’s marks.', emits: ['home:new'] },
      { id: 'childhood', label: 'A childhood home, returned to', detail: 'Memory and reality disagree.', emits: ['home:return'] },
      { id: 'shared', label: 'A shared or rented home', detail: 'Strangers, landlords, thin walls.', emits: ['home:shared'] },
      { id: 'caring', label: 'A home that is also a place of care', detail: 'Someone is ill, old or dependent here.', emits: ['home:care'] }
    ],
    fact: { kind: 'setting', subject: 'the home', attribute: 'kind of home', statement: 'The home is: {v}.' }
  },
  {
    id: 'D-002', category: 'relationships', mode: 'single', priority: 10, when: HOME,
    prompt: 'Which household relationship is under strain?',
    why: 'Domestic horror turns love and familiarity into sources of fear. The strained relationship is usually where the horror enters.',
    opportunities: 'Let the supernatural and the human threat mirror each other, so the reader cannot separate them.',
    complications: 'If the story involves abuse, write it with care for readers who have lived it, and avoid using it only as a twist.',
    options: [
      { id: 'partners', label: 'Between partners', detail: 'Trust, dependence, secrets.', emits: ['strain:partners'] },
      { id: 'parent-child', label: 'Between a parent and a child', detail: 'Protection, control, resemblance.', emits: ['strain:parent'] },
      { id: 'siblings', label: 'Between siblings', detail: 'Rivalry, shared memory, inheritance.', emits: ['strain:siblings'] },
      { id: 'carer', label: 'Between a carer and the person cared for', detail: 'Exhaustion, obligation, power.', emits: ['strain:care'] },
      { id: 'guest', label: 'With someone who came to stay', detail: 'A relative, lodger or stranger who will not leave.', emits: ['strain:guest'] }
    ],
    fact: { kind: 'character', subject: 'the household', attribute: 'strained relationship', statement: 'The strained relationship: {v}.' }
  },
  {
    id: 'D-003', category: 'manifestation', mode: 'single', priority: 10, when: HOME,
    prompt: 'How does the home first stop feeling safe?',
    why: 'The first wrong note sets the kind of story: a change in routine is psychological, a change in the house is supernatural, a change in a person is relational.',
    opportunities: 'Choose something small enough to explain away, so characters can disagree about whether anything is wrong.',
    complications: 'If the first sign is too dramatic, the characters’ decision to stay becomes hard to believe.',
    options: [
      { id: 'routine', label: 'A routine changes and nobody admits it', detail: 'The table set for one more, the door left open.', emits: ['home:routine'] },
      { id: 'object', label: 'An object is moved, added or missing', detail: 'Something that belongs here does not, or the reverse.', emits: ['home:object'] },
      { id: 'room', label: 'A room behaves differently', detail: 'Colder, larger, louder, locked.', emits: ['home:room'] },
      { id: 'person', label: 'Someone in the house changes', detail: 'A voice, a habit, a look.', emits: ['home:person'] },
      { id: 'outside', label: 'Something outside wants in', detail: 'At the window, the door, the edge of the garden.', emits: ['home:outside'] }
    ],
    fact: { kind: 'mechanism', subject: 'the home', attribute: 'first sign', statement: 'The home first stops feeling safe when: {v}.' }
  },
  {
    id: 'D-004', category: 'setting', mode: 'single', priority: 15, when: HOME,
    prompt: 'Why can’t they simply leave the home?',
    why: 'Every domestic horror reader asks why they don’t move out. A strong answer turns that question into part of the horror.',
    opportunities: 'Money, love and duty are more convincing than locked doors, and more painful.',
    complications: 'If the answer is purely supernatural, make sure it is established before the reader starts asking.',
    options: [
      { id: 'money', label: 'They cannot afford to', detail: 'Rent, a mortgage, nowhere else to go.', emits: ['trap:money'] },
      { id: 'someone', label: 'Someone they love will not or cannot leave', detail: 'Illness, refusal, a child’s attachment.', emits: ['trap:love'] },
      { id: 'duty', label: 'It is their duty to stay', detail: 'An inheritance, a promise, a dying relative.', emits: ['trap:duty'] },
      { id: 'disbelief', label: 'Nobody believes there is a reason to', detail: 'Leaving would mean admitting what is happening.', emits: ['trap:disbelief'] },
      { id: 'follows', label: 'It would follow them', detail: 'The threat is not tied to the walls.', emits: ['trap:follows'] }
    ],
    fact: { kind: 'rule', subject: 'the home', attribute: 'why they stay', statement: 'They cannot leave because: {v}.' }
  },
  {
    id: 'D-005', category: 'secrets', mode: 'text', priority: 20, when: HOME,
    prompt: 'What has the household agreed never to talk about?',
    why: 'Families run on silences. A household secret gives every conversation subtext and gives the horror something to uncover.',
    opportunities: 'Let the reader notice the silence before they learn what it hides.',
    complications: 'Decide who knows the secret and who only suspects, and record it in the story bible.',
    blank: { template: 'Nobody in the house talks about ___, because ___.' },
    fact: { kind: 'knowledge', subject: 'the household', attribute: 'the unspoken secret', statement: 'The household never talks about: {v}.' }
  },
  {
    id: 'D-006', category: 'symbolism', mode: 'single', priority: 25, when: HOME,
    prompt: 'Which part of the house holds the story’s meaning?',
    why: 'Each part of a house carries associations: kitchens with care and labour, bedrooms with intimacy and sleep, cellars and attics with what is stored away.',
    opportunities: 'Return to the same space at the start, middle and end, changed each time.',
    complications: 'The cellar and the attic are familiar choices. If you use them, give them a specific history.',
    options: [
      { id: 'kitchen', label: 'The kitchen', detail: 'Feeding, labour, knives, fire.', emits: ['room:kitchen'] },
      { id: 'bedroom', label: 'A bedroom', detail: 'Sleep, intimacy, vulnerability.', emits: ['room:bedroom'] },
      { id: 'child-room', label: 'A child’s room', detail: 'Innocence, growth, what is kept for later.', emits: ['room:child'] },
      { id: 'storage', label: 'A cellar, attic or locked room', detail: 'What has been put away.', emits: ['room:storage'] },
      { id: 'threshold', label: 'The doorway or hall', detail: 'Arriving, leaving, being let in.', emits: ['room:threshold'] }
    ],
    fact: { kind: 'symbol', subject: 'the home', attribute: 'meaningful space', statement: 'The space that holds the meaning: {v}.' }
  },
  {
    id: 'D-007', category: 'morals', mode: 'single', priority: 25, when: HOME,
    prompt: 'What would the protagonist do to keep the household together?',
    why: 'The protagonist’s limit for their family is the story’s moral test. Horror often asks them to cross it.',
    opportunities: 'Let them cross a line for love, and let the reader understand why.',
    complications: 'If they would do anything, there is no dilemma. Give them one thing they will not do, then test it.',
    options: [
      { id: 'lie', label: 'Lie to everyone, including themselves', detail: 'Keeping up the appearance of normal.', emits: ['limit:lie'] },
      { id: 'sacrifice', label: 'Give up their own health or freedom', detail: 'Being used up for others.', emits: ['limit:self'] },
      { id: 'harm', label: 'Harm an outsider', detail: 'Protecting the household from the world, or the world from it.', emits: ['limit:outsider'] },
      { id: 'betray', label: 'Betray one family member to save another', detail: 'Choosing between people they love.', emits: ['limit:betray'] },
      { id: 'nothing', label: 'Nothing: they are ready to leave them', detail: 'The horror is that they want out.', emits: ['limit:leave'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'limit for the household', statement: 'To keep the household together, the protagonist would: {v}.' }
  },
  {
    id: 'D-008', category: 'abnormality', mode: 'single', priority: 20,
    when: { all: ['genre:domestic'], any: ['genre:body', 'genre:biological', 'fear:autonomy'] },
    prompt: 'How does the body change the life of the household?',
    why: 'When body horror enters a home, care and fear share a room. Who feeds, washes and hides the changing person becomes the story.',
    opportunities: 'Write the routines of care in detail; the horror sits inside them.',
    complications: 'Keep illness and disability from becoming the monster. The horror is the loss of control, privacy or consent.',
    options: [
      { id: 'hidden', label: 'The family hides the change', detail: 'From neighbours, doctors, each other.', emits: ['body:hidden'] },
      { id: 'tended', label: 'The family tends it, devotedly', detail: 'Care that slowly becomes captivity.', emits: ['body:tended'] },
      { id: 'blamed', label: 'The family blames the changing person', detail: 'Shame and resentment.', emits: ['body:blamed'] },
      { id: 'spreading', label: 'It moves from one family member to another', detail: 'Inheritance, contact, resemblance.', emits: ['body:spreading'] }
    ],
    fact: { kind: 'mechanism', subject: 'the household', attribute: 'response to the bodily change', statement: 'The household responds to the change by: {v}.' }
  }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
