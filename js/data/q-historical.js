/* Historical horror bank. Opens when the story includes Historical horror, or when the author
   sets it in a historical period. Questions ask the author to decide and to research; the app
   does not supply historical facts, and every fact that comes from research should be checked. */
(function (root) {
  'use strict';
  const HIST = { any: ['genre:historical', 'period:historical'] };
  root.AOF.Q.addBank('historical', 'Historical horror', [
  {
    id: 'H-001', category: 'period', mode: 'text', priority: 5, when: HIST,
    prompt: 'Which place and years does the story take place in, as precisely as you can say?',
    why: 'A named place and a span of years let you research what people wore, ate, feared and believed. Vague history tends to fill itself with clichés from other fiction.',
    opportunities: 'A short span (one winter, one plague year, one reform) gives the story a clock and a concrete set of pressures.',
    complications: 'The more precise you are, the more a knowledgeable reader can check. Keep a note of where each fact came from, and mark anything you invent as invented.',
    blank: { template: 'The story takes place in ___ between ___ and ___.' },
    fact: { kind: 'history', subject: 'the period', attribute: 'place and years', statement: 'Place and years: {v}.' }
  },
  {
    id: 'H-002', category: 'social', mode: 'single', priority: 10, when: HIST,
    prompt: 'Where does the protagonist stand in the social order of the time?',
    why: 'Social position decides what a character can see, say, own and refuse. In many periods it also decided who was believed.',
    opportunities: 'A protagonist with little standing must work through others, which creates dependence and suspicion.',
    complications: 'Research how people in that position actually lived in your chosen place and years. Avoid giving a modern outlook to a character without showing what it costs them.',
    options: [
      { id: 'low', label: 'Near the bottom, with few rights', detail: 'Servant, labourer, ward, someone dependent on others.', emits: ['rank:low'] },
      { id: 'middling', label: 'In the middle, with something to lose', detail: 'Tradesperson, clerk, minor professional.', emits: ['rank:middle'] },
      { id: 'high', label: 'Near the top, with power and obligations', detail: 'Landowner, official, heir.', emits: ['rank:high'] },
      { id: 'outside', label: 'Outside the usual order', detail: 'Foreigner, outcast, someone whose status is unclear.', emits: ['rank:outside'] },
      { id: 'falling', label: 'Losing their place', detail: 'Ruin, scandal or illness is moving them down.', emits: ['rank:falling'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'social position', statement: 'The protagonist’s social position: {v}.' }
  },
  {
    id: 'H-003', category: 'belief', mode: 'multi', max: 3, priority: 10, when: HIST,
    prompt: 'Which ways of explaining the world does your period offer your characters?',
    why: 'Characters can only interpret the horror with the ideas available to them. The gap between their explanation and the reader’s is a rich source of dread.',
    opportunities: 'Let two characters explain the same event with two different frameworks, and let neither be fully right.',
    complications: 'These are broad starting points, not facts about your period. Check which ideas were actually current in your chosen place, class and years.',
    options: [
      { id: 'religious', label: 'Religious explanation', detail: 'Sin, providence, judgment, the devil.', emits: ['frame:religious'] },
      { id: 'medical', label: 'The medicine of the time', detail: 'Whatever doctors then believed about bodies and minds.', emits: ['frame:medical'] },
      { id: 'folk', label: 'Folk belief and custom', detail: 'Local practices, charms, warnings passed down.', emits: ['frame:folk'] },
      { id: 'scientific', label: 'New science or reform', detail: 'Ideas that were modern and contested at the time.', emits: ['frame:science'] },
      { id: 'legal', label: 'Law and authority', detail: 'What courts, officials or employers decided was true.', emits: ['frame:law'] }
    ],
    fact: { kind: 'history', subject: 'the period', attribute: 'ways of explaining the world', statement: 'Characters can explain events through: {v}.' }
  },
  {
    id: 'H-004', category: 'culture', mode: 'text', priority: 20, when: HIST,
    prompt: 'Which ordinary object from the period will the story keep returning to?',
    why: 'Material culture makes a period real faster than any date. An everyday object (a tool, a garment, a household item) can also carry the horror.',
    opportunities: 'Choose something the reader may not know, research how it was used, and let that use become sinister.',
    complications: 'Check that the object existed in your place and years, and how it was used, before you build on it.',
    blank: { template: 'The object is ___, and it is used for ___.' },
    fact: { kind: 'symbol', subject: 'a period object', attribute: 'object and use', statement: 'A recurring period object: {v}.' }
  },
  {
    id: 'H-005', category: 'source', mode: 'single', priority: 15, when: HIST,
    prompt: 'How does the horror relate to real history?',
    why: 'This sets your responsibility to the past. Horror that grows out of real events can illuminate them, but it can also exploit real suffering.',
    opportunities: 'Invented events set against a real backdrop give you freedom while keeping texture.',
    complications: 'If real people, communities or atrocities are involved, research carefully and consider whose story it is to tell. Keep your fiction clearly separate from the record.',
    options: [
      { id: 'invented', label: 'Invented, against a real backdrop', detail: 'The events are fiction; the world is researched.', emits: ['history:invented'] },
      { id: 'inspired', label: 'Inspired by a real event, changed', detail: 'A documented event is the seed, freely altered.', emits: ['history:inspired'] },
      { id: 'hidden', label: 'A secret history', detail: 'The story imagines what happened behind the record.', emits: ['history:secret'] },
      { id: 'alternate', label: 'History went differently', detail: 'One change, followed to its consequences.', emits: ['history:alternate'] }
    ],
    fact: { kind: 'history', subject: 'the story', attribute: 'relationship to real history', statement: 'Relationship to real history: {v}.' }
  },
  {
    id: 'H-006', category: 'stakes', mode: 'single', priority: 20, when: HIST,
    prompt: 'What could the protagonist lose that a modern reader might not fear losing?',
    why: 'Period stakes help the reader feel the period from inside. Something minor today may have meant ruin then.',
    opportunities: 'Let the reader feel the weight of a loss they would shrug off in their own life.',
    complications: 'Check how serious this loss really was in your setting, so the stakes feel earned rather than assumed.',
    options: [
      { id: 'reputation', label: 'Reputation', detail: 'A name, once spoiled, could close every door.', emits: ['stakes:reputation'] },
      { id: 'position', label: 'A position or place to live', detail: 'Employment and shelter were often the same thing.', emits: ['stakes:position'] },
      { id: 'soul', label: 'Their soul, as they understand it', detail: 'Salvation as a real and present stake.', emits: ['stakes:soul'] },
      { id: 'inheritance', label: 'An inheritance or legal standing', detail: 'Property, marriage, legitimacy.', emits: ['stakes:inheritance'] },
      { id: 'protection', label: 'The protection of someone powerful', detail: 'A patron, master or family.', emits: ['stakes:protection'] }
    ],
    fact: { kind: 'theme', subject: 'the protagonist', attribute: 'period stake', statement: 'What the protagonist could lose: {v}.' }
  },
  {
    id: 'H-007', category: 'revelation', mode: 'single', priority: 25, when: HIST,
    prompt: 'How will the story reach the reader?',
    why: 'Historical horror often arrives through documents. The form decides what the narrator knew, when, and how far the reader can trust them.',
    opportunities: 'Documents let you control knowledge precisely: a letter can be written before the writer learns the truth.',
    complications: 'Period voice is easy to overdo. Aim for the feel of the period with modern clarity unless you have studied real examples closely.',
    options: [
      { id: 'narration', label: 'Ordinary narration, set in the past', detail: 'A storyteller close to the events.', emits: ['form:narration'] },
      { id: 'letters', label: 'Letters or a diary', detail: 'Written in the moment, without hindsight.', emits: ['form:epistolary'] },
      { id: 'records', label: 'Official records and reports', detail: 'Cold language around terrible events.', emits: ['form:records'] },
      { id: 'later', label: 'A later account looking back', detail: 'Someone remembering, perhaps decades on.', emits: ['form:retrospect'] },
      { id: 'found', label: 'Found papers, assembled by an editor', detail: 'A framing voice who may be hiding something.', emits: ['form:found'] }
    ],
    fact: { kind: 'voice', subject: 'the story', attribute: 'form', statement: 'The story reaches the reader as: {v}.' }
  },
  {
    id: 'H-008', category: 'aftermath', mode: 'single', priority: 30, when: HIST,
    prompt: 'What does the official record say happened?',
    why: 'Deciding what history remembers lets you end with irony: the reader knows the truth, and the archive does not.',
    opportunities: 'A final document that gets it wrong can be the most chilling page of the book.',
    complications: 'If you use a real archive or event, keep invented records clearly fictional in any notes or afterword.',
    options: [
      { id: 'nothing', label: 'Nothing: it was never recorded', detail: 'The silence itself is the horror.', emits: ['record:silent'] },
      { id: 'false', label: 'A false explanation', detail: 'Fire, fever, an accident, a crime blamed on someone.', emits: ['record:false'] },
      { id: 'praised', label: 'It is remembered as a good thing', detail: 'A cure, a miracle, a success.', emits: ['record:praised'] },
      { id: 'buried', label: 'The truth survives, hidden', detail: 'In a sealed file, a margin, a family story.', emits: ['record:hidden'] }
    ],
    fact: { kind: 'event', subject: 'the aftermath', attribute: 'what the record says', statement: 'What the record says happened: {v}.' }
  }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
