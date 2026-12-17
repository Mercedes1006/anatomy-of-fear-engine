/* Religious horror bank. Opens when the story includes Religious horror.
   Questions marked with both genres open only when Body horror is chosen too (or the central fear is bodily autonomy).
   Invented faiths are encouraged; where a real tradition inspires the story, record your sources as Historical context. */
(function (root) {
  'use strict';
  const REL = { all: ['genre:religious'] };
  const REL_BODY = { all: ['genre:religious'], any: ['genre:body', 'genre:biological', 'fear:autonomy'] };
  root.AOF.Q.addBank('religious', 'Religious horror', [
  {
    id: 'R-001', category: 'belief', mode: 'single', priority: 5, when: REL,
    prompt: 'What kind of faith shapes this place?',
    why: 'The scale and age of a faith decide how much it can hide, how it punishes and whether anyone outside would ever intervene.',
    opportunities: 'An invented faith frees you to design doctrines that serve your horror exactly, while borrowing the textures of real devotion.',
    complications: 'If a real tradition inspires you, write its believers as people, not props, and avoid presenting a living faith as inherently sinister.',
    options: [
      { id: 'order', label: 'A long-established religious order', detail: 'Centuries of rule, rank and record.', emits: ['rel:order'] },
      { id: 'sect', label: 'A small sect that broke away', detail: 'Founded by someone within living memory.', emits: ['rel:sect'] },
      { id: 'folk', label: 'Folk faith mixed with official religion', detail: 'Saints and older powers side by side.', emits: ['rel:folk'] },
      { id: 'invented', label: 'An entirely invented faith', detail: 'Its own scripture, calendar and saints.', emits: ['rel:invented'] },
      { id: 'dead', label: 'A faith thought to be extinct', detail: 'Practised secretly, or revived.', emits: ['rel:dead'] },
      { id: 'secular', label: 'A secular creed run like a church', detail: 'Wellness, science or politics with rites and confession.', emits: ['rel:secular'] }
    ],
    fact: { kind: 'setting', subject: 'the faith', attribute: 'kind', statement: 'The faith in this story is: {v}.' }
  },
  {
    id: 'R-002', category: 'belief', mode: 'multi', max: 2, priority: 15, when: REL,
    prompt: 'What does the doctrine promise the faithful?',
    why: 'A promise is what makes people submit willingly. The horror lives in the gap between the promise and the price.',
    opportunities: 'If the promise is actually kept, the horror is not deception but cost: it works, and that is the problem.',
    complications: 'Show the promise being believed by someone sympathetic, or the faith will look like a trap from the first page.',
    options: [
      { id: 'salvation', label: 'Salvation after death', detail: 'Present suffering buys future reward.', emits: ['promise:salvation'] },
      { id: 'healing', label: 'Healing in this life', detail: 'Bodies restored through devotion.', emits: ['promise:healing'] },
      { id: 'purity', label: 'Purity', detail: 'Being made clean of what shames them.', emits: ['promise:purity'] },
      { id: 'communion', label: 'Union with the divine', detail: 'To be entered, filled or joined.', emits: ['promise:communion'] },
      { id: 'protection', label: 'Protection from a coming catastrophe', detail: 'The faithful will be spared.', emits: ['promise:protection'] },
      { id: 'belonging', label: 'A family that will never abandon you', detail: 'Community as the gift.', emits: ['promise:belonging'] }
    ],
    fact: { kind: 'rule', subject: 'the doctrine', attribute: 'promise', statement: 'The doctrine promises: {v}.' }
  },
  {
    id: 'R-003', category: 'social', mode: 'single', priority: 15, when: REL,
    prompt: 'How is religious authority held and passed on?',
    why: 'How authority moves tells you who can be challenged and what a succession crisis could unleash.',
    opportunities: 'Authority passed by a sign (a mark on the body, a vision) lets the horror choose its own leaders.',
    complications: 'Decide who keeps the records of authority. Records are where a protagonist can find the truth.',
    options: [
      { id: 'election', label: 'Election from among the members', detail: 'Votes, factions and favour.', emits: ['auth:election'] },
      { id: 'appointment', label: 'Appointment from outside', detail: 'A distant hierarchy that rarely visits.', emits: ['auth:distant'] },
      { id: 'blood', label: 'Inheritance within a family', detail: 'Holiness runs in a line.', emits: ['auth:blood'] },
      { id: 'sign', label: 'A sign on the chosen person', detail: 'A mark, a dream, a bodily change.', emits: ['auth:sign'] },
      { id: 'founder', label: 'The founder has never stepped down', detail: 'However old they must now be.', emits: ['auth:founder'] }
    ],
    fact: { kind: 'setting', subject: 'the faith', attribute: 'how authority passes', statement: 'Religious authority passes by: {v}.' }
  },
  {
    id: 'R-004', category: 'culture', mode: 'single', priority: 15, when: REL,
    prompt: 'What is the central practice of daily religious life?',
    why: 'Daily practice is the rhythm the horror will disturb. It also gives you scenes that recur, so small variations become visible to the reader.',
    opportunities: 'Make the practice beautiful in early scenes. Beauty that slowly reveals its function is more unsettling than ugliness.',
    complications: 'Repetition must vary. Each return to the practice should show something new.',
    options: [
      { id: 'hours', label: 'Prayer at fixed hours', detail: 'Bells divide day and night.', emits: ['practice:hours'] },
      { id: 'meal', label: 'A shared meal', detail: 'Bread, broth, something served to all.', emits: ['practice:meal'] },
      { id: 'confession', label: 'Confession', detail: 'Everything is told to someone.', emits: ['practice:confession'] },
      { id: 'silence', label: 'Silence', detail: 'Speech is rationed or forbidden.', emits: ['practice:silence'] },
      { id: 'labour', label: 'Labour as worship', detail: 'Fields, looms, copying, care of the sick.', emits: ['practice:labour'] },
      { id: 'vigil', label: 'Night vigil', detail: 'Someone must always be awake.', emits: ['practice:vigil'] }
    ],
    fact: { kind: 'setting', subject: 'the faith', attribute: 'daily practice', statement: 'Daily religious life centres on: {v}.' }
  },
  {
    id: 'R-005', category: 'abnormality', mode: 'single', priority: 15, when: REL,
    prompt: 'Which sacred practice turns out to have an unexpected purpose?',
    why: 'Reinterpretation is the great engine of religious horror: the reader has watched the ritual all along, and suddenly understands it.',
    opportunities: 'If the hidden purpose is protective rather than malicious, the protagonist may have to decide whether to keep performing it.',
    complications: 'Seed the practice in at least three scenes before its purpose is revealed, each with one detail that will make sense later.',
    options: [
      { id: 'feeds', label: 'It feeds something', detail: 'The offering is literally eaten.', emits: ['ritual:feeds'] },
      { id: 'prepares', label: 'It prepares a body', detail: 'Each act is one step of a process.', emits: ['ritual:prepares'] },
      { id: 'sleeps', label: 'It keeps something asleep', detail: 'Stopping would wake it.', emits: ['ritual:binds'] },
      { id: 'selects', label: 'It chooses someone', detail: 'The ritual is a test only one will pass.', emits: ['ritual:selects'] },
      { id: 'remembers', label: 'It preserves a memory', detail: 'The words record a crime.', emits: ['ritual:records'] },
      { id: 'empty', label: 'It does nothing at all', detail: 'The horror is what people do for it.', emits: ['ritual:empty'] }
    ],
    blank: { template: 'Everyone believes the ritual is for ___, but it is really for ___.' },
    fact: { kind: 'rule', subject: 'the ritual', attribute: 'true purpose', statement: 'The ritual’s true purpose: {v}.' }
  },
  {
    id: 'R-006', category: 'culture', mode: 'multi', max: 2, priority: 20, when: REL,
    prompt: 'What does the faith consider impure?',
    why: 'Impurity defines who is excluded and what must be removed. It tells you what the institution will do to people.',
    opportunities: 'If the protagonist is, or becomes, impure by the faith’s standards, every ritual becomes a threat.',
    complications: 'Avoid mirroring real-world prejudice without examining it. If the faith targets a real group, the story should see that clearly.',
    options: [
      { id: 'blood', label: 'Blood and bodily fluids', detail: 'Wounds, birth, menstruation.', emits: ['impure:blood'] },
      { id: 'desire', label: 'Desire', detail: 'Appetite of any kind.', emits: ['impure:desire'] },
      { id: 'outside', label: 'The outside world', detail: 'Strangers, news, money.', emits: ['impure:outside'] },
      { id: 'memory', label: 'Memories of the life before', detail: 'Names, family, possessions.', emits: ['impure:memory'] },
      { id: 'illness', label: 'Sickness', detail: 'The sick are unholy, or holiest.', emits: ['impure:illness'] },
      { id: 'speech', label: 'Certain words', detail: 'Names that must not be said.', emits: ['impure:speech'] }
    ],
    fact: { kind: 'rule', subject: 'the faith', attribute: 'what is impure', statement: 'The faith considers impure: {v}.' }
  },
  {
    id: 'R-007', category: 'morals', mode: 'single', priority: 15, when: REL,
    prompt: 'What obligation does the faith place on the protagonist?',
    why: 'An obligation turns the faith from scenery into pressure. The protagonist must keep breaking or keeping it on the page.',
    opportunities: 'If keeping the obligation is what feeds the horror, obedience and survival point in opposite directions.',
    complications: 'Show what the obligation costs in an ordinary scene first, before it becomes dangerous.',
    options: [
      { id: 'obedience', label: 'Obedience', detail: 'Do as told, without asking why.', emits: ['oblig:obedience'] },
      { id: 'silence', label: 'Silence', detail: 'Never speak of what happens.', emits: ['oblig:silence'] },
      { id: 'surrender', label: 'Surrender of possessions and name', detail: 'Nothing is theirs any more.', emits: ['oblig:surrender'] },
      { id: 'care', label: 'Care of the sick or the changed', detail: 'They must tend the horror itself.', emits: ['oblig:care'] },
      { id: 'disclosure', label: 'Total disclosure', detail: 'Every thought must be confessed.', emits: ['oblig:disclosure'] },
      { id: 'offering', label: 'An offering of their own', detail: 'Something given up, regularly.', emits: ['oblig:offering'] }
    ],
    fact: { kind: 'rule', subject: 'the protagonist', attribute: 'religious obligation', statement: 'The faith obliges the protagonist to: {v}.' }
  },
  {
    id: 'R-008', category: 'conflict', mode: 'single', priority: 15, when: REL,
    prompt: 'How does the institution treat doubt?',
    why: 'The answer decides how dangerous the protagonist’s questions are, and how quickly the story becomes a confrontation.',
    opportunities: 'Gentle handling of doubt (tea, patience, a private talk) can be the most frightening, because it is so hard to resist.',
    complications: 'If doubters are simply killed, the community loses credibility. Show why people stay.',
    options: [
      { id: 'welcomed', label: 'Doubt is welcomed as a stage of faith', detail: 'Everyone doubts; then they stop.', emits: ['doubt:absorbed'] },
      { id: 'treated', label: 'Doubt is treated like an illness', detail: 'Rest, isolation, remedies.', emits: ['doubt:treated'] },
      { id: 'confessed', label: 'Doubt must be confessed and corrected', detail: 'Penance follows.', emits: ['doubt:penance'] },
      { id: 'hidden', label: 'Doubters quietly disappear', detail: 'Transferred, it is said.', emits: ['doubt:vanish'] },
      { id: 'useful', label: 'Doubt is exactly what they wait for', detail: 'The doubter is the one they need.', emits: ['doubt:needed'] }
    ],
    fact: { kind: 'rule', subject: 'the institution', attribute: 'response to doubt', statement: 'The institution treats doubt by: {v}.' }
  },
  {
    id: 'R-009', category: 'symbolism', mode: 'single', priority: 15, when: REL,
    prompt: 'Which sacred object matters most to the story?',
    why: 'Sacred objects concentrate belief into something the protagonist can touch, steal, break or examine.',
    opportunities: 'An object whose material is described precisely (wax, bone, silver, linen) becomes uncanny when that material starts to behave wrongly.',
    complications: 'If you borrow a real relic tradition, record what is documented and what you invented.',
    options: [
      { id: 'relic', label: 'A relic of a holy person', detail: 'Bone, hair, cloth that touched them.', emits: ['obj:relic'] },
      { id: 'image', label: 'A painted or carved image', detail: 'Its expression seems to change.', emits: ['obj:image'] },
      { id: 'book', label: 'A book of rules or revelations', detail: 'Some pages are kept from novices.', emits: ['obj:book'] },
      { id: 'vessel', label: 'A vessel', detail: 'Chalice, basin, reliquary: something that holds.', emits: ['obj:vessel'] },
      { id: 'garment', label: 'A garment', detail: 'A habit, veil or vestment that marks a change of state.', emits: ['obj:garment'] },
      { id: 'bell', label: 'A bell', detail: 'It summons; once, it rang by itself.', emits: ['obj:bell'] }
    ],
    fact: { kind: 'symbol', subject: 'the faith', attribute: 'central sacred object', statement: 'The central sacred object: {v}.' }
  },
  {
    id: 'R-010', category: 'revelation', mode: 'single', priority: 25, when: REL,
    prompt: 'Is the divine real in this story?',
    why: 'This is the deepest choice in religious horror. It decides whether the faithful are deceived, mistaken or terribly correct.',
    opportunities: 'A real divine power that is not what the faithful imagine is often more frightening than none at all.',
    complications: 'You can keep the answer from the reader, but you should know it, so that clues stay consistent.',
    options: [
      { id: 'real-good', label: 'Yes, and it is good, but its goodness is unbearable', detail: 'Holiness as a force too large for bodies.', emits: ['divine:terrible-good'] },
      { id: 'real-other', label: 'Yes, but it is not what they worship', detail: 'Something answers the prayers.', emits: ['divine:other'] },
      { id: 'human', label: 'No: everything is human action', detail: 'The horror is belief itself.', emits: ['divine:none'] },
      { id: 'unknowable', label: 'The story never decides', detail: 'Evidence on both sides.', emits: ['divine:unknown'] }
    ],
    fact: { kind: 'rule', subject: 'the divine', attribute: 'reality', statement: 'Is the divine real? {v}.' }
  },
  {
    id: 'R-011', category: 'belief', mode: 'multi', max: 2, priority: 25, when: REL_BODY,
    prompt: 'What does the institution teach the body is for?',
    why: 'A doctrine about the body tells the reader what violation will mean before any violation happens.',
    opportunities: 'Lets transformation read as obedience, punishment or grace, which keeps the reader unsure whether to pity or fear it.',
    complications: 'If the doctrine is explained in full early, the horror becomes a lecture. Consider revealing it in fragments.',
    options: [
      { id: 'vessel', label: 'A vessel to be emptied and refilled', detail: 'Purity as hollowness. Pairs well with fasting, silence, removal.', emits: ['doctrine:vessel'] },
      { id: 'debt', label: 'A debt owed back to the founder', detail: 'Bodies are borrowed and must be returned.', emits: ['doctrine:debt'] },
      { id: 'draft', label: 'A first draft God intends to revise', detail: 'Change is improvement, whatever it feels like.', emits: ['doctrine:revision'] },
      { id: 'offering', label: 'An offering', detail: 'The body is the gift.', emits: ['doctrine:offering'] },
      { id: 'prison', label: 'A prison for the soul', detail: 'Release is the goal.', emits: ['doctrine:prison'] },
      { id: 'garment', label: 'A garment to be changed', detail: 'The self can be taken off and replaced.', emits: ['doctrine:garment'] }
    ],
    blank: { template: 'The body is a ___ that must be ___ before it can ___.' },
    fact: { kind: 'rule', subject: 'the doctrine', attribute: 'purpose of the body', statement: 'The institution teaches the body is: {v}.' }
  },
  {
    id: 'R-012', category: 'manifestation', mode: 'single', priority: 25, when: REL_BODY,
    prompt: 'How does the faith act on the body?',
    why: 'The method makes doctrine physical. It also sets the level of explicitness the story will need.',
    opportunities: 'Ordinary devotional acts (washing, fasting, kneeling) carried one step too far keep the horror close to real experience.',
    complications: 'Decide how much the reader sees. Restraint often frightens more than anatomical detail.',
    options: [
      { id: 'fasting', label: 'Fasting and restriction', detail: 'The body is starved into a new state.', emits: ['method:restriction'] },
      { id: 'enclosure', label: 'Enclosure and stillness', detail: 'Walled in, bound, kept motionless.', emits: ['method:enclosure'] },
      { id: 'anointing', label: 'Anointing and washing', detail: 'Oils, waters, substances applied daily.', emits: ['method:anointing'] },
      { id: 'marking', label: 'Marking', detail: 'Signs placed on or in the skin.', emits: ['method:marking'] },
      { id: 'communion', label: 'Something taken in', detail: 'Eaten, drunk, breathed.', emits: ['method:ingestion'] },
      { id: 'tending', label: 'Medical tending', detail: 'The infirmary is the chapel.', emits: ['method:medical'] }
    ],
    fact: { kind: 'mechanism', subject: 'the faith', attribute: 'how it acts on the body', statement: 'The faith acts on the body through: {v}.' }
  },
  {
    id: 'R-013', category: 'symbolism', mode: 'single', priority: 25, when: REL_BODY,
    prompt: 'Does the community see the bodily change as holiness or as sin?',
    why: 'The community’s reading of the change decides whether the changed person is honoured, hidden or punished, and how the protagonist feels about their own body.',
    opportunities: 'If the community calls it holy and the protagonist feels it as violation, you have the heart of the story in one disagreement.',
    complications: 'Show at least one person who disagrees with the community’s reading.',
    options: [
      { id: 'grace', label: 'Grace', detail: 'The changed are blessed.', emits: ['reading:grace'] },
      { id: 'punishment', label: 'Punishment', detail: 'The changed sinned.', emits: ['reading:punishment'] },
      { id: 'test', label: 'A test', detail: 'Endure it and be rewarded.', emits: ['reading:test'] },
      { id: 'sacrament', label: 'A sacrament', detail: 'The change is the rite.', emits: ['reading:sacrament'] },
      { id: 'secret', label: 'It is officially denied', detail: 'Leaders know; members must not.', emits: ['reading:denied'] }
    ],
    fact: { kind: 'theme', subject: 'the community', attribute: 'reading of the change', statement: 'The community reads the bodily change as: {v}.' }
  },
  {
    id: 'R-014', category: 'period', mode: 'text', priority: 30, when: { all: ['genre:religious', 'period:historical'] },
    prompt: 'Which real religious history, if any, inspires this institution?',
    why: 'Real history gives texture and authority, but it is also where invented detail is most easily mistaken for fact. Recording the boundary protects you and your readers.',
    opportunities: 'A real practice reinterpreted (rather than distorted) can feel more plausible than anything invented.',
    complications: 'Note your sources. Use the story bible’s Historical context kind for researched facts and say which parts are invented.',
    blank: { template: 'It is inspired by ___; the invented part is ___.' },
    fact: { kind: 'history', subject: 'the institution', attribute: 'historical inspiration', statement: 'Historical inspiration (check sources): {v}.' }
  }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
