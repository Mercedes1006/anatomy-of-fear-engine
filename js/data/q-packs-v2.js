/* Subgenre Deep-Dive Question Banks (v2 + Wave 1 expansion):
   Institutional (10), Identity (8), and Philosophical (6) Horror — 24 questions total.
   Validated by Q.validateBanks(). */
(function (root) {
  'use strict';
  const Q = root.AOF.Q;

  Q.addBank('institutional', 'Institutional horror', [
    {
      id: 'IN-001', category: 'culture', mode: 'single', priority: 25,
      when: { any: ['genre:institutional', 'setting:institution', 'source:institution'] },
      prompt: 'What mundane daily compliance ritual keeps staff emotionally numb inside this institution?',
      why: 'Institutions rarely rely on constant violence; they use repetitive, polite daily routines that train ordinary people to stop asking questions.',
      opportunities: 'Showing the protagonist perform a cheerful routine cleanly in Act 1 makes breaking it in Act 2 feel transgressive and terrifying.',
      complications: 'Keep the ritual small and plausible—clipboard logs, linen coats, gratitude cards—rather than cartoonishly sinister.',
      options: [
        { id: 'logs', label: 'Signing cheerful wellness and hygiene logs before every shift', emits: ['inst:logs'] },
        { id: 'uniform', label: 'Sanitizing hands and donning spotless coats in silence together', emits: ['inst:uniform'] },
        { id: 'ratings', label: 'Peer-scoring coworkers on calm demeanor and approved wording', emits: ['inst:ratings'] },
        { id: 'orientation', label: 'Listening to soothing orientation recordings in the break room', emits: ['inst:orientation'] }
      ],
      fact: { kind: 'rule', subject: 'the institution', attribute: 'compliance ritual', statement: 'The institution’s daily compliance ritual is: {v}.' }
    },
    {
      id: 'IN-002', category: 'history', mode: 'single', priority: 30,
      when: { any: ['genre:institutional', 'setting:institution', 'source:institution'] },
      prompt: 'What quietly happened to the last person who questioned the institution’s work?',
      why: 'A precedent of quiet erasure teaches every insider why silence feels safer than courage.',
      opportunities: 'Letting the protagonist remember that person’s empty locker or sudden smile turns institutional power into immediate dread.',
      complications: 'Avoid loud public executions if your tone is uncanny; administrative disappearance is far more chilling.',
      options: [
        { id: 'reclassified', label: 'Their own file was quietly reclassified within a week', emits: ['inst:reclass'] },
        { id: 'coopted', label: 'They were promoted upstairs—and returned smiling, speaking in slogans', emits: ['inst:coopted'] },
        { id: 'erased', label: 'Their locker was cleared by dawn and everyone insisted they resigned', emits: ['inst:erased'] },
        { id: 'discredited', label: 'A sympathetic wellness audit declared them exhausted and transferred them', emits: ['inst:discredited'] }
      ],
      fact: { kind: 'history', subject: 'the institution', attribute: 'whistleblower fate', statement: 'The last person who questioned the institution: {v}.' }
    },
    {
      id: 'IN-003', category: 'social', mode: 'single', priority: 35,
      when: { any: ['genre:institutional', 'source:institution'] },
      prompt: 'How does the institution disguise its worst work in polite language?',
      why: 'Euphemism is the primary weapon of institutional horror: when slaughter is called stewardship, conscience falls asleep.',
      opportunities: 'Let characters slip between clinical terms and plain reality as tension rises.',
      complications: 'Invent two or three specific terms your institution uses on clipboards and in meetings.',
      options: [
        { id: 'medical', label: 'Warm clinical and bio-ethical terminology', emits: ['euph:medical'] },
        { id: 'civic', label: 'Civic duty, stewardship and shared-sacrifice slogans', emits: ['euph:civic'] },
        { id: 'pastoral', label: 'Gentle pastoral and harvest metaphors', emits: ['euph:pastoral'] },
        { id: 'numbers', label: 'Pure numerical codes, grades and lot classifications', emits: ['euph:codes'] }
      ],
      fact: { kind: 'style', subject: 'the institution', attribute: 'euphemism register', statement: 'The institution disguises its work using: {v}.' }
    },
    {
      id: 'IN-004', category: 'setting', mode: 'single', priority: 40,
      when: { any: ['genre:institutional', 'setting:institution', 'source:institution'] },
      prompt: 'Which physical space inside the institution looks welcoming to visitors—and what hides directly behind its wall?',
      why: 'Institutional horror feeds on the membrane between the lobby (warm light, framed awards, fresh coffee) and the service corridor two feet behind it.',
      opportunities: 'Let the protagonist hear a low hum, drain gurgle, or footsteps through the drywall during a polite tour.',
      complications: 'Do not make the lobby look dilapidated; immaculate maintenance is far more unnerving.',
      options: [
        { id: 'lobby', label: 'A sunlit reception hall separated by one locked badge door from the intake wing', emits: ['inst:lobby'] },
        { id: 'garden', label: 'A manicured courtyard whose drainage grates lead to the basement floor', emits: ['inst:garden'] },
        { id: 'cafeteria', label: 'A bright dining room directly above the cold-storage or processing floor', emits: ['inst:cafeteria'] },
        { id: 'chapel', label: 'A quiet reflection room whose ventilation shaft carries sounds from below', emits: ['inst:vent'] }
      ],
      fact: { kind: 'place', subject: 'the institution', attribute: 'frontstage vs backstage', statement: 'The institution hides its reality behind: {v}.' }
    },
    {
      id: 'IN-005', category: 'occupation', mode: 'single', priority: 45,
      when: { any: ['genre:institutional', 'setting:institution', 'source:institution'] },
      prompt: 'How are tasks divided so no single worker feels responsible for the whole outcome?',
      why: 'Compartmentalization is how decent people build nightmares: one signs the intake, another mixes the dose, a third locks the door.',
      opportunities: 'Show the protagonist discovering what their harmless small job actually feeds into downstream.',
      complications: 'Keep each worker’s task genuinely boring and defensible on its own.',
      options: [
        { id: 'paperwork', label: 'Records clerks never meet the people whose files they process', emits: ['inst:silo-paper'] },
        { id: 'shifts', label: 'Day staff prepare what night staff finish, with zero handover chatter', emits: ['inst:silo-shift'] },
        { id: 'wings', label: 'Keycards restrict every worker to one wing and punish curiosity as a safety breach', emits: ['inst:silo-wing'] },
        { id: 'rotation', label: 'Staff rotate every six weeks before attachment or pattern recognition can set in', emits: ['inst:silo-rotate'] }
      ],
      fact: { kind: 'rule', subject: 'the institution', attribute: 'compartmentalization', statement: 'Responsibility inside the institution is diffused because: {v}.' }
    },
    {
      id: 'IN-006', category: 'relationships', mode: 'single', priority: 50,
      when: { any: ['genre:institutional', 'setting:institution', 'source:institution'] },
      prompt: 'What kind of mentor or supervisor makes the institution feel terrifyingly reasonable?',
      why: 'A barking tyrant is easy to hate. A tired, gentle supervisor who brings the protagonist tea and asks about their mother is devastating.',
      opportunities: 'Let the supervisor genuinely protect the protagonist from a minor mistake—binding them in gratitude.',
      complications: 'Never let the supervisor wink at the camera; they must truly believe their own calm logic.',
      options: [
        { id: 'parental', label: 'A warm, parental senior who remembers birthdays and calls obedience “staying safe”', emits: ['inst:sup-parent'] },
        { id: 'exhausted', label: 'An exhausted realist who sighs that someone humane has to keep the machinery running', emits: ['inst:sup-realist'] },
        { id: 'mentor', label: 'A brilliant mentor who treats the protagonist as the one person smart enough to see the bigger picture', emits: ['inst:sup-mentor'] },
        { id: 'hr', label: 'A soft-voiced compliance officer who frames every threat as concern for your mental health', emits: ['inst:sup-hr'] }
      ],
      fact: { kind: 'character', subject: 'the supervisor', attribute: 'face of authority', statement: 'Institutional authority wears the face of: {v}.' }
    },
    {
      id: 'IN-007', category: 'secrets', mode: 'single', priority: 55,
      when: { any: ['genre:institutional', 'setting:institution', 'source:institution'] },
      prompt: 'What paperwork glitch first proves the institution is lying?',
      why: 'Bureaucracies leave footprints in ink and spreadsheets: a date that repeats, a weight that drops, a signature from someone already discharged.',
      opportunities: 'Make the first clue tiny and clerical so the reader feels the detective’s chill before anyone panics.',
      complications: 'Give the institution a plausible first excuse when the protagonist points it out.',
      options: [
        { id: 'duplicate', label: 'The same patient or subject ID appears twice—once discharged, once still drawing rations', emits: ['inst:glitch-dup'] },
        { id: 'handwriting', label: 'Consent forms for three different people signed in the exact same shaky handwriting', emits: ['inst:glitch-sign'] },
        { id: 'inventory', label: 'Supply orders for items the facility officially does not use—in alarming quantities', emits: ['inst:glitch-inv'] },
        { id: 'timestamps', label: 'Shift logs stamped for a room that was supposedly sealed for maintenance all month', emits: ['inst:glitch-time'] }
      ],
      fact: { kind: 'clue', subject: 'the paper trail', attribute: 'first discrepancy', statement: 'The institution’s lie first shows up in: {v}.' }
    },
    {
      id: 'IN-008', category: 'morals', mode: 'single', priority: 60,
      when: { any: ['genre:institutional', 'source:institution'] },
      prompt: 'What personal benefit or comfort quietly tempts the protagonist to stay inside the system?',
      why: 'Institutional horror cuts deepest when leaving isn’t just dangerous—it’s costly. Debt, health care, housing, or prestige buys silence cheaply.',
      opportunities: 'Show the protagonist paying a bill or sleeping in a warm bed funded by the machine they despise.',
      complications: 'Make the need urgent and human, never cartoon greed.',
      options: [
        { id: 'debt', label: 'The institution pays for a family member’s care or holds crushing debt over them', emits: ['inst:hook-debt'] },
        { id: 'shelter', label: 'Outside the walls is scarcity, chaos, or legal ruin—here, life is orderly and safe', emits: ['inst:hook-shelter'] },
        { id: 'status', label: 'For the first time in their life, they are praised as indispensable and trusted', emits: ['inst:hook-status'] },
        { id: 'blackmail', label: 'They signed an intake waiver whose quiet clauses already implicate them', emits: ['inst:hook-waiver'] }
      ],
      fact: { kind: 'character', subject: 'the protagonist', attribute: 'golden handcuffs', statement: 'The protagonist is tempted to stay silent because: {v}.' }
    },
    {
      id: 'IN-009', category: 'conflict', mode: 'single', priority: 65,
      when: { any: ['genre:institutional', 'setting:institution', 'source:institution'] },
      prompt: 'How does the institution handle an external inspection, audit, or visiting family member?',
      why: 'Watching the whole machine snap into spotless choreography for an outsider reveals how deep the complicity goes.',
      opportunities: 'Put the protagonist in charge of escorting an unsuspecting visitor past a closed door.',
      complications: 'Let the visitor leave impressed and relieved—sealing the protagonist’s isolation.',
      options: [
        { id: 'rehearsed', label: 'Everyone performs a rehearsed “open house” while the real work moves to sub-level rooms', emits: ['inst:audit-stage'] },
        { id: 'inspector', label: 'The inspector already knows—and shares warm inside jokes with the director', emits: ['inst:audit-rigged'] },
        { id: 'medicated', label: 'Subjects are freshly dressed, calm, and smiling—and cannot form words to warn anyone', emits: ['inst:audit-calm'] },
        { id: 'paperwall', label: 'Inspectors are buried under spotless binders and never step onto the actual floor', emits: ['inst:audit-paper'] }
      ],
      fact: { kind: 'rule', subject: 'the institution', attribute: 'handling outsiders', statement: 'During outside inspections, the institution: {v}.' }
    },
    {
      id: 'IN-010', category: 'aftermath', mode: 'single', priority: 70,
      when: { any: ['genre:institutional', 'source:institution'] },
      prompt: 'Even if this single facility falls, what makes the institution feel impossible to truly kill?',
      why: 'The true monster of institutional horror is not one villain—it is the appetite and paperwork that rebuilds the building under a new logo.',
      opportunities: 'A crisp final image—a job posting, a new coat of paint, a renamed wing—chills harder than an explosion.',
      complications: 'Ensure the protagonist’s choice still mattered locally, even if the broader system endures.',
      options: [
        { id: 'rebrand', label: 'Within months, the same program reopens across town under a gentler name', emits: ['inst:end-rebrand'] },
        { id: 'demand', label: 'Ordinary citizens quietly protest when the supply or service stops', emits: ['inst:end-demand'] },
        { id: 'replacement', label: 'A junior worker steps into the protagonist’s old locker and learns the exact same smile', emits: ['inst:end-replace'] },
        { id: 'archive', label: 'The files survive intact, waiting for the next budget cycle to resume operations', emits: ['inst:end-archive'] }
      ],
      fact: { kind: 'ending', subject: 'the institution', attribute: 'systemic persistence', statement: 'Even after the climax, the institution endures because: {v}.' }
    }
  ]);

  Q.addBank('identity', 'Identity horror', [
    {
      id: 'ID-001', category: 'abnormality', mode: 'single', priority: 25,
      when: { any: ['genre:identity', 'fear:identity'] },
      prompt: 'What is the terrifying threshold where a person stops counting as “human” in this world?',
      why: 'Identity horror lives in the blurred border between person and object—the moment others decide someone is no longer a “who,” only a “what.”',
      opportunities: 'Place your scariest scenes right on that border, where humanity lingers inside a body the world has already written off.',
      complications: 'Do not make the threshold instantaneous; a slow, uneven erasure is far harder to bear.',
      options: [
        { id: 'speech', label: 'The day they stop forming words—even though their eyes still beg', emits: ['ident:speech'] },
        { id: 'hands', label: 'When conditioning erases the muscle memory of using their hands', emits: ['ident:hands'] },
        { id: 'number', label: 'The administrative moment a name becomes a lot number on an intake tag', emits: ['ident:number'] },
        { id: 'memory', label: 'When they stop answering to their own childhood name', emits: ['ident:memory'] }
      ],
      fact: { kind: 'mechanism', subject: 'the transformation', attribute: 'threshold of self', statement: 'A person stops counting as human when: {v}.' }
    },
    {
      id: 'ID-002', category: 'contradiction', mode: 'single', priority: 30,
      when: { any: ['genre:identity', 'fear:identity'] },
      prompt: 'When the protagonist catches their own reflection mid-story, what unsettles them most?',
      why: 'The horror of losing oneself hits hardest when the protagonist realizes the change is happening inside their own habits or calm.',
      opportunities: 'Pair this reflection beat with your recurring motif so inner erosion becomes visible without speech.',
      complications: 'Keep it subtle—a posture, a tone of voice, an unshaking hand—rather than sudden monstrous makeup.',
      options: [
        { id: 'calm', label: 'How calm and unbothered their face looks after a shift', emits: ['ident:calm'] },
        { id: 'markers', label: 'Searching their own skin and veins for the disqualifying markers', emits: ['ident:markers'] },
        { id: 'mimic', label: 'Noticing they have adopted the Authority’s posture and gentle cadence', emits: ['ident:mimic'] },
        { id: 'stranger', label: 'Feeling a half-second delay before recognizing their own hands as theirs', emits: ['ident:stranger'] }
      ],
      fact: { kind: 'character', subject: 'the protagonist', attribute: 'mirror anxiety', statement: 'In their own reflection, the protagonist is unsettled by: {v}.' }
    },
    {
      id: 'ID-003', category: 'history', mode: 'single', priority: 35,
      when: { any: ['genre:identity', 'fear:identity'] },
      prompt: 'What small personal relic or habit anchors the protagonist’s old self—and how does it begin to fail?',
      why: 'Identity dissolves visibly when a specific habit (a signature, a song, a recipe, a nickname) stops fitting the hand that performs it.',
      opportunities: 'Show the habit early as warmth, then show it glitching at the midpoint.',
      complications: 'Pick something concrete and ordinary, not an abstract speech about “who I used to be.”',
      options: [
        { id: 'handwriting', label: 'Their handwriting starts slanting into someone else’s neat, unfamiliar loops', emits: ['ident:anchor-hand'] },
        { id: 'taste', label: 'A food or scent they loved all their life suddenly tastes like ash or copper', emits: ['ident:anchor-taste'] },
        { id: 'voice', label: 'Hearing a recording of their own voice from a year ago and failing to recognize it', emits: ['ident:anchor-voice'] },
        { id: 'keepsake', label: 'Holding a photograph of someone they loved and forgetting the sound of their laugh', emits: ['ident:anchor-photo'] }
      ],
      fact: { kind: 'symbol', subject: 'selfhood anchor', attribute: 'erosion sign', statement: 'The protagonist’s old self begins slipping when: {v}.' }
    },
    {
      id: 'ID-004', category: 'relationships', mode: 'single', priority: 40,
      when: { any: ['genre:identity', 'fear:identity'] },
      prompt: 'Who notices the protagonist changing before the protagonist admits it themselves?',
      why: 'We are the last to hear our own voice flatten. An intimate witness—a child, a dog, a partner—flinching at a small new gesture makes identity drift undeniable.',
      opportunities: 'Let the protagonist argue warmly that they are “totally fine” while proving the witness right.',
      complications: 'Avoid making the witness deliver a diagnostic monologue; a brief pause or stepped-back foot says more.',
      options: [
        { id: 'child', label: 'A child or animal who used to run to them now freezes at the doorway', emits: ['ident:wit-child'] },
        { id: 'partner', label: 'A loved one asks gently, “Since when do you fold your napkin like that?”', emits: ['ident:wit-partner'] },
        { id: 'double', label: 'Another altered person recognizes them immediately with terrifying warmth', emits: ['ident:wit-kin'] },
        { id: 'stranger', label: 'A stranger mistakes them for a predecessor who vanished years ago', emits: ['ident:wit-predecessor'] }
      ],
      fact: { kind: 'relationship', subject: 'identity witness', attribute: 'early recognition', statement: 'The change in the protagonist is first noticed by: {v}.' }
    },
    {
      id: 'ID-005', category: 'manifestation', mode: 'single', priority: 45,
      when: { any: ['genre:identity', 'fear:identity'] },
      prompt: 'If a double, replacement, or overwritten self exists, what tiny flaw gives it away?',
      why: 'Perfect copies are boring; an almost-perfect copy with one uncanny discrepancy turns every conversation into a minefield.',
      opportunities: 'Let the flaw be charming or helpful at first—someone who is *slightly* too patient or too neat.',
      complications: 'Never reveal the flaw too loudly; let the reader notice it one beat before the protagonist.',
      options: [
        { id: 'lag', label: 'A half-second delay before laughing, crying, or blinking—as if copying from memory', emits: ['ident:flaw-lag'] },
        { id: 'scar', label: 'Missing an old scar, childhood fear, or petty grudge the real person carried', emits: ['ident:flaw-scar'] },
        { id: 'vocabulary', label: 'Using one word slightly too formally—or forgetting a private family joke', emits: ['ident:flaw-word'] },
        { id: 'improved', label: 'Being calmer, kinder, and more agreeable than the messy original ever was', emits: ['ident:flaw-better'] }
      ],
      fact: { kind: 'clue', subject: 'the altered self', attribute: 'uncanny tell', statement: 'The tell that reveals an overwritten or copied self is: {v}.' }
    },
    {
      id: 'ID-006', category: 'vulnerability', mode: 'single', priority: 50,
      when: { any: ['genre:identity', 'fear:identity'] },
      prompt: 'What part of losing their old self secretly tempts the protagonist?',
      why: 'The sharpest identity horror admits why people surrender: being yourself hurts, carries grief, and demands exhausting vigilance.',
      opportunities: 'Create a quiet scene where slipping into the new role feels like warm water or deep sleep.',
      complications: 'Keep the temptation honest so the reader feels the pull too.',
      options: [
        { id: 'grief', label: 'The new self doesn’t ache with old grief or guilt anymore', emits: ['ident:tempt-grief'] },
        { id: 'ease', label: 'Stop deciding, stop apologizing—just fit the shape prepared for you', emits: ['ident:tempt-ease'] },
        { id: 'belong', label: 'For once, no one looks at you as defective or out of place', emits: ['ident:tempt-belong'] },
        { id: 'strength', label: 'The altered self is fearless where the original always trembled', emits: ['ident:tempt-strength'] }
      ],
      fact: { kind: 'character', subject: 'the protagonist', attribute: 'seduction of erasure', statement: 'Losing their old identity secretly tempts them because: {v}.' }
    },
    {
      id: 'ID-007', category: 'revelation', mode: 'single', priority: 55,
      when: { any: ['genre:identity', 'fear:identity'] },
      prompt: 'What piece of physical evidence shatters the protagonist’s certainty about who they are?',
      why: 'Internal doubt becomes devastating when backed by an object you can hold in your hand.',
      opportunities: 'Place this discovery right at the midpoint so the entire second half plays under a new shadow.',
      complications: 'Make sure earlier chapters quietly support the reveal on a reread.',
      options: [
        { id: 'file', label: 'An older intake file bearing their own face under a different name and date', emits: ['ident:proof-file'] },
        { id: 'note', label: 'A warning note hidden in their own handwriting that they have no memory of writing', emits: ['ident:proof-note'] },
        { id: 'mirror', label: 'A childhood home or relative that does not exist—or already has someone living in their place', emits: ['ident:proof-home'] },
        { id: 'body', label: 'A scar, suture, or tag on their own body that predates their arrival', emits: ['ident:proof-body'] }
      ],
      fact: { kind: 'revelation', subject: 'identity fracture', attribute: 'irrefutable artifact', statement: 'The protagonist’s certainty about their identity shatters when they find: {v}.' }
    },
    {
      id: 'ID-008', category: 'ending', mode: 'single', priority: 60,
      when: { any: ['genre:identity', 'fear:identity'] },
      prompt: 'By the final scene, what remains of the person who walked into chapter one?',
      why: 'Identity horror earns its haunting finale by measuring exactly what survived—and what got quietly replaced.',
      opportunities: 'Echo the opening gesture or name from page one, altered by a single word.',
      complications: 'Avoid neat total cures unless survival leaves an unmistakable hollow spot.',
      options: [
        { id: 'seam', label: 'They escape, yet catch themselves using the replacement’s habits in quiet moments', emits: ['ident:end-seam'] },
        { id: 'trapped', label: 'A sliver of the original self watches helplessly behind calm, smiling eyes', emits: ['ident:end-trapped'] },
        { id: 'choose', label: 'They deliberately burn the proof of who they were so the new self can live in peace', emits: ['ident:end-burn'] },
        { id: 'unsure', label: 'Neither they nor the reader can tell anymore which version was the original', emits: ['ident:end-unsure'] }
      ],
      fact: { kind: 'ending', subject: 'the protagonist', attribute: 'final state of self', statement: 'By the end, what remains of the original protagonist is: {v}.' }
    }
  ]);

  Q.addBank('philosophical', 'Philosophical horror', [
    {
      id: 'PH-001', category: 'stakes', mode: 'single', priority: 25,
      when: { any: ['genre:philosophical', 'genre:existential'] },
      prompt: 'What unbearable philosophical question should linger in the reader after the final page?',
      why: 'Philosophical horror stays haunting because it does not end when the monster dies—it exposes an argument the reader cannot easily dismiss.',
      opportunities: 'Let every major character embody a different honest answer to this question.',
      complications: 'Never preach the answer; dramatize the cost of every choice and let the silence speak.',
      options: [
        { id: 'comfort', label: 'How much suffering will civilized people ignore if it stays polite?', emits: ['phil:comfort'] },
        { id: 'mercy', label: 'When does mercy become indistinguishable from the butcher’s blade?', emits: ['phil:mercy'] },
        { id: 'category', label: 'If humanity is a boundary drawn by power, who is truly safe?', emits: ['phil:category'] },
        { id: 'survival', label: 'What is survival worth once you become the thing you feared?', emits: ['phil:survival'] }
      ],
      fact: { kind: 'theme', subject: 'the story', attribute: 'philosophical question', statement: 'The lingering philosophical question is: {v}.' }
    },
    {
      id: 'PH-002', category: 'belief', mode: 'single', priority: 30,
      when: { any: ['genre:philosophical', 'genre:existential'] },
      prompt: 'What comforting moral axiom does your story systematically dismantle?',
      why: 'Every culture leans on soothing assumptions (“good people don’t do this,” “truth sets you free,” “suffering has meaning”). Horror breaks the floor beneath one of them.',
      opportunities: 'Let the protagonist sincerely believe this axiom in Act 1 so its collapse feels personal.',
      complications: 'Test the axiom fairly—show why people cherish it before showing where it fails.',
      options: [
        { id: 'innocence', label: 'That innocence or goodness protects you from becoming complicit', emits: ['phil:break-innocence'] },
        { id: 'knowledge', label: 'That knowing the truth is always better than living inside a kind lie', emits: ['phil:break-truth'] },
        { id: 'empathy', label: 'That empathy stops cruelty—when in fact it can merely refine it', emits: ['phil:break-empathy'] },
        { id: 'order', label: 'That human rules and laws reflect a real moral order in the universe', emits: ['phil:break-order'] }
      ],
      fact: { kind: 'theme', subject: 'moral axiom', attribute: 'dismantled belief', statement: 'The comforting belief the story dismantles is: {v}.' }
    },
    {
      id: 'PH-003', category: 'conflict', mode: 'single', priority: 35,
      when: { any: ['genre:philosophical', 'genre:existential'] },
      prompt: 'Why is the antagonist’s argument terrifyingly hard to refute on pure logic?',
      why: 'In philosophical horror, the villain isn’t crazy—they have simply carried a familiar human premise to its cold, unblinking conclusion.',
      opportunities: 'Give the antagonist one calm conversation where the protagonist runs out of counter-arguments.',
      complications: 'Avoid long lectures; three quiet sentences over dinner hit harder than a five-page speech.',
      options: [
        { id: 'utilitarian', label: 'Their arithmetic genuinely saves more lives or prevents a larger collapse', emits: ['phil:arg-util'] },
        { id: 'honesty', label: 'They simply do openly what polite society already pays others to hide', emits: ['phil:arg-honest'] },
        { id: 'compassion', label: 'They frame erasure or transformation as the only true end to pain', emits: ['phil:arg-pity'] },
        { id: 'nature', label: 'They appeal to an indifferent natural or cosmic law that cares nothing for pride', emits: ['phil:arg-nature'] }
      ],
      fact: { kind: 'character', subject: 'the antagonist', attribute: 'uncomfortable logic', statement: 'The antagonist’s logic is hard to refute because: {v}.' }
    },
    {
      id: 'PH-004', category: 'morals', mode: 'single', priority: 40,
      when: { any: ['genre:philosophical', 'genre:existential'] },
      prompt: 'What impossible dilemma strips away the protagonist’s belief in clean hands?',
      why: 'Philosophy becomes horror the instant an abstract thought experiment turns into two doors you must actually open.',
      opportunities: 'Make both choices carry a visible human face, not anonymous statistics.',
      complications: 'Do not give the protagonist a clever loophole that lets them stay pure.',
      options: [
        { id: 'triage', label: 'Saving one person they love guarantees the doom of strangers they never met', emits: ['phil:dil-triage'] },
        { id: 'silence', label: 'Speaking the truth destroys the only peace left to the victims who already endured it', emits: ['phil:dil-silence'] },
        { id: 'mercykill', label: 'Refusing to commit a cruel act prolongs someone else’s unbearable agony', emits: ['phil:dil-mercy'] },
        { id: 'inherit', label: 'Destroying the horror requires stepping into the keeper’s seat to contain it', emits: ['phil:dil-keeper'] }
      ],
      fact: { kind: 'conflict', subject: 'central dilemma', attribute: 'no clean hands', statement: 'The protagonist loses clean hands through: {v}.' }
    },
    {
      id: 'PH-005', category: 'symbolism', mode: 'single', priority: 45,
      when: { any: ['genre:philosophical', 'genre:existential'] },
      prompt: 'What concrete, everyday object embodies the story’s philosophical thesis without saying a word?',
      why: 'Ideas float away unless anchored in metal, bone, paper, or light. A recurring object lets the reader feel the thesis physically.',
      opportunities: 'Show the object changing hands or changing meaning between Act 1 and Act 3.',
      complications: 'Never let a character explain what the symbol “represents.”',
      options: [
        { id: 'scale', label: 'A scale, ledger, or measuring device that reduces living beings to numbers', emits: ['phil:sym-scale'] },
        { id: 'mirror', label: 'A glass partition, mirror, or lens that separates observer from suffering', emits: ['phil:sym-glass'] },
        { id: 'meal', label: 'A shared meal or table setting where nourishment and predation sit side by side', emits: ['phil:sym-meal'] },
        { id: 'lock', label: 'A key or door that locks from the inside—proving consent and captivity blur', emits: ['phil:sym-lock'] }
      ],
      fact: { kind: 'symbol', subject: 'philosophical motif', attribute: 'concrete emblem', statement: 'The story’s philosophical tension is embodied by: {v}.' }
    },
    {
      id: 'PH-006', category: 'ending', mode: 'single', priority: 50,
      when: { any: ['genre:philosophical', 'genre:existential'] },
      prompt: 'How does the ending hand the unanswered question directly to the reader?',
      why: 'The best philosophical endings refuse to wrap up with a moral lesson—they place the reader inside the same quiet compromise.',
      opportunities: 'End on an ordinary action the reader themselves performs every week, now tainted by the story.',
      complications: 'Keep the final paragraph restrained; over-dramatic pronouncements break the spell.',
      options: [
        { id: 'ordinary', label: 'The protagonist returns to ordinary life—and enjoys its small comforts with eyes wide open', emits: ['phil:end-ordinary'] },
        { id: 'question', label: 'An action left mid-motion forces the reader to decide what they would have done', emits: ['phil:end-motion'] },
        { id: 'inversion', label: 'The protagonist calmly repeats a line from Act 1 that now means its chilling opposite', emits: ['phil:end-invert'] },
        { id: 'witness', label: 'The narrator addresses the reader’s silence as part of the same polite bargain', emits: ['phil:end-witness'] }
      ],
      fact: { kind: 'ending', subject: 'philosophical coda', attribute: 'lingering sting', statement: 'The ending leaves the question with the reader by: {v}.' }
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
