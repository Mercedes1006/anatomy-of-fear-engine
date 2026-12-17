/* Body horror bank. Opens when the story includes Body horror or Biological horror. */
(function (root) {
  'use strict';
  const BODY = { any: ['genre:body', 'genre:biological'] };
  root.AOF.Q.addBank('body', 'Body horror', [
  {
    id: 'B-001', category: 'abnormality', mode: 'single', priority: 5, when: BODY,
    prompt: 'Where does the change begin?',
    why: 'The first part of the body to change sets the story’s intimacy and its imagery. Hands affect work and touch; the mouth affects speech; the eyes affect what can be trusted.',
    opportunities: 'Start where the protagonist can hide it, so the story gains a secret and a countdown at once.',
    complications: 'A visible change on page one leaves little room to escalate. Consider starting with a sensation rather than a sight.',
    options: [
      { id: 'skin', label: 'The skin', detail: 'Texture, colour, temperature, marks.', emits: ['change:skin'] },
      { id: 'mouth', label: 'The mouth and voice', detail: 'Teeth, tongue, the sound of speech.', emits: ['change:mouth'] },
      { id: 'hands', label: 'The hands', detail: 'Grip, touch, the work they can do.', emits: ['change:hands'] },
      { id: 'eyes', label: 'The eyes and perception', detail: 'What they see, and how others see their eyes.', emits: ['change:eyes'] },
      { id: 'inside', label: 'Inside, felt but not seen', detail: 'Something moving, growing or missing.', emits: ['change:interior'] },
      { id: 'movement', label: 'Posture and movement', detail: 'They walk, sit or rest wrongly.', emits: ['change:movement'] }
    ],
    fact: { kind: 'mechanism', subject: 'the transformation', attribute: 'where it begins', statement: 'The change begins in: {v}.' }
  },
  {
    id: 'B-002', category: 'manifestation', mode: 'text', priority: 10, when: BODY,
    prompt: 'What are the stages of the transformation?',
    why: 'Stages give body horror its structure. Each stage is a plot point, a new loss and a new question about who the person still is.',
    opportunities: 'Let each stage take away something the protagonist relies on, in the order that hurts most.',
    complications: 'Record the stages as rules so later scenes stay consistent.',
    blank: { template: 'First ___, then ___, and finally ___.' },
    fact: { kind: 'rule', subject: 'the transformation', attribute: 'stages', statement: 'The stages of the change: {v}.' }
  },
  {
    id: 'B-003', category: 'source', mode: 'single', priority: 10, when: BODY,
    prompt: 'What causes the change?',
    why: 'The cause decides whether the story is about invasion, inheritance, intervention or choice, and what anyone could do to stop it.',
    opportunities: 'A cause the protagonist initially welcomed (a treatment, a gift, a rite) makes the horror partly their own.',
    complications: 'Avoid drawing on real diseases or disabilities as monstrous. Invented causes let you explore fear without stigmatising real people.',
    options: [
      { id: 'organism', label: 'A living organism', detail: 'Parasite, fungus, something that wants.', emits: ['cause:organism'] },
      { id: 'practice', label: 'A practice performed on them', detail: 'A rite, regime or procedure.', emits: ['cause:practice'] },
      { id: 'substance', label: 'A substance', detail: 'Something eaten, applied or breathed.', emits: ['cause:substance'] },
      { id: 'inheritance', label: 'Inheritance', detail: 'It was always in the family.', emits: ['cause:inheritance'] },
      { id: 'intervention', label: 'A deliberate medical or scientific intervention', detail: 'Someone designed it.', emits: ['cause:intervention'] },
      { id: 'unknown', label: 'Nobody knows', detail: 'It simply begins.', emits: ['cause:unknown'] }
    ],
    fact: { kind: 'mechanism', subject: 'the transformation', attribute: 'cause', statement: 'The change is caused by: {v}.' }
  },
  {
    id: 'B-004', category: 'morals', mode: 'single', priority: 10, when: BODY,
    prompt: 'Did the protagonist consent to what is happening to their body?',
    why: 'Consent is the moral centre of body horror. It decides whether the story is about violation, regret, seduction or self-discovery.',
    opportunities: 'Consent given without understanding is especially rich: they said yes, but to what?',
    complications: 'Handle non-consent with care. The horror should belong to the act, never be framed as deserved.',
    options: [
      { id: 'gladly', label: 'Yes, gladly', detail: 'They wanted this. The story asks what it costs.', emits: ['consent:gladly'] },
      { id: 'pressured', label: 'Yes, under pressure', detail: 'Refusal would have cost too much.', emits: ['consent:pressured'] },
      { id: 'uninformed', label: 'Yes, without understanding', detail: 'They agreed to something else.', emits: ['consent:uninformed'] },
      { id: 'refused', label: 'No, and it happened anyway', detail: 'Violation.', emits: ['consent:none'] },
      { id: 'unaware', label: 'They do not know it is happening', detail: 'Others know first.', emits: ['consent:unaware'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'consent to the change', statement: 'Did they consent? {v}.' }
  },
  {
    id: 'B-005', category: 'protagonist', mode: 'single', priority: 30, when: BODY,
    prompt: 'What stays the same while the body changes?',
    why: 'What persists is the anchor of identity. The reader holds on to it, and fears for it.',
    opportunities: 'If the last thing to go is love for one person, that person becomes the measure of the protagonist’s humanity.',
    complications: 'If nothing persists, the reader has nothing left to fear for. Keep something until the end, even if you take it at the last moment.',
    options: [
      { id: 'memory', label: 'Their memories', detail: 'They remember everything, inside a new body.', emits: ['persist:memory'] },
      { id: 'love', label: 'Their love for someone', detail: 'Even when everything else is gone.', emits: ['persist:love'] },
      { id: 'voice', label: 'Their voice', detail: 'The one thing others still recognise.', emits: ['persist:voice'] },
      { id: 'habit', label: 'A small habit', detail: 'A gesture that proves they are still in there.', emits: ['persist:habit'] },
      { id: 'nothing', label: 'Nothing is certain', detail: 'Every chapter could be the last of them.', emits: ['persist:none'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'what persists', statement: 'What stays the same: {v}.' }
  },
  {
    id: 'B-006', category: 'emotion', mode: 'multi', max: 2, priority: 20, when: BODY,
    prompt: 'How does the protagonist feel about the change?',
    why: 'The protagonist’s feeling is what the reader experiences. Unexpected feelings (relief, pride) are often more disturbing than horror.',
    opportunities: 'A feeling that shifts across the story (horror to curiosity to longing) is an arc in itself.',
    complications: 'Show the feeling through behaviour: what they touch, hide, examine or avoid.',
    options: [
      { id: 'horror', label: 'Horror', detail: 'They want it to stop.', emits: ['feel:horror'] },
      { id: 'shame', label: 'Shame', detail: 'They hide it from everyone.', emits: ['feel:shame'] },
      { id: 'relief', label: 'Relief', detail: 'Their old body was the burden.', emits: ['feel:relief'] },
      { id: 'fascination', label: 'Fascination', detail: 'They study it closely.', emits: ['feel:fascination'] },
      { id: 'longing', label: 'Longing for it to finish', detail: 'Completion is the goal.', emits: ['feel:longing'] },
      { id: 'numbness', label: 'Numbness', detail: 'They cannot feel anything about it.', emits: ['feel:numb'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'feeling about the change', statement: 'They feel about the change: {v}.' }
  },
  {
    id: 'B-007', category: 'social', mode: 'single', priority: 20, when: BODY,
    prompt: 'How do others respond to the changing body?',
    why: 'Other people’s reactions show the reader how the world will treat the protagonist, and often frighten more than the change itself.',
    opportunities: 'A loved one who pretends not to notice is unbearable to read: kindness becomes abandonment.',
    complications: 'Give different people different reactions so the world feels populated.',
    options: [
      { id: 'reverence', label: 'Reverence', detail: 'They are treated as chosen.', emits: ['resp:reverence'] },
      { id: 'disgust', label: 'Disgust', detail: 'People avoid touching them.', emits: ['resp:disgust'] },
      { id: 'interest', label: 'Clinical interest', detail: 'They are measured and recorded.', emits: ['resp:clinical'] },
      { id: 'concealment', label: 'Concealment', detail: 'Others help hide it, for their own reasons.', emits: ['resp:conceal'] },
      { id: 'envy', label: 'Envy', detail: 'Others want it too.', emits: ['resp:envy'] },
      { id: 'blindness', label: 'Polite blindness', detail: 'No one mentions it at all.', emits: ['resp:blind'] }
    ],
    fact: { kind: 'setting', subject: 'others', attribute: 'response to the change', statement: 'Others respond to the change with: {v}.' }
  },
  {
    id: 'B-008', category: 'manifestation', mode: 'single', priority: 20, when: BODY,
    prompt: 'How visible is the change to other people?',
    why: 'Visibility controls secrecy, social risk and the timing of discovery scenes.',
    opportunities: 'A change visible only at certain times (by candlelight, when wet, at a certain hour) gives you set pieces.',
    complications: 'Track who has seen what in the story bible, using who-knows-what facts.',
    options: [
      { id: 'hidden', label: 'Hidden under clothing', detail: 'Visible when undressed.', emits: ['vis:hidden'] },
      { id: 'conditional', label: 'Visible only in certain conditions', detail: 'Light, water, time, touch.', emits: ['vis:conditional'] },
      { id: 'obvious', label: 'Obvious to anyone', detail: 'There is no hiding it.', emits: ['vis:obvious'] },
      { id: 'select', label: 'Visible only to certain people', detail: 'The changed can see each other.', emits: ['vis:select'] },
      { id: 'self', label: 'Only the protagonist notices', detail: 'Others insist nothing is different.', emits: ['vis:self'] }
    ],
    fact: { kind: 'rule', subject: 'the transformation', attribute: 'visibility', statement: 'The change is visible: {v}.' }
  },
  {
    id: 'B-009', category: 'conflict', mode: 'single', priority: 20, when: BODY,
    prompt: 'Who controls the body now?',
    why: 'Control is the question beneath bodily autonomy. Naming who holds it tells you who the protagonist must fight, persuade or escape.',
    opportunities: 'Shared or contested control produces scenes where the body does two things at once.',
    complications: 'If the answer changes during the story, mark where in your notes.',
    options: [
      { id: 'self', label: 'Still the protagonist, mostly', detail: 'Lapses grow longer.', emits: ['control:self'] },
      { id: 'institution', label: 'An institution', detail: 'Schedules, permissions, regimes.', emits: ['control:institution'] },
      { id: 'organism', label: 'The thing inside', detail: 'It has wants of its own.', emits: ['control:organism'] },
      { id: 'person', label: 'One other person', detail: 'A doctor, a superior, a spouse.', emits: ['control:person'] },
      { id: 'nobody', label: 'Nobody', detail: 'The process runs by itself.', emits: ['control:none'] }
    ],
    fact: { kind: 'rule', subject: 'the protagonist’s body', attribute: 'who controls it', statement: 'The body is now controlled by: {v}.' }
  },
  {
    id: 'B-010', category: 'revelation', mode: 'single', priority: 25, when: BODY,
    prompt: 'Can the change be reversed?',
    why: 'Reversibility decides whether the story is a race or a reckoning.',
    opportunities: 'A reversal that costs something unthinkable gives the climax its choice.',
    complications: 'Do not let reversal arrive as a convenience. If it exists, plant it early.',
    options: [
      { id: 'price', label: 'Yes, at a terrible price', detail: 'Someone else must pay it.', emits: ['rev-change:price'] },
      { id: 'early', label: 'Only in the early stages', detail: 'A countdown.', emits: ['rev-change:window'] },
      { id: 'never', label: 'No, never', detail: 'The question is what to do with it.', emits: ['rev-change:never'] },
      { id: 'worse', label: 'Reversal is worse than the change', detail: 'What comes back is not them.', emits: ['rev-change:worse'] },
      { id: 'unknown', label: 'No one knows', detail: 'Rumours and failed attempts.', emits: ['rev-change:unknown'] }
    ],
    fact: { kind: 'rule', subject: 'the transformation', attribute: 'reversibility', statement: 'Can the change be reversed? {v}.' }
  },
  {
    id: 'B-011', category: 'symbolism', mode: 'single', priority: 25, when: BODY,
    prompt: 'What does the transformation make literal?',
    why: 'The best body horror turns a feeling into flesh. Knowing which feeling keeps the imagery meaningful rather than merely gruesome.',
    opportunities: 'The reader may never consciously name the feeling, yet will feel it in every description.',
    complications: 'If a character says the meaning aloud, the symbol becomes an allegory. Keep it in the body.',
    options: [
      { id: 'grief', label: 'Grief', detail: 'Something hollowed or heavy.', emits: ['literal:grief'] },
      { id: 'belonging', label: 'The wish to belong', detail: 'Becoming like the others.', emits: ['literal:belonging'] },
      { id: 'shame', label: 'Shame', detail: 'What must be hidden grows.', emits: ['literal:shame'] },
      { id: 'faith', label: 'Faith', detail: 'Devotion reshaping its vessel.', emits: ['literal:faith'] },
      { id: 'inheritance', label: 'Family inheritance', detail: 'Becoming one’s parent.', emits: ['literal:inheritance'] },
      { id: 'desire', label: 'Desire', detail: 'Wanting changes the one who wants.', emits: ['literal:desire'] }
    ],
    fact: { kind: 'theme', subject: 'the transformation', attribute: 'what it makes literal', statement: 'The transformation makes literal: {v}.' }
  },
  {
    id: 'B-012', category: 'vulnerability', mode: 'text', priority: 30, when: BODY,
    prompt: 'What can the changed body perceive that others cannot?',
    why: 'A transformation that only takes away is one-dimensional. One that also gives (a sense, a knowledge) creates temptation.',
    opportunities: 'If the new perception reveals the truth of the story, the protagonist must become more changed to learn more.',
    complications: 'Keep the new sense consistent: record what it can and cannot detect.',
    blank: { template: 'Now they can sense ___, which shows them ___.' },
    fact: { kind: 'rule', subject: 'the changed body', attribute: 'new perception', statement: 'The changed body can perceive: {v}.' }
  },
  {
    id: 'B-013', category: 'source', mode: 'text', priority: 30, when: { any: ['cause:organism', 'genre:biological'] },
    prompt: 'What does it need in order to survive and spread?',
    why: 'An organism with needs behaves; one that behaves can be predicted, hunted or bargained with.',
    opportunities: 'If its needs overlap with human needs (warmth, company, being fed) the boundary between host and organism blurs.',
    complications: 'Do not borrow the details of a real disease. Invent the biology and keep its rules.',
    blank: { template: 'It needs ___ to survive, and it spreads by ___.' },
    fact: { kind: 'rule', subject: 'the organism', attribute: 'needs', statement: 'The organism needs: {v}.' }
  },
  {
    id: 'B-014', category: 'period', mode: 'single', priority: 30, when: { any: ['genre:body', 'genre:biological'], all: ['period:historical'] },
    prompt: 'How does the medicine of the period explain the change?',
    why: 'Period medicine gives characters a confident, wrong framework, and their treatments can be as frightening as the change.',
    opportunities: 'If the period’s treatment accelerates the transformation, every kind helper becomes a danger.',
    complications: 'Treat historical diagnoses as the period’s beliefs, not as facts, and keep real conditions out of the monster.',
    options: [
      { id: 'imbalance', label: 'An imbalance to be purged', detail: 'Bleeding, purging, diet.', emits: ['histmed:imbalance'] },
      { id: 'sin', label: 'A sign of sin', detail: 'Prayer and penance prescribed.', emits: ['histmed:sin'] },
      { id: 'contagion', label: 'A contagion', detail: 'Isolation and burning.', emits: ['histmed:contagion'] },
      { id: 'nerves', label: 'A disorder of the nerves', detail: 'Rest, confinement, sedation.', emits: ['histmed:nerves'] },
      { id: 'miracle', label: 'A miracle', detail: 'Pilgrims arrive.', emits: ['histmed:miracle'] },
      { id: 'fraud', label: 'A fraud', detail: 'The changed person is accused of faking it.', emits: ['histmed:fraud'] }
    ],
    fact: { kind: 'history', subject: 'period medicine', attribute: 'explanation of the change', statement: 'Period medicine explains the change as: {v}.' }
  }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
