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
    }
  ];
  AOF.scaffold = (id) => AOF.SCAFFOLDS.find((s) => s.id === id) || null;
})(typeof window !== 'undefined' ? window : globalThis);
