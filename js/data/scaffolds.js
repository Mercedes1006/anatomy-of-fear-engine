/* Fragment scaffolds. Original examples and instruction, Ritual & Reliquary.
   Assistance levels: 1 fill in the blanks, 2 word bank and starters, 3 guided steps,
   4 an original example with notes, 5 Copy AI Prompt (made in the app), 6 how to write it yourself. */
(function (root) {
  'use strict';
  const AOF = root.AOF;
  AOF.SCAFFOLD_LEVELS = [
    [1, 'Fill in the blanks'], [2, 'Word bank and starters'], [3, 'Guided construction'],
    [4, 'Original example'], [5, 'Polished prose with your AI (Copy AI Prompt)'], [6, 'How to write it yourself']
  ];
  AOF.SCAFFOLDS = [
    {
      id: 'opening-line', label: 'Opening line', group: 'Openings',
      purpose: 'The first sentence makes a promise about voice and unease. It does not need to explain anything.',
      blank: { template: 'The ___ had always ___, until the morning ___.', hints: ['a person, place or object', 'a habit or a constant', 'the small first change'] },
      bank: ['still', 'counted', 'kept', 'forgot', 'returned', 'whole', 'unopened', 'warm', 'quiet', 'last', 'every', 'never once', 'again', 'agreed', 'promised'],
      starters: ['Nobody in the house mentioned', 'On the day they measured me,', 'The bell rang fourteen times,', 'I was the one who found', 'There is a rule here about'],
      steps: ['What is normal in this world? Name one habit or object that stands for it.', 'What is the smallest possible break in that normal?', 'Who notices, and how calm are they about it?', 'Write one sentence that states the normal and lets the break show at the end.'],
      example: { text: 'The sisters had washed my feet every evening for eleven years, and on the night of my twentieth birthday they began, very gently, to count my toes.', note: 'A routine, a precise number and a calm verb ("gently") set up the reader before the last clause turns. Counting is innocent; the reason to count is not.' },
      howTo: 'Start inside a routine and end the sentence on the first wrong detail. Prefer a specific noun and a quiet verb over a frightening adjective. Avoid opening on weather, waking up, or a scream; they promise a different book. Read it aloud: the last word should carry the weight.',
      aiTask: 'Write an opening line for this story.'
    },
    {
      id: 'opening-paragraph', label: 'Opening paragraph', group: 'Openings',
      purpose: 'The first paragraph sets voice, place and one unanswered question.',
      blank: { template: 'Here, ___. Everyone knows ___. What nobody says is ___.', hints: ['the place and its rule', 'the comforting belief', 'the crack in it'] },
      bank: ['custom', 'ledger', 'threshold', 'inventory', 'vow', 'linen', 'tallow', 'quiet', 'obedient', 'patient', 'kept', 'inherited', 'mended', 'counted', 'excused'],
      starters: ['In our house the clocks', 'The first thing they teach you at', 'My mother kept a list of', 'You will hear that the convent', 'Every spring the village'],
      steps: ['Choose the narrator’s distance: inside the community, or newly arrived?', 'Give one concrete rule of the place.', 'Give one sensory detail that is slightly too specific.', 'End on a sentence that raises a question without asking it.'],
      example: { text: 'At the convent of Saint Ide the bread is baked at three, the floors are scrubbed at five, and the novices are weighed at six, before prayer, so that the scales are not confused by grace. I was told this on my first morning as if it explained something. The scale stood in the chapel porch, brass and spotless, and beside it a ledger in which my name had already been written.', note: 'A list of routines makes the strange one ("weighed") blend in. The joke about grace is the community’s logic, not the narrator’s. The ledger with her name already written is the unanswered question.' },
      howTo: 'Write it as if the narrator has lived with the strangeness long enough to find it ordinary. Give three concrete details, let one be wrong, and stop before explaining. Cut any sentence that tells the reader how to feel.',
      aiTask: 'Write an opening paragraph for this story.'
    },
    {
      id: 'character-intro', label: 'Character introduction', group: 'People',
      purpose: 'Show a person through one action and one object before any description of their looks.',
      blank: { template: '___ was the kind of person who ___, and kept ___ where anyone could see it.', hints: ['name or role', 'a telling habit', 'an object that hints at a secret'] },
      bank: ['careful', 'mended', 'polished', 'folded', 'apologised', 'hummed', 'counted', 'thanked', 'watched', 'tidy', 'patient', 'eager', 'brittle', 'generous', 'exact'],
      starters: ['The first thing I noticed about', 'She introduced herself by', 'He had the hands of', 'Before he spoke, he', 'Everyone liked'],
      steps: ['What does this person do with their hands when nervous?', 'What object do they never put down?', 'What do other people assume about them, and why is it half right?', 'Write two sentences: one action, one object. Add looks only if they matter later.'],
      example: { text: 'Brother Aurel greeted visitors by straightening whatever they had brought: a collar, a hymn book, once a child’s plait. He wore a tape measure around his neck instead of a cross and seemed embarrassed whenever anyone mentioned it.', note: 'The habit (straightening) reads as kindness and control at once. The tape measure where a cross should be is the secret in plain sight. His embarrassment makes him human, which makes him worse.' },
      howTo: 'Introduce people in motion. One revealing habit and one object do more than a paragraph of appearance. Let the habit carry two meanings, one kind and one threatening, and do not choose between them yet.',
      aiTask: 'Write a character introduction for this person: (describe them).'
    },
    {
      id: 'setting', label: 'Setting description', group: 'Places',
      purpose: 'Build atmosphere from evidence: use, wear, repair and absence.',
      blank: { template: 'The ___ smelled of ___. Someone had ___, and no one had ___.', hints: ['room or place', 'two specific smells', 'a recent act of care', 'an act of care left undone'] },
      bank: ['scrubbed', 'lime-washed', 'sour', 'waxed', 'damp', 'blistered', 'patched', 'swept', 'unswept', 'shuttered', 'tallow', 'iron', 'mildew', 'starch', 'draught'],
      starters: ['The room had been prepared for', 'Every chair faced', 'The only light came from', 'Someone had recently', 'The floor remembered'],
      steps: ['What was this place built for?', 'What is it used for now?', 'Name one sign of recent care and one sign of neglect.', 'Choose a smell and a sound. Use no word such as creepy, eerie or ominous.', 'End with an object that does not belong.'],
      example: { text: 'The infirmary had been scrubbed so often that the floorboards had gone pale and soft, like the inside of a wrist. Twelve beds, eleven made. On the twelfth someone had laid out a nightdress, a hairbrush and a pair of new shoes, all in a child’s size, though the convent took no children.', note: 'Over-cleaning is a sign of care and of something to hide. The bodily simile ("inside of a wrist") quietly introduces the body. Eleven of twelve beds is evidence; the child’s things are the object that does not belong.' },
      howTo: 'Describe what people did to a place, not how it feels. Wear, repair and arrangement tell the story; atmosphere follows. Choose one sense beyond sight. Finish on the single wrong detail and let the reader do the fearing.',
      aiTask: 'Write a setting description for this place: (name it).'
    },
    {
      id: 'object', label: 'Object description', group: 'Places',
      purpose: 'Make an object carry history, use and threat.',
      blank: { template: 'It was made of ___ and worn smooth where ___. Underneath, someone had ___.', hints: ['material', 'where hands touched it', 'a mark, label or repair'] },
      bank: ['worn', 'chipped', 'engraved', 'labelled', 'stitched', 'tarnished', 'mended', 'cold', 'heavy', 'hollow', 'sealed', 'numbered', 'brass', 'bone', 'wax'],
      starters: ['It was smaller than', 'The label was in', 'It had been repaired', 'Whoever used it last', 'It still smelled of'],
      steps: ['What is it made of, and why that material?', 'Where has handling worn it?', 'What mark, label or repair tells part of its story?', 'What is it for, and is that its real use?'],
      example: { text: 'The reliquary was no longer than my hand, silver gone the colour of weak tea, with a glass window over a nest of red silk. The silk was empty. Around the window, the metal had been rubbed bright by thumbs, and on the base someone had scratched a date only forty years old.', note: 'Material and wear show devotion. The empty silk is the absence that frightens. The recent date breaks the expected antiquity and suggests the relic was taken, or is still to come.' },
      howTo: 'Treat an object as evidence. Say what it is made of, where it is worn, and what has been added to it. One surprising detail (a date, a label, a size) is enough to make it a question.',
      aiTask: 'Describe this object: (name it).'
    },
    {
      id: 'sensory', label: 'Sensory description', group: 'Senses',
      purpose: 'Use the less expected senses to make a moment physical.',
      blank: { template: 'Before I saw it, I ___ it: ___, and under that, ___.', hints: ['heard, smelled or felt', 'the first impression', 'the wrong note beneath it'] },
      bank: ['tang', 'grit', 'clammy', 'resinous', 'metallic', 'tallowy', 'velvety', 'brackish', 'muffled', 'ticking', 'rasp', 'hush', 'pressure', 'chill', 'sweetish'],
      starters: ['The air tasted of', 'Under my palm the wall', 'The silence had a', 'There was a smell like', 'The cold came first to'],
      steps: ['Pick one sense other than sight.', 'Name the first, ordinary impression.', 'Add a second impression that does not fit the first.', 'Tie the impression to the body: where is it felt?'],
      example: { text: 'I smelled the chapel before I reached it: beeswax and lilies, the smell of every funeral I had attended, and under that something warmer and sweeter, like bread left to rise in a closed room.', note: 'The familiar layer (wax, lilies) primes grief. The second layer is pleasant and domestic, which is exactly why it disturbs here. No word tells the reader to be afraid.' },
      howTo: 'Layer two impressions: an expected one and one that does not belong. Be exact (beeswax, not candles). Let a pleasant sensation in the wrong place do the work instead of a disgusting one.',
      aiTask: 'Write a short sensory description of this moment: (describe it).'
    },
    {
      id: 'monologue', label: 'Internal monologue', group: 'People',
      purpose: 'Let the reader hear the character argue with themselves.',
      blank: { template: 'It was nothing. It was ___. Anyone would ___. And yet ___.', hints: ['the reassuring explanation', 'the reasonable reaction', 'the detail that undoes it'] },
      bank: ['surely', 'probably', 'only', 'of course', 'nonsense', 'tired', 'imagined', 'reasonable', 'harmless', 'unless', 'still', 'again', 'just', 'certainly', 'enough'],
      starters: ['I told myself', 'It was only', 'If I asked, they would say', 'Mother would have known what', 'There was a sensible reason for'],
      steps: ['What does the character want to believe?', 'Which reasonable explanation do they reach for?', 'Which detail refuses to fit?', 'Write the thoughts in their own rhythm, including one interruption.'],
      example: { text: 'It was the heating. Old pipes made noises, everyone knew that, and the noise was only like breathing in the way that wind is like a voice: if you were tired, if you wanted it to be. I had been sleeping badly. I would mention it to the bursar in the morning. The pipes did not run along that wall.', note: 'The monologue reasons itself into calm, then the last plain fact undoes it. Short final sentence, no comment: the reader supplies the fear.' },
      howTo: 'Let the character be intelligent and wrong. Give them good reasons to stay calm, then end on one flat fact that defeats those reasons. Do not explain the fact.',
      aiTask: 'Write an internal monologue for this character in this moment: (describe it).'
    },
    {
      id: 'dialogue', label: 'Dialogue exchange', group: 'People',
      purpose: 'Let what people avoid saying carry the tension.',
      blank: { template: '“___?” I asked. “___,” she said, and ___.', hints: ['a direct question', 'an answer to a different question', 'a gesture that reveals more'] },
      bank: ['of course', 'naturally', 'you mustn’t', 'we always', 'there’s no need', 'when you’re ready', 'kindly', 'smiled', 'folded', 'looked past', 'paused', 'corrected', 'hushed', 'thanked', 'insisted'],
      starters: ['“Did anyone else hear', '“You’ll want to rest before', '“We don’t use that room', '“It’s an honour, you understand', '“Has anyone told you about'],
      steps: ['What does each speaker want from the exchange?', 'What will one of them refuse to say?', 'Make one answer politely miss the question.', 'Add one gesture that contradicts the words.'],
      example: { text: '“Where is Sister Maren?” I asked. “Resting,” said the abbess, and refilled my cup though I had not drunk from it. “She was so looking forward to your ceremony. We all are.”', note: 'The answer is one word and closes the subject. The refilled cup shows control disguised as hospitality. The final line turns the question back toward the narrator.' },
      howTo: 'Give each speaker a hidden aim. Let answers drift to safer topics, use courtesy as a weapon, and put the truth in a gesture rather than a line. Cut speeches; horror dialogue is short.',
      aiTask: 'Write a short dialogue exchange between these characters: (name them and the situation).'
    },
    {
      id: 'foreshadowing', label: 'Foreshadowing', group: 'Structure',
      purpose: 'Plant a detail now that will mean something else later.',
      blank: { template: 'In passing, ___ mentions ___, and the scene moves on to ___.', hints: ['a minor character', 'the detail that will matter', 'something more distracting'] },
      bank: ['in passing', 'mentioned', 'remembered', 'noticed', 'misplaced', 'repaired', 'measured', 'promised', 'joked', 'usual', 'again', 'always', 'once', 'last year', 'before'],
      starters: ['Someone joked that', 'On the wall hung', 'The cook mentioned', 'It was the third time that', 'Among the papers was'],
      steps: ['What will the reader learn at the revelation?', 'What small, true detail points to it now?', 'Hide it in a list, a joke or a busy moment.', 'Make sure it reads naturally if the reader misses it.'],
      example: { text: 'The tailor took my measurements twice, which she said was usual for a first fitting, and wrote the second set in a different book.', note: 'Two measurements, two books: harmless now, damning later. "She said was usual" gives the reader permission to move on.' },
      howTo: 'Plant a true detail that has an innocent reading now and a terrible one later. Bury it beside something louder. Never wink at it; the first reading must work on its own.',
      aiTask: 'Suggest foreshadowing details for this future revelation: (describe it).'
    },
    {
      id: 'discovery', label: 'Discovery moment', group: 'Structure',
      purpose: 'Show the character finding something, step by step, before understanding it.',
      blank: { template: 'First I noticed ___. Then ___. Only when ___ did I understand.', hints: ['a small anomaly', 'a second, larger one', 'the detail that completes the pattern'] },
      bank: ['noticed', 'counted', 'recognised', 'matched', 'lifted', 'unfolded', 'turned', 'compared', 'realised', 'slowly', 'then', 'beneath', 'behind', 'the same', 'again'],
      starters: ['The drawer was heavier than', 'At first the names meant nothing', 'I recognised the handwriting', 'The photographs were in order of', 'Under the lining was'],
      steps: ['What exactly is found?', 'In what order does the character take in the details?', 'At which detail does understanding arrive?', 'What does the character do with their body in that moment?'],
      example: { text: 'The ledger listed novices by year: name, age, weight on arrival, weight at the Feast of Open Hands. The second weight was always lower. Not by much. About the weight, I thought, of two hands.', note: 'Data before meaning: the reader assembles the pattern a beat before the narrator states it. The short sentences slow time at the moment of understanding.' },
      howTo: 'Let perception run ahead of understanding. Give details in the order the eye finds them, slow the sentences as the pattern forms, and let the final realisation be short and plain.',
      aiTask: 'Write a discovery moment: (what is found, by whom).'
    },
    {
      id: 'transformation', label: 'Transformation moment', group: 'Body',
      purpose: 'Describe bodily change through precise, almost clinical attention.',
      blank: { template: 'My ___ no longer ___. Instead it ___, and I found I did not ___.', hints: ['body part', 'its normal function', 'the new behaviour', 'the expected emotional reaction'] },
      bank: ['stiffened', 'smoothed', 'thickened', 'loosened', 'answered', 'obeyed', 'lagged', 'set', 'yielded', 'numb', 'translucent', 'tender', 'exact', 'faint', 'unfamiliar'],
      starters: ['In the morning my hands', 'It did not hurt, which', 'The mirror showed', 'When I tried to', 'The doctor called it'],
      steps: ['Which part changes first, and how is it noticed?', 'Describe function, not just appearance.', 'What does the character feel that they should not?', 'Keep the language precise and calm.'],
      example: { text: 'By the third week my fingers no longer printed on glass. I tested it on every window in the cloister, pressing hard, and each time the pane stayed clean, as though I had never been there at all. I was surprised to find this restful.', note: 'A functional loss (fingerprints) stands for loss of identity. Testing it methodically adds realism. "Restful" is the wrong emotion, which is the horror.' },
      howTo: 'Describe what the body can and cannot do, not only how it looks. Keep the prose exact and calm. One emotional reaction that is wrong for the situation is more powerful than a page of gore.',
      aiTask: 'Write a transformation moment: (what changes, in whom).'
    },
    {
      id: 'revelation', label: 'Revelation', group: 'Structure',
      purpose: 'Turn the reader’s understanding of earlier events.',
      blank: { template: 'All along, ___ had not been ___. It had been ___.', hints: ['an earlier detail', 'what we assumed', 'what it truly was'] },
      bank: ['all along', 'not', 'never', 'instead', 'for', 'meant', 'kept', 'chosen', 'prepared', 'for me', 'every', 'since', 'the reason', 'patiently', 'deliberately'],
      starters: ['It had never been a punishment.', 'The measurements were', 'She had not been protecting', 'Every kindness had been', 'The bell was not for'],
      steps: ['Which earlier details does this explain? List three.', 'What did the reader believe about them?', 'State the new meaning in one plain sentence.', 'Show one physical reaction instead of a speech.'],
      example: { text: 'The meals had never been a penance. Every portion had been weighed so that the body would arrive at the altar at exactly the right size, as a key is cut to fit a lock.', note: 'One sentence reinterprets a recurring detail. The simile is mechanical and cold, matching the institution’s logic.' },
      howTo: 'A revelation works when the reader re-reads in their head. Name the earlier detail, then give its true purpose in one plain sentence. Do not over-explain; trust the reader to finish the connection.',
      aiTask: 'Write the revelation moment: (what is revealed and what it reinterprets).'
    },
    {
      id: 'ending-paragraph', label: 'Ending paragraph', group: 'Endings',
      purpose: 'Leave the reader with an image that holds the story’s meaning.',
      blank: { template: 'Now ___. Sometimes ___. I have stopped ___.', hints: ['the new normal', 'a trace of the old life', 'a resistance given up'] },
      bank: ['now', 'still', 'sometimes', 'no longer', 'stopped', 'learned', 'kept', 'every evening', 'quietly', 'gladly', 'as before', 'in its place', 'remember', 'forget', 'whole'],
      starters: ['The bell rings every evening now,', 'I keep the shoes', 'There is a new novice,', 'When they ask me how it felt,', 'The ledger has my name'],
      steps: ['What has changed for good?', 'Which image from the opening can return, altered?', 'What does the character no longer resist?', 'End on an image, not an explanation.'],
      example: { text: 'There is a new novice now. She asked me this morning why the bread is baked at three, and I told her the truth, which is that it is warm by the time we need it. Then I took her hand, and counted her fingers, gently, the way I was taught.', note: 'The ending echoes the opening (bread at three, counting) with the narrator now in the other role. The horror is the cycle, shown in a tender gesture.' },
      howTo: 'Return to an early image with one change that carries the whole story. Prefer a gesture to a statement. Stop a sentence earlier than feels safe.',
      aiTask: 'Write an ending paragraph for this story.'
    },
    {
      id: 'final-sentence', label: 'Final sentence', group: 'Endings',
      purpose: 'The last line lands the feeling the story has earned.',
      blank: { template: 'And ___, I ___.', hints: ['the final circumstance', 'the final act or feeling'] },
      bank: ['still', 'gently', 'gladly', 'again', 'always', 'at last', 'quietly', 'whole', 'open', 'kept', 'counted', 'waited', 'listened', 'agreed', 'remained'],
      starters: ['It is the right size now.', 'I have never slept so well.', 'They tell me it will not hurt.', 'The bell is mine to ring.', 'I count them every night.'],
      steps: ['What single feeling should remain?', 'Which word from the story can come back?', 'Keep it short. Read it aloud.'],
      example: { text: 'I have never been so useful.', note: 'Six plain words. "Useful" returns the institution’s value system in the narrator’s own mouth, which completes the transformation.' },
      howTo: 'Short, plain and specific. Reuse a word the story has charged with meaning. Avoid explaining, twist announcements and questions.',
      aiTask: 'Suggest final sentences for this story.'
    },
    {
      id: 'title-logline', label: 'Title and logline', group: 'Packaging',
      purpose: 'Name the story and state its premise in one sentence.',
      blank: { template: 'When ___, a ___ must ___ before ___.', hints: ['the inciting change', 'protagonist in a few words', 'the goal or choice', 'the cost or deadline'] },
      bank: ['vow', 'feast', 'hands', 'measure', 'open', 'keeping', 'saint', 'inheritance', 'ledger', 'second skin', 'the weighing', 'tender', 'devotion', 'quiet', 'gift'],
      starters: ['The Feast of', 'What the', 'A Body for', 'The House That', 'Open Hands'],
      steps: ['Write the premise as: when X, a Y must Z before W.', 'Circle the most specific noun in it. That word may be your title.', 'Try three titles: one plain, one ironic, one an object.'],
      example: { text: 'Title: The Weighing. Logline: When a novice is chosen to lead her convent’s holiest feast, she must learn what the sisters are measuring her for before the scales say she is ready.', note: 'The title is an object and an action from the story. The logline names the protagonist, the honour that traps her, the mystery and the deadline.' },
      howTo: 'A logline names who, the change, what they must do and what it costs. Titles work best when they are a concrete noun or act from the story that gains a second meaning by the end.',
      aiTask: 'Suggest titles and a one-sentence logline for this story.'
    },
    {
      id: 'synopsis', label: 'Short synopsis', group: 'Packaging',
      purpose: 'Summarise the whole story, including the ending, in one paragraph.',
      blank: { template: '___ arrives at ___ and discovers ___. As ___, she ___. In the end, ___.', hints: ['protagonist', 'the place', 'the first mystery', 'the threat escalates', 'her key choice', 'how it resolves'] },
      bank: ['arrives', 'discovers', 'learns', 'resists', 'chooses', 'escalates', 'reveals', 'ultimately', 'meanwhile', 'until', 'because', 'despite', 'at the cost of', 'finally', 'instead'],
      starters: ['When', 'At first,', 'As the feast approaches,', 'Only when', 'In the end,'],
      steps: ['Write one sentence for the setup.', 'One for the escalation.', 'One for the turning point or revelation.', 'One for the ending. Include it: a synopsis is not a blurb.'],
      example: { text: 'When Ilse enters the convent of Saint Ide, she is weighed, measured and fed with great care. As the Feast of Open Hands approaches, she finds records showing that every chosen novice lost the same small weight, and that the sisters believe the body is a vessel to be shaped for the saint’s return. Ilse plans to escape, but her own body has begun to change, and the change feels like peace. In the end she stays, takes her place among the sisters, and welcomes the next novice with the same tenderness that was shown to her.', note: 'Setup, escalation, revelation, choice and ending in five sentences. The ending is stated plainly, which is what a synopsis is for.' },
      howTo: 'Tell the whole story in order, including the ending, in plain present tense. Keep only events that change something. This is a tool for you and editors, not a teaser for readers.',
      aiTask: 'Write a short synopsis of this story, including the ending.'
    },

    // ==================== Wave 1 Expansion (+16 -> 32 Scaffolds) ====================
    {
      id: 'cold-open', label: 'Cold open (mid-crisis)', group: 'Openings',
      purpose: 'Drop the reader directly inside an active mistake, breach, or uncanny aftermath with zero warm-up.',
      blank: { template: 'By the time ___ noticed ___, ___ had already ___.', hints: ['character name', 'the small alarming clue', 'the threat or consequence', 'completed its move'] },
      frames: [
        { label: 'Too Late', template: 'By the time ___ noticed ___, ___ had already ___.', hints: ['character name', 'the first clue', 'who or what', 'what cannot be undone'] },
        { label: 'Mid-Action', template: '___ was still trying to ___ when ___ stopped moving.', hints: ['character name', 'ordinary urgent task', 'person, sound, or object'] },
        { label: 'Aftermath First', template: 'Nobody remembers who unlocked ___; they only remember ___ waiting inside.', hints: ['room or barrier', 'the concrete evidence'] }
      ],
      bank: ['already', 'still', 'warm', 'unlocked', 'missing', 'wet', 'quiet', 'too late', 'scrubbed', 'bolted', 'half-open', 'counted', 'listening', 'paused', 'breathed'],
      starters: ['By the time I reached the latch,', 'They found the keys before they found', 'The alarm had been ringing for', 'Nobody asked how the door opened; we only stared at', 'I washed my hands twice before'],
      steps: ['Start five minutes after something has already gone wrong.', 'Name one physical object showing the breach.', 'Keep the protagonist’s immediate action small and practical.', 'Delay explaining why it matters until paragraph two.'],
      example: { text: 'By the time Mara checked the nursery monitor, the rocking chair had already stopped—and the crib blanket was folded neatly at the foot of the mattress, corners tucked like hospital linen.', note: 'Drops straight into aftermath. Folding a blanket neatly implies calm, terrifying intent.' },
      howTo: 'Cut your original first two pages of setup and open at the first irreversible physical detail. Let context leak through action instead of summary.',
      aiTask: 'Write a gripping cold open that starts mid-crisis for this story.'
    },
    {
      id: 'epigraph', label: 'Found document / intake header', group: 'Openings',
      purpose: 'Frame a chapter with a clinical memo, intake tag, warning notice, or torn diary snippet that drips institutional dread.',
      blank: { template: 'NOTICE (___): All personnel entering ___ must ___. Do not ___.', hints: ['department or date', 'specific wing or room', 'the mundane rule', 'the chilling forbidden action'] },
      frames: [
        { label: 'Official Notice', template: 'NOTICE (___): All personnel entering ___ must ___. Do not ___.', hints: ['department or date', 'wing or room', 'routine compliance rule', 'forbidden reaction'] },
        { label: 'Case File Stamp', template: 'FILE ___ — STATUS: ___. Note: subject no longer responds to ___.', hints: ['case number', 'euphemistic status', 'name or stimulus'] },
        { label: 'Torn Margin Note', template: 'If you are reading this in ___, check ___ before ___.', hints: ['room or book', 'the hidden tell', 'time or deadline'] }
      ],
      bank: ['protocol', 'reclassified', 'compliance', 'addendum', 'unsealed', 'advisory', 'witness', 'discrepancy', 'intake', 'quiet', 'do not', 'standard', 'resolved', 'archived', 'redacted'],
      starters: ['MEMORANDUM — NIGHT SHIFT ONLY:', 'EXHIBIT B (Recovered from', 'REMINDER TO ALL RESIDENTS:', 'Entry 14 (undated, written in pencil):', 'INSPECTION LOG —'],
      steps: ['Pick a real document type from your story’s world (memo, recipe, inspection sheet, parish rule).', 'Write two completely boring bureaucratic rules.', 'Slip one deeply disturbing rule into item three in the exact same flat tone.'],
      example: { text: 'WARD B SHIFT HANDOVER — 1. Restock gauze and clean cups before 05:00. 2. Log room temperatures twice per round. 3. If a resident in Bed 6 addresses you by your childhood nickname, do not correct them and do not remain in the room alone.', note: 'Two utterly mundane hospital tasks make item three land like an ice pick.' },
      howTo: 'Imitate real institutional grammar: numbered points, passive voice, polite phrasing. Never let the document sound theatrical—bureaucratic dryness is what sells the horror.',
      aiTask: 'Write an authentic in-world document header, notice, or log entry for this story.'
    },
    {
      id: 'first-glimpse', label: 'First glimpse of the threat', group: 'People',
      purpose: 'Introduce the monster, entity, or human threat through partial evidence and one wrong detail—never a full anatomy dump.',
      blank: { template: 'At first ___ looked like ___, except for ___—which moved ___.', hints: ['the figure or shape', 'something ordinary and safe', 'the single impossible detail', 'an exact verb or pace'] },
      frames: [
        { label: 'Mistaken Identity', template: 'At first ___ looked like ___, except for ___—which moved ___.', hints: ['the shape', 'what it almost resembled', 'the wrong detail', 'how it moved'] },
        { label: 'Evidence Only', template: '___ never saw it clearly; only ___ and the smell of ___.', hints: ['protagonist', 'a trace, shadow, or imprint', 'an unexpected smell'] },
        { label: 'Polite Predator', template: '___ smiled before speaking, yet ___ stayed completely still.', hints: ['threat name or role', 'eyes, hands, or shoulders'] }
      ],
      bank: ['silhouette', 'unblinking', 'too tall', 'still', 'wrong-scale', 'patient', 'listed', 'glimpsed', 'folded', 'warm', 'shadowless', 'half-seen', 'lagged', 'paused', 'quiet'],
      starters: ['Through the frosted glass,', 'At first I thought it was only a coat hanging', 'What gave it away wasn’t its face, it was', 'It stood directly under the fluorescent tube,', 'Nothing about him looked dangerous until'],
      steps: ['Choose what the character *expects* to see in that spot.', 'Show only one fragment—a hand, posture, shadow, or breath.', 'End on one detail that violates normal proportion, timing, or warmth.'],
      example: { text: 'At the far end of the laundry corridor, someone stood facing the cinderblock wall in a fresh grey coat. Only when the dryer clicked off did I see that the knees bent slightly backward, resting comfortably against the plaster.', note: 'Starts with an ordinary coworker silhouette and ends on one quiet anatomical impossibility.' },
      howTo: 'Resist describing the whole monster. Give the reader one mundane frame and one sharp violation; their imagination will build the rest in darker detail than adjectives ever could.',
      aiTask: 'Write the first partial glimpse of the threat for this story.'
    },
    {
      id: 'power-shift', label: 'Silent power shift', group: 'People',
      purpose: 'Show the exact beat where a polite host, doctor, or relative stops pretending the protagonist is free to leave.',
      blank: { template: '___ didn’t raise their voice. They simply ___, and placed ___ between ___ and the door.', hints: ['authority figure', 'a calm physical action', 'an object or their own body', 'protagonist'] },
      frames: [
        { label: 'Blocked Exit', template: '___ didn’t raise their voice. They simply ___, and placed ___ between ___ and the door.', hints: ['authority figure', 'calm small gesture', 'object or body', 'protagonist'] },
        { label: 'Drop the Politeness', template: 'Until that second, ___ had called it ___. Now they called it ___.', hints: ['speaker', 'the gentle euphemism', 'the stark real word'] },
        { label: 'Small Refusal', template: 'When ___ reached for ___, ___ covered their hand and said gently, “___.”', hints: ['protagonist', 'keys, coat, or doorknob', 'host/keeper', 'a chillingly calm line'] }
      ],
      bank: ['gently', 'unhurried', 'bolt', 'keys', 'poured', 'sat', 'stepped', 'smiled', 'folded', 'quietly', 'blocked', 'tucked', 'waited', 'insisted', 'closed'],
      starters: ['He didn’t shout; he only reached past me to', 'Her smile never left her face as she slipped my keys into', 'Nobody moved when I stood up, which was how I knew', '“You’re welcome to leave, of course,” she said, without', 'The latch clicked behind him—softly, almost politely—and'],
      steps: ['Start with the protagonist making a small normal move toward freedom (standing up, reaching for a coat, checking a phone).', 'Have the other person stop it with zero shouting—using courtesy or a small physical barrier.', 'End on the protagonist realizing nobody else in the room is going to help.'],
      example: { text: 'When I reached for my coat, the director didn’t hurry. She simply lifted the car keys off the hallway tray, dropped them into her cardigan pocket, and asked whether I preferred chamomile or mint before bed.', note: 'Zero raised voices, total captivity. Pairing theft of keys with tea choices makes the trap suffocating.' },
      howTo: 'The scariest power shifts happen softly. Take away a small symbol of autonomy (keys, phone, shoes, doorway) while keeping the dialogue warm and reasonable.',
      aiTask: 'Write a quiet scene beat where power shifts and the protagonist realizes they are trapped.'
    },
    {
      id: 'self-deception', label: 'Unreliable rationalization', group: 'People',
      purpose: 'Let the protagonist talk themselves out of obvious danger—so the reader feels helpless watching them ignore the truth.',
      blank: { template: 'There was a perfectly simple explanation for ___. Probably ___. Anyone who blamed ___ was just ___.', hints: ['the alarming evidence', 'a flimsy mundane excuse', 'the real culprit', 'a dismissive label'] },
      frames: [
        { label: 'Rational Excuse', template: 'There was a perfectly simple explanation for ___. Probably ___. Even so, I ___.', hints: ['the anomaly', 'the sensible excuse', 'the nervous tell that betrays them'] },
        { label: 'Blaming Exhaustion', template: 'I had been working too many shifts; that was why ___ looked like ___.', hints: ['ordinary object/person', 'the terrifying thing they actually saw'] },
        { label: 'Polite Denial', template: 'People like ___ didn’t do things like ___. I locked ___ anyway.', hints: ['trusted person', 'the unthinkable act', 'door or drawer'] }
      ],
      bank: ['obviously', 'probably', 'tired', 'stress', 'draft', 'pipes', 'imagined', 'sensible', 'polite', 'anyway', 'double-checked', 'surely', 'coincidence', 'trick of light', 'nonsense'],
      starters: ['Old buildings always make sounds like', 'I told myself it was just exhaustion—except', 'If I mentioned it aloud, I’d sound', 'There were a dozen ordinary reasons why the lock', 'Nobody locks a guest room from the outside unless'],
      steps: ['State the undeniable wrong detail clearly.', 'Give the character two smart, plausible rationalizations.', 'End with one involuntary protective habit (locking a bolt, hiding a knife, leaving a lamp on) that proves their body doesn’t buy their own lie.'],
      example: { text: 'House settle in winter; everybody knows floorboards shift when the furnace kicks on. And even if the closet door hadn’t been open an inch at midnight, drafts pull latches loose all the time. I dragged the oak vanity across it anyway and slept with my shoes on.', note: 'The gap between calm excuses and sleeping with shoes on creates instant psychological dread.' },
      howTo: 'Never make the character stupid—make them desperately practical. Then betray their calm argument with one concrete physical action in the final line.',
      aiTask: 'Write an unreliable self-justification paragraph where the protagonist rationalizes away real danger.'
    },
    {
      id: 'threshold-crossing', label: 'Threshold crossing', group: 'Places',
      purpose: 'Mark the exact physical boundary where safety ends and the horror’s territory begins.',
      blank: { template: 'The moment ___ stepped past ___, the air turned ___ and ___ went quiet.', hints: ['protagonist', 'specific doorway, gate, or sill', 'temperature or smell', 'an expected background sound'] },
      frames: [
        { label: 'Sensory Drop', template: 'The moment ___ stepped past ___, the air turned ___ and ___ went quiet.', hints: ['protagonist', 'the threshold', 'smell or chill', 'the vanished sound'] },
        { label: 'No Turning Back', template: 'Behind ___, the ___ clicked shut, leaving only ___ ahead.', hints: ['character', 'door, gate, or elevator', 'what waits inside'] },
        { label: 'Warning Ignored', template: '___ hesitated on the sill—seeing ___—then stepped inside anyway.', hints: ['character', 'one small omen or mark'] }
      ],
      bank: ['threshold', 'sill', 'dead air', 'dropped', 'hushed', 'tepid', 'fluorescent', 'bleach', 'salt', 'hinge', 'clicked', 'shadowless', 'echo', 'seal', 'steep'],
      starters: ['One step past the badge door,', 'The street noise vanished the second the vestibule', 'Even the dog stopped dead at the', 'Crossing from the sunlit porch into', 'The air inside tasted ten degrees colder and'],
      steps: ['Name the exact physical border (badge door, painted line, cellar sill, causeway).', 'Shift at least two non-visual senses the instant they cross (sound, air pressure, temperature, smell).', 'Close or narrow the way back in the last clause.'],
      example: { text: 'The moment she swiped past the frosted glass into Wing C, the lobby’s coffee warmth died. The terrazzo turned three shades paler under humming tubes, and the distant highway hum vanished as though the walls were six feet thick.', note: 'Clear sensory shift marks a point of no return without announcing "it felt evil."' },
      howTo: 'Treat thresholds as pressure chambers. Change sound, air temperature, or smell across a single footstep so the reader physically feels the trap close.',
      aiTask: 'Write a threshold-crossing beat as the protagonist enters the dangerous space.'
    },
    {
      id: 'impossible-room', label: 'Room that shouldn’t exist', group: 'Places',
      purpose: 'Reveal spatial or architectural impossibility using plain measurements and calm verification rather than wild psychedelia.',
      blank: { template: 'From the outside, ___ was only ___ wide. Inside, ___ counted ___.', hints: ['the room or wing', 'an ordinary measurement', 'character name', 'the impossible count or depth'] },
      frames: [
        { label: 'Tape Measure Proof', template: 'From the outside, ___ was only ___ wide. Inside, ___ counted ___.', hints: ['the room/corridor', 'expected size', 'character', 'impossible interior size'] },
        { label: 'Missing Window', template: 'The street showed ___ windows on the second floor, yet the hallway only had ___.', hints: ['outer count', 'inner count or blank plaster'] },
        { label: 'Unlisted Door', template: 'Between ___ and ___, where there had only been ___ yesterday, stood a closed ___.', hints: ['familiar landmark A', 'familiar landmark B', 'blank wall/closet', 'door type'] }
      ],
      bank: ['measured', 'paces', 'plaster', 'unlisted', 'windowless', 'flush', 'blueprint', 'wrong-scale', 'recessed', 'seam', 'identical', 'echo', 'twelve', 'missing', 'blank'],
      starters: ['I paced it twice from baseboard to baseboard:', 'On the fire-escape map, the hallway ended at', 'There was no door between 304 and 306 last Tuesday,', 'The ceiling dropped half a foot between', 'The stairwell descended past Basement B into'],
      steps: ['Give a concrete mundane expectation (blueprint, steps counted, exterior windows).', 'Show the character checking it calmly a second time.', 'State the impossible discrepancy in plain numbers—zero exclamation marks.'],
      example: { text: 'From the lawn, the attic gable held two narrow windows. Inside, the corridor ran past three bedroom doors, a linen alcove, and a fourth painted door with no handle—forty paces long inside a house thirty feet wide.', note: 'Simple arithmetic makes architectural horror undeniable and chilling.' },
      howTo: 'Use numbers, paces, tape measures, and floor numbers. Plain geometry breaks the reader’s sense of reality much faster than ornate descriptions of "non-Euclidean madness."',
      aiTask: 'Write a scene beat where the protagonist discovers an impossible room or spatial measurement.'
    },
    {
      id: 'claustrophobic-exit', label: 'Blocked escape / narrowing space', group: 'Places',
      purpose: 'Tighten physical entrapment beat by beat as exits jam, shrink, or refuse to open.',
      blank: { template: '___ tried ___, but ___. Behind them, ___ drew closer.', hints: ['character', 'first logical escape route', 'exact mechanical failure', 'sound or shadow approaching'] },
      frames: [
        { label: 'Failed Escape', template: '___ tried ___, but ___. Behind them, ___ drew closer.', hints: ['character', 'exit attempted', 'why it fails physically', 'approaching sound/sign'] },
        { label: 'Tightening Passage', template: 'The ___ narrowed until ___ brushed both walls, and the air smelled of ___.', hints: ['hall, duct, or stairwell', 'shoulders or elbows', 'trapped smell'] },
        { label: 'False Unlock', template: 'The key turned smoothly in ___, yet the door refused to budge because ___.', hints: ['specific lock', 'what blocks the far side'] }
      ],
      bank: ['jammed', 'swollen', 'painted shut', 'deadbolt', 'scraped', 'shoulders', 'dead air', 'scrabbled', 'tightened', 'shallow', 'hinge', 'flush', 'dark', 'stuck', 'breath'],
      starters: ['The brass thumb-turn spun loosely in my fingers,', 'Someone had painted over the window sash three times,', 'My shoulders brushed plaster on both sides before', 'The elevator doors slid closed—and reopened onto the exact same', 'Every inch forward made the ceiling'],
      steps: ['Let the character try the smartest exit first and have it fail mechanically (painted shut, swollen frame, stripped screw).', 'Tighten bodily awareness: shoulders, knees, shallow breath, heat.', 'Force them into an even narrower or worse choice.'],
      example: { text: 'The cellar latch lifted cleanly, yet the bulkhead stayed immovable against her palms—weighted from outside by something heavy and quiet. Dust sifted down into her hair as the basement bulb ticked off behind her.', note: 'Mechanical specificity (latch lifts, door weighted outside) plus disappearing light creates instant suffocation.' },
      howTo: 'Keep panic physical and tactile: swollen timber, greasy brass, bruised knuckles, stale breath. Shorten sentences as air runs out.',
      aiTask: 'Write a claustrophobic escape attempt where the expected exit fails.'
    },
    {
      id: 'wrong-sound', label: 'Wrong sound in the dark', group: 'Senses',
      purpose: 'Build acute dread strictly through hearing—where distance, rhythm, and sudden silence carry the entire threat.',
      blank: { template: 'At first it sounded like ___. Then it paused—and answered from ___.', hints: ['ordinary household noise', 'an impossible or much closer spot'] },
      frames: [
        { label: 'Shifting Location', template: 'At first it sounded like ___. Then it paused—and answered from ___.', hints: ['expected noise', 'closer or impossible location'] },
        { label: 'Perfect Rhythm', template: 'Every ___ seconds, ___ came from ___, stopping only when ___ breathed.', hints: ['number', 'exact sound', 'wall, vent, or floor', 'protagonist'] },
        { label: 'Wrong Voice', template: 'From behind ___, a voice that almost sounded like ___ asked, “___?”', hints: ['closed door or vent', 'someone trusted', 'a simple uncanny question'] }
      ],
      bank: ['muffled', 'skittered', 'tapping', 'hum', 'lull', 'cadence', 'echo', 'tick', 'bare feet', 'rasp', 'static', 'stopped', 'breathing', 'whisper', 'pipes'],
      starters: ['I held my breath until my ribs hurt, listening to', 'It wasn’t the knocking that scared me—it was how politely', 'When the refrigerator hum cut out, I heard', 'The footsteps crossed the hallway above, paused directly over', 'Through the baby monitor came three seconds of static, then'],
      steps: ['Eliminate sight completely—dark room, closed door, or eyes shut.', 'Identify the sound’s false mundane twin first (pipes, rain, branches).', 'Introduce one rhythmic change or pause that proves intelligence or proximity.'],
      example: { text: 'Three soft knocks tapped the inside of the linen closet—light, patient, knuckles not claws. I froze on the rug. Five seconds later, the exact same three knocks answered from inside the bedroom wall beside my headboard.', note: 'Polite knuckles plus impossible spatial travel turns pure sound into terror.' },
      howTo: 'Describe acoustic texture (dry, wet, muffled, hollow) and rhythm. Silence right after a sound is often scarier than the sound itself.',
      aiTask: 'Write a sightless, sound-driven suspense beat for this scene.'
    },
    {
      id: 'phantom-sensation', label: 'Phantom bodily sensation', group: 'Senses',
      purpose: 'Anchor psychological or biological dread inside an involuntary sensation nobody else in the room can verify.',
      blank: { template: 'Nothing touched ___, yet ___ felt ___, lingering even after ___.', hints: ['character', 'specific body part', 'exact temperature, pressure, or taste', 'ordinary attempt to shake it off'] },
      frames: [
        { label: 'Unseen Touch', template: 'Nothing touched ___, yet ___ felt ___, lingering even after ___.', hints: ['character', 'exact body part', 'temperature/pressure', 'attempt to dismiss it'] },
        { label: 'Internal Shift', template: 'Mid-conversation, ___ felt ___ behind their ___, and lost the next sentence.', hints: ['character', 'exact internal sensation', 'sternum, teeth, wrist, or eyes'] },
        { label: 'Lingering Residue', template: 'Hours after leaving ___, the taste of ___ still coated ___.', hints: ['location', 'copper, salt, ash, or bleach', 'tongue, palms, or throat'] }
      ],
      bank: ['tinnitus', 'metallic', 'tepid', 'numb', 'sternum', 'pulse', 'phantom', 'clammy', 'gritty', 'taut', 'shiver', 'saliva', 'chill', 'afterimage', 'pressure'],
      starters: ['Nobody stood behind my chair, yet the back of my neck', 'Before I even opened the file, my back teeth felt', 'My wrist still ached in the exact shape of', 'When she spoke my name, a cold line traced', 'Even under scalding shower water, my palms stayed'],
      steps: ['Pinpoint one small anatomical spot (back molars, collarbone, left wrist, sole of foot).', 'Avoid vague phrases like "chills down my spine"—use exact texture, taste, or pressure.', 'Contrast the private sensation with the calm, normal room around them.'],
      example: { text: 'Nobody in the bright break room looked up from their coffee. Yet across the bridge of her nose sat the distinct cold pressure of surgical tape, pulling faintly whenever she blinked—weeks after the dressing had come off.', note: 'Specific anatomy plus everyday bright setting makes private horror deeply claustrophobic.' },
      howTo: 'Pick one unexpected spot on the body and give it an exact physical weight, taste, or temperature. Keep surrounding characters completely oblivious.',
      aiTask: 'Write a brief scene beat anchored in a phantom or involuntary bodily sensation.'
    },
    {
      id: 'false-safety', label: 'False safety before the turn', group: 'Structure',
      purpose: 'Let the reader exhale into genuine warmth, laughter, or relief—so the floor drops twice as far on the final line.',
      blank: { template: 'For the first time in ___, ___ actually felt ___. Then ___ noticed ___.', hints: ['days or weeks', 'character', 'a specific physical comfort', 'character or witness', 'the quiet detail that shatters safety'] },
      frames: [
        { label: 'Warmth Broken', template: 'For the first time in ___, ___ actually felt ___. Then ___ noticed ___.', hints: ['timeframe', 'character', 'ordinary comfort', 'who notices', 'the fatal detail'] },
        { label: 'Morning Relief', template: 'In bright daylight, ___ seemed almost silly—until ___ checked ___.', hints: ['last night’s fear', 'character', 'lock, mirror, phone, or room'] },
        { label: 'Solved Too Soon', template: 'They laughed as ___ clicked shut behind them, not seeing ___ still tucked inside ___.', hints: ['gate or door', 'small sinister remnant', 'coat, pocket, or car'] }
      ],
      bank: ['sunlight', 'coffee', 'warm', 'laughed', 'exhaled', 'ordinary', 'silly', 'bright', 'until', 'except', 'still', 'curdled', 'quietly', 'untouched', 'behind'],
      starters: ['In the morning kitchen, with toast burning and radio chatter,', 'We actually laughed about the cellar lock until', 'I slept eight dreamless hours and woke feeling', 'Once the highway sign came into view, my shoulders finally', 'Everything looked wonderfully ordinary in noon sunlight, except'],
      steps: ['Spend two full sentences making safety feel genuinely warm and earned (food, daylight, humor, normal errands).', 'Do not wink or warn the reader that bad news is coming.', 'Drop one plain, undeniable detail on the last sentence and stop immediately.'],
      example: { text: 'Sunlight poured across the rental kitchen, turning the blue tile cheerful and ordinary. Mara laughed at herself over fresh coffee, unlocked her phone to cancel the locksmith—and saw three new photos in her camera roll, taken from inside her bedroom closet at 3:12 a.m.', note: 'Genuine morning relief lowers the reader’s guard so the final clause hits at full force.' },
      howTo: 'Fear cannot stay at 10/10 for a whole book. Build a believable pocket of warmth, then pierce it with a single quiet fact.',
      aiTask: 'Write a false-safety beat that builds genuine relief and shatters it in the last line.'
    },
    {
      id: 'rule-of-three', label: 'Escalating pattern (Rule of Three)', group: 'Structure',
      purpose: 'Establish an uncanny rhythm across three beats—normal, slightly off, undeniably wrong—so the reader feels dread locking in.',
      blank: { template: 'The first time, ___. The second time, ___. The third time, ___.', hints: ['benign or dismissible version', 'clearly strange escalation', 'unmistakable horror turn'] },
      frames: [
        { label: 'Three Occurrences', template: 'The first time, ___. The second time, ___. The third time, ___.', hints: ['first mild beat', 'second uncanny beat', 'third undeniable beat'] },
        { label: 'Three Days', template: 'On Monday, ___. On Wednesday, ___. By Friday, ___.', hints: ['day 1 routine', 'day 2 shift', 'day 3 dread turn'] },
        { label: 'Three Witnesses', template: '___ ignored it. ___ joked about it. Only ___ stopped smiling and locked ___.', hints: ['person 1', 'person 2', 'person 3', 'door, drawer, or window'] }
      ],
      bank: ['first', 'second', 'third', 'closer', 'quieter', 'louder', 'again', 'missing', 'waiting', 'smiled', 'stopped', 'counted', 'inside', 'closer still', 'answered'],
      starters: ['On the first shift, nobody mentioned', 'The first knock came from the porch. The second', 'At breakfast there were four mugs. At lunch,', 'First the dog stopped barking. Then', 'Once was a clerical error. Twice was'],
      steps: ['Keep the grammar of all three sentences parallel so the rhythm locks in.', 'Make beat one almost explainable, beat two impossible to ignore, and beat three a personal escalation toward the protagonist.', 'Make sentence three slightly shorter or sharper than the first two.'],
      example: { text: 'On Monday the spare chair stood by the window. On Tuesday it sat three feet closer to the bed, neatly squared to the rug. On Wednesday morning the cushion was still warm.', note: 'Three clean beats move from clutter to stalking without a single melodramatic adjective.' },
      howTo: 'Parallel sentence openings act like a metronome. Once the reader senses the beat on line two, line three lands with double weight.',
      aiTask: 'Write a tight Rule-of-Three escalation passage for this story.'
    },
    {
      id: 'midpoint-turn', label: 'Midpoint point of no return', group: 'Structure',
      purpose: 'Pivot the story from passive confusion into irreversible danger, knowledge, or complicity.',
      blank: { template: 'Until ___, ___ thought the danger was ___. Holding ___, they realized it was ___.', hints: ['this moment or room', 'protagonist', 'the Act 1 assumption', 'the physical proof', 'the far worse truth'] },
      frames: [
        { label: 'Frame Shatters', template: 'Until ___, ___ thought the danger was ___. Holding ___, they realized it was ___.', hints: ['the turning point', 'protagonist', 'early belief', 'concrete artifact', 'true horror'] },
        { label: 'Bridge Burned', template: '___ could still have walked out before ___. Instead, they ___.', hints: ['protagonist', 'the final off-ramp', 'the irreversible choice'] },
        { label: 'Hunted Becomes Aware', template: 'That was the exact second ___ realized ___ hadn’t been hiding from them—it had been ___.', hints: ['protagonist', 'the threat', 'what it was truly doing'] }
      ],
      bank: ['realized', 'all along', 'instead', 'proof', 'signature', 'locked', 'burned', 'chosen', 'already', 'too late', 'understood', 're-read', 'inside', 'counted', 'stayed'],
      starters: ['I had spent three weeks trying to keep it out, never realizing', 'The photograph didn’t just prove they lied; it proved', 'Walking away was still possible until I opened', 'All at once every polite smile from the last month rearranged itself into', 'The lock wasn’t broken—it had been'],
      steps: ['Name the assumption that powered the first half of the story.', 'Introduce one physical discovery or active choice that breaks that assumption permanently.', 'Show what the protagonist must now do differently in the second half.'],
      example: { text: 'For two weeks she had treated the locked cellar as a barrier keeping something underground. Holding the estate deed under the kitchen lamp, she saw the bolt drawings—and realized the entire house had been built as a funnel leading straight down into it.', note: 'Reinterprets the setting’s entire geometry and flips the protagonist from cautious visitor to trapped prey.' },
      howTo: 'A true midpoint doesn’t just add a bigger scare—it changes what the protagonist believes the story is about. Anchor it in a physical object or irreversible choice.',
      aiTask: 'Write the midpoint point-of-no-return beat for this story.'
    },
    {
      id: 'clinical-exam', label: 'Clinical / medical examination', group: 'Body',
      purpose: 'Turn routine care, measurements, or diagnosis into quiet dread through sterile politeness and bodily helplessness.',
      blank: { template: '“Hold quite still,” ___ said, pressing ___ against ___. On the chart, they wrote ___.', hints: ['clinician or keeper', 'cold instrument or gloved hand', 'exact body part', 'a chillingly calm note'] },
      frames: [
        { label: 'Bedside Detachment', template: '“Hold quite still,” ___ said, pressing ___ against ___. On the chart, they wrote ___.', hints: ['clinician', 'instrument', 'body part', 'chart entry'] },
        { label: 'Wrong Diagnosis', template: 'The monitor showed ___, yet ___ smiled warmly and called it “___.”', hints: ['alarming physical sign', 'doctor/nurse', 'gentle euphemism'] },
        { label: 'Specimen Feeling', template: 'Under the ___ light, ___ stopped feeling like a patient and began feeling like ___.', hints: ['fluorescent/surgical', 'protagonist', 'concrete clinical comparison'] }
      ],
      bank: ['antiseptic', 'gloved', 'fluorescent', 'stainless', 'clipboard', 'chart', 'compliance', 'tepid', 'sutured', 'pulse', 'gently', 'remarkably', 'specimen', 'cyanotic', 'still'],
      starters: ['The paper sheet crinkled beneath my spine as', '“A tiny pinch,” he promised, without looking at my face,', 'Her stethoscope felt freezing between my ribs while', 'Two nurses conferred softly at the foot of the bed,', 'On the clipboard I caught only one underlined word:'],
      steps: ['Place the protagonist physically exposed or horizontal (exam paper, cold metal, thin cotton gown).', 'Keep the clinician’s voice soothing, practiced, and mildly distracted.', 'Drop one terrifying discrepancy between what the body feels and what the clinician writes down.'],
      example: { text: '“You’re doing wonderfully,” Dr. Halvorsen murmured, measuring the pale ring around her wrist with steel calipers. Without looking up, he ticked Box 4 on his clipboard—the one printed READY FOR TRANSFER—and handed her a warm cup of apple juice.', note: 'Calipers + warm apple juice creates unbearable clinical dissonance.' },
      howTo: 'Use exact clinical nouns (calipers, exam paper, sterile gauze, fluorescent glare) paired with warm bedside clichés ("a tiny pinch," "doing wonderfully").',
      aiTask: 'Write a clinical or medical examination beat laced with quiet dread.'
    },
    {
      id: 'dread-echo', label: 'Callback / mirror ending', group: 'Endings',
      purpose: 'Close the story by echoing an opening routine, line, or object—transformed by one devastating role reversal or loss.',
      blank: { template: 'Everything in ___ looked the same as that first morning—except now ___ was the one ___.', hints: ['the setting', 'protagonist', 'performing the chilling Act 1 action'] },
      frames: [
        { label: 'Role Reversal', template: 'Everything in ___ looked the same as that first morning—except now ___ was the one ___.', hints: ['place', 'protagonist', 'the repeated eerie action'] },
        { label: 'Altered Object', template: '___ still kept ___ on the shelf, only now ___ no longer ___.', hints: ['character', 'Act 1 motif/object', 'character', 'resists or fears it'] },
        { label: 'The New Arrival', template: 'When the new ___ knocked at ___, ___ smiled gently and said, “___.”', hints: ['guest/novice/tenant', 'door or gate', 'protagonist', 'Act 1 welcome line'] }
      ],
      bank: ['again', 'gently', 'same', 'new', 'warm', 'now', 'smiling', 'folded', 'counted', 'quietly', 'welcomed', 'kept', 'unlocked', 'promised', 'home'],
      starters: ['The new tenant asked the exact same question I had asked in October,', 'Every Thursday I still scrub the baseboards, and', 'In the bright lobby mirror, my smile finally matches', 'I set the brass key on the tray for whoever comes next,', 'When the porch bell rang at dusk, I didn’t flinch—I'],
      steps: ['Pull one specific gesture, object, or line of dialogue directly from your first chapter.', 'Repeat its exact cadence in the final paragraph.', 'Swap who holds the power—or change one single word—and end immediately.'],
      example: { text: 'The new night clerk asked on her first round why the hallway bulbs hummed so loud near Ward C. I patted her sleeve, handed her a fresh clipboard, and told her the exact truth they had told me: you stop hearing it by Tuesday.', note: 'A cyclical mirror ending lands with gut-punch inevitability because the reader already knows what "Tuesday" costs.' },
      howTo: 'Look back at your very first page and steal its calmest image. Bring it back at the end wearing the weight of everything that happened in between.',
      aiTask: 'Write a callback / mirror ending paragraph that echoes the story’s opening.'
    },
    {
      id: 'jacket-blurb', label: 'Back-cover jacket blurb', group: 'Packaging',
      purpose: 'Hook a reader in 100–140 words of atmospheric stakes and mystery—stopping cleanly BEFORE the climax or twist.',
      blank: { template: 'When ___ accepts ___, it looks like ___. Inside ___, everyone obeys one polite rule: ___. But when ___ discovers ___, leaving stops being an option.', hints: ['protagonist + role', 'the lure/invitation', 'the hopeful promise', 'the setting', 'the uncanny rule', 'protagonist', 'the inciting secret'] },
      frames: [
        { label: 'Gothic / Institutional Hook', template: 'When ___ accepts ___, it looks like ___. Inside ___, everyone obeys one rule: ___. Then ___ finds ___.', hints: ['protagonist', 'invitation or job', 'what they hoped for', 'setting', 'uncanny rule', 'protagonist', 'first terrifying clue'] },
        { label: 'Escalating Question', template: '___ came to ___ looking for ___. Instead they found ___. Now they have until ___ to choose between ___ and ___.', hints: ['protagonist', 'place', 'innocent goal', 'the dread anomaly', 'deadline', 'choice A', 'choice B'] },
        { label: 'Atmospheric Tagline + Stakes', template: 'In ___, nobody talks about ___. ___ thought they were safe—until ___.', hints: ['setting', 'buried secret', 'protagonist', 'the hook that traps them'] }
      ],
      bank: ['sanctuary', 'polite', 'quiet', 'bargain', 'behind', 'until', 'price', 'buried', 'mercy', 'nobody', 'rule', 'waits', 'beneath', 'smile', 'escape'],
      starters: ['Some doors are locked to keep intruders out.', 'All she wanted was a quiet season away from', 'At first, the rules seem almost comforting.', 'No one ever leaves', 'By the time she learns what the house really wants,'],
      steps: ['Sentence 1: Protagonist + normal desire + the tempting doorway.', 'Sentence 2: One vivid, unsettling rule or sensory detail of the setting.', 'Sentence 3: The inciting crack that turns comfort into a trap.', 'Final line: The impossible dilemma—NEVER spoil the ending!'],
      example: { text: 'When grief-stricken archivist Clara Hale accepts a winter residency at Blackwater Sanatorium, the work looks simple: catalogue fifty years of spotless patient ledgers before demolition. The caretaker is warm. The halls smell of lemon polish. Only one rule governs the east wing: never open a folder stamped STILL IN RESIDENCE. Then Clara finds a fresh intake sheet bearing her own handwriting—dated three days from now. As winter storms flood the causeway, Clara must uncover what the house is preserving before her name joins the quiet ledger.', note: 'Establishes character, lure, concrete uncanny rule, personal hook, and ticking clock—while keeping the ending safely secret.' },
      howTo: 'Unlike a synopsis, a jacket blurb is a trapdoor: establish voice, concrete rule, and rising stakes, then drop the reader right at the edge of Act 2.',
      aiTask: 'Write a compelling 120-word back-cover jacket blurb (without spoiling the ending) for this story.'
    }
  ];
  AOF.scaffold = (id) => AOF.SCAFFOLDS.find((s) => s.id === id) || null;
})(typeof window !== 'undefined' ? window : globalThis);
