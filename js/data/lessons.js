/* Lessons: short, original pieces of guided literary instruction. Ritual & Reliquary.
   Each lesson explains a technique, why it tends to work, shows a weaker and a stronger original
   demonstration, gives alternatives and pitfalls, and ends with an exercise. These are principles
   to try, not rules: every lesson names when you might break it. */
(function (root) {
  'use strict';
  const AOF = root.AOF;
  AOF.LESSON_THEMES = [
    ['fear', 'Fear and pacing'], ['place', 'Atmosphere and the senses'], ['info', 'Information and revelation'],
    ['people', 'Character and morality'], ['shape', 'Openings, endings and structure'], ['language', 'Language and voice']
  ];
  AOF.LESSONS = [
    {
      id: 'L-01', theme: 'fear', title: 'Dread is a promise; shock is a payment',
      principle: 'Dread comes from what the reader expects and cannot stop. Shock comes from what they did not expect. Most horror needs far more dread than shock.',
      why: 'Readers fill a long wait with their own worst guesses, and those guesses are tailored to them in a way your description cannot be. A shock releases the tension it lands on, so every shock spends dread you built. Spend it when the story needs a turn.',
      demo: { weak: 'Suddenly a hand grabbed her shoulder and she screamed.',
        strong: 'The weighing was on Thursday. On Monday they took in her habit at the waist. On Tuesday they let it out again, and nobody would say why.',
        note: 'The second version tells the reader what is coming (Thursday) and gives two small facts that make it worse without explaining them. The fear grows across days instead of lasting one sentence.' },
      alternatives: ['Shock first, then dread: a sudden event whose meaning unfolds slowly.', 'Dread that never pays: the expected thing never arrives, which can be worse.', 'A false shock that relieves tension right before the real turn.'],
      pitfalls: ['Repeating the same kind of scare until the reader adapts.', 'Announcing dread ("a terrible feeling came over her") instead of giving the reader reasons to feel it.'],
      tryIt: 'Write five short lines, each set on a different day before one event the character dreads. Let each line add one concrete detail. Do not show the event.',
      categories: ['emotion', 'climax', 'stakes'], scaffolds: ['foreshadowing', 'discovery'], terms: ['dread', 'suspense', 'foreshadowing']
    },
    {
      id: 'L-02', theme: 'fear', title: 'Show fear through what people do',
      principle: 'Fear is most convincing when the reader infers it from behaviour, choices and the body, rather than from the word "afraid".',
      why: 'Naming an emotion asks the reader to accept it; showing its effects lets them feel it. People also hide fear, so a character who acts normally while doing one strange thing can be more frightening than one who trembles.',
      demo: { weak: 'Ilse was terrified of the abbess.',
        strong: 'Ilse learned the abbess’s step on every stair in the house, and when she heard it she began, without deciding to, to eat.',
        note: 'The stronger line shows fear as a learned skill and an automatic action. It also hints at what the abbess wants, which a label could not do.' },
      alternatives: ['Name the emotion once, plainly, at the peak, after many scenes of showing it.', 'Use a character who misreads their own fear, so the reader sees what they cannot.'],
      pitfalls: ['Defaulting to the same body signals (racing heart, cold sweat) in every scene.', 'Presenting a physical reaction as universal. People respond to fear in different ways.'],
      tryIt: 'Pick a character and one fear. Write a paragraph where they are afraid without any emotion word. Give them one ordinary task to do while it happens.',
      categories: ['emotion', 'protagonist', 'vulnerability'], scaffolds: ['character-intro', 'monologue'], terms: ['flinch', 'apprehension', 'skittish']
    },
    {
      id: 'L-03', theme: 'fear', title: 'Escalation needs steps the reader can count',
      principle: 'A story frightens more as it goes when each step is a little worse than the last, and when the reader can see the steps.',
      why: 'Readers sense a pattern quickly. Once they see the shape (first the hair, then the nails, then the teeth) they start to predict the next step, and their prediction is the dread. A jump with no steps feels arbitrary rather than inevitable.',
      demo: { weak: 'Over the year her body changed completely.',
        strong: 'In Advent they cut her hair. At Candlemas they took her name. At Easter they asked for her hands, and she was surprised to find she had been expecting it.',
        note: 'Three dated steps with a clear direction. The last clause shows the character has learned the pattern too, which pulls the reader in.' },
      alternatives: ['Break the pattern once, deliberately, to show that something new has entered the story.', 'Escalate on two tracks at once (the body and the community) at different speeds.'],
      pitfalls: ['Escalating only in gore, which numbs.', 'Steps so small that nothing seems to change.'],
      tryIt: 'List five stages of one change, from barely noticeable to unbearable. Cut the most dramatic one and see whether the list is stronger.',
      categories: ['emotion', 'manifestation', 'climax'], scaffolds: ['transformation'], terms: ['dread', 'unfurl']
    },
    {
      id: 'L-04', theme: 'place', title: 'Atmosphere is evidence, not adjectives',
      principle: 'A place feels wrong when you give the reader specific facts about it and let them draw the conclusion. Words like creepy, eerie and ominous do the conclusion for them.',
      why: 'An adjective tells the reader what to feel; a detail gives them a reason. Details also do double duty, carrying history (who used this place and how) and foreshadowing (what it is for).',
      demo: { weak: 'The infirmary was creepy and ominous.',
        strong: 'The infirmary had eight beds and sixteen restraints, and the restraints were newer than the beds.',
        note: 'No emotional word at all. Two numbers and one comparison raise a question the reader will carry into the next scene.' },
      alternatives: ['One emotional word can work if it comes from a character’s voice and tells us about them.', 'Describe what is missing: the clean rectangle where a picture used to hang.'],
      pitfalls: ['Long inventories that bury the one detail that matters.', 'Darkness, cobwebs and creaks with nothing specific to this place.'],
      tryIt: 'Describe a room in four sentences without the words creepy, scary, eerie, unsettling or ominous. Include one object that is newer, older or cleaner than everything else.',
      categories: ['setting', 'period', 'social'], scaffolds: ['setting', 'object'], terms: ['eerie', 'threshold', 'alcove']
    },
    {
      id: 'L-05', theme: 'place', title: 'Use the quieter senses',
      principle: 'Sight dominates most description. Smell, touch, temperature and sound often reach the reader more directly and feel more intimate.',
      why: 'Readers have strong memories tied to smell and touch, and these senses cannot be shut off the way eyes can be closed. A smell or a texture also suggests contact, which is the beginning of contamination.',
      demo: { weak: 'The chapel was dark and full of candles.',
        strong: 'The chapel smelled of tallow and something sweeter under it, and the pew was tacky under her palm, as if it had been varnished that morning.',
        note: 'Two senses, both close to the body. The "something sweeter" leaves a gap the reader fills.' },
      alternatives: ['A synaesthetic mix (a sound described as a texture) for dream logic.', 'Withdrawing a sense: a room where sound does not echo.'],
      pitfalls: ['Listing all five senses mechanically in every scene.', 'Smells that are only "foul" or "musty" with no source.'],
      tryIt: 'Rewrite a description you have already written using no visual details at all.',
      categories: ['setting', 'manifestation'], scaffolds: ['sensory', 'setting'], terms: ['acrid', 'cloying', 'tacky', 'susurrus']
    },
    {
      id: 'L-06', theme: 'place', title: 'The uncanny: the familiar made slightly wrong',
      principle: 'Something entirely alien can be fascinating; something almost familiar is unsettling. The smaller the change, the harder it is to dismiss.',
      why: 'We recognise faces, rooms and routines automatically. When one small detail breaks that recognition, the reader cannot settle on whether the thing is safe or not, and that uncertainty is the feeling. Freud’s 1919 essay "The Uncanny" is the classic discussion if you want to read further.',
      demo: { weak: 'A monster stood in the kitchen.',
        strong: 'Sister Maren was in the kitchen, as she was every morning, and she said good morning as she did every morning, except that she said it to the stove.',
        note: 'Everything is ordinary except one choice. The reader has to decide what it means.' },
      alternatives: ['Repetition: the same sentence, gesture or object appearing once too often.', 'Doubling: two of something that should be one.'],
      pitfalls: ['Explaining the wrongness straight away, which turns it into information.', 'Making several things wrong at once, which reads as simple strangeness.'],
      tryIt: 'Describe someone’s daily routine in five sentences. Change one small detail in the fourth sentence and do not comment on it.',
      categories: ['abnormality', 'manifestation', 'relationships'], scaffolds: ['object', 'discovery'], terms: ['uncanny', 'doppelgänger', 'mimicry', 'estrangement']
    },
    {
      id: 'L-07', theme: 'info', title: 'Decide what the reader knows that the character does not',
      principle: 'In every scene, decide who knows more: the reader, the character, or neither. Each choice produces a different kind of fear.',
      why: 'When the reader knows more (dramatic irony), they watch the character walk toward danger, which creates tension. When the character knows more, the reader senses a secret, which creates suspicion. When neither knows, they discover together, which creates surprise.',
      demo: { weak: 'Ilse did not know the bread was drugged. She ate it.',
        strong: 'Earlier the reader saw the cook stir a spoonful from a brown bottle into the dough. Now: Ilse took the heel of the loaf because it was the part nobody else wanted, and felt pleased to be useful.',
        note: 'The reader’s knowledge was planted in an earlier scene, so this one only needs Ilse’s innocent choice. Her pleasure makes it worse.' },
      alternatives: ['Shift who knows more partway through the book, so the reader feels the floor move.', 'Let the reader know a fact without knowing its meaning.'],
      pitfalls: ['Telling the reader a secret and then repeating it in every scene.', 'Characters who fail to notice what any person would notice, just to keep irony going.'],
      tryIt: 'Take one secret in your story. Write two versions of the same scene: one where the reader knows it and one where they do not. Note which is more frightening and why.',
      categories: ['revelation', 'secrets', 'stakes'], scaffolds: ['revelation', 'discovery'], terms: ['dramatic irony', 'suspense', 'red herring']
    },
    {
      id: 'L-08', theme: 'info', title: 'Foreshadowing that reads as ordinary detail',
      principle: 'Good foreshadowing is invisible the first time and inevitable the second. Hide the clue inside something the scene needs for another reason.',
      why: 'If a clue looks like a clue, readers guess the ending and the reveal loses its force. If it looks like texture (a costume detail, a joke, a household rule), the reveal makes the reader reread their own memory, which is a pleasure of its own.',
      demo: { weak: 'She had a strange feeling that the measuring tape would be important later.',
        strong: 'They measured her for a habit two sizes too large, and told her she would grow into it.',
        note: 'The line works as a kind joke about a new novice. Only later does "grow into it" become literal.' },
      alternatives: ['Plant the clue in dialogue as a figure of speech that later comes true.', 'Foreshadow with a rule that is mentioned once and then broken.'],
      pitfalls: ['Lingering on the clue, which signals its importance.', 'Planting clues that are never paid off.'],
      tryIt: 'Write the last scene of your story in one sentence. Then write three ordinary details that could appear in chapter one and quietly point to it.',
      categories: ['revelation', 'symbolism'], scaffolds: ['foreshadowing', 'opening-paragraph'], terms: ['foreshadowing', 'red herring']
    },
    {
      id: 'L-09', theme: 'info', title: 'Show less of the threat, for longer',
      principle: 'A threat partly seen leaves the reader to imagine the rest, and readers imagine well. Full description often makes a threat smaller.',
      why: 'Once something is described completely, it has limits. Glimpses, effects and evidence (what the thing left behind, how others react) keep it limitless. When you do show it, show the one detail the reader did not predict.',
      demo: { weak: 'The creature was eight feet tall with grey skin, black eyes and long claws.',
        strong: 'Whatever had slept in the hay had been heavy enough to press it flat, and had slept curled, like a child.',
        note: 'Evidence instead of a portrait. The tender detail at the end is more disturbing than claws.' },
      alternatives: ['Show the threat clearly early, then make the horror about what it means, not what it looks like.', 'Describe it through a character who refuses to look.'],
      pitfalls: ['Teasing forever with no payoff.', 'Coyness that reads as the writer avoiding a hard scene.'],
      tryIt: 'Describe something frightening only through what it left behind: marks, smells, damage, people’s behaviour.',
      categories: ['manifestation', 'source', 'abnormality'], scaffolds: ['discovery', 'object'], terms: ['glimpse', 'lurk', 'synecdoche']
    },
    {
      id: 'L-10', theme: 'people', title: 'Transformation scenes: anchor the strange in the ordinary',
      principle: 'A bodily change is most disturbing when the character’s attention stays partly on ordinary things: chores, politeness, small vanities.',
      why: 'If the character only screams, the reader watches from outside. If they worry about staining the sheets while it happens, the reader is inside a real person, and the change becomes something that could happen to them.',
      demo: { weak: 'Her skin peeled away in horrible strips as she screamed in agony.',
        strong: 'Her skin came away from her palms in thin sheets, and her first thought was for the linen, which was not hers to ruin.',
        note: 'The character’s small worry keeps her human and makes the reader feel the scale of the change by contrast.' },
      alternatives: ['A transformation the character welcomes, which turns the horror toward the reader’s judgment.', 'A change described entirely by a witness.'],
      pitfalls: ['Medical vocabulary used for shock value without accuracy.', 'Making disability or illness itself the horror. Keep the horror in the loss of control, consent or identity.'],
      tryIt: 'Write a short transformation in which the character is also trying to finish an everyday task.',
      categories: ['abnormality', 'manifestation', 'vulnerability'], scaffolds: ['transformation'], terms: ['slough', 'knit', 'cartilage']
    },
    {
      id: 'L-11', theme: 'people', title: 'Ordinary people doing harm',
      principle: 'Some of the most frightening figures in horror are polite, reasonable people who believe they are doing right.',
      why: 'Readers recognise rules, kindness and duty from their own lives. When those familiar things are used to harm someone, the reader cannot dismiss the villain as a monster, and has to wonder what they themselves would go along with.',
      demo: { weak: 'The evil nuns cackled as they planned their wicked ritual.',
        strong: '"We only want you well," said the infirmarian, and wrote down the number, and underlined it, and was kind about it for the rest of the day.',
        note: 'Care, bureaucracy and harm in the same gesture. Nobody in the scene thinks of themselves as cruel.' },
      alternatives: ['Give one complicit character a doubt they suppress, and show the cost of suppressing it.', 'Let the protagonist become complicit too.'],
      pitfalls: ['Making every member of a community identical in belief.', 'Treating a real faith or culture as sinister in itself. Invent the doctrine, or write believers as varied people.'],
      tryIt: 'Write a short exchange in which someone does something harmful to another person while being sincerely kind to them.',
      categories: ['morals', 'conflict', 'relationships', 'belief'], scaffolds: ['dialogue'], terms: ['qualm', 'misgiving', 'penance']
    },
    {
      id: 'L-12', theme: 'people', title: 'Subtext: what dialogue does not say',
      principle: 'In tense scenes, people rarely say what they mean. The fear lives in the gap between the words and what the reader understands.',
      why: 'When characters state their feelings directly, the reader has nothing to do. When they talk about the weather while one of them is hiding a knife, the reader works, and working readers are engaged readers.',
      demo: { weak: '"I am afraid they will hurt me," Ilse said. "I know," said Agathe. "They hurt me too."',
        strong: '"Do you still have the blue thread?" Agathe asked. "I gave it back," said Ilse. Agathe nodded, and did not ask again, and that night she slept with her shoes on.',
        note: 'The reader does not know what the thread means, but knows it matters and that Agathe has just learned something bad.' },
      alternatives: ['Let one character speak plainly while the other refuses to, to make the plain speaker vulnerable.', 'Use silence: a question that is not answered.'],
      pitfalls: ['Subtext so hidden that the reader cannot find any meaning.', 'Characters explaining things both already know.'],
      tryIt: 'Write a six-line conversation about an object. Underneath, the two speakers are negotiating something neither names.',
      categories: ['relationships', 'secrets', 'conflict'], scaffolds: ['dialogue'], terms: ['hush', 'ellipsis']
    },
    {
      id: 'L-13', theme: 'people', title: 'Designing a ritual with a hidden purpose',
      principle: 'A ritual is frightening when its stated purpose and its real purpose differ, and when the participants believe the stated one.',
      why: 'Rituals have rules, objects, timing and roles, which give you concrete material to describe. A gap between what a ritual claims to do and what it does creates a mystery, a revelation and a moral question at once.',
      demo: { weak: 'They performed a dark ritual to summon a demon.',
        strong: 'The Feast of Open Hands was for giving thanks, everyone agreed. It was only odd that the novices were the ones fed, and that afterwards they were weighed.',
        note: 'The ritual’s public meaning is gratitude; two details point at another meaning. The reader becomes an investigator.' },
      alternatives: ['A ritual that genuinely does what it claims, and the horror is that it works.', 'A ritual whose original purpose everyone has forgotten.'],
      pitfalls: ['Borrowing sacred practices of a living tradition and making them evil. Invent, or treat real practice respectfully.', 'Rituals with no rules, which feel like set dressing.'],
      tryIt: 'Design a ritual in five lines: its name, its stated purpose, what is done, who does it, and one detail that does not fit the stated purpose.',
      categories: ['belief', 'culture', 'symbolism', 'source', 'abnormality'], scaffolds: ['object', 'revelation'], terms: ['consecrate', 'anoint', 'vigil', 'chrism']
    },
    {
      id: 'L-14', theme: 'shape', title: 'Openings: start inside the ordinary, with one crack',
      principle: 'An opening earns attention by showing a normal world with one detail that does not belong.',
      why: 'The reader needs a baseline to feel a disturbance against. Opening on spectacle leaves nowhere to go; opening on routine with one crack creates a question in the first lines and a reason to keep reading.',
      demo: { weak: 'It was a dark and stormy night at the convent, and terrible things were about to happen.',
        strong: 'At the Convent of Open Hands the bread was baked at three, the bell was rung at four, and the novices were weighed at six, as they had been every morning for a hundred years.',
        note: 'A calm list of routine with one item that should not be routine. The final clause makes it older and worse.' },
      alternatives: ['Open with a voice: a narrator whose way of speaking is itself the crack.', 'Open after the event, with its aftermath.'],
      pitfalls: ['Opening with weather or a dream that wakes into the real story.', 'Telling the reader that terrible things will happen.'],
      tryIt: 'Write three openings for the same story: one with routine and a crack, one with a voice, one with aftermath. Keep the one you would most want to read past.',
      categories: ['setting', 'subgenre'], scaffolds: ['opening-line', 'opening-paragraph'], terms: ['threshold']
    },
    {
      id: 'L-15', theme: 'shape', title: 'Endings: choose what the reader takes home',
      principle: 'A horror ending decides what lingers: an image, a question, a cost or a change. Choose deliberately whether to resolve, leave open, or turn.',
      why: 'Readers carry the last page further than any other. A fully resolved ending gives relief; an ambiguous one keeps the story running in the reader’s head; an ironic or cyclical one shows that the horror continues beyond the book.',
      demo: { weak: 'And then she woke up, and it had all been a dream.',
        strong: 'In the spring a new postulant arrived, and Ilse, who now kept the scales, found she knew exactly what to say to her.',
        note: 'A cyclical ending. The protagonist survives by becoming part of the system, and the reader understands the cost without being told.' },
      alternatives: ['A quiet, unresolved ending that withholds one fact.', 'A tragic ending in which the protagonist wins and loses at once.'],
      pitfalls: ['Explaining everything in the last chapter.', 'An ambiguous ending that is really an unfinished one. Ambiguity needs two readings that both make sense.'],
      tryIt: 'Write your final sentence three ways: resolved, ambiguous and cyclical. Read each aloud and note what it leaves behind.',
      categories: ['ending', 'aftermath', 'climax'], scaffolds: ['ending-paragraph', 'final-sentence'], terms: ['revenant']
    },
    {
      id: 'L-16', theme: 'language', title: 'Unreliable narrators the reader can catch',
      principle: 'An unreliable narrator works when the reader can see the gap between what is said and what is shown.',
      why: 'The pleasure is detection: the reader notices a contradiction the narrator does not. If there are no contradictions to notice, the narrator simply seems confused. Plant facts that the narrator reports but misreads.',
      demo: { weak: 'I may not be telling the truth, but I was never hungry at the convent.',
        strong: 'I was never hungry at the convent. I remember the bread very well: the crust, the weight of the heel in my hand, how I would hide the crumbs in my sleeve for later.',
        note: 'The narrator denies hunger, then describes hoarding food in loving detail. The reader catches the truth without being told.' },
      alternatives: ['A narrator who is honest but missing information.', 'A narrator who becomes unreliable partway through.'],
      pitfalls: ['Making mental illness the automatic explanation for unreliability. Self-deception, loyalty, shame and fear are just as strong.', 'A twist that reveals the narrator lied, with no clues planted.'],
      tryIt: 'Write a paragraph in which a narrator claims one thing and the details prove the opposite.',
      categories: ['vulnerability', 'history', 'contradiction', 'protagonist'], scaffolds: ['monologue'], terms: ['unreliable narrator', 'free indirect discourse']
    },
    {
      id: 'L-17', theme: 'language', title: 'Objects that carry feeling',
      principle: 'An object can hold an emotion the character cannot speak. Choose objects that belong to the story’s world and can change over time.',
      why: 'Objects give the reader something concrete to look at while the emotion arrives indirectly. They can also return later, changed, and carry everything that happened in between. T. S. Eliot’s term for this kind of device is the "objective correlative".',
      demo: { weak: 'She was overwhelmed with grief for her dead friend.',
        strong: 'Agathe’s darning egg was still in the basket, still warm from the window, and Ilse could not bring herself to move it, so she darned around it.',
        note: 'Grief shown through a small household object and a practical choice. The warmth makes the absence sharper.' },
      alternatives: ['Let the object change: the egg is later found cracked, or gone.', 'An object that means different things to different characters.'],
      pitfalls: ['Symbols that are explained as soon as they appear.', 'Objects chosen for being spooky rather than meaningful.'],
      tryIt: 'Choose one object from your story. Write it in three scenes: when it is first seen, when its meaning shifts, and at the end.',
      categories: ['symbolism', 'emotion', 'relationships'], scaffolds: ['object'], terms: ['objective correlative', 'reliquary', 'ex-voto']
    },
    {
      id: 'L-18', theme: 'language', title: 'Precise verbs carry the horror',
      principle: 'A precise verb can do the work of an adjective and an adverb together, and keeps the sentence moving.',
      why: 'Horror depends on motion and change: things seeping, twitching, congealing. Generic verbs (go, look, move) plus adverbs slow the sentence and blur the image. A precise verb is both faster and stranger.',
      demo: { weak: 'The liquid moved slowly out from under the door.',
        strong: 'Something seeped from under the door and stopped, as if it had reached the end of its leash.',
        note: '"Seeped" gives speed, texture and direction in one word. The comparison gives the liquid intention.' },
      alternatives: ['A deliberately plain verb in a key moment, for starkness.', 'A domestic verb for a horrific act, to create contrast (she knitted, they folded).'],
      pitfalls: ['Thesaurus verbs that draw attention to themselves.', 'Every verb straining for effect, which tires the reader.'],
      tryIt: 'Take a paragraph you have written and circle every verb. Replace three generic ones with precise ones from the Verbs of Horror library.',
      categories: ['manifestation', 'emotion'], scaffolds: ['sensory', 'transformation'], terms: ['seep', 'ooze', 'twitch', 'congeal', 'loom']
    },

    // ==================== Wave 1 Expansion (+12 -> 30 Lessons) ====================
    {
      id: 'L-19', theme: 'people', title: 'The hospitality trap: warmth as a cage',
      principle: 'In folk, gothic, and domestic horror, overwhelming kindness often traps a protagonist faster than chains ever could.',
      why: 'Readers expect villains to snarl. When a host pours hot tea, fixes a flat tire, and genuinely worries over the protagonist’s coat while quietly taking their keys, ordinary social etiquette stops the character from screaming—and makes escaping feel painfully rude.',
      demo: { weak: 'The villagers glared angrily at her and locked the gate.',
        strong: 'They carried her suitcase upstairs before she could protest, laid a hot-water bottle between the sheets, and insisted the bridge road was far too washed out for driving before Friday.',
        note: 'Zero hostility, total captivity. Politeness strips the protagonist of an obvious excuse to bolt.' },
      alternatives: ['Let one villager slip and drop the smile for half a second when they think nobody is watching.', 'Make the protagonist actually need the warmth—so leaving hurts emotionally as well as physically.'],
      pitfalls: ['Making the hospitality cartoonishly creepy from line one so no sane character would stay.', 'Forgetting to show the small moment where kindness turns into subtle restriction.'],
      tryIt: 'Write a 150-word welcome scene where a host prevents a guest from leaving without ever raising their voice or issuing a direct refusal.',
      categories: ['social', 'culture', 'relationships'], scaffolds: ['power-shift', 'dialogue'], terms: ['coax', 'soothe', 'hovering', 'appeasement']
    },
    {
      id: 'L-20', theme: 'language', title: 'Clinical detachment & institutional euphemism',
      principle: 'When a system describes atrocity in calm, hygienic, or administrative language, the reader’s conscience does twice the work.',
      why: 'Melodramatic prose tells the reader how terrible something is; bureaucratic or medical language hides the terror behind polite words ("compliance," "resolution," "transfer")—forcing the reader to translate the euphemism into flesh and blood.',
      demo: { weak: 'The evil doctors tortured the helpless test subjects in the dark lab.',
        strong: 'Under bright fluorescent tubes, the intake clerk thanked Subject 14 for her continued patience, logged a two-pound variance, and ticked the box marked READY FOR TRANSFER.',
        note: 'Sterile nouns and polite verbs create moral nausea far sharper than overt villainy.' },
      alternatives: ['Let one clerk slip into plain human language for a single word—then quickly correct themselves back into jargon.', 'Use found documents (shift logs, memos, inspection forms) as chapter openers.'],
      pitfalls: ['Becoming so dry and abstract that the reader feels nothing at all—always drop one small warm bodily detail against the cold prose.', 'Inventing vague sci-fi jargon instead of plausible everyday institutional wording.'],
      tryIt: 'Write a 4-item shift handover memo where items 1, 2, and 4 are totally mundane and item 3 conceals something horrifying in calm clinical phrasing.',
      categories: ['social', 'occupation', 'culture'], scaffolds: ['epigraph', 'clinical-exam'], terms: ['euphemism', 'antiseptic', 'fluorescent', 'over-compliance']
    },
    {
      id: 'L-21', theme: 'place', title: 'Spatial claustrophobia & shrinking exits',
      principle: 'Dread climbs sharply when the reader can physically map the room—and watch exits lock, narrow, or fail one by one.',
      why: 'Fear thrives on concrete geography. If the reader knows there are only two doors and a painted-shut window, every step the threat takes down the corridor automatically tightens the vise.',
      demo: { weak: 'She felt trapped in the scary basement with nowhere to run.',
        strong: 'The bulkhead latch lifted cleanly, yet the heavy timber stayed pinned from outside. Behind her, the stairwell bulb clicked off, leaving only the narrow gap behind the furnace.',
        note: 'Gives the reader real mechanics (latch works, wood weighted outside, light gone) so suffocation feels physical.' },
      alternatives: ['Use impossible space—a hallway that stretches or loops—so even an unlocked door fails to free them.', 'Create social claustrophobia: a bright crowded room where stepping outside is unthinkable.'],
      pitfalls: ['Vague "white room" geography where the reader has no idea where doors or windows are until the climax.', 'Making exits fail by magical convenience rather than established physical flaws (swollen wood, painted sashes, lost keys).'],
      tryIt: 'Sketch three connected rooms and write a scene where the protagonist tries two logical exits, both fail mechanically, and they must move deeper inside.',
      categories: ['setting', 'conflict', 'climax'], scaffolds: ['claustrophobic-exit', 'threshold-crossing'], terms: ['claustrophobia', 'corridor', 'crawlspace', 'threshold']
    },
    {
      id: 'L-22', theme: 'language', title: 'Dialogue subtext & polite evasion',
      principle: 'In tense horror conversations, characters almost never answer the real question directly—they deflect, smooth over, and betray themselves with their hands.',
      why: 'Direct Q&A dumps information and drains suspense. When a question goes unanswered—or gets answered with a sudden offer of tea—the reader hears the unspoken threat screaming underneath.',
      demo: { weak: '“Are you hiding a monster upstairs?” “No, I am definitely not,” he lied nervously.',
        strong: '“Who sleeps in the third bedroom?” He wiped a dry glass slowly with his apron. “You haven’t touched your soup. Let me warm it before it skins over.”',
        note: 'An evasive host + a repetitive physical gesture tells the reader everything without a single lie.' },
      alternatives: ['Let both speakers know the terrible truth and talk exclusively about wallpaper, weather, or dinner.', 'Use a sudden non-sequitur to snap the safety of a normal chat.'],
      pitfalls: ['Making characters so cryptic that the reader loses track of what the scene is actually about.', 'Explaining the subtext afterward ("She knew he was avoiding the question").'],
      tryIt: 'Write an 8-line dialogue where Character A asks about a missing person three times in different ways, and Character B never directly answers once.',
      categories: ['relationships', 'secrets', 'conflict'], scaffolds: ['dialogue', 'power-shift'], terms: ['deflection', 'hedge', 'parry', 'non-sequitur']
    },
    {
      id: 'L-23', theme: 'info', title: 'Unreliable perception without cheating the reader',
      principle: 'An unreliable narrator works in horror only when the reader can spot the small hairline fractures in their account as they go.',
      why: 'A sudden "actually they were crazy the whole time" twist feels like a cheap trick. Letting the reader notice tiny contradictions—dates that slip, witnesses who flinch, locks checked four times—makes the collapse devastating and earned.',
      demo: { weak: 'Suddenly she realized she had imagined the entire haunting.',
        strong: 'Nobody had touched the kitchen knives—I had checked the block at ten, eleven, and midnight. Still, when my sister stopped by at noon, she stood in the doorway staring at my sleeve and asked why I was wearing my winter coat indoors.',
        note: 'The narrator insists everything is fine while accidentally reporting an unmistakable witness reaction.' },
      alternatives: ['Let the narrator be completely sane—and use a polite community to make them doubt their own eyes.', 'Anchor doubt in a single physical document that disagrees with their memory.'],
      pitfalls: ['Withholding basic facts the POV character would obviously know just to engineer a twist.', 'Making the narrator purely deluded with zero real external danger.'],
      tryIt: 'Write a 120-word first-person paragraph where the narrator insists they are calm and safe, while two small physical details quietly prove otherwise.',
      categories: ['vulnerability', 'revelation', 'contradiction'], scaffolds: ['self-deception', 'monologue'], terms: ['unreliable narrator', 'ritual checking', 'afterimage', 'paranoia']
    },
    {
      id: 'L-24', theme: 'fear', title: 'Body horror through function over gore',
      principle: 'Losing an ordinary bodily function—or gaining a polite, painless wrong one—often disturbs readers deeper than fountains of blood.',
      why: 'Gore triggers brief shock and quickly numbs; quiet anatomical wrongness (missing fingerprints, painless healing, a pulse in the wrong wrist) hits the reader’s own body directly and lingers for days.',
      demo: { weak: 'Blood sprayed everywhere as his arm mutated into hideous tentacles.',
        strong: 'The kitchen knife slipped cleanly across her palm. It didn’t hurt, didn’t bleed, and by the time she turned on the tap the pale seam had already knitted smooth—leaving no skin lines at all.',
        note: 'Quiet, intimate, household context makes bodily alienation visceral and unforgettable.' },
      alternatives: ['Give the altered body an unsettling *benefit* (no more pain, better sleep, deeper calm) so fighting it feels complicated.', 'Show someone else noticing the change before the protagonist does.'],
      pitfalls: ['Piling graphic shock adjectives on every sentence until the prose turns numbing.', 'Forgetting how the change alters mundane daily chores (buttoning a shirt, eating, sleeping).'],
      tryIt: 'Describe a small, completely bloodless bodily change noticed during an ordinary morning chore—brushing teeth, tying shoes, or washing hands.',
      categories: ['abnormality', 'manifestation', 'fear'], scaffolds: ['transformation', 'phantom-sensation'], terms: ['pulse', 'suture', 'reflex', 'calcify']
    },
    {
      id: 'L-25', theme: 'shape', title: 'False safety & the rhythm of dread',
      principle: 'Unrelieved intensity flattens out; horror needs genuine pockets of warmth, daylight, or laughter so the next drop hurts.',
      why: 'A nervous system held at maximum alarm for fifty pages goes numb. Letting characters share coffee in morning sun—making the reader genuinely hope they escaped—re-arms the tension completely.',
      demo: { weak: 'The terrifying night dragged on and things only got scarier and darker.',
        strong: 'Morning filled the kitchen with butter-yellow sun. They laughed over burnt toast, agreeing to drive straight back to the city after breakfast—right up until she reached for the house keys and found the hook polished clean.',
        note: 'Real domestic warmth lowers the reader’s shoulders so the final seven words strike twice as hard.' },
      alternatives: ['Give the protagonist a genuine small victory at the end of Act 1 so they feel competent before the midpoint breaks their plan.', 'Put the scariest moment in bright noon light rather than midnight.'],
      pitfalls: ['Fake safety that telegraphs "but little did they know..."—let the calm breathe honestly first.', 'Making the safe scene drag on with no underlying tether to the story’s stakes.'],
      tryIt: 'Write a 120-word daylight scene full of ordinary relief, then break it in the final ten words with one quiet physical clue.',
      categories: ['emotion', 'stakes', 'revelation'], scaffolds: ['false-safety', 'midpoint-turn'], terms: ['curdled', 'bleached', 'lull', 'grotesque contrast']
    },
    {
      id: 'L-26', theme: 'shape', title: 'The rule of three & broken patterns',
      principle: 'Establish an uncanny detail twice so the reader locks onto the rule, then twist or escalate it sharply on the third beat.',
      why: 'Human brains are pattern machines. Beat one plants curiosity, beat two confirms a terrifying rule, and beat three either escalates into personal danger or breaks the rule completely—proving the threat is adapting.',
      demo: { weak: 'Every day weird things kept happening around the house.',
        strong: 'On Monday the salt line held intact. On Tuesday a single dry heel-print broke the edge. On Wednesday the salt had been swept into a neat pile on her pillow.',
        note: 'Three parallel sentences build a ticking metronome straight into the bedroom.' },
      alternatives: ['Use three witnesses reacting differently to the exact same anomaly.', 'Establish a household safety rule twice, then show it quietly failing on the third night.'],
      pitfalls: ['Repeating four or five similar beats until pacing sags—three is tight and surgical.', 'Making beat two smaller than beat one instead of clearly raising proximity or stakes.'],
      tryIt: 'Pick one recurring motif or sound from your story and write three escalating beats across three consecutive days or scenes.',
      categories: ['manifestation', 'symbolism', 'emotion'], scaffolds: ['rule-of-three', 'foreshadowing'], terms: ['rule of three', 'anaphora', 'synchronicity']
    },
    {
      id: 'L-27', theme: 'info', title: 'Monster economy: rules that can backfire',
      principle: 'A threat with clear, consistent internal rules is far scarier—and more playable—than an omnipotent force that can do anything.',
      why: 'When a threat follows specific logic (it can only enter when invited, it mimics only phrases it has heard, it sleeps in bright glare), the protagonist can try clever countermeasures—and the horror peaks when the threat uses the rule in a way nobody predicted.',
      demo: { weak: 'The entity teleported through the locked door and attacked them instantly.',
        strong: 'It could never cross an uninvited threshold. So it stood calmly in the rain outside the screen door, repeating her mother’s dying cough until her sister reached blindly for the latch.',
        note: 'Obeying the monster’s rule forces intelligence, cruelty, and devastating human choice.' },
      alternatives: ['Keep one hidden clause of the rule secret until the midpoint so a seemingly safe defense fails fairly.', 'Make the rule absurdly mundane (bureaucratic, acoustic, architectural) and treat it with dead seriousness.'],
      pitfalls: ['Explaining every rule via an old diary lecture—let the reader infer rules through tense experiments.', 'Breaking your own established rules at the climax just to manufacture a scare.'],
      tryIt: 'Write down two ironclad things your threat MUST do and two things it CANNOT do—then design one scene where it cleverly exploits a loophole.',
      categories: ['abnormality', 'source', 'conflict'], scaffolds: ['first-glimpse', 'midpoint-turn'], terms: ['threshold', 'mimicry', 'epistemic shift']
    },
    {
      id: 'L-28', theme: 'people', title: 'Complicity: when the protagonist helps the horror',
      principle: 'Horror becomes unforgettable when the protagonist isn’t merely a spotless victim—when fear, love, exhaustion, or ambition tricks them into tightening the trap themselves.',
      why: 'Pure innocence invites sympathy, but complicity invites dread and recognition. The moment a character signs the form, locks a door for someone else, or stays silent to protect a loved one, they can no longer walk away clean.',
      demo: { weak: 'She bravely refused every single bad order from day one.',
        strong: 'She told herself she was only filling in for the sick clerk—just checking names off the intake sheet for one afternoon—and did not look up until the fourth signature felt completely routine.',
        note: 'Shows moral erosion in small, believable, horribly human increments.' },
      alternatives: ['Make the first compromise genuinely compassionate (hiding a terrible truth to spare someone grief).', 'Reveal at the midpoint that an innocent helpful act from chapter one actually armed the threat.'],
      pitfalls: ['Making the protagonist pointlessly cruel so the reader stops caring about them.', 'Letting them off the hook cleanly at the end with zero cost.'],
      tryIt: 'Write a short scene where your protagonist makes one tiny, totally understandable compromise that makes them quietly complicit in the story’s horror.',
      categories: ['morals', 'contradiction', 'stakes'], scaffolds: ['self-deception', 'midpoint-turn'], terms: ['complicity', 'compunction', 'compartmentalizing', 'resignation']
    },
    {
      id: 'L-29', theme: 'language', title: 'Sentence rhythm & panic syntax',
      principle: 'Long, winding sentences build hypnotic dread and claustrophobia; short, bare sentences replicate shock, freeze, and panic.',
      why: 'Readers feel pacing in their breath before their intellect registers it. Stretching clauses slows time down like thick honey; snapping into three-word paratactic fragments makes the heartbeat jump.',
      demo: { weak: 'She heard a noise behind her and turned around very quickly because she was suddenly terrified.',
        strong: 'The hallway smelled of damp wool and lemon polish and the faint sweet warmth of the furnace ticking over beneath the floorboards where nobody had lived since autumn. Then the latch turned. Slow. Brass on brass. From inside the closet.',
        note: 'One long atmospheric breath snaps cleanly into four stark beats right at the turn.' },
      alternatives: ['Use deliberately calm, even, medium-length sentences during extreme violence to create cold clinical numbness.', 'Use a single mid-sentence dash (caesura) right before the fatal noun.'],
      pitfalls: ['Writing an entire chapter in choppy three-word fragments—it loses all contrast and sounds breathless.', 'Overusing exclamation marks instead of letting short rhythm carry the shock.'],
      tryIt: 'Write one 35-word winding sentence setting a calm room, immediately followed by three sentences of six words or fewer that shatter it.',
      categories: ['emotion', 'climax'], scaffolds: ['cold-open', 'wrong-sound'], terms: ['parataxis', 'polysyndeton', 'caesura', 'understatement']
    },
    {
      id: 'L-30', theme: 'shape', title: 'Endings that keep moving after the last page',
      principle: 'The most haunting horror endings don’t slam a lid shut—they leave an image, cycle, or quiet realization echoing in the reader’s head long after closing the book.',
      why: 'A neat explanation kills dread by putting the mystery back into a labeled box. Returning to an opening gesture with one chilling shift—or letting the reader count one missing detail—keeps the story alive in the dark.',
      demo: { weak: 'And so the evil house burned down and she moved away and finally forgot the nightmare.',
        strong: 'Her new apartment was bright, bare, and three hundred miles from the coast. Only when she unpacked her winter coat did she pause, fingers brushing a small braided straw knot tucked neatly inside the lining.',
        note: 'Gives relief first, then drops one quiet tactile echo that refuses to close.' },
      alternatives: ['The mirror ending: the protagonist steps calmly into the exact Act 1 gesture of the person they once feared.', 'The philosophical sting: the monster dies, yet the reader realizes ordinary life still runs on the same bargain.'],
      pitfalls: ['Cheap "hand pops out of the grave" jump-scare endings that contradict the story’s tone.', 'Over-explaining the twist in a three-paragraph epilogue.'],
      tryIt: 'Take the calmest concrete image from your opening scene and rewrite it as your final paragraph with one chilling change.',
      categories: ['ending', 'aftermath', 'symbolism'], scaffolds: ['dread-echo', 'ending-paragraph', 'final-sentence'], terms: ['mirror scene', 'negative space', 'vestige', 'understatement']
    }
  ];
  AOF.lesson = (id) => AOF.LESSONS.find((l) => l.id === id) || null;
  AOF.lessonsFor = (kind, key) => AOF.LESSONS.filter((l) => (kind === 'category' ? l.categories : l.scaffolds).includes(key));
  // Your progress: one record per lesson in the global 'lessonuser' collection (studied mark and practice notes).
  const luid = (lid) => 'lsu-lesson' + String(lid).toLowerCase().replace(/[^a-z0-9]/g, '');
  AOF.lessonUser = (repo, lid) => repo.get('lessonuser', luid(lid)) || null;
  AOF.saveLessonUser = function (repo, lid, patch) {
    if (!AOF.lesson(lid)) throw new Error('Unknown lesson.');
    const cur = AOF.lessonUser(repo, lid);
    const r = cur ? AOF.clone(cur) : { id: luid(lid), type: 'lessonuser', lessonId: lid, studied: false, practice: '' };
    if ('studied' in patch) r.studied = !!patch.studied;
    if ('practice' in patch) r.practice = String(patch.practice || '').slice(0, 20000);
    return repo.save('lessonuser', r);
  };
  AOF.lessonsStudied = (repo) => repo.list('lessonuser').filter((u) => u.studied && AOF.lesson(u.lessonId)).length;
  AOF.validateLessons = function () {
    const p = [], cats = new Set((AOF.Q && AOF.Q.CATEGORIES || []).map((c) => c[0])), kinds = new Set((AOF.SCAFFOLDS || []).map((s) => s.id));
    const themes = new Set(AOF.LESSON_THEMES.map((t) => t[0]));
    AOF.LESSONS.forEach((l) => {
      ['title', 'principle', 'why', 'tryIt'].forEach((k) => { if (!l[k] || l[k].length < 10) p.push(l.id + ': missing ' + k); });
      if (!themes.has(l.theme)) p.push(l.id + ': unknown theme');
      if (!l.demo || !l.demo.weak || !l.demo.strong || !l.demo.note) p.push(l.id + ': demonstration incomplete');
      if (cats.size) l.categories.forEach((c) => { if (!cats.has(c)) p.push(l.id + ': unknown category ' + c); });
      if (kinds.size) l.scaffolds.forEach((k) => { if (!kinds.has(k)) p.push(l.id + ': unknown fragment kind ' + k); });
      if (AOF.LEX) l.terms.forEach((t) => { if (!AOF.LEX.byTerm(t).length) p.push(l.id + ': term not in lexicon ' + t); });
    });
    return p;
  };
})(typeof window !== 'undefined' ? window : globalThis);
