/* Core question bank (genre-neutral). Original text, Ritual & Reliquary.
   Each question: why it matters, opportunities, complications, at least four distinct options. */
(function (root) {
  'use strict';
  const G = (genre, detail) => ({ id: genre.toLowerCase().replace(/[^a-z]+/g, '-'), label: genre, genre, detail });
  root.AOF.Q.addBank('core', 'core', [
  {
    id: 'C-001', category: 'subgenre', mode: 'multi', priority: 10,
    prompt: 'Which kinds of horror does this story belong to?',
    why: 'Each subgenre carries its own promise to the reader: body horror promises the body will betray, folk horror promises the community knows more than the stranger. Choosing tells you which promises you must keep.',
    opportunities: 'Combining two subgenres creates friction worth using. Religious and body horror together let devotion and violation look identical, which is more disturbing than either alone.',
    complications: 'Choosing many subgenres can blur the promise. If you pick more than three, ask which one the ending must satisfy.',
    options: [
      G('Body horror', 'The body changes, fails or is taken.'), G('Religious horror', 'Faith, doctrine and ritual turn dangerous.'),
      G('Psychological horror', 'Perception and memory become unreliable.'), G('Gothic horror', 'Old houses, inheritance, buried family sins.'),
      G('Folk horror', 'A community and its customs, older than the outsider.'), G('Cosmic horror', 'Human meaning is tiny beside what exists.'),
      G('Existential horror', 'Dread about freedom, death and meaninglessness.'), G('Domestic horror', 'Home and family become the threat.'),
      G('Historical horror', 'The past, its beliefs and its institutions.'), G('Medical horror', 'Treatment, diagnosis and clinical power.'),
      G('Biological horror', 'Organisms, infection and life that should not be.'), G('Institutional horror', 'Systems that process people.'),
      G('Occult horror', 'Hidden knowledge and practices with a cost.'), G('Architectural horror', 'Space itself is wrong.'),
      G('Identity horror', 'Who you are can be overwritten.'), G('Weird fiction', 'Strangeness that refuses explanation.')
    ]
  },
  {
    id: 'C-002', category: 'subgenre', mode: 'single', priority: 20,
    prompt: 'Which feeling should dominate the reading experience?',
    why: 'Horror is defined by the feeling it leaves, not by its monsters. Deciding the dominant feeling tells you how fast to move, how much to show and where to end scenes.',
    opportunities: 'A clear dominant feeling lets you plan contrast: a dread-led story earns enormous power from one moment of sudden violence.',
    complications: 'Some feelings fight each other. Constant shock wears out dread; constant revulsion numbs grief. Pick one to lead and let others visit.',
    options: [
      { id: 'dread', label: 'Slow dread', detail: 'Anticipation that something is coming. Pacing is patient; the reader fills silences.', emits: ['mode:dread'] },
      { id: 'terror', label: 'Acute terror', detail: 'Pursuit, danger and the body in flight. Short sentences, short scenes.', emits: ['mode:terror'] },
      { id: 'revulsion', label: 'Revulsion', detail: 'Disgust and wrongness of matter. Precise, close, physical detail.', emits: ['mode:revulsion'] },
      { id: 'uncanny', label: 'Uncanny wrongness', detail: 'The familiar is slightly off. Small details, repeated with variation.', emits: ['mode:uncanny'] },
      { id: 'grief', label: 'Grief and loss', detail: 'Horror as the shape of what was taken. Quiet, intimate, aching.', emits: ['mode:grief'] },
      { id: 'vertigo', label: 'Existential vertigo', detail: 'The ground of meaning gives way. Ideas carry the fear.', emits: ['mode:vertigo'] }
    ],
    fact: { kind: 'style', subject: 'the story', attribute: 'dominant feeling', statement: 'The dominant feeling of the story is: {v}.' }
  },
  {
    id: 'C-003', category: 'fear', mode: 'multi', max: 2, priority: 10,
    prompt: 'What is the central fear beneath the story?',
    why: 'The central fear is what the reader recognises in themselves. The monster, ritual or house is only its costume. Naming it keeps every scene pointed at the same nerve.',
    opportunities: 'Two fears that feed each other (losing control of the body and being watched while it happens) give the story a second layer without a second plot.',
    complications: 'A fear stated outright on the page loses power. Keep the name of the fear in your notes and let the story show it.',
    options: [
      { id: 'autonomy', label: 'Losing control of my own body', detail: 'Someone or something else decides what the body does or becomes.', emits: ['fear:autonomy'] },
      { id: 'identity', label: 'Losing who I am', detail: 'Memory, personality or name can be replaced.', emits: ['fear:identity'] },
      { id: 'isolation', label: 'Being utterly alone', detail: 'No one will believe, come, or remember.', emits: ['fear:isolation'] },
      { id: 'complicity', label: 'Discovering I am part of the harm', detail: 'The horror needs the protagonist’s cooperation, or already had it.', emits: ['fear:complicity'] },
      { id: 'contamination', label: 'Contamination', detail: 'Something gets inside: the body, the home, the bloodline.', emits: ['fear:contamination'] },
      { id: 'perception', label: 'Not being able to trust my own mind', detail: 'Perception or memory may be wrong. Avoid treating mental illness itself as the monster.', emits: ['fear:perception'] },
      { id: 'loved-one', label: 'Losing someone I love to it', detail: 'The threat is aimed at a bond, not at the protagonist.', emits: ['fear:loss'] },
      { id: 'meaning', label: 'Learning that nothing means anything', detail: 'The universe, the faith or the family is indifferent.', emits: ['fear:meaning'] }
    ],
    blank: { template: 'Underneath everything, this story is afraid that ___.' },
    fact: { kind: 'theme', subject: 'the story', attribute: 'central fear', statement: 'The central fear is: {v}.' }
  },
  {
    id: 'C-004', category: 'setting', mode: 'single', priority: 10,
    prompt: 'What kind of place holds the story?',
    why: 'Setting in horror is not background. It decides who has power, who can leave and what counts as normal, which is everything a horror story then violates.',
    opportunities: 'Places with rules of their own (a convent, a ward, a family home) give you routines to disrupt. Disrupted routine is one of the most reliable sources of dread.',
    complications: 'Familiar horror settings carry the reader’s expectations with them. If you choose one, plan at least one detail that the reader has not seen before.',
    options: [
      { id: 'institution', label: 'An institution with its own rules', detail: 'Convent, hospital, school, archive, asylum, research station.', emits: ['setting:institution'] },
      { id: 'home', label: 'A home', detail: 'Family house, inherited estate, shared flat. Safety is the thing at stake.', emits: ['setting:home'] },
      { id: 'settlement', label: 'A small, isolated community', detail: 'Village, island, compound, mining town.', emits: ['setting:community'] },
      { id: 'wild', label: 'A natural environment', detail: 'Forest, coast, marsh, mountain, desert. The land has its own logic.', emits: ['setting:wild'] },
      { id: 'underground', label: 'An underground or enclosed structure', detail: 'Crypt, mine, bunker, tunnels, ship’s hold.', emits: ['setting:enclosed'] },
      { id: 'impossible', label: 'An impossible space', detail: 'Rooms that should not connect, a building larger inside than out.', emits: ['setting:impossible'] }
    ],
    blank: { template: 'The story takes place in ___, a place where ___ is normal.' },
    fact: { kind: 'setting', subject: 'the setting', attribute: 'kind of place', statement: 'The story takes place in: {v}.' }
  },
  {
    id: 'C-005', category: 'setting', mode: 'single', priority: 20,
    prompt: 'Why can’t the protagonist simply leave?',
    why: 'The reader’s first rational question is "why not go?" The answer is the story’s cage, and a good cage is part of the horror rather than a convenience.',
    opportunities: 'Psychological and moral cages (someone they love is still inside; leaving means admitting they were wrong) are stronger than locked doors because the protagonist chooses them.',
    complications: 'If the reason is purely physical (a storm, a broken car) readers may feel the author arranged it. Pair it with a reason the protagonist owns.',
    options: [
      { id: 'love', label: 'Someone they love is still inside', detail: 'Leaving means abandoning them.', emits: ['cage:bond'] },
      { id: 'duty', label: 'They have an obligation', detail: 'A vow, a contract, a job, a debt.', emits: ['cage:duty'] },
      { id: 'belief', label: 'They believe they should stay', detail: 'The place promises something they want: healing, belonging, truth.', emits: ['cage:belief'] },
      { id: 'nowhere', label: 'There is nowhere else to go', detail: 'Poverty, exile, family rejection, illness.', emits: ['cage:nowhere'] },
      { id: 'physical', label: 'They physically cannot', detail: 'Distance, weather, confinement, injury. Best combined with another reason.', emits: ['cage:physical'] },
      { id: 'changed', label: 'They are already changed', detail: 'The outside world would no longer accept them.', emits: ['cage:changed'] }
    ],
    fact: { kind: 'rule', subject: 'the protagonist', attribute: 'reason they cannot leave', statement: 'The protagonist cannot leave because: {v}.' }
  },
  {
    id: 'C-006', category: 'period', mode: 'single', priority: 10,
    prompt: 'When does the story take place?',
    why: 'The period decides what people know, what they can call for help with and what explanations are available to them. A plague in 1348 and a plague in 2030 frighten in different ways.',
    opportunities: 'Periods with confident systems of knowledge (early modern medicine, Victorian science) let characters be certain and wrong, which is fertile ground for horror.',
    complications: 'Historical settings ask for research. The app marks historical questions so you can keep documented fact and your own invention apart.',
    options: [
      { id: 'contemporary', label: 'The present day', detail: 'Phones, records and connection must be explained away or turned against the protagonist.', emits: ['period:contemporary'] },
      { id: 'recent', label: 'The recent past (twentieth century)', detail: 'Familiar but out of reach: no instant help, living memory.', emits: ['period:recent', 'period:historical'] },
      { id: 'historical', label: 'A specific earlier period', detail: 'Medieval, early modern, eighteenth or nineteenth century.', emits: ['period:historical'] },
      { id: 'near-future', label: 'The near future', detail: 'Today’s systems taken one step further.', emits: ['period:future'] },
      { id: 'unfixed', label: 'Deliberately unplaced in time', detail: 'Fable logic. Few dates, timeless objects.', emits: ['period:unfixed'] }
    ],
    blank: { template: 'The story is set in ___.' },
    fact: { kind: 'history', subject: 'the story', attribute: 'period', statement: 'The story is set in: {v}.' }
  },
  {
    id: 'C-007', category: 'period', mode: 'multi', max: 2, priority: 20, when: { any: ['period:historical'] },
    prompt: 'What did people in this period believe that your story can turn into horror?',
    why: 'Period beliefs are not ignorance to laugh at. They were working explanations, and a horror story set in the past is most frightening when the period’s explanation turns out to be partly right.',
    opportunities: 'The gap between what characters believe and what the reader knows creates dramatic irony without any narration.',
    complications: 'Check the specifics before relying on them. Keep researched facts and invented details separate in the story bible (use the Historical context kind and a note naming your source).',
    options: [
      { id: 'humours', label: 'Medicine based on balance and purging', detail: 'Treatments that remove, bleed or starve in order to heal.', emits: ['hist:medicine'] },
      { id: 'providence', label: 'Suffering as divine judgement', detail: 'Illness or disaster read as punishment or test.', emits: ['hist:providence'] },
      { id: 'heredity', label: 'Inherited taint or bloodline', detail: 'Character and sin passed down in families.', emits: ['hist:heredity'] },
      { id: 'progress', label: 'Faith in science and progress', detail: 'Experts who are certain they are improving people.', emits: ['hist:progress'] },
      { id: 'spirits', label: 'A world crowded with spirits', detail: 'Everyday protection rituals that might be necessary.', emits: ['hist:spirits'] },
      { id: 'order', label: 'A fixed social order', detail: 'Everyone has a place, and leaving it is dangerous.', emits: ['hist:order'] }
    ],
    fact: { kind: 'history', subject: 'the period', attribute: 'belief turned to horror', statement: 'A period belief the story uses: {v}.' }
  },
  {
    id: 'C-008', category: 'social', mode: 'single', priority: 10,
    prompt: 'Who holds power in this place?',
    why: 'Horror is often about who gets to decide what happens to whom. Knowing who holds power tells you who can be believed, who can be harmed without consequence and who must be obeyed.',
    opportunities: 'Power that looks gentle (a kind director, a loving elder) is more frightening than open tyranny, because resisting it looks unreasonable.',
    complications: 'A single villain with all the power can flatten the story. Consider who enforces their will and who quietly benefits.',
    options: [
      { id: 'authority', label: 'A single respected authority', detail: 'Abbess, doctor, patriarch, director.', emits: ['power:single'] },
      { id: 'council', label: 'A group or council', detail: 'Elders, a board, a committee. No one person is responsible.', emits: ['power:group'] },
      { id: 'tradition', label: 'Tradition itself', detail: 'Everyone obeys rules nobody remembers choosing.', emits: ['power:tradition'] },
      { id: 'family', label: 'A family', detail: 'A bloodline that owns the land, the house or the secret.', emits: ['power:family'] },
      { id: 'thing', label: 'The thing at the centre of the horror', detail: 'People serve it, knowingly or not.', emits: ['power:entity'] },
      { id: 'nobody', label: 'Nobody, and that is the problem', detail: 'Systems run on without anyone in charge.', emits: ['power:none'] }
    ],
    fact: { kind: 'setting', subject: 'the setting', attribute: 'who holds power', statement: 'Power in this place belongs to: {v}.' }
  },
  {
    id: 'C-009', category: 'culture', mode: 'multi', max: 2, priority: 10,
    prompt: 'What does this community refuse to talk about?',
    why: 'Every community has a silence. The silence tells the reader where to look, and the protagonist breaking it is a natural engine for the plot.',
    opportunities: 'Characters avoiding a subject gives you dialogue full of subtext: changed topics, polite deflections, too-quick answers.',
    complications: 'If everyone is visibly hiding something, the reader stops trusting the setting too early. Let some silences look like ordinary manners.',
    options: [
      { id: 'missing', label: 'The people who are missing', detail: 'Empty chairs, names no longer spoken.', emits: ['silence:missing'] },
      { id: 'origin', label: 'How the place began', detail: 'Its founding involved something no one will repeat aloud.', emits: ['silence:origin'] },
      { id: 'bodies', label: 'What happens to bodies', detail: 'The sick, the dead, the newborn, the changed.', emits: ['silence:bodies'] },
      { id: 'price', label: 'What their good fortune costs', detail: 'The harvest, the health, the peace is paid for.', emits: ['silence:price'] },
      { id: 'room', label: 'A particular room or place', detail: 'A door, a field, a well that nobody approaches.', emits: ['silence:place'] },
      { id: 'before', label: 'The protagonist’s own past', detail: 'They know something about the protagonist that the protagonist does not.', emits: ['silence:protagonist'] }
    ],
    blank: { template: 'No one here will talk about ___, because ___.' },
    fact: { kind: 'setting', subject: 'the community', attribute: 'unspoken subject', statement: 'The community will not talk about: {v}.' }
  },
  {
    id: 'C-010', category: 'protagonist', mode: 'single', priority: 10,
    prompt: 'What is the protagonist’s relationship to this place?',
    why: 'An outsider notices what is wrong; an insider has been taught not to. This single choice decides how much the reader can learn through the protagonist’s eyes.',
    opportunities: 'An insider who slowly sees their home clearly is a powerful arc. A newcomer who slowly stops seeing what is wrong is a frightening one.',
    complications: 'Outsiders need reasons to stay and to be told things. Insiders need a reason to start questioning. Plan the trigger either way.',
    options: [
      { id: 'newcomer', label: 'A newcomer', detail: 'Arrives at the start; learns the rules with the reader.', emits: ['prot:newcomer'] },
      { id: 'insider', label: 'Born or raised inside it', detail: 'Its normal is their normal.', emits: ['prot:insider'] },
      { id: 'returning', label: 'Returning after years away', detail: 'Knows the place, but as it used to be.', emits: ['prot:returning'] },
      { id: 'servant', label: 'Working there in a lowly role', detail: 'Sees everything; has no power.', emits: ['prot:servant'] },
      { id: 'investigator', label: 'Sent to examine it', detail: 'Inspector, scholar, doctor, journalist. Has authority they may lose.', emits: ['prot:investigator'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'relationship to the place', statement: 'The protagonist is: {v}.' }
  },
  {
    id: 'C-011', category: 'protagonist', mode: 'text', priority: 20,
    prompt: 'What is the protagonist good at that will fail them?',
    why: 'Horror is sharpest when a strength becomes a weakness. The careful observer sees too much; the obedient novice obeys too well. It ties the horror to the person rather than to bad luck.',
    opportunities: 'A failing strength gives the protagonist an inner arc for free: they must learn to work against their own instincts.',
    complications: 'Show the strength working early, in a small way, so its later failure feels earned rather than convenient.',
    blank: { template: 'They are very good at ___, which is exactly why ___ will undo them.' },
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'strength that fails', statement: 'The protagonist’s strength that will fail them: {v}.' }
  },
  {
    id: 'C-012', category: 'occupation', mode: 'single', priority: 10,
    prompt: 'What does the protagonist do, and why does it matter here?',
    why: 'An occupation is a way of seeing. A nurse notices bodies, an archivist notices documents, a cook notices what is missing from the larder. Choose the lens that will notice your horror first.',
    opportunities: 'Professional vocabulary is a gift for prose: the protagonist can describe the impossible in the calm terms of their trade.',
    complications: 'An expert can explain too much too early. Decide what their training cannot account for.',
    options: [
      { id: 'carer', label: 'A caregiver', detail: 'Nurse, midwife, nursemaid, carer. Notices bodies and needs.', emits: ['job:care'] },
      { id: 'recorder', label: 'A keeper of records', detail: 'Archivist, clerk, copyist, registrar. Notices discrepancies.', emits: ['job:records'] },
      { id: 'maker', label: 'A maker or craftsperson', detail: 'Carpenter, seamstress, embalmer, restorer. Notices materials.', emits: ['job:craft'] },
      { id: 'devout', label: 'A religious servant', detail: 'Novice, sacristan, lay sister, chaplain. Notices observance.', emits: ['job:religious'] },
      { id: 'scientist', label: 'A scientist or physician', detail: 'Notices patterns and trusts them.', emits: ['job:science'] },
      { id: 'labourer', label: 'A labourer or servant', detail: 'Cook, gardener, cleaner, porter. Goes everywhere unnoticed.', emits: ['job:labour'] }
    ],
    blank: { template: 'They work as ___, so they notice ___ before anyone else.' },
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'occupation', statement: 'The protagonist’s occupation: {v}.' }
  },
  {
    id: 'C-013', category: 'history', mode: 'single', priority: 10,
    prompt: 'What in the protagonist’s past makes this horror personal?',
    why: 'A horror that could happen to anyone is an accident. One that finds the exact wound in this person is a story. The past is where the wound comes from.',
    opportunities: 'Echoes between past and present (the same smell, the same phrase) let you deepen dread without adding events.',
    complications: 'Avoid explaining the past in one block. Let it surface in fragments, triggered by the present.',
    options: [
      { id: 'loss', label: 'An earlier loss they never grieved', detail: 'The horror reopens it.', emits: ['past:loss'] },
      { id: 'failure', label: 'A time they failed to protect someone', detail: 'Now they get a second chance, or the same failure again.', emits: ['past:failure'] },
      { id: 'escape', label: 'Something they escaped once', detail: 'This place feels like the thing they ran from.', emits: ['past:escape'] },
      { id: 'harm', label: 'Harm they caused', detail: 'They have done something like what is happening here.', emits: ['past:harm'] },
      { id: 'longing', label: 'A long wish to belong', detail: 'This place offers exactly what they wanted.', emits: ['past:longing'] },
      { id: 'unknown', label: 'A gap in what they know about themselves', detail: 'Adopted, amnesiac, raised on a story that was not true.', emits: ['past:gap'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'personal history', statement: 'What makes it personal: {v}.' }
  },
  {
    id: 'C-014', category: 'history', mode: 'text', priority: 20, when: { any: ['prot:returning'] },
    prompt: 'Why did the protagonist leave, and why have they come back?',
    why: 'A return story has two questions built in. The reader wants to know what drove them away and what could be strong enough to bring them back.',
    opportunities: 'The place has changed and so have they. Each difference they notice is a clue.',
    complications: 'If the reason for leaving is the central secret, protect it: let others know more than the protagonist admits.',
    blank: { template: 'They left because ___, and they came back because ___.' },
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'reason for returning', statement: 'Why they left and returned: {v}.' }
  },
  {
    id: 'C-015', category: 'vulnerability', mode: 'multi', max: 2, priority: 10,
    prompt: 'Where is the protagonist psychologically easiest to reach?',
    why: 'The horror needs a way in. A vulnerability is not a flaw to punish; it is the human need the horror exploits, which is why readers recognise themselves.',
    opportunities: 'If the horror offers to meet the need (belonging, rest, forgiveness), the protagonist’s resistance becomes agonising.',
    complications: 'Write vulnerabilities with dignity. Avoid suggesting that grief, illness or trauma make someone dangerous or deserving of harm.',
    options: [
      { id: 'belong', label: 'The need to belong', detail: 'They will accept a great deal to be accepted.', emits: ['need:belonging'] },
      { id: 'needed', label: 'The need to be needed', detail: 'They cannot refuse someone who depends on them.', emits: ['need:needed'] },
      { id: 'certainty', label: 'The need for certainty', detail: 'Ambiguity is unbearable; any answer is better than none.', emits: ['need:certainty'] },
      { id: 'exhaustion', label: 'Exhaustion', detail: 'They are too tired to keep resisting.', emits: ['need:rest'] },
      { id: 'shame', label: 'Shame', detail: 'They believe they deserve what is happening.', emits: ['need:shame'] },
      { id: 'self-doubt', label: 'Doubt about their own perception', detail: 'Others have told them before that they imagine things.', emits: ['need:selfdoubt'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'vulnerability', statement: 'The protagonist is vulnerable through: {v}.' }
  },
  {
    id: 'C-016', category: 'belief', mode: 'single', priority: 10,
    prompt: 'What does the protagonist believe about the world when the story begins?',
    why: 'Horror tests beliefs. Knowing the starting belief tells you what the story must break, bend or confirm, and therefore what its true subject is.',
    opportunities: 'The most powerful endings prove the belief wrong in an unexpected direction: the rationalist is right about the mechanism and wrong about its meaning.',
    complications: 'A belief that is mocked from the start makes the protagonist a fool. Let their belief be reasonable.',
    options: [
      { id: 'reason', label: 'Everything has an explanation', detail: 'Rational, methodical, trusting evidence.', emits: ['belief:reason'] },
      { id: 'faith', label: 'God or providence is good', detail: 'Faithful, willing to accept suffering as meaningful.', emits: ['belief:faith'] },
      { id: 'people', label: 'People are basically kind', detail: 'Gives the benefit of the doubt.', emits: ['belief:kindness'] },
      { id: 'cynic', label: 'Everyone is selfish', detail: 'Expects betrayal, misses genuine horror because it looks like ordinary greed.', emits: ['belief:cynic'] },
      { id: 'order', label: 'Rules keep you safe', detail: 'Obeys; trusts systems.', emits: ['belief:rules'] },
      { id: 'despair', label: 'Nothing matters much any more', detail: 'Starts numb; the horror might make them feel again.', emits: ['belief:numb'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'starting belief', statement: 'At the start the protagonist believes: {v}.' }
  },
  {
    id: 'C-017', category: 'relationships', mode: 'single', priority: 10,
    prompt: 'Which relationship matters most to the protagonist in this story?',
    why: 'The horror is twice as strong when it threatens a bond. A relationship also gives you a second point of view on the protagonist’s changes.',
    opportunities: 'Let the horror reach the bond before it reaches the protagonist: the friend who changes first, the mother who starts to agree with the institution.',
    complications: 'A relationship that only exists to be destroyed feels like a device. Give the other person wants of their own.',
    options: [
      { id: 'sibling', label: 'A sibling', detail: 'Shared history, shared blood, old rivalry.', emits: ['bond:sibling'] },
      { id: 'parent', label: 'A parent or guardian', detail: 'Protection that may become control.', emits: ['bond:parent'] },
      { id: 'child', label: 'A child in their care', detail: 'They must protect someone more vulnerable.', emits: ['bond:child'] },
      { id: 'lover', label: 'A partner or beloved', detail: 'Intimacy; knowing the body of the other.', emits: ['bond:lover'] },
      { id: 'friend', label: 'A close friend or companion', detail: 'Chosen loyalty; someone who notices change.', emits: ['bond:friend'] },
      { id: 'mentor', label: 'A mentor or superior', detail: 'Trust in someone who knows more.', emits: ['bond:mentor'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'most important bond', statement: 'The protagonist’s most important bond: {v}.' }
  }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);

/* Core bank, part 2: contradictions to aftermath. */
(function (root) {
  'use strict';
  root.AOF.Q.addBank('core', 'core', [
  {
    id: 'C-018', category: 'contradiction', mode: 'single', priority: 10,
    prompt: 'Which contradiction lives inside the protagonist?',
    why: 'Contradictions make characters feel alive and give the horror two handles to pull. A person who both wants and fears the same thing can be led anywhere.',
    opportunities: 'Let the horror satisfy one side of the contradiction while punishing the other. The reader will not know whether to hope for the protagonist’s success.',
    complications: 'Show the contradiction in action, not in a sentence of self-analysis.',
    options: [
      { id: 'devout-doubt', label: 'Devoted, and secretly doubting', detail: 'Performs faith or loyalty they no longer feel.', emits: ['contra:devotion'] },
      { id: 'brave-obedient', label: 'Brave, and deeply obedient', detail: 'Will face danger but not disobey.', emits: ['contra:obedience'] },
      { id: 'kind-resentful', label: 'Kind, and quietly resentful', detail: 'Gives everything and keeps a ledger.', emits: ['contra:resentment'] },
      { id: 'sceptic-hungry', label: 'Sceptical, and hungry to believe', detail: 'Mocks the miraculous and longs for it.', emits: ['contra:belief'] },
      { id: 'repulsed-drawn', label: 'Repulsed, and drawn closer', detail: 'Fascination they cannot excuse.', emits: ['contra:fascination'] }
    ],
    blank: { template: 'They want ___, but they also ___.' },
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'inner contradiction', statement: 'The protagonist’s inner contradiction: {v}.' }
  },
  {
    id: 'C-019', category: 'morals', mode: 'text', priority: 10,
    prompt: 'What line does the protagonist swear they will never cross?',
    why: 'A moral boundary is a promise the story can test. Readers lean in when they know the line, because every scene might push the protagonist toward it.',
    opportunities: 'The best horror makes crossing the line seem reasonable, even kind, one small step at a time.',
    complications: 'If they never come near the line, it was decoration. Plan at least one moment where crossing it is the easier choice.',
    blank: { template: 'Whatever happens, they will never ___.' },
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'moral line', statement: 'The protagonist will never: {v}.' }
  },
  {
    id: 'C-020', category: 'morals', mode: 'single', priority: 20,
    prompt: 'What could make them cross that line?',
    why: 'Knowing the pressure that breaks a boundary tells you what your climax must contain.',
    opportunities: 'If the pressure is love rather than fear, the reader will understand the choice even while dreading it.',
    complications: 'If it is easy to cross, the line was not real. Make the cost visible before and after.',
    options: [
      { id: 'save', label: 'Saving someone they love', detail: 'Love as the lever.', emits: ['cross:love'] },
      { id: 'survive', label: 'Their own survival', detail: 'Fear as the lever.', emits: ['cross:fear'] },
      { id: 'truth', label: 'Learning the truth', detail: 'Curiosity as the lever.', emits: ['cross:truth'] },
      { id: 'belong', label: 'Being accepted at last', detail: 'Belonging as the lever.', emits: ['cross:belonging'] },
      { id: 'mercy', label: 'Ending someone’s suffering', detail: 'Mercy as the lever.', emits: ['cross:mercy'] },
      { id: 'gradual', label: 'Nothing single; it happens by degrees', detail: 'They cross it without noticing when.', emits: ['cross:gradual'] }
    ],
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'what breaks the moral line', statement: 'What could push them across the line: {v}.' }
  },
  {
    id: 'C-021', category: 'motivation', mode: 'single', priority: 10,
    prompt: 'What does the protagonist want, in their own words?',
    why: 'Want drives action. Horror protagonists who only react become passengers; ones who want something keep walking toward the door the reader is afraid of.',
    opportunities: 'If the want and the horror point the same way (they want answers; the answers are terrible) the plot moves itself.',
    complications: 'The stated want and the deeper need can differ. Note both if you know them.',
    options: [
      { id: 'answers', label: 'To find out what happened', detail: 'A disappearance, a death, a change.', emits: ['want:answers'] },
      { id: 'rescue', label: 'To get someone out', detail: 'A rescue with a deadline.', emits: ['want:rescue'] },
      { id: 'healing', label: 'To be healed or made whole', detail: 'The horror offers the cure.', emits: ['want:healing'] },
      { id: 'place', label: 'To earn a place here', detail: 'Promotion, acceptance, vows.', emits: ['want:place'] },
      { id: 'escape', label: 'To get out alive', detail: 'Survival is the whole want.', emits: ['want:escape'] },
      { id: 'proof', label: 'To prove they were right', detail: 'About the place, a person, themselves.', emits: ['want:proof'] }
    ],
    blank: { template: 'They want ___ more than anything, because ___.' },
    fact: { kind: 'character', subject: 'the protagonist', attribute: 'want', statement: 'The protagonist wants: {v}.' }
  },
  {
    id: 'C-022', category: 'secrets', mode: 'single', priority: 10,
    prompt: 'What is the protagonist hiding?',
    why: 'A protagonist with a secret is never fully safe, even from allies. It also gives you a second revelation to time alongside the horror’s.',
    opportunities: 'If the horror seems to know the secret, it becomes intimate and personal in a way no outside threat can match.',
    complications: 'A secret hidden from the reader as well needs fair clues, or its reveal will feel like a trick.',
    options: [
      { id: 'crime', label: 'Something they did', detail: 'An act they cannot undo.', emits: ['secret:act'] },
      { id: 'body', label: 'Something about their body', detail: 'An illness, a mark, a change already begun.', emits: ['secret:body'] },
      { id: 'belief', label: 'What they really believe', detail: 'Lost faith, forbidden loyalty.', emits: ['secret:belief'] },
      { id: 'reason', label: 'Why they really came', detail: 'Their stated reason is a cover.', emits: ['secret:reason'] },
      { id: 'knowledge', label: 'Something they already know about the horror', detail: 'They have met it before.', emits: ['secret:knowledge'] }
    ],
    fact: { kind: 'knowledge', subject: 'the protagonist', attribute: 'secret', statement: 'The protagonist is hiding: {v}.' }
  },
  {
    id: 'C-023', category: 'secrets', mode: 'text', priority: 20,
    prompt: 'Who else is keeping a secret, and what would it cost them to tell it?',
    why: 'Secondary secrets give other characters motives of their own and stop them from being furniture.',
    opportunities: 'An ally with a secret is a slow-burning threat; a villain with a sympathetic secret complicates the reader’s judgement.',
    complications: 'Too many secrets make every conversation coy. Choose one or two that matter to the ending.',
    blank: { template: '___ knows that ___, and telling it would cost them ___.' },
    fact: { kind: 'knowledge', subject: 'another character', attribute: 'secret', statement: 'Another secret in the story: {v}.' }
  },
  {
    id: 'C-024', category: 'abnormality', mode: 'single', priority: 10,
    prompt: 'At first glance, what kind of wrongness is it?',
    why: 'The first form of the abnormality sets the reader’s expectations. You can then honour or betray them as the story develops.',
    opportunities: 'A small, almost ignorable abnormality that is revealed to be the edge of something vast is one of horror’s most satisfying shapes.',
    complications: 'If the abnormality is spectacular on page one, you need somewhere higher to climb. Consider starting smaller than you think.',
    options: [
      { id: 'routine', label: 'A routine that has changed', detail: 'Bells at the wrong hour, meals no one eats.', emits: ['abn:routine'] },
      { id: 'body', label: 'A change in someone’s body', detail: 'A mark, a growth, a new stillness.', emits: ['abn:body'] },
      { id: 'absence', label: 'An absence', detail: 'Someone or something is missing and no one mentions it.', emits: ['abn:absence'] },
      { id: 'object', label: 'An object that should not be here', detail: 'Found, delivered, unearthed.', emits: ['abn:object'] },
      { id: 'behaviour', label: 'People behaving wrongly', detail: 'Too calm, too happy, in unison.', emits: ['abn:behaviour'] },
      { id: 'space', label: 'A space that is wrong', detail: 'A door that was not there, a room that is colder.', emits: ['abn:space'] }
    ],
    blank: { template: 'The first thing anyone notices is ___.' },
    fact: { kind: 'mechanism', subject: 'the abnormality', attribute: 'first form', statement: 'The abnormality first appears as: {v}.' }
  },
  {
    id: 'C-025', category: 'source', mode: 'single', priority: 10,
    prompt: 'Where does the horror ultimately come from?',
    why: 'The source decides what kind of answers the story can give. A human source can be judged, a supernatural one has rules, an ambiguous one keeps the reader arguing after the last page.',
    opportunities: 'Sources can be layered: a real natural phenomenon, used by people who believe it is divine.',
    complications: 'Decide this even if the reader never learns it. An author who does not know the source writes clues that contradict each other.',
    options: [
      { id: 'human', label: 'People', detail: 'Deliberate human action, however strange its form.', emits: ['source:human'] },
      { id: 'institution', label: 'An institution or system', detail: 'No one person is guilty; the structure does the harm.', emits: ['source:human', 'source:institution'] },
      { id: 'supernatural', label: 'Something supernatural', detail: 'An entity, a curse, a power beyond nature.', emits: ['source:supernatural'] },
      { id: 'biological', label: 'Something natural but unknown', detail: 'An organism, a disease, a process science has not met.', emits: ['source:biological'] },
      { id: 'ambiguous', label: 'Deliberately ambiguous', detail: 'The story supports more than one explanation.', emits: ['source:ambiguous'] },
      { id: 'self', label: 'The protagonist', detail: 'They are the source, knowingly or not.', emits: ['source:self'] }
    ],
    fact: { kind: 'mechanism', subject: 'the horror', attribute: 'source', statement: 'The horror ultimately comes from: {v}.' }
  },
  {
    id: 'C-026', category: 'source', mode: 'text', priority: 20, when: { any: ['source:supernatural', 'source:biological'] },
    prompt: 'What can it not do?',
    why: 'Limits make a threat real. A force that can do anything has no shape, and the reader cannot fear what they cannot picture. Limits also give the protagonist something to work with.',
    opportunities: 'A limit that is discovered, rather than announced, becomes a turning point. A limit that turns out to be false becomes a twist.',
    complications: 'Once you set a limit, keep it. Add it to the story bible as a rule, and confirm it as canon when you are sure.',
    blank: { template: 'It cannot ___ unless ___.' },
    fact: { kind: 'rule', subject: 'the horror', attribute: 'limit', statement: 'What the horror cannot do: {v}.' }
  },
  {
    id: 'C-027', category: 'source', mode: 'single', priority: 30, when: { any: ['source:human'] },
    prompt: 'What do the people responsible believe they are doing?',
    why: 'Very few people who do terrible things believe they are villains. Their belief is what makes them coherent and frightening rather than cartoonish.',
    opportunities: 'If their belief is partly true, the protagonist cannot simply reject them.',
    complications: 'Give their belief a voice in the story, or the reader will not understand it.',
    options: [
      { id: 'saving', label: 'Saving people', detail: 'From sin, sickness, the world outside.', emits: ['perp:saving'] },
      { id: 'progress', label: 'Advancing knowledge', detail: 'The ends justify the means.', emits: ['perp:progress'] },
      { id: 'duty', label: 'Following orders or tradition', detail: 'It is not their choice.', emits: ['perp:duty'] },
      { id: 'love', label: 'Protecting someone they love', detail: 'Everything is for a child, a spouse, a god.', emits: ['perp:love'] },
      { id: 'balance', label: 'Keeping a necessary balance', detail: 'Something worse happens if they stop.', emits: ['perp:balance'] }
    ],
    fact: { kind: 'mechanism', subject: 'the perpetrators', attribute: 'belief', statement: 'Those responsible believe they are: {v}.' }
  },
  {
    id: 'C-028', category: 'source', mode: 'text', priority: 30, when: { any: ['source:ambiguous'] },
    prompt: 'Which explanations should the story support, and what evidence points to each?',
    why: 'Ambiguity is a structure, not vagueness. A reader can only hold two explanations at once if each has real evidence.',
    opportunities: 'Place the evidence so that each reading becomes stronger at different moments; the reader’s belief swings.',
    complications: 'If one explanation has all the evidence, the ambiguity collapses. Balance them deliberately.',
    blank: { template: 'Either ___, supported by ___; or ___, supported by ___.' },
    fact: { kind: 'mechanism', subject: 'the horror', attribute: 'competing explanations', statement: 'The story supports these explanations: {v}.' }
  },
  {
    id: 'C-029', category: 'manifestation', mode: 'single', priority: 10,
    prompt: 'How does the horror first touch the protagonist directly?',
    why: 'There is a moment when the horror stops being something that happens to others. Placing that moment shapes your whole first act.',
    opportunities: 'If the first touch is intimate and small (a hand on the shoulder in the dark) it can be more frightening than an attack.',
    complications: 'Too early and there is no build; too late and the reader drifts. Note where in the story you imagine it.',
    options: [
      { id: 'sensation', label: 'A sensation in their own body', detail: 'Something they feel and cannot explain.', emits: ['touch:body'] },
      { id: 'message', label: 'A message meant for them', detail: 'A note, a voice, their name where it should not be.', emits: ['touch:message'] },
      { id: 'witness', label: 'They witness something', detail: 'And are seen witnessing it.', emits: ['touch:witness'] },
      { id: 'gift', label: 'They are given something', detail: 'A gift, a role, an honour.', emits: ['touch:gift'] },
      { id: 'loss', label: 'Something of theirs is taken', detail: 'An object, a memory, a person.', emits: ['touch:loss'] }
    ],
    fact: { kind: 'event', subject: 'the horror', attribute: 'first direct contact', statement: 'The horror first touches the protagonist through: {v}.' }
  },
  {
    id: 'C-030', category: 'manifestation', mode: 'single', priority: 20,
    prompt: 'How does the horror escalate?',
    why: 'Escalation is the spine of a horror plot. Choosing its shape tells you what each later scene must add.',
    opportunities: 'Escalation can move inward (from others to the protagonist) or outward (from one room to the world). Choose the direction that fits your central fear.',
    complications: 'Pure repetition at higher volume becomes predictable. Each step should change what the protagonist understands.',
    options: [
      { id: 'closer', label: 'It moves closer', detail: 'From strangers to friends to the protagonist.', emits: ['esc:closer'] },
      { id: 'more', label: 'It spreads', detail: 'More people, more rooms, more of the body.', emits: ['esc:spread'] },
      { id: 'clearer', label: 'It becomes clearer', detail: 'Each sighting reveals more of its shape.', emits: ['esc:clearer'] },
      { id: 'deeper', label: 'It goes deeper', detail: 'From behaviour to body to identity.', emits: ['esc:deeper'] },
      { id: 'faster', label: 'Its pace quickens', detail: 'Longer gaps between events, then shorter ones.', emits: ['esc:faster'] }
    ],
    fact: { kind: 'mechanism', subject: 'the horror', attribute: 'escalation', statement: 'The horror escalates by: {v}.' }
  },
  {
    id: 'C-031', category: 'conflict', mode: 'single', priority: 10,
    prompt: 'What does the protagonist struggle against most directly?',
    why: 'The horror is not always the opponent. Often the protagonist fights the people who refuse to see it, or their own wish to look away.',
    opportunities: 'If the main opposition is human and the horror is something else, you get two pressures that can squeeze the protagonist from both sides.',
    complications: 'Decide where scenes of conflict will happen: arguments, chases, negotiations, silences.',
    options: [
      { id: 'disbelief', label: 'People who will not believe them', detail: 'Gaslighting, dismissal, kindly concern.', emits: ['conf:disbelief'] },
      { id: 'authority', label: 'The authority of the place', detail: 'Rules, punishments, permission.', emits: ['conf:authority'] },
      { id: 'thing', label: 'The horror itself', detail: 'Direct opposition: hiding, fleeing, resisting.', emits: ['conf:entity'] },
      { id: 'beloved', label: 'Someone they love', detail: 'Who has taken the other side.', emits: ['conf:beloved'] },
      { id: 'self', label: 'Themselves', detail: 'Their wish to comply, forget or give in.', emits: ['conf:self'] },
      { id: 'time', label: 'Time', detail: 'A deadline: a ceremony, a season, a stage of change.', emits: ['conf:time'] }
    ],
    fact: { kind: 'mechanism', subject: 'the story', attribute: 'main conflict', statement: 'The protagonist struggles most against: {v}.' }
  },
  {
    id: 'C-032', category: 'stakes', mode: 'multi', max: 2, priority: 10,
    prompt: 'What is at stake besides survival?',
    why: 'Death is the obvious stake, and readers quickly assume the protagonist will live. Stakes that are not about death stay frightening right to the end.',
    opportunities: 'If losing means becoming part of the horror, defeat is worse than death and victory may cost something too.',
    complications: 'Make sure the reader understands the stakes before the climax, not during it.',
    options: [
      { id: 'self', label: 'Their identity', detail: 'They could survive as someone else.', emits: ['stake:identity'] },
      { id: 'other', label: 'Someone else’s life or self', detail: 'A person they could save or lose.', emits: ['stake:other'] },
      { id: 'soul', label: 'Their soul or faith', detail: 'Damnation, apostasy, meaning.', emits: ['stake:soul'] },
      { id: 'truth', label: 'The truth being known', detail: 'If they fail, no one will ever know.', emits: ['stake:truth'] },
      { id: 'community', label: 'A whole community', detail: 'Others will suffer if it continues.', emits: ['stake:community'] },
      { id: 'innocence', label: 'Their innocence', detail: 'They will have to become complicit to win.', emits: ['stake:innocence'] }
    ],
    fact: { kind: 'theme', subject: 'the story', attribute: 'stakes', statement: 'Beyond survival, at stake is: {v}.' }
  },
  {
    id: 'C-033', category: 'emotion', mode: 'single', priority: 10,
    prompt: 'What shape should the protagonist’s emotional journey take?',
    why: 'The emotional arc is what the reader travels with. Plot events are its stations.',
    opportunities: 'Arcs that end somewhere unexpected (relief turning into grief, terror turning into calm acceptance) are memorable because they deny the expected release.',
    complications: 'Emotional change needs scenes. Each stage of the arc should have at least one moment that shows it.',
    options: [
      { id: 'curiosity-dread', label: 'Curiosity, unease, dread, horror', detail: 'The classic slow descent.', emits: ['arc:descent'] },
      { id: 'hope-betrayal', label: 'Hope, belonging, doubt, betrayal', detail: 'The place first gives what they wanted.', emits: ['arc:betrayal'] },
      { id: 'denial-acceptance', label: 'Denial, resistance, exhaustion, acceptance', detail: 'Ends in terrible peace.', emits: ['arc:acceptance'] },
      { id: 'numb-feeling', label: 'Numbness, fear, rage, clarity', detail: 'The horror wakes them up.', emits: ['arc:awakening'] },
      { id: 'false-relief', label: 'Fear, false relief, worse fear', detail: 'Relief is part of the trap.', emits: ['arc:falserelief'] }
    ],
    fact: { kind: 'theme', subject: 'the protagonist', attribute: 'emotional arc', statement: 'The emotional journey: {v}.' }
  },
  {
    id: 'C-034', category: 'revelation', mode: 'single', priority: 10,
    prompt: 'Who knows more as the story unfolds, the reader or the protagonist?',
    why: 'Information control is the most powerful tool in horror. Readers who know more feel dread; readers who know less feel surprise.',
    opportunities: 'Switching mid-story (the reader suddenly learns something the protagonist does not) creates a jolt of dramatic irony.',
    complications: 'Mark who knows each fact in the story bible as you go, so you do not accidentally reveal something too early.',
    options: [
      { id: 'reader-more', label: 'The reader knows more', detail: 'Dramatic irony: watching them walk toward it.', emits: ['rev:reader-ahead'] },
      { id: 'equal', label: 'They learn together', detail: 'Tight point of view; discoveries are shared.', emits: ['rev:equal'] },
      { id: 'protagonist-more', label: 'The protagonist knows more', detail: 'They hide something from the reader too.', emits: ['rev:protagonist-ahead'] },
      { id: 'shifting', label: 'It shifts during the story', detail: 'Planned reversals of who is ahead.', emits: ['rev:shifting'] }
    ],
    fact: { kind: 'knowledge', subject: 'the story', attribute: 'reader knowledge', statement: 'Reader and protagonist knowledge: {v}.' }
  },
  {
    id: 'C-035', category: 'revelation', mode: 'single', priority: 20,
    prompt: 'What kind of truth will the central revelation expose?',
    why: 'A revelation should change the meaning of what came before, not just add information. Knowing its kind helps you seed clues the reader can find on a second reading.',
    opportunities: 'The strongest revelations are reinterpretations: the kindness was preparation, the illness was a calling.',
    complications: 'Plant at least three fair clues before the reveal, and record them as facts the reader has been hinted.',
    options: [
      { id: 'purpose', label: 'The true purpose of something', detail: 'The ritual, the treatment, the house was for something else.', emits: ['truth:purpose'] },
      { id: 'identity', label: 'Someone’s true identity', detail: 'Including the protagonist’s.', emits: ['truth:identity'] },
      { id: 'past', label: 'What really happened before', detail: 'The founding event, the first victim.', emits: ['truth:past'] },
      { id: 'complicity', label: 'Who was complicit', detail: 'Perhaps everyone. Perhaps the protagonist.', emits: ['truth:complicity'] },
      { id: 'scale', label: 'How large it really is', detail: 'This place was one of many.', emits: ['truth:scale'] }
    ],
    fact: { kind: 'mechanism', subject: 'the central revelation', attribute: 'kind of truth', statement: 'The central revelation exposes: {v}.' }
  },
  {
    id: 'C-036', category: 'symbolism', mode: 'multi', max: 2, priority: 10,
    prompt: 'Which recurring image or object could carry the story’s meaning?',
    why: 'A recurring image lets the reader feel change without being told. Each time it returns, the reader sees how far things have moved.',
    opportunities: 'An image that changes meaning across the story (a veil as modesty, then concealment, then a shroud) does thematic work almost invisibly.',
    complications: 'Do not explain the symbol. If a character interprets it aloud, keep the interpretation partial or wrong.',
    options: [
      { id: 'cloth', label: 'Cloth: veils, linen, bandages', detail: 'Covering, purity, hiding wounds.', emits: ['sym:cloth'] },
      { id: 'water', label: 'Water: wells, basins, baths', detail: 'Cleansing, drowning, depth.', emits: ['sym:water'] },
      { id: 'mirrors', label: 'Glass and reflections', detail: 'Self-image, doubles, fragility.', emits: ['sym:glass'] },
      { id: 'bells', label: 'Bells and timekeeping', detail: 'Order, summons, mourning.', emits: ['sym:bells'] },
      { id: 'hands', label: 'Hands', detail: 'Touch, labour, blessing, control.', emits: ['sym:hands'] },
      { id: 'thread', label: 'Thread and stitching', detail: 'Repair, binding, joining what should not join.', emits: ['sym:thread'] }
    ],
    blank: { template: 'The image of ___ will return, and each time it will mean ___.' },
    fact: { kind: 'symbol', subject: 'the story', attribute: 'recurring image', statement: 'A recurring image: {v}.' }
  },
  {
    id: 'C-037', category: 'climax', mode: 'single', priority: 10,
    prompt: 'What happens at the height of the story?',
    why: 'The climax answers the question the story asked. Knowing its kind early lets every earlier scene point toward it.',
    opportunities: 'A climax built on a choice, rather than a fight, lets the protagonist’s character decide the outcome.',
    complications: 'A climax that depends on luck or a sudden rescue weakens the protagonist. Let them cause it.',
    options: [
      { id: 'choice', label: 'A terrible choice', detail: 'Two losses; they must pick one.', emits: ['climax:choice'] },
      { id: 'confrontation', label: 'A confrontation', detail: 'Face to face with the source.', emits: ['climax:confrontation'] },
      { id: 'discovery', label: 'A discovery', detail: 'The final truth, seen at last.', emits: ['climax:discovery'] },
      { id: 'transformation', label: 'A transformation', detail: 'The change completes, or is stopped.', emits: ['climax:transformation'] },
      { id: 'ritual', label: 'A ceremony or event', detail: 'The appointed hour arrives.', emits: ['climax:event'] },
      { id: 'escape', label: 'An escape attempt', detail: 'Everything on one run.', emits: ['climax:escape'] }
    ],
    fact: { kind: 'event', subject: 'the climax', attribute: 'kind', statement: 'The climax is: {v}.' }
  },
  {
    id: 'C-038', category: 'ending', mode: 'single', priority: 10,
    prompt: 'What kind of ending feels true to this story?',
    why: 'Horror endings are less about who wins than about what the reader carries away. The ending decides the after-taste of every page.',
    opportunities: 'An ending that is happy for the protagonist and horrifying for the reader (or the reverse) is distinctly a horror ending.',
    complications: 'Choose early but hold loosely. You can change this later, and the story bible will keep your earlier choice in its history.',
    options: [
      { id: 'tragic', label: 'Tragic', detail: 'They fail, and the failure means something.', emits: ['ending:tragic'] },
      { id: 'pyrrhic', label: 'Victory at a terrible cost', detail: 'They win and lose something essential.', emits: ['ending:pyrrhic'] },
      { id: 'ambiguous', label: 'Ambiguous', detail: 'The reader must decide what happened.', emits: ['ending:ambiguous'] },
      { id: 'cyclical', label: 'Cyclical', detail: 'It begins again with someone else.', emits: ['ending:cyclical'] },
      { id: 'transformed', label: 'Transformed', detail: 'The protagonist becomes part of it, perhaps gladly.', emits: ['ending:transformed'] },
      { id: 'ironic', label: 'Ironic', detail: 'They get exactly what they wanted.', emits: ['ending:ironic'] }
    ],
    fact: { kind: 'event', subject: 'the ending', attribute: 'kind', statement: 'The ending is: {v}.' }
  },
  {
    id: 'C-039', category: 'ending', mode: 'text', priority: 20, when: { any: ['ending:ambiguous'] },
    prompt: 'What exactly is left unanswered, and what must be certain?',
    why: 'Good ambiguity is precise: the reader is sure of most things and uncertain about one. Vague endings frustrate; precise ones haunt.',
    opportunities: 'Make the uncertain thing the one that matters most emotionally.',
    complications: 'Check that every clue for both readings has been planted before the end.',
    blank: { template: 'The reader will know ___, but will never be sure whether ___.' },
    fact: { kind: 'event', subject: 'the ending', attribute: 'unanswered question', statement: 'The ending leaves open: {v}.' }
  },
  {
    id: 'C-040', category: 'aftermath', mode: 'single', priority: 10,
    prompt: 'What remains in the world after the story ends?',
    why: 'Aftermath tells the reader whether the horror was an event or a condition. It also gives you the final image.',
    opportunities: 'A small trace left behind (a habit the survivor cannot stop, a sound in the house) can unsettle more than an open threat.',
    complications: 'A final twist that undoes everything can feel cheap. If you add one, seed it earlier.',
    options: [
      { id: 'trace', label: 'A trace in the survivor', detail: 'A habit, a mark, a changed way of seeing.', emits: ['after:trace'] },
      { id: 'continues', label: 'The horror continues elsewhere', detail: 'The place or practice survives.', emits: ['after:continues'] },
      { id: 'record', label: 'A record of what happened', detail: 'Testimony, a manuscript, a grave.', emits: ['after:record'] },
      { id: 'silence', label: 'Silence', detail: 'No one will ever know.', emits: ['after:silence'] },
      { id: 'changed-world', label: 'A changed world', detail: 'Something larger has shifted.', emits: ['after:world'] }
    ],
    fact: { kind: 'event', subject: 'the aftermath', attribute: 'what remains', statement: 'After the story ends: {v}.' }
  },
  {
    id: 'C-041', category: 'aftermath', mode: 'text', priority: 20,
    prompt: 'What is the very last image the reader sees?',
    why: 'The last image is the one the reader takes with them. Choosing it early gives you a destination to write toward.',
    opportunities: 'Echo an image from the opening, changed. The reader will feel the whole arc in one picture.',
    complications: 'It can change as you write. Keep it as a possibility until the draft is finished.',
    blank: { template: 'The story ends on the image of ___.' },
    fact: { kind: 'symbol', subject: 'the ending', attribute: 'final image', statement: 'The final image: {v}.' }
  }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
