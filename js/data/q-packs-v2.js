/* Phase 2 Subgenre Deep-Dive Question Banks: Institutional, Identity, and Philosophical Horror.
   Fills the exact subgenre bank gaps found in v0.7.0-b7; validated by Q.validateBanks(). */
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
    }
  ]);

  Q.addBank('philosophical', 'Philosophical horror', [
    {
      id: 'PH-001', category: 'stakes', mode: 'single', priority: 25,
      when: { any: ['genre:philosophical'] },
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
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
