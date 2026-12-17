/* Wave 1 Subgenre Deep-Dive Question Banks (v5.1):
   Medical (10), Folk (10), Gothic (10), Architectural (10), Occult (8),
   Forensic (6), Surrealist (6), Social (6), and Environmental (6) — 72 new questions.
   Every question passes AOF.Q.validateBanks() with zero orphan tags. */
(function (root) {
  'use strict';
  const Q = root.AOF.Q;

  // ==================== MEDICAL HORROR (10) ====================
  Q.addBank('medical', 'Medical horror', [
    {
      id: 'MD-001', category: 'setting', mode: 'single', priority: 25,
      when: { any: ['genre:medical', 'genre:biological', 'frame:medical'] },
      prompt: 'What sensory detail makes this clinical space feel faintly wrong despite looking sterile?',
      why: 'Medical horror lives in the contrast between gleaming hygiene and the stubborn biological reality it tries to contain.',
      opportunities: 'Pair a spotless surface with a smell, sound, or temperature that refuses to wash away.',
      complications: 'Avoid rusty bloodstained hospital clichés; bright, spotless wards are far creepier.',
      options: [
        { id: 'sweet', label: 'A faint sweetish warmth underneath the bleach and alcohol', emits: ['med:sens-sweet'] },
        { id: 'hum', label: 'A low fluorescent or suction hum that stops only when a door seals', emits: ['med:sens-hum'] },
        { id: 'drain', label: 'Spotless stainless drains set directly into the center of a carpeted or tiled floor', emits: ['med:sens-drain'] },
        { id: 'cold', label: 'Refrigerated air that smells faintly of latex, ozone, and old linen', emits: ['med:sens-cold'] }
      ],
      fact: { kind: 'place', subject: 'clinical setting', attribute: 'sterile tell', statement: 'Despite looking clean, the medical setting unsettles through: {v}.' }
    },
    {
      id: 'MD-002', category: 'relationships', mode: 'single', priority: 30,
      when: { any: ['genre:medical', 'genre:biological', 'frame:medical'] },
      prompt: 'How does the doctor or clinician disarm the patient right before crossing a boundary?',
      why: 'Real medical dread stems from power asymmetry: you are unclothed, horizontal, and told that flinching is irrational.',
      opportunities: 'Let the clinician speak with genuine warmth and practiced patience while doing something invasive.',
      complications: 'Never write a cackling mad scientist; bedside manners make violation unbearable.',
      options: [
        { id: 'reassure', label: 'Explaining every step in soothing, unhurried phrases while ignoring the word “stop”', emits: ['med:bed-soothe'] },
        { id: 'jargon', label: 'Wrapping a terrifying procedure in reassuring Latin syllables and routine consent forms', emits: ['med:bed-jargon'] },
        { id: 'shame', label: 'Treating panic as an embarrassing symptom that proves the patient needs more treatment', emits: ['med:bed-shame'] },
        { id: 'praise', label: 'Praising the patient’s “remarkable compliance” and “unusual physiology” like a prize specimen', emits: ['med:bed-praise'] }
      ],
      fact: { kind: 'character', subject: 'the clinician', attribute: 'bedside disarm', statement: 'The clinician disarms resistance by: {v}.' }
    },
    {
      id: 'MD-003', category: 'abnormality', mode: 'single', priority: 35,
      when: { any: ['genre:medical', 'genre:biological'] },
      prompt: 'What is the frightening truth about the treatment, trial, or diagnosis?',
      why: 'Medical horror turns healing upside down: the cure is the trap, or the disease is actually the desired product.',
      opportunities: 'Let early side effects look like promising signs of recovery.',
      complications: 'Ground the logic in one real-sounding physiological detail so it feels plausibly clinical.',
      options: [
        { id: 'harvest', label: 'The treatment isn’t curing the patient—it is cultivating something inside them to harvest', emits: ['med:truth-harvest'] },
        { id: 'redefine', label: 'The patient is healthy; the facility’s “cure” is engineered to produce a compliant anomaly', emits: ['med:truth-redef'] },
        { id: 'sideeffect', label: 'The cure works miraculously—at the hidden cost of slowly replacing what makes them human', emits: ['med:truth-cost'] },
        { id: 'control', label: 'They are not in the treatment group at all—they are the untreated control kept locked in observation', emits: ['med:truth-control'] }
      ],
      fact: { kind: 'mechanism', subject: 'the medical protocol', attribute: 'true purpose', statement: 'The horrifying truth of the protocol is: {v}.' }
    },
    {
      id: 'MD-004', category: 'manifestation', mode: 'single', priority: 40,
      when: { any: ['genre:medical', 'genre:biological'] },
      prompt: 'What first tiny symptom proves the protagonist’s body is no longer obeying normal biology?',
      why: 'Small, quiet physiological glitches (a missing heartbeat, painless numbness, wrong healing) chill deeper than instant explosions of gore.',
      opportunities: 'Have the protagonist notice it during an ordinary morning task—brushing teeth, clipping nails, checking a pulse.',
      complications: 'Keep the first stage painless or subtly pleasant so denial feels reasonable.',
      options: [
        { id: 'pulse', label: 'A pulse that beats in the wrong rhythm—or pauses for ten silent seconds without dizziness', emits: ['med:sym-pulse'] },
        { id: 'heal', label: 'A wound that closes too fast, leaving behind tissue with the wrong texture or color', emits: ['med:sym-heal'] },
        { id: 'numb', label: 'Total absence of pain where agony should be, paired with heightened sensitivity to cold or sound', emits: ['med:sym-numb'] },
        { id: 'secrete', label: 'Unusual fluid, warmth, or faint rhythmic movement just beneath unbroken skin', emits: ['med:sym-under'] }
      ],
      fact: { kind: 'clue', subject: 'first symptom', attribute: 'early anomaly', statement: 'The first clinical anomaly in the body is: {v}.' }
    },
    {
      id: 'MD-005', category: 'secrets', mode: 'single', priority: 45,
      when: { any: ['genre:medical', 'frame:medical'] },
      prompt: 'What does the protagonist glimpse on a chart, scan, or slide that was never meant for their eyes?',
      why: 'A diagnostic image turns the interior of your own body into an alien landscape.',
      opportunities: 'Let the image be mostly technical—only one label or shadow makes their stomach drop.',
      complications: 'Show the protagonist misunderstanding it for two beats before comprehension lands.',
      options: [
        { id: 'scan', label: 'An X-ray or MRI showing an extra structure curled neatly around an internal organ', emits: ['med:chart-scan'] },
        { id: 'notes', label: 'Margin notes referring to them in the past tense—or as “vessel” rather than by name', emits: ['med:chart-notes'] },
        { id: 'cohort', label: 'A cohort spreadsheet showing twelve prior subjects with identical dates of “resolution”', emits: ['med:chart-cohort'] },
        { id: 'dosage', label: 'A medication chart proving they were never given the drug they consented to take', emits: ['med:chart-dose'] }
      ],
      fact: { kind: 'clue', subject: 'medical chart', attribute: 'forbidden glimpse', statement: 'The protagonist uncovers the truth by glimpsing: {v}.' }
    },
    {
      id: 'MD-006', category: 'vulnerability', mode: 'single', priority: 50,
      when: { any: ['genre:medical', 'frame:medical'] },
      prompt: 'Why can’t the protagonist simply walk out of the clinic or refuse care?',
      why: 'Medical entrapment works best when fear of death, legal holds, or physical weakness locks the door from the inside.',
      opportunities: 'Combine physical dependence (withdrawal, IV line, stitches) with polite institutional authority.',
      complications: 'Make sure the protagonist tries at least one reasonable exit before realizing the trap.',
      options: [
        { id: 'dependent', label: 'Stopping the regimen abruptly causes terrifying physiological collapse', emits: ['med:trap-dep'] },
        { id: 'hold', label: 'A signed admission waiver placed them under an involuntary observation hold', emits: ['med:trap-hold'] },
        { id: 'desperate', label: 'The condition they came in to cure will kill them outside—and no other clinic will touch it', emits: ['med:trap-cure'] },
        { id: 'beloved', label: 'A child, parent, or partner is still under sedation in the adjoining ward', emits: ['med:trap-kin'] }
      ],
      fact: { kind: 'conflict', subject: 'medical entrapment', attribute: 'why they stay', statement: 'The protagonist cannot simply walk out because: {v}.' }
    },
    {
      id: 'MD-007', category: 'symbolism', mode: 'single', priority: 55,
      when: { any: ['genre:medical', 'genre:biological'] },
      prompt: 'Which ordinary clinical object becomes an emblem of dread in this story?',
      why: 'A single recurring tool—clamped, clicked, measured, or taped—anchors abstract fear in physical sound and touch.',
      opportunities: 'Introduce it harmlessly in scene one before revealing its true role later.',
      complications: 'Choose something mundane that everyone has felt on their own skin.',
      options: [
        { id: 'band', label: 'A plastic wrist band that tightens or leaves a faint indented mark even after removal', emits: ['med:obj-band'] },
        { id: 'clipboard', label: 'A metal chart clipboard whose quiet click precedes every room inspection', emits: ['med:obj-clip'] },
        { id: 'jar', label: 'A numbered glass specimen vial kept warm instead of refrigerated', emits: ['med:obj-vial'] },
        { id: 'tray', label: 'A covered stainless instrument tray wheeled down the hall at the same hour every night', emits: ['med:obj-tray'] }
      ],
      fact: { kind: 'symbol', subject: 'clinical emblem', attribute: 'dread object', statement: 'The recurring clinical emblem of dread is: {v}.' }
    },
    {
      id: 'MD-008', category: 'morals', mode: 'single', priority: 60,
      when: { any: ['genre:medical', 'genre:biological'] },
      prompt: 'What ethical line did the medical team cross “for the greater good”?',
      why: 'Medical horror echoes real history whenever progress, efficiency, or miracle cures are valued above a single consenting life.',
      opportunities: 'Make the promised breakthrough genuinely tempting—curing grief, dementia, terminal pain, or mortality.',
      complications: 'Let at least one nurse or junior doctor show quiet unease without becoming an easy rescuer.',
      options: [
        { id: 'consent', label: 'Bypassing informed consent because “no one afraid of death chooses rationally”', emits: ['med:eth-consent'] },
        { id: 'donor', label: 'Treating marginalized or forgotten patients as renewable biological material', emits: ['med:eth-donor'] },
        { id: 'awake', label: 'Using paralytics that silence movement while leaving awareness fully intact', emits: ['med:eth-awake'] },
        { id: 'contagion', label: 'Concealing an outbreak inside the ward to protect funding and publication priority', emits: ['med:eth-hush'] }
      ],
      fact: { kind: 'theme', subject: 'medical ethics', attribute: 'crossed line', statement: 'The medical team justified crossing the line of: {v}.' }
    },
    {
      id: 'MD-009', category: 'climax', mode: 'single', priority: 65,
      when: { any: ['genre:medical', 'genre:biological'] },
      prompt: 'What physical crisis forces the climax inside the clinical space?',
      why: 'Medical horror peaks when the body itself becomes the battlefield—either during an interrupted procedure or a failed containment.',
      opportunities: 'Use sensory precision (bright surgical lamp, cold table, beep slowing down) instead of chaotic action.',
      complications: 'Keep the protagonist’s agency alive even if their mobility is compromised.',
      options: [
        { id: 'table', label: 'Waking up mid-procedure under bright overhead lamps while the team still thinks they are under', emits: ['med:clx-awake'] },
        { id: 'selfop', label: 'Having to remove, sever, or purge something from their own body before it finishes binding', emits: ['med:clx-self'] },
        { id: 'quarantine', label: 'A ward-wide lockdown sealing the healthy and the altered inside the same fluorescent corridor', emits: ['med:clx-lock'] },
        { id: 'switch', label: 'Turning the clinician’s own protocol or diagnostic room against the person running the trial', emits: ['med:clx-turn'] }
      ],
      fact: { kind: 'climax', subject: 'clinical crisis', attribute: 'peak confrontation', statement: 'The medical horror climaxes through: {v}.' }
    },
    {
      id: 'MD-010', category: 'aftermath', mode: 'single', priority: 70,
      when: { any: ['genre:medical', 'genre:biological'] },
      prompt: 'What lingering physical trace stays with the protagonist after discharge or escape?',
      why: 'Even after leaving the building, the body remembers what was done to it.',
      opportunities: 'End on a quiet bodily check—a scar that still itches, a scarless spot, a reflex at the smell of antiseptic.',
      complications: 'Leave enough ambiguity that the reader wonders if the procedure truly stopped.',
      options: [
        { id: 'phantom', label: 'A phantom sensation or faint pulse in a place where something was removed—or added', emits: ['med:end-phantom'] },
        { id: 'clean', label: 'Every outside test comes back “remarkably healthy,” making nobody believe them', emits: ['med:end-healthy'] },
        { id: 'carrier', label: 'Realizing too late that the anomaly is dormant—and quietly transmissible', emits: ['med:end-carrier'] },
        { id: 'call', label: 'A polite follow-up appointment card arriving at their new address in the mail', emits: ['med:end-card'] }
      ],
      fact: { kind: 'ending', subject: 'clinical aftermath', attribute: 'lingering trace', statement: 'After escaping the clinic, the lingering trace is: {v}.' }
    }
  ]);

  // ==================== FOLK HORROR (10) ====================
  Q.addBank('folk', 'Folk horror', [
    {
      id: 'FK-001', category: 'setting', mode: 'single', priority: 25,
      when: { any: ['genre:folk', 'frame:folk', 'setting:wild'] },
      prompt: 'What makes this landscape feel older and more watchful than the people living on it?',
      why: 'In folk horror, the land is never mere scenery—it is the landlord, and the village only rents it on strict terms.',
      opportunities: 'Show how soil, crops, weather, or boundary stones dictate daily moods before mentioning anything supernatural.',
      complications: 'Write the landscape in bright daylight as well as dusk; sunlit folk horror is uniquely unsettling.',
      options: [
        { id: 'boundaries', label: 'Ancient field boundaries, hedgerows, or stone markers that nobody dares plow past', emits: ['folk:land-bound'] },
        { id: 'fertility', label: 'Unnaturally rich soil or abundant orchards surrounded by barren neighboring counties', emits: ['folk:land-rich'] },
        { id: 'water', label: 'A peat bog, tidal marsh, or sunken valley that preserves whatever falls into it', emits: ['folk:land-bog'] },
        { id: 'forest', label: 'Timberland where old clearings stay empty of birdsong even at noon', emits: ['folk:land-woods'] }
      ],
      fact: { kind: 'place', subject: 'the landscape', attribute: 'watchful terrain', statement: 'The landscape asserts its ancient presence through: {v}.' }
    },
    {
      id: 'FK-002', category: 'culture', mode: 'single', priority: 30,
      when: { any: ['genre:folk', 'frame:folk'] },
      prompt: 'What charming local custom or seasonal festival conceals the community’s real bargain?',
      why: 'Folk horror weaponizes warmth, heritage, and nostalgia: what tourists photograph as quaint is actually an ancient payment schedule.',
      opportunities: 'Let the protagonist participate happily in the early preparations before learning what the final night requires.',
      complications: 'Ground the custom in practical rural needs—harvest, winter survival, livestock, clean water.',
      options: [
        { id: 'harvest', label: 'A joyful harvest supper where an honored guest is crowned and never seen the morning after', emits: ['folk:cust-harvest'] },
        { id: 'mummers', label: 'Masked seasonal players whose jokes quietly reenact a real debt owed to the hills', emits: ['folk:cust-masks'] },
        { id: 'offering', label: 'Small household tithes left at crossroads, wells, or hearths on exact calendar nights', emits: ['folk:cust-tithe'] },
        { id: 'courtship', label: 'A matchmaking or homecoming custom designed to bring fresh blood into an aging parish', emits: ['folk:cust-blood'] }
      ],
      fact: { kind: 'rule', subject: 'local custom', attribute: 'concealed bargain', statement: 'The community’s real bargain hides inside: {v}.' }
    },
    {
      id: 'FK-003', category: 'social', mode: 'single', priority: 35,
      when: { any: ['genre:folk', 'frame:folk'] },
      prompt: 'How do the locals treat an outsider who asks polite, modern questions?',
      why: 'The hospitality trap is folk horror’s signature: smiling, generous neighbors who feed you pie while quietly removing your car keys.',
      opportunities: 'Make the locals genuinely witty, warm, and helpful right up until a boundary is crossed.',
      complications: 'Avoid cartoon inbred-hick stereotypes; educated, articulate, deeply polite villagers are infinitely scarier.',
      options: [
        { id: 'laughter', label: 'Warm laughter that treats dark warnings as quaint folklore—while watching your reaction closely', emits: ['folk:soc-laugh'] },
        { id: 'hospitality', label: 'Overwhelming generosity—meals, repairs, lodging—that subtly makes leaving feel ungrateful', emits: ['folk:soc-host'] },
        { id: 'unison', label: 'A sudden drop in room temperature and identical phrasing from three unrelated neighbors', emits: ['folk:soc-unison'] },
        { id: 'pity', label: 'Gentle pity for city people who have forgotten how the real world keeps its ledger balanced', emits: ['folk:soc-pity'] }
      ],
      fact: { kind: 'social', subject: 'local community', attribute: 'outsider treatment', statement: 'Locals handle inquisitive outsiders with: {v}.' }
    },
    {
      id: 'FK-004', category: 'history', mode: 'single', priority: 40,
      when: { any: ['genre:folk', 'frame:folk'] },
      prompt: 'What historical crisis originally drove this community into making its unspoken pact?',
      why: 'A pact made out of desperate hunger or plague feels tragically understandable—making it harder to condemn.',
      opportunities: 'Put the founding year on a weathered stone monument, parish register, or children’s rhyme.',
      complications: 'Let the memory of the crisis fade into habit while the obligation stays ironclad.',
      options: [
        { id: 'famine', label: 'A killing frost or famine broken the exact winter the first tithe was paid', emits: ['folk:hist-famine'] },
        { id: 'plague', label: 'A fever that spared only this valley after the boundary stones were raised', emits: ['folk:hist-plague'] },
        { id: 'enclosure', label: 'A threat of eviction or ruin that vanished overnight after an outsider surveyor disappeared', emits: ['folk:hist-land'] },
        { id: 'mine', label: 'Something woken underground during digging or logging that had to be fed back to sleep', emits: ['folk:hist-dug'] }
      ],
      fact: { kind: 'history', subject: 'founding pact', attribute: 'original crisis', statement: 'The community first entered its bargain to survive: {v}.' }
    },
    {
      id: 'FK-005', category: 'abnormality', mode: 'single', priority: 45,
      when: { any: ['genre:folk', 'frame:folk'] },
      prompt: 'What happens to the land or village whenever a payment is delayed or refused?',
      why: 'If the reader isn’t sure whether the curse is real or superstition, small uncanny consequences keep the dread razor-sharp.',
      opportunities: 'Start with agricultural or animal omens before escalating to human bodies.',
      complications: 'Keep the symptoms plausibly natural at first—blight, milk souring, birds circling—then push past coincidence.',
      options: [
        { id: 'blight', label: 'Crops rot from the inside out overnight while livestock turn silent and face the treeline', emits: ['folk:fail-blight'] },
        { id: 'weather', label: 'A localized fog, frost, or drought seals the roads until the balance is paid', emits: ['folk:fail-weather'] },
        { id: 'sickness', label: 'A strange wasting sleep or fever strikes the village’s youngest first', emits: ['folk:fail-sick'] },
        { id: 'trespass', label: 'Wild growth—roots, moss, antlers, or unmarked tracks—begins crossing thresholds into homes', emits: ['folk:fail-growth'] }
      ],
      fact: { kind: 'rule', subject: 'broken pact', attribute: 'consequence', statement: 'When the old bargain is neglected: {v}.' }
    },
    {
      id: 'FK-006', category: 'symbolism', mode: 'single', priority: 50,
      when: { any: ['genre:folk', 'frame:folk'] },
      prompt: 'What handmade craft or rural token quietly marks the protagonist as “chosen”?',
      why: 'Folk horror thrives on tactile handmade objects—woven straw, carved wood, knotted ribbon, pressed herbs—given with a smile.',
      opportunities: 'Have the protagonist accept it politely as a souvenir before discovering what it actually marks.',
      complications: 'Describe how it feels and smells in the hand.',
      options: [
        { id: 'straw', label: 'A braided straw or corn-husk doll left on their pillow or tied to their door latch', emits: ['folk:tok-straw'] },
        { id: 'ribbon', label: 'A dyed ribbon, wreath, or pinned sprig of herbs placed on their coat during supper', emits: ['folk:tok-ribbon'] },
        { id: 'carving', label: 'A smooth wooden tally stick or bone token bearing their initials already carved smooth', emits: ['folk:tok-tally'] },
        { id: 'song', label: 'A children’s skipping rhyme whose final verse quietly changes to include their name', emits: ['folk:tok-rhyme'] }
      ],
      fact: { kind: 'symbol', subject: 'folk token', attribute: 'mark of selection', statement: 'The protagonist is quietly marked as chosen by: {v}.' }
    },
    {
      id: 'FK-007', category: 'protagonist', mode: 'single', priority: 55,
      when: { any: ['genre:folk', 'frame:folk'] },
      prompt: 'Why did the protagonist come to this remote community in the first place?',
      why: 'The best folk-horror protagonists arrive carrying modern confidence—or quiet grief—that blinds them to local rules.',
      opportunities: 'Let their errand feel completely logical until they realize they were invited, not accidental.',
      complications: 'Give them a personal tie or emotional ache the village can gently exploit.',
      options: [
        { id: 'inherit', label: 'Inheriting a neglected cottage, parcel of land, or family grave they never knew existed', emits: ['folk:arr-inherit'] },
        { id: 'research', label: 'Documenting dying dialects, ecology, or local history with skeptical academic distance', emits: ['folk:arr-study'] },
        { id: 'retreat', label: 'Seeking quiet recovery from burnout, bereavement, or city trauma', emits: ['folk:arr-heal'] },
        { id: 'missing', label: 'Searching for a relative or predecessor whose last letter sounded strangely peaceful', emits: ['folk:arr-search'] }
      ],
      fact: { kind: 'character', subject: 'the protagonist', attribute: 'reason for arrival', statement: 'The protagonist came to the community for: {v}.' }
    },
    {
      id: 'FK-008', category: 'relationships', mode: 'single', priority: 60,
      when: { any: ['genre:folk', 'frame:folk'] },
      prompt: 'Who inside the village tries to warn the protagonist—and why does the warning fail at first?',
      why: 'A half-understood warning builds excruciating dramatic irony once its plain meaning clicks.',
      opportunities: 'Let the warning sound like local rudeness or eccentric rambling on first hearing.',
      complications: 'Never let the warner spill the whole plot in one tavern scene.',
      options: [
        { id: 'child', label: 'A village child who asks innocently, “Are you staying for the burning?”', emits: ['folk:warn-child'] },
        { id: 'elder', label: 'An aging local whose warning is dismissed by neighbors as gentle senility', emits: ['folk:warn-elder'] },
        { id: 'dissenter', label: 'A young resident desperate to leave who bargains to trade places—or betrays them out of fear', emits: ['folk:warn-youth'] },
        { id: 'prior', label: 'Notes scratched inside a drawer or guestbook by the last visitor who slept in that room', emits: ['folk:warn-book'] }
      ],
      fact: { kind: 'clue', subject: 'local warning', attribute: 'missed alarm', statement: 'The protagonist’s first warning comes from: {v}.' }
    },
    {
      id: 'FK-009', category: 'climax', mode: 'single', priority: 65,
      when: { any: ['genre:folk', 'frame:folk'] },
      prompt: 'At the seasonal climax, what breaks the protagonist’s hope of rescue from the outside world?',
      why: 'Folk horror seals the trap when modern lifelines—phones, police, roads, logic—quietly prove useless or complicit.',
      opportunities: 'Keep the barrier plausible and chilling rather than cartoon cell-jamming.',
      complications: 'Let the moment happen calmly in daylight or lantern-light with smiling witnesses.',
      options: [
        { id: 'authority', label: 'The local constable or county official arrives—wearing the exact same festival ribbon', emits: ['folk:seal-law'] },
        { id: 'road', label: 'Every lane out loops through floodwater, felled timber, or unmarked fog until dawn', emits: ['folk:seal-road'] },
        { id: 'companion', label: 'The partner or friend they came with has already been gently won over by the community', emits: ['folk:seal-ally'] },
        { id: 'consent', label: 'They realize they unwittingly fulfilled the three traditional acts of consent days ago', emits: ['folk:seal-vow'] }
      ],
      fact: { kind: 'climax', subject: 'the seal', attribute: 'rescue cut off', statement: 'Outside rescue fails at the climax because: {v}.' }
    },
    {
      id: 'FK-010', category: 'ending', mode: 'single', priority: 70,
      when: { any: ['genre:folk', 'frame:folk'] },
      prompt: 'How does the seasonal cycle close on the final page?',
      why: 'Folk horror belongs to circular time: springs return, crops rise, and the hills remember.',
      opportunities: 'End on weather, soil, or next year’s calendar to give the story mythic weight.',
      complications: 'Even if the protagonist escapes, let the land keep one piece of them.',
      options: [
        { id: 'bloom', label: 'The valley bursts into lush, sunlit spring abundance—nobody mentions the winter guest', emits: ['folk:end-bloom'] },
        { id: 'assimilate', label: 'The protagonist stays and greets next autumn’s newcomer with the same warm tea', emits: ['folk:end-stay'] },
        { id: 'follow', label: 'They make it back to the city—only to find wild seeds, mud, or a braided token on their doorstep', emits: ['folk:end-follow'] },
        { id: 'break', label: 'They break the ritual and survive—watching whatever the ritual was feeding finally wake up', emits: ['folk:end-wake'] }
      ],
      fact: { kind: 'ending', subject: 'seasonal coda', attribute: 'cycle closure', statement: 'The folk cycle closes when: {v}.' }
    }
  ]);

  // ==================== GOTHIC HORROR (10) ====================
  Q.addBank('gothic', 'Gothic horror', [
    {
      id: 'GT-001', category: 'setting', mode: 'single', priority: 25,
      when: { any: ['genre:gothic'] },
      prompt: 'What architectural wound or decay defines this house, estate, or ancestral place?',
      why: 'In Gothic horror, the building is the physical body of a family’s guilt—every draft, damp stain, and locked wing is an unburied secret.',
      opportunities: 'Tie the house’s decay directly to a specific lineage sin or obsession.',
      complications: 'Make one part of the building obsessively maintained while another rots.',
      options: [
        { id: 'wing', label: 'A sealed wing or nursery whose wallpaper still peels from an old fire or flood', emits: ['goth:house-wing'] },
        { id: 'subsiding', label: 'Foundations slowly tilting into marsh, cliff, or crypt so doors swing shut by themselves', emits: ['goth:house-tilt'] },
        { id: 'portraits', label: 'A long gallery of ancestors where one frame has been turned to the wall—or painted over', emits: ['goth:house-art'] },
        { id: 'greenhouse', label: 'An overgrown conservatory or chapel reclaiming the stone with damp roots and glass', emits: ['goth:house-glass'] }
      ],
      fact: { kind: 'place', subject: 'gothic edifice', attribute: 'architectural wound', statement: 'The ancestral edifice is marked by: {v}.' }
    },
    {
      id: 'GT-002', category: 'history', mode: 'single', priority: 30,
      when: { any: ['genre:gothic'] },
      prompt: 'What buried family sin or inheritance debt refuses to stay in the past?',
      why: 'Gothic dread is vertical: the sins of parents press down on the ceilings of the living.',
      opportunities: 'Let the protagonist discover that their own wealth, name, or survival was bought by that old crime.',
      complications: 'Keep the sin emotionally intimate—betrayal, confinement, stolen birthright, obsessive grief.',
      options: [
        { id: 'confined', label: 'A relative quietly locked away for decades to preserve the family’s reputation', emits: ['goth:sin-lock'] },
        { id: 'fortune', label: 'An estate fortune built on cruelty, plunder, or a broken deathbed promise', emits: ['goth:sin-debt'] },
        { id: 'substitution', label: 'An heir secretly replaced, disinherited, or buried under the wrong name', emits: ['goth:sin-heir'] },
        { id: 'refusal', label: 'An ancestor who refused to let a beloved die—and bound them to the house', emits: ['goth:sin-grief'] }
      ],
      fact: { kind: 'history', subject: 'ancestral sin', attribute: 'buried past', statement: 'The past that haunts the lineage is: {v}.' }
    },
    {
      id: 'GT-003', category: 'relationships', mode: 'single', priority: 35,
      when: { any: ['genre:gothic'] },
      prompt: 'What intoxicating yet suffocating bond traps the protagonist inside the house?',
      why: 'Gothic horror intertwines terror with yearning—a charismatic host, an ailing twin, a devoted caretaker whose love feels like a velvet noose.',
      opportunities: 'Make the protagonist genuinely drawn to this person even as warnings pile up.',
      complications: 'Never strip away the tenderness; gothic dread relies on longing colliding with revulsion.',
      options: [
        { id: 'spouse', label: 'A tender, secretive spouse or patron whose past marriages ended in hushed tragedies', emits: ['goth:bond-spouse'] },
        { id: 'sibling', label: 'An ailing sibling or twin who begs the protagonist never to leave them alone with the house', emits: ['goth:bond-twin'] },
        { id: 'keeper', label: 'A fiercely loyal housekeeper or archivist who guards the late mistress’s rooms like a shrine', emits: ['goth:bond-keeper'] },
        { id: 'ghost', label: 'A haunting presence that feels more attentive and honest than the living residents', emits: ['goth:bond-ghost'] }
      ],
      fact: { kind: 'relationship', subject: 'gothic bond', attribute: 'velvet noose', statement: 'The protagonist is bound to the house through: {v}.' }
    },
    {
      id: 'GT-004', category: 'secrets', mode: 'single', priority: 40,
      when: { any: ['genre:gothic'] },
      prompt: 'What archive, letter bundle, or hidden ledger holds the story’s true key?',
      why: 'Gothic stories love layered texts—diaries with torn pages, estate ledgers, marginalia written by a trembling hand.',
      opportunities: 'Reveal the archive in pieces across chapters so the past catches up to the present.',
      complications: 'Give the document a physical sensory presence—water stains, wax seal, faded iron-gall ink.',
      options: [
        { id: 'diary', label: 'A predecessor’s journal whose final entries describe the exact things happening to the protagonist now', emits: ['goth:arc-diary'] },
        { id: 'will', label: 'A codicil or property deed with a bizarre occupancy clause buried in fine print', emits: ['goth:arc-deed'] },
        { id: 'letters', label: 'Unsent letters stuffed behind a wainscot or mirror frame begging someone not to come', emits: ['goth:arc-letters'] },
        { id: 'genealogy', label: 'A family tree where the same face or name repeats suspiciously every third generation', emits: ['goth:arc-tree'] }
      ],
      fact: { kind: 'clue', subject: 'gothic archive', attribute: 'key document', statement: 'The buried truth surfaces through: {v}.' }
    },
    {
      id: 'GT-005', category: 'manifestation', mode: 'single', priority: 45,
      when: { any: ['genre:gothic'] },
      prompt: 'How does the haunting blur the line between genuine specter and inherited madness?',
      why: 'Classic Gothic suspense lingers in Todorov’s hesitation: is the house haunted, or is the protagonist breaking under grief and isolation?',
      opportunities: 'Provide one rational explanation and one impossible physical clue in the same scene.',
      complications: 'Play fair with the reader; whichever way it breaks, make earlier details hold up.',
      options: [
        { id: 'footsteps', label: 'Footsteps and candle-wax drippings in a locked corridor that only appear when the wind rises', emits: ['goth:man-steps'] },
        { id: 'resemblance', label: 'Mirrors and old portraits seeming to subtly shift toward the protagonist’s own features', emits: ['goth:man-mirror'] },
        { id: 'sleepwalk', label: 'Waking with cold mud, keys, or soot on their hands and no memory of leaving bed', emits: ['goth:man-sleep'] },
        { id: 'scent', label: 'A deceased relative’s perfume, pipe smoke, or favorite melody drifting through empty rooms', emits: ['goth:man-scent'] }
      ],
      fact: { kind: 'manifestation', subject: 'gothic haunting', attribute: 'ambiguous sign', statement: 'The haunting blurs ghost and mind through: {v}.' }
    },
    {
      id: 'GT-006', category: 'contradiction', mode: 'single', priority: 50,
      when: { any: ['genre:gothic'] },
      prompt: 'What dark resemblance does the protagonist dread discovering between themselves and the monster?',
      why: 'Gothic protagonists rarely fight a purely external evil—they fear inheriting the same blood, hunger, or cruelty.',
      opportunities: 'Mirror one small habit of the tyrant or ancestor inside the protagonist’s own temper.',
      complications: 'Keep the recognition quiet and devastating rather than melodramatic.',
      options: [
        { id: 'temper', label: 'Catching the same possessive, controlling tone toward someone they claim to protect', emits: ['goth:mir-control'] },
        { id: 'appetite', label: 'Feeling a secret thrill at the grandeur, cruelty, or power of the estate', emits: ['goth:mir-power'] },
        { id: 'grief', label: 'Realizing they would commit the exact same forbidden act to keep their own beloved close', emits: ['goth:mir-grief'] },
        { id: 'lineage', label: 'Discovering their resemblance to the feared portrait is not coincidence—it is blood', emits: ['goth:mir-blood'] }
      ],
      fact: { kind: 'character', subject: 'the protagonist', attribute: 'dark mirror', statement: 'The protagonist dreads sharing with the house’s monster: {v}.' }
    },
    {
      id: 'GT-007', category: 'symbolism', mode: 'single', priority: 55,
      when: { any: ['genre:gothic'] },
      prompt: 'How do weather, light, or seasons echo the house’s tightening grip?',
      why: 'Gothic atmosphere uses natural cycles—storms, thaw, moth-light, winter dusk—to mirror entrapment without announcing it.',
      opportunities: 'Change the weather right as the protagonist tries to leave or confront the truth.',
      complications: 'Use crisp sensory details (swollen wood doors, peat smoke, condensation on leaded glass) instead of generic thunder.',
      options: [
        { id: 'swollen', label: 'Relentless rain swelling wooden frames and washing out the causeway or bridge', emits: ['goth:wx-rain'] },
        { id: 'frost', label: 'Hard winter frost sealing windows with opaque fern-ice while hearths fail to warm', emits: ['goth:wx-frost'] },
        { id: 'heat', label: 'Airless summer heat waking rot, flies, and stagnant smells behind velvet drapes', emits: ['goth:wx-heat'] },
        { id: 'fog', label: 'Coastal or moorland fog erasing the horizon until the house feels like the entire world', emits: ['goth:wx-fog'] }
      ],
      fact: { kind: 'style', subject: 'gothic climate', attribute: 'atmospheric enclosure', statement: 'The environment tightens the trap through: {v}.' }
    },
    {
      id: 'GT-008', category: 'revelation', mode: 'single', priority: 60,
      when: { any: ['genre:gothic'] },
      prompt: 'What is actually behind the house’s forbidden door or sealed room?',
      why: 'The Bluebeard chamber is the beating heart of Gothic fiction—and what’s inside must transform everything that came before.',
      opportunities: 'Make the room terrifyingly tidy or heartbreaking rather than a pile of skulls.',
      complications: 'Earn the delay: show why the protagonist finally has no choice but to turn the key.',
      options: [
        { id: 'living', label: 'Someone believed dead for years—still alive, cared for, and waiting', emits: ['goth:door-living'] },
        { id: 'shrine', label: 'An immaculate shrine prepared specifically for the protagonist’s own future place', emits: ['goth:door-shrine'] },
        { id: 'proof', label: 'Physical proof that the beloved host was the victim—or the true architect all along', emits: ['goth:door-truth'] },
        { id: 'empty', label: 'An empty, freshly swept room whose lock is mounted on the inside—and fresh marks on the wood', emits: ['goth:door-empty'] }
      ],
      fact: { kind: 'revelation', subject: 'forbidden room', attribute: 'what lies behind', statement: 'Behind the forbidden door lies: {v}.' }
    },
    {
      id: 'GT-009', category: 'climax', mode: 'single', priority: 65,
      when: { any: ['genre:gothic'] },
      prompt: 'What finally breaks the stasis of the ancestral house at the climax?',
      why: 'Gothic stories simmer in stillness until one irreversible act—fire, flood, confession, or flight—shatters decades of silence.',
      opportunities: 'Let the climax destroy the illusion of gentility once and for all.',
      complications: 'Make the protagonist choose actively whether to burn it down, flee, or claim it.',
      options: [
        { id: 'fire', label: 'Fire or collapse consuming the house as the living choose what—and whom—to carry out', emits: ['goth:clx-fire'] },
        { id: 'exposure', label: 'Opening the sealed room in front of witnesses and shattering the family’s polite myth', emits: ['goth:clx-open'] },
        { id: 'claim', label: 'Seizing the house’s keys and turning its own secrets against its master', emits: ['goth:clx-claim'] },
        { id: 'pact', label: 'Fulfilling or breaking the dead’s last demand before dawn', emits: ['goth:clx-vow'] }
      ],
      fact: { kind: 'climax', subject: 'gothic reckoning', attribute: 'breaking stasis', statement: 'Decades of silence break at the climax when: {v}.' }
    },
    {
      id: 'GT-010', category: 'ending', mode: 'single', priority: 70,
      when: { any: ['genre:gothic'] },
      prompt: 'What elegiac final note lingers after the house’s secret is laid bare?',
      why: 'Great Gothic endings ache as much as they chill—leaving smoke, memory, and a small inherited ghost.',
      opportunities: 'Let the protagonist carry one small heirloom away—or look back once from the gate.',
      complications: 'Resist over-explaining every shadow; preserve a thin veil of melancholy mystery.',
      options: [
        { id: 'ashes', label: 'Standing beyond the gate in cold morning air, free—yet carrying the smell of ash forever', emits: ['goth:end-ash'] },
        { id: 'heir', label: 'Becoming the house’s new quiet keeper, convinced they will rule it more kindly', emits: ['goth:end-heir'] },
        { id: 'echo', label: 'Living miles away in bright sunlit rooms, still listening for a familiar latch to click', emits: ['goth:end-echo'] },
        { id: 'rest', label: 'The house finally falls silent, leaving only the unbearable grief of why it cried out at all', emits: ['goth:end-rest'] }
      ],
      fact: { kind: 'ending', subject: 'gothic coda', attribute: 'lingering ache', statement: 'The Gothic ending lingers on: {v}.' }
    }
  ]);

  // ==================== ARCHITECTURAL & LIMINAL HORROR (10) ====================
  Q.addBank('architectural', 'Architectural & Liminal horror', [
    {
      id: 'AR-001', category: 'abnormality', mode: 'single', priority: 25,
      when: { any: ['genre:architectural', 'setting:impossible', 'setting:enclosed'] },
      prompt: 'What is the very first spatial measurement that refuses to add up?',
      why: 'Architectural horror starts with a tape measure: a hallway six inches too long, a window that shouldn’t face the courtyard.',
      opportunities: 'Let the character measure twice with mild annoyance before dread arrives.',
      complications: 'Keep the first anomaly subtle and measurable rather than immediate Escher staircases.',
      options: [
        { id: 'inches', label: 'An interior room that is measurably wider inside than the exterior wall allows', emits: ['arch:meas-wide'] },
        { id: 'window', label: 'A window visible from the street that does not exist from any room inside', emits: ['arch:meas-win'] },
        { id: 'stairs', label: 'A stairwell that consistently has one more step going down than going up', emits: ['arch:meas-stair'] },
        { id: 'door', label: 'A new door appearing overnight along a hallway the protagonist walks every day', emits: ['arch:meas-door'] }
      ],
      fact: { kind: 'mechanism', subject: 'impossible space', attribute: 'first discrepancy', statement: 'The architecture first betrays reality through: {v}.' }
    },
    {
      id: 'AR-002', category: 'setting', mode: 'single', priority: 30,
      when: { any: ['genre:architectural', 'setting:impossible'] },
      prompt: 'What everyday building type has turned uncanny and liminal?',
      why: 'Modern transitional spaces—empty offices, hotel corridors, parking decks, basement archives—feel deeply wrong when emptied of people.',
      opportunities: 'Lean on mundane architectural details: drop ceilings, exit signs, linoleum seams, elevator chimes.',
      complications: 'Keep the lighting specific (buzzing ballast, sodium streetlamps, emergency green glow).',
      options: [
        { id: 'apartment', label: 'A residential apartment block or boarding house with too many numbered units on one floor', emits: ['arch:type-apt'] },
        { id: 'hotel', label: 'A conference hotel, hospital wing, or office park after hours where corridors repeat', emits: ['arch:type-hall'] },
        { id: 'sub', label: 'Subterranean utility tunnels, storm drains, or a parking deck descending past its listed levels', emits: ['arch:type-sub'] },
        { id: 'home', label: 'An ordinary family home quietly growing unfamiliar closets, hallways, and crawlspaces', emits: ['arch:type-home'] }
      ],
      fact: { kind: 'place', subject: 'liminal structure', attribute: 'building type', statement: 'The liminal setting is: {v}.' }
    },
    {
      id: 'AR-003', category: 'manifestation', mode: 'single', priority: 35,
      when: { any: ['genre:architectural', 'setting:impossible'] },
      prompt: 'How does the building behave toward acoustics, light, or gravity?',
      why: 'Spaces frighten the nervous system when familiar physics subtly misbehaves—voices dying mid-air, shadows pointing the wrong way.',
      opportunities: 'Use sound first: footsteps echoing from a carpeted hall, or total dead silence three steps past a threshold.',
      complications: 'Pick one consistent rule of sensory distortion so the building feels weirdly coherent.',
      options: [
        { id: 'dead', label: 'Acoustic dead zones where shouting travels three feet—yet whispers from far away sound inches from your ear', emits: ['arch:phys-sound'] },
        { id: 'light', label: 'Flashlights and lamps illuminate far less distance than they should, as if the dark absorbs light', emits: ['arch:phys-light'] },
        { id: 'temp', label: 'Sharp temperature cliffs between adjacent tiles, plus warm air breathing from sealed vents', emits: ['arch:phys-temp'] },
        { id: 'loop', label: 'Walking straight forward gently curves orientation until you arrive back at your own chalk mark', emits: ['arch:phys-loop'] }
      ],
      fact: { kind: 'rule', subject: 'spatial physics', attribute: 'sensory distortion', statement: 'Inside the impossible space, perception breaks via: {v}.' }
    },
    {
      id: 'AR-004', category: 'source', mode: 'single', priority: 40,
      when: { any: ['genre:architectural', 'setting:impossible'] },
      prompt: 'Why does the space keep rearranging or expanding?',
      why: 'Even if you never explain it fully to the reader, knowing the building’s hidden logic prevents random haunted-house chaos.',
      opportunities: 'Let the architecture reflect either a hungry organism, a broken blueprint, or the protagonist’s own repressed memory.',
      complications: 'Hint at the logic through recurring shapes rather than an exposition dump.',
      options: [
        { id: 'digest', label: 'The building behaves like a slow trap or digestive tract—pulling occupants deeper from exits', emits: ['arch:why-trap'] },
        { id: 'memory', label: 'It reconstructs rooms imperfectly from human memories, getting small details eerily wrong', emits: ['arch:why-mem'] },
        { id: 'blueprint', label: 'An architect built an intentional geometric flaw—a resonant chamber or threshold—into the plans', emits: ['arch:why-plan'] },
        { id: 'indiff', label: 'It isn’t malicious at all; it is simply a vast, indifferent geometry overlapping our world', emits: ['arch:why-indiff'] }
      ],
      fact: { kind: 'mechanism', subject: 'spatial logic', attribute: 'underlying nature', statement: 'The architecture shifts because: {v}.' }
    },
    {
      id: 'AR-005', category: 'conflict', mode: 'single', priority: 45,
      when: { any: ['genre:architectural', 'setting:impossible'] },
      prompt: 'How do the characters try to map or mark their way—and how does the building defeat it?',
      why: 'Watching careful human navigation tools (string, chalk, laser measures, breadcrumbs) fail creates pure vertigo.',
      opportunities: 'Show the protagonist being genuinely smart and methodical so the failure hits hard.',
      complications: 'Make the failure chillingly specific (the string stays taut, yet leads to a blank wall).',
      options: [
        { id: 'chalk', label: 'Chalk arrows and tape marks stay on the walls—but now point deeper inside instead of out', emits: ['arch:map-chalk'] },
        { id: 'line', label: 'A guide rope goes slack—and when reeled back in, the far end is neatly untied', emits: ['arch:map-rope'] },
        { id: 'compass', label: 'Phone GPS and compasses report them standing miles underground—or inside a building demolished decades ago', emits: ['arch:map-gps'] },
        { id: 'floor', label: 'Blueprint sheets stop matching the rooms they already walked through ten minutes earlier', emits: ['arch:map-plan'] }
      ],
      fact: { kind: 'conflict', subject: 'navigation failure', attribute: 'mapping broken', statement: 'Attempts to map the space fail when: {v}.' }
    },
    {
      id: 'AR-006', category: 'secrets', mode: 'single', priority: 50,
      when: { any: ['genre:architectural', 'setting:impossible'] },
      prompt: 'What proof do they find that earlier explorers, tenants, or builders got lost here before them?',
      why: 'Finding an earlier survivor’s camp, shoes, or scratch marks proves the space has been hungry for a long time.',
      opportunities: 'Place an anachronistic object (a 1970s thermos, a surveyor’s tripod, fresh warm coffee) in an unreachable room.',
      complications: 'Avoid piles of skeletons; a neat row of folded coats or a still-running battery lantern is far scarier.',
      options: [
        { id: 'camp', label: 'A tidy makeshift camp with dated supply wrappers and tally marks scratched beside a blocked vent', emits: ['arch:prev-camp'] },
        { id: 'survey', label: 'An abandoned surveyor’s tripod and notebook whose measurements end mid-sentence', emits: ['arch:prev-surv'] },
        { id: 'belong', label: 'Personal objects belonging to the protagonist—or their missing loved one—arranged neatly on a bare floor', emits: ['arch:prev-own'] },
        { id: 'audio', label: 'A voice recorder or phone still looping a calm walkthrough that suddenly realizes the door is gone', emits: ['arch:prev-rec'] }
      ],
      fact: { kind: 'clue', subject: 'prior occupants', attribute: 'left behind', statement: 'Evidence of earlier people trapped in the space takes the form of: {v}.' }
    },
    {
      id: 'AR-007', category: 'stakes', mode: 'single', priority: 55,
      when: { any: ['genre:architectural', 'setting:impossible'] },
      prompt: 'What practical survival clock tightens the claustrophobia inside the space?',
      why: 'Impossible architecture can drift into aimless wandering unless light, water, air, or a deadline keeps pressure rising.',
      opportunities: 'Count down battery bars, matches, bottled water, or a shrinking corridor width.',
      complications: 'Let scarcity force an agonizing choice between moving deeper or staying put.',
      options: [
        { id: 'light', label: 'Dying batteries and dimming emergency strips—and something moves whenever the hall goes dark', emits: ['arch:clk-light'] },
        { id: 'air', label: 'Stale, warming air and narrowing ceilings that force crawling through tighter ducts', emits: ['arch:clk-air'] },
        { id: 'split', label: 'A companion separated behind a wall that just sealed—their knocking growing fainter every minute', emits: ['arch:clk-split'] },
        { id: 'window', label: 'An exit door that only opens during brief, unpredictable shifts in the building’s hum', emits: ['arch:clk-exit'] }
      ],
      fact: { kind: 'stakes', subject: 'claustrophobic clock', attribute: 'shrinking margin', statement: 'Urgency inside the space escalates because of: {v}.' }
    },
    {
      id: 'AR-008', category: 'manifestation', mode: 'single', priority: 60,
      when: { any: ['genre:architectural', 'setting:impossible'] },
      prompt: 'Is the building truly empty—or what subtle sign suggests something shares the corridors?',
      why: 'Empty spaces terrify because we expect them to stay empty; a single fresh wet footprint or clicking elevator breaks that pact.',
      opportunities: 'Keep any inhabitant mostly heard around corners or glimpsed through frosted glass.',
      complications: 'Even a completely empty building can feel inhabited if doors close softly behind you.',
      options: [
        { id: 'alone', label: 'Completely uninhabited—only the building’s own settling, breathing, and rearranging walls', emits: ['arch:inh-none'] },
        { id: 'mimic', label: 'A distant silhouette that mimics human posture—or calls out in a companion’s exact voice', emits: ['arch:inh-mimic'] },
        { id: 'janitor', label: 'A quiet caretaker or maintenance figure who treats the impossible hallways as a normal shift', emits: ['arch:inh-staff'] },
        { id: 'echoes', label: 'Past occupants stuck on silent loops, visible briefly through glass partitions', emits: ['arch:inh-echo'] }
      ],
      fact: { kind: 'character', subject: 'corridor presence', attribute: 'what shares the space', statement: 'Within the impossible architecture, the presence is: {v}.' }
    },
    {
      id: 'AR-009', category: 'climax', mode: 'single', priority: 65,
      when: { any: ['genre:architectural', 'setting:impossible'] },
      prompt: 'What counter-intuitive rule must the protagonist obey to reach the center—or find an exit?',
      why: 'Escaping impossible geometry feels earned when the protagonist finally cracks the space’s strange internal grammar.',
      opportunities: 'Foreshadow the rule earlier in an offhand architectural detail or failed attempt.',
      complications: 'Give the escape a steep cost so winning doesn’t feel like a video-game cheat code.',
      options: [
        { id: 'unlook', label: 'Walking backward or refusing to look at a doorway so it stays where it belongs', emits: ['arch:esc-look'] },
        { id: 'trade', label: 'Leaving something vital behind—a memory, a name, or another person—to balance the room’s weight', emits: ['arch:esc-trade'] },
        { id: 'break', label: 'Smashing through drywall, brick, or glass instead of obeying the building’s doors', emits: ['arch:esc-break'] },
        { id: 'center', label: 'Stopping flight and walking deliberately into the deepest room at the center of the plan', emits: ['arch:esc-core'] }
      ],
      fact: { kind: 'climax', subject: 'spatial rule', attribute: 'escape key', statement: 'Escaping or confronting the space requires: {v}.' }
    },
    {
      id: 'AR-010', category: 'aftermath', mode: 'single', priority: 70,
      when: { any: ['genre:architectural', 'setting:impossible'] },
      prompt: 'Once back outside in ordinary sunlight, what detail proves the geometry hasn’t let them go?',
      why: 'Great liminal endings infect normal rooms—your own bedroom suddenly feeling two feet longer at night.',
      opportunities: 'End on an ordinary doorframe, closet, or tape measure.',
      complications: 'Keep it understated; one quiet measurement says everything.',
      options: [
        { id: 'closet', label: 'Their own apartment closet or hallway now has an extra half-step of darkness inside', emits: ['arch:end-home'] },
        { id: 'time', label: 'Hours inside turned out to be weeks—or zero minutes—on the street outside', emits: ['arch:end-time'] },
        { id: 'gone', label: 'The building they escaped from is an empty lot on every city map and deed', emits: ['arch:end-gone'] },
        { id: 'still', label: 'Stepping outside reveals a sunlit street whose windows are all slightly the wrong proportions', emits: ['arch:end-still'] }
      ],
      fact: { kind: 'ending', subject: 'liminal aftermath', attribute: 'spatial residue', statement: 'After leaving the building, the lingering spatial dread is: {v}.' }
    }
  ]);

  // ==================== OCCULT & ESOTERIC HORROR (8) ====================
  Q.addBank('occult', 'Occult horror', [
    {
      id: 'OC-001', category: 'abnormality', mode: 'single', priority: 25,
      when: { any: ['genre:occult'] },
      prompt: 'What forbidden medium transmits the occult knowledge or contagion?',
      why: 'Occult horror thrives on dangerous texts, recordings, diagrams, and translations—knowledge that acts on you simply by being understood.',
      opportunities: 'Let the protagonist think they are merely analyzing or restoring an artifact until it begins analyzing them.',
      complications: 'Make the medium specific and tactile rather than a generic leather spellbook.',
      options: [
        { id: 'translation', label: 'A flawed translation, marginal glossary, or suppressed manuscript where one word stays untranslated', emits: ['occ:med-text'] },
        { id: 'recording', label: 'An archival reel-to-reel tape, wax cylinder, or radio broadcast containing a spoken cadence', emits: ['occ:med-audio'] },
        { id: 'diagram', label: 'An architectural ratio, knot pattern, or geometric sigil that lingers behind closed eyelids', emits: ['occ:med-sigil'] },
        { id: 'rite', label: 'A practical domestic or craft procedure (dyeing, tuning, bookbinding) that doubles as an invocation', emits: ['occ:med-craft'] }
      ],
      fact: { kind: 'mechanism', subject: 'occult medium', attribute: 'vector of contact', statement: 'Occult contact transmits through: {v}.' }
    },
    {
      id: 'OC-002', category: 'motivation', mode: 'single', priority: 30,
      when: { any: ['genre:occult'] },
      prompt: 'What human ache lures someone into completing the rite even after seeing the warning signs?',
      why: 'Nobody opens a dangerous door for no reason; grief, obsessive curiosity, and the hunger for mastery make people keep reading.',
      opportunities: 'Show the rite giving a small, breathtaking early proof that it actually works.',
      complications: 'Ensure the temptation feels deeply relatable to the reader.',
      options: [
        { id: 'speak', label: 'One more conversation with someone who died before things were settled', emits: ['occ:lure-dead'] },
        { id: 'pattern', label: 'Intellectual obsession—needing to solve the final missing term in the system', emits: ['occ:lure-solve'] },
        { id: 'bargain', label: 'Desperation to reverse a terminal illness, ruin, or curse already closing in', emits: ['occ:lure-save'] },
        { id: 'power', label: 'The intoxicating rush of making an indifferent world finally answer when called', emits: ['occ:lure-power'] }
      ],
      fact: { kind: 'character', subject: 'occult temptation', attribute: 'human lure', statement: 'The rite lures participants through: {v}.' }
    },
    {
      id: 'OC-003', category: 'conflict', mode: 'single', priority: 35,
      when: { any: ['genre:occult'] },
      prompt: 'What subtle mistake in the rite—or hidden fine print—turns control into nightmare?',
      why: 'Esoteric horror hits hardest when magic behaves like high-voltage engineering: one mispronounced syllable or borrowed ingredient alters the circuit.',
      opportunities: 'Have a small shortcut taken early come due with horrifying precision later.',
      complications: 'Keep the rules clear enough that the reader grasps why the mistake mattered.',
      options: [
        { id: 'mistrans', label: 'A key verb was mistranslated—“summon” actually meant “invite to inhabit”', emits: ['occ:err-trans'] },
        { id: 'incomplete', label: 'The closing banishment page was torn out decades ago by the previous owner', emits: ['occ:err-close'] },
        { id: 'wrongname', label: 'What answered is not the entity named in the text—only something wearing its title', emits: ['occ:err-impostor'] },
        { id: 'price', label: 'The rite worked perfectly—the practitioner simply misunderstood who counted as the offering', emits: ['occ:err-price'] }
      ],
      fact: { kind: 'rule', subject: 'occult error', attribute: 'fatal flaw', statement: 'The rite goes catastrophically wrong because: {v}.' }
    },
    {
      id: 'OC-004', category: 'manifestation', mode: 'single', priority: 40,
      when: { any: ['genre:occult'] },
      prompt: 'What quiet domestic proof shows the threshold has genuinely been opened?',
      why: 'Before dramatic apparitions, subtle synchronicities and physical residues convince even skeptics.',
      opportunities: 'Start with small physical changes in salt, ink, flame, clocks, or sleep.',
      complications: 'Avoid loud poltergeist furniture-throwing unless earned.',
      options: [
        { id: 'synch', label: 'Strangers on the street or voices on static casually repeating phrases from the private rite', emits: ['occ:sign-synch'] },
        { id: 'residue', label: 'Fine ash, damp soil, salt rings, or warm wax appearing inside locked drawers', emits: ['occ:sign-res'] },
        { id: 'dreams', label: 'Shared dreams among witnesses who have never met—all describing the exact same hallway', emits: ['occ:sign-dream'] },
        { id: 'language', label: 'Waking up able to read or speak cadences the protagonist has never studied', emits: ['occ:sign-lang'] }
      ],
      fact: { kind: 'clue', subject: 'occult threshold', attribute: 'early proof', statement: 'Proof the threshold has opened appears as: {v}.' }
    },
    {
      id: 'OC-005', category: 'social', mode: 'single', priority: 45,
      when: { any: ['genre:occult'] },
      prompt: 'Who else is hunting, guarding, or quietly practicing this same esoteric system?',
      why: 'An unseen network—antiquarians, estate heirs, a secret society, or a single terrified predecessor—gives the mystery human teeth.',
      opportunities: 'Let two factions disagree violently over whether the entity should be woken or buried.',
      complications: 'Keep the insiders grounded and human, with petty rivalries alongside cosmic stakes.',
      options: [
        { id: 'coterie', label: 'A polished circle of wealthy patrons or scholars treating the horror as an exclusive salon', emits: ['occ:grp-salon'] },
        { id: 'predecessor', label: 'A ruined former practitioner hiding in plain sight who begs the protagonist to burn it all', emits: ['occ:grp-burn'] },
        { id: 'wardens', label: 'Quiet archivists or clergy whose ruthless containment methods are almost as frightening as the entity', emits: ['occ:grp-ward'] },
        { id: 'heirs', label: 'Estranged family members who inherited different halves of the same dangerous ritual', emits: ['occ:grp-heirs'] }
      ],
      fact: { kind: 'social', subject: 'occult network', attribute: 'other actors', statement: 'Also entangled with this esoteric knowledge are: {v}.' }
    },
    {
      id: 'OC-006', category: 'stakes', mode: 'single', priority: 50,
      when: { any: ['genre:occult'] },
      prompt: 'What permanent toll does using—or even understanding—the occult system exact on the mind or body?',
      why: 'Esoteric power without cost feels like dark fantasy; horror demands a steep, irreversible tax.',
      opportunities: 'Tie the cost directly to perception, memory, or warmth.',
      complications: 'Show the toll creeping in gradually so the protagonist bargains with it too long.',
      options: [
        { id: 'memory', label: 'Each use erases cherished ordinary memories, replacing them with cold geometric clarity', emits: ['occ:cost-mem'] },
        { id: 'vessel', label: 'The practitioner’s body slowly becomes a resonant tuning fork the entity can speak through at will', emits: ['occ:cost-body'] },
        { id: 'contagion', label: 'Simply explaining the truth to someone you love marks them as the next listener', emits: ['occ:cost-spread'] },
        { id: 'debt', label: 'Every favor granted creates an escalating collateral cost paid by people standing near you', emits: ['occ:cost-debt'] }
      ],
      fact: { kind: 'stakes', subject: 'occult price', attribute: 'permanent toll', statement: 'Engaging the occult system exacts the cost of: {v}.' }
    },
    {
      id: 'OC-007', category: 'climax', mode: 'single', priority: 55,
      when: { any: ['genre:occult'] },
      prompt: 'How must the protagonist close or counter the working when brute force is useless?',
      why: 'Occult climaxes shine when knowledge, sacrifice, and clever re-interpretation defeat raw violence.',
      opportunities: 'Let an overlooked marginal note or early detail provide the counter-move.',
      complications: 'Ensure closing the door leaves a scar or forces an agonizing sacrifice.',
      options: [
        { id: 'rename', label: 'Altering one crucial term, name, or boundary line mid-ritual to redirect the binding', emits: ['occ:clx-edit'] },
        { id: 'destroy', label: 'Destroying the anchor object—knowing it is bound to someone or something they love', emits: ['occ:clx-break'] },
        { id: 'refuse', label: 'Breaking the ritual’s grammar through total silence or deliberate refusal of the promised prize', emits: ['occ:clx-refuse'] },
        { id: 'seal', label: 'Sealing the threshold from the inside—or binding the entity into their own silence', emits: ['occ:clx-seal'] }
      ],
      fact: { kind: 'climax', subject: 'occult counter-move', attribute: 'closing the rite', statement: 'The occult climax turns on: {v}.' }
    },
    {
      id: 'OC-008', category: 'aftermath', mode: 'single', priority: 60,
      when: { any: ['genre:occult'] },
      prompt: 'What un-erasable remnant of the working survives after the final page?',
      why: 'Knowledge cannot truly be un-learned—and a burned book often has a second copy.',
      opportunities: 'End on a small detail of text, sound, or perception that lingers.',
      complications: 'Leave it quiet and bone-chilling.',
      options: [
        { id: 'copy', label: 'Realizing another copy, recording, or student is already circulating the same cadence', emits: ['occ:end-copy'] },
        { id: 'sight', label: 'The threshold closed, yet the protagonist can never unsee the patterns hidden in ordinary rooms', emits: ['occ:end-sight'] },
        { id: 'word', label: 'One forbidden word still sits on the tip of their tongue whenever they wake at 3 a.m.', emits: ['occ:end-word'] },
        { id: 'keeper', label: 'They lock the manuscript in a box—and understand why the last owner couldn’t burn it either', emits: ['occ:end-keep'] }
      ],
      fact: { kind: 'ending', subject: 'occult remnant', attribute: 'what cannot be unlearned', statement: 'What survives the occult working is: {v}.' }
    }
  ]);

  // ==================== FORENSIC HORROR (6) ====================
  Q.addBank('forensic', 'Forensic horror', [
    {
      id: 'FR-001', category: 'abnormality', mode: 'single', priority: 25,
      when: { any: ['genre:forensic'] },
      prompt: 'What physical detail on the body or scene defies standard forensic reconstruction?',
      why: 'Forensic horror hooks the analytical mind: every clue follows physics—except one impossible detail that breaks the case wide open.',
      opportunities: 'Let the examiner narrate normal procedure first so the single anomaly lands like a cold knife.',
      complications: 'Keep the terminology accurate and understated.',
      options: [
        { id: 'time', label: 'Signs of decay, lividity, or healing that belong to two incompatible timelines at once', emits: ['for:anom-time'] },
        { id: 'inside', label: 'Damage or markings originating from inside a completely unbroken skin or locked space', emits: ['for:anom-inside'] },
        { id: 'match', label: 'Fingerprints, dental records, or DNA matching someone still alive—or dead for decades', emits: ['for:anom-match'] },
        { id: 'order', label: 'An impossible surgical neatness—missing or rearranged elements with zero struggle or blood trail', emits: ['for:anom-neat'] }
      ],
      fact: { kind: 'clue', subject: 'forensic anomaly', attribute: 'impossible evidence', statement: 'Standard forensic procedure breaks down at: {v}.' }
    },
    {
      id: 'FR-002', category: 'occupation', mode: 'single', priority: 30,
      when: { any: ['genre:forensic'] },
      prompt: 'How does the investigator’s clinical detachment begin to crack under this case?',
      why: 'Investigators survive by treating horror as evidence; forensic dread blooms when the case reaches across the steel table and becomes personal.',
      opportunities: 'Show their professional habits (gloves, voice dictation, measurements) faltering by tiny degrees.',
      complications: 'Avoid melodramatic breakdowns; a paused tape recorder or double-checked lock speaks louder.',
      options: [
        { id: 'personal', label: 'An item of trace evidence links directly to the investigator’s own home or past', emits: ['for:crk-own'] },
        { id: 'pattern', label: 'Recognizing the exact signature of a cold case they closed—or misfiled—years ago', emits: ['for:crk-cold'] },
        { id: 'contagion', label: 'Fear that handling the specimen exposed them to the same quiet process', emits: ['for:crk-exp'] },
        { id: 'silence', label: 'Superiors quietly sealing the file and ordering the report rewritten as natural causes', emits: ['for:crk-seal'] }
      ],
      fact: { kind: 'character', subject: 'the investigator', attribute: 'cracking detachment', statement: 'Clinical detachment cracks when: {v}.' }
    },
    {
      id: 'FR-003', category: 'secrets', mode: 'single', priority: 35,
      when: { any: ['genre:forensic'] },
      prompt: 'What piece of trace evidence exposes a pattern across multiple forgotten cases?',
      why: 'The thrill of forensic horror is watching isolated tragedies snap into a horrifying system.',
      opportunities: 'Use an ordinary overlooked substance—pollen, fiber, suture thread, ink, sediment.',
      complications: 'Let the connection click through patient cross-referencing rather than lucky intuition.',
      options: [
        { id: 'trace', label: 'An identical microscopic residue (soil, ash, alloy, or preservative) found in every victim', emits: ['for:pat-trace'] },
        { id: 'tool', label: 'Distinctive tool-marks or ligature knots made by a specialized trade instrument', emits: ['for:pat-tool'] },
        { id: 'missing', label: 'The exact same tiny item or tissue missing from every case—never logged as unusual alone', emits: ['for:pat-miss'] },
        { id: 'clerical', label: 'Every death certificate signed by the same quiet official or handled by the same facility', emits: ['for:pat-clerk'] }
      ],
      fact: { kind: 'clue', subject: 'case pattern', attribute: 'connecting trace', statement: 'Separate cases connect through: {v}.' }
    },
    {
      id: 'FR-004', category: 'conflict', mode: 'single', priority: 40,
      when: { any: ['genre:forensic'] },
      prompt: 'What institutional or procedural obstacle actively prevents the truth from entering the record?',
      why: 'In forensic horror, truth dies inside bureaucracy: lost chain-of-custody, mislabeled jars, and bosses who hate open files.',
      opportunities: 'Make the paperwork barrier feel painfully real.',
      complications: 'Let the investigator break protocol—putting their own credibility on the line.',
      options: [
        { id: 'custody', label: 'Key samples quietly vanish from cold storage with a clean chain-of-custody signature', emits: ['for:obs-lost'] },
        { id: 'juris', label: 'Jurisdiction is abruptly transferred to a sealed agency that takes every photograph and backup', emits: ['for:obs-jur'] },
        { id: 'discred', label: 'The lab’s results are flagged as contamination, making the investigator look unstable', emits: ['for:obs-lab'] },
        { id: 'witness', label: 'Every witness recants on the same afternoon using suspiciously calm, identical phrasing', emits: ['for:obs-wit'] }
      ],
      fact: { kind: 'conflict', subject: 'forensic cover-up', attribute: 'procedural wall', statement: 'The official record is suppressed when: {v}.' }
    },
    {
      id: 'FR-005', category: 'revelation', mode: 'single', priority: 45,
      when: { any: ['genre:forensic'] },
      prompt: 'What chilling realization flips the entire case reconstruction upside down?',
      why: 'The strongest forensic turn re-reads every piece of physical evidence already shown to the reader.',
      opportunities: 'Plant the key clue in plain sight during the very first autopsy or walkthrough.',
      complications: 'Make sure the re-reading holds up logically.',
      options: [
        { id: 'willing', label: 'The marks weren’t defense wounds—the victim cooperated, or inflicted the final stage themselves', emits: ['for:rev-will'] },
        { id: 'alive', label: 'The evidence proves the subject was still conscious—or still changing—long after death was called', emits: ['for:rev-alive'] },
        { id: 'staged', label: 'The scene wasn’t left behind by a killer—it was a meticulous display meant specifically for this investigator', emits: ['for:rev-msg'] },
        { id: 'wrongside', label: 'The investigator’s own prior casework accidentally pointed the perpetrator toward the next victim', emits: ['for:rev-aide'] }
      ],
      fact: { kind: 'revelation', subject: 'case reversal', attribute: 're-read evidence', statement: 'The forensic evidence flips completely when it reveals: {v}.' }
    },
    {
      id: 'FR-006', category: 'aftermath', mode: 'single', priority: 50,
      when: { any: ['genre:forensic'] },
      prompt: 'What single unanswered file detail haunts the investigator after the case is closed?',
      why: 'Real horror refuses tidy case-closed stamps; one unindexed specimen or extra photograph keeps the dread alive.',
      opportunities: 'End on a clinical dictation line or evidence bag label.',
      complications: 'Keep the tone cold and procedural to maximize the chill.',
      options: [
        { id: 'extra', label: 'An extra evidence bag or slide sitting in the locker with tomorrow’s date already typed on it', emits: ['for:end-date'] },
        { id: 'unknown', label: 'The killer is caught—yet the original impossible physical anomaly still has no natural explanation', emits: ['for:end-anom'] },
        { id: 'voice', label: 'Listening back to their own autopsy dictation and hearing a faint second voice answering from the table', emits: ['for:end-tape'] },
        { id: 'newcase', label: 'A fresh intake sheet sliding under the door showing the exact same microscopic trace', emits: ['for:end-next'] }
      ],
      fact: { kind: 'ending', subject: 'forensic coda', attribute: 'open residue', statement: 'After the file closes, dread lingers through: {v}.' }
    }
  ]);

  // ==================== SURREALIST & WEIRD HORROR (6) ====================
  Q.addBank('surrealist', 'Surrealist & Weird horror', [
    {
      id: 'SR-001', category: 'abnormality', mode: 'single', priority: 25,
      when: { any: ['genre:surrealist', 'genre:weird-fiction'] },
      prompt: 'What impossible rule does everyone in the room accept as completely normal?',
      why: 'Surrealist horror achieves pure dream-dread when the narrator is the only one unsettled by an absurd, calm consensus.',
      opportunities: 'Have characters politely explain the absurd rule using soothing everyday etiquette.',
      complications: 'Pick ONE clear surreal premise and obey its logic rigorously rather than piling random weirdness.',
      options: [
        { id: 'object', label: 'An ordinary household object or animal is treated with solemn legal or familial authority', emits: ['sur:rule-obj'] },
        { id: 'time', label: 'A specific hour of the day repeats, skips, or belongs to someone else—and everyone adjusts their clocks', emits: ['sur:rule-time'] },
        { id: 'body', label: 'People quietly trade, lend, or misplace sensory functions or memories like coats at a party', emits: ['sur:rule-body'] },
        { id: 'etiquette', label: 'An impossible guest, void, or hole in the floor sits in the room and mentioning it is considered rude', emits: ['sur:rule-rude'] }
      ],
      fact: { kind: 'rule', subject: 'dream logic', attribute: 'accepted impossibility', statement: 'Everyone calmly accepts the surreal rule that: {v}.' }
    },
    {
      id: 'SR-002', category: 'manifestation', mode: 'single', priority: 30,
      when: { any: ['genre:surrealist', 'genre:weird-fiction'] },
      prompt: 'What everyday sensory boundary blurs or swaps inside this story?',
      why: 'Weird fiction unsettles the body by crossing sensory wires—light that feels wet, silence that smells like copper, furniture that breathes.',
      opportunities: 'Use one recurring synaesthetic image across the story as a barometer of reality thinning.',
      complications: 'Keep the language crisp and plain so the weirdness shines instead of drowning in purple adjectives.',
      options: [
        { id: 'syn', label: 'Sounds leave physical marks or temperatures on skin and walls', emits: ['sur:sen-sound'] },
        { id: 'matter', label: 'Rigid surfaces (porcelain, plaster, glass) occasionally yield like warm wax or flesh', emits: ['sur:sen-soft'] },
        { id: 'scale', label: 'Familiar distances and proportions subtly breathe—doors shrinking, tables stretching mid-meal', emits: ['sur:sen-scale'] },
        { id: 'shadow', label: 'Reflections, shadows, or photographs lag slightly behind the living—or arrive a beat early', emits: ['sur:sen-lag'] }
      ],
      fact: { kind: 'manifestation', subject: 'sensory bleed', attribute: 'reality slippage', statement: 'Reality thins through the sensory distortion of: {v}.' }
    },
    {
      id: 'SR-003', category: 'emotion', mode: 'single', priority: 35,
      when: { any: ['genre:surrealist', 'genre:weird-fiction'] },
      prompt: 'What emotional truth hides underneath the story’s surreal dream logic?',
      why: 'The best surreal horror isn’t random nonsense—it externalizes a real human terror (grief, bureaucracy, bodily shame, abandonment) into literal shape.',
      opportunities: 'Never announce the metaphor outright; let the reader feel it in their ribs.',
      complications: 'Keep the literal events genuinely dangerous, never “just a dream.”',
      options: [
        { id: 'grief', label: 'Unprocessed grief turning absence into a physical space or uncanny double', emits: ['sur:core-grief'] },
        { id: 'shame', label: 'Private shame or guilt growing visibly into the walls, clothes, or weather', emits: ['sur:core-shame'] },
        { id: 'bureau', label: 'Helplessness before an absurd, polite system whose rules shift whenever you obey them', emits: ['sur:core-sys'] },
        { id: 'estrang', label: 'Sudden estrangement from one’s own home, language, or loved ones', emits: ['sur:core-home'] }
      ],
      fact: { kind: 'theme', subject: 'surreal core', attribute: 'emotional engine', statement: 'Beneath its dream logic, the story is powered by: {v}.' }
    },
    {
      id: 'SR-004', category: 'conflict', mode: 'single', priority: 40,
      when: { any: ['genre:surrealist', 'genre:weird-fiction'] },
      prompt: 'What happens whenever the protagonist tries to impose normal logic on the surreal world?',
      why: 'Dream-horror escalates when rational resistance makes the world politely tighten around you.',
      opportunities: 'Show the protagonist trying practical everyday fixes—calling support, checking receipts, locking doors—only to watch them warp.',
      complications: 'Keep the world’s responses weirdly courteous and calm.',
      options: [
        { id: 'comply', label: 'Other people grow concerned for their sanity and gently guide them back into the absurdity', emits: ['sur:res-care'] },
        { id: 'multiply', label: 'Fixing one impossible detail causes two more to sprout quietly in its place', emits: ['sur:res-mult'] },
        { id: 'erase', label: 'The rational proof they rely on—maps, contacts, dates—alters itself to match the nightmare', emits: ['sur:res-edit'] },
        { id: 'punish', label: 'Pointing directly at the anomaly makes it notice the protagonist for the first time', emits: ['sur:res-look'] }
      ],
      fact: { kind: 'conflict', subject: 'rational pushback', attribute: 'world reaction', statement: 'When the protagonist insists on normal logic: {v}.' }
    },
    {
      id: 'SR-005', category: 'symbolism', mode: 'single', priority: 45,
      when: { any: ['genre:surrealist', 'genre:weird-fiction'] },
      prompt: 'What recurring mundane image turns uncanny through sheer repetition?',
      why: 'In surrealism, ordinary objects—a porcelain cup, a ringing phone, a yellow wallpaper seam—become hypnotic anchors.',
      opportunities: 'Place it three times with one subtle escalation each time.',
      complications: 'Choose something plain and brightly lit rather than gothic clichés.',
      options: [
        { id: 'domestic', label: 'A humming appliance, kettle, or telephone ringing with nobody on the line—yet someone breathing', emits: ['sur:img-app'] },
        { id: 'nature', label: 'Out-of-place natural detail—moths, salt, grass, or seawater—emerging indoors', emits: ['sur:img-nat'] },
        { id: 'paper', label: 'Forms, tickets, or photographs whose printed ink subtly changes between readings', emits: ['sur:img-pap'] },
        { id: 'double', label: 'Two identical everyday objects where only one should exist—neither quite the original', emits: ['sur:img-dup'] }
      ],
      fact: { kind: 'symbol', subject: 'surreal anchor', attribute: 'recurring image', statement: 'The mundane anchor turned uncanny by repetition is: {v}.' }
    },
    {
      id: 'SR-006', category: 'ending', mode: 'single', priority: 50,
      when: { any: ['genre:surrealist', 'genre:weird-fiction'] },
      prompt: 'How does the ending refuse to wake up cleanly?',
      why: '“It was all a dream” kills weird fiction; the real chill is waking into daylight and realizing the dream logic stayed in your pocket.',
      opportunities: 'End on a crisp, serene image that makes total dream-sense and zero waking-sense.',
      complications: 'Avoid explaining the surreal premise at the finish line.',
      options: [
        { id: 'accept', label: 'The protagonist stops fighting the impossible rule and finds a terrifying relief in obeying it', emits: ['sur:end-acc'] },
        { id: 'bleed', label: 'Normal life resumes—except one surreal object or gesture has quietly become permanent', emits: ['sur:end-bleed'] },
        { id: 'loop', label: 'The final scene opens smoothly back onto page one with one unsettling substitution', emits: ['sur:end-loop'] },
        { id: 'still', label: 'A quiet, sunlit image that looks peaceful until the reader counts what is missing', emits: ['sur:end-miss'] }
      ],
      fact: { kind: 'ending', subject: 'surreal coda', attribute: 'waking bleed', statement: 'The surreal ending seals its spell by: {v}.' }
    }
  ]);

  // ==================== SOCIAL HORROR (6) ====================
  Q.addBank('social', 'Social horror', [
    {
      id: 'SO-001', category: 'social', mode: 'single', priority: 25,
      when: { any: ['genre:social'] },
      prompt: 'What polite social hierarchy or unspoken status code powers the nightmare?',
      why: 'Social horror weaponizes belonging, class, hospitality, and etiquette—making conformity feel mandatory and dissent look rude or crazy.',
      opportunities: 'Let the protagonist be invited into an exclusive circle whose rules are never printed, only enforced by smiles.',
      complications: 'Keep the insiders articulate, fashionable, and charming rather than blunt thugs.',
      options: [
        { id: 'wealth', label: 'An ultra-privileged enclave, retreat, or benefactor circle where gratitude buys ownership', emits: ['soc:hier-wealth'] },
        { id: 'neighbor', label: 'An immaculate neighborhood, HOA, or town board obsessed with harmony and spotless appearances', emits: ['soc:hier-suburb'] },
        { id: 'clique', label: 'An elite academy, creative fellowship, or workplace where exhaustion and secrecy are prized', emits: ['soc:hier-elite'] },
        { id: 'family', label: 'A tight-knit extended family or dynasty where loyalty outweighs every crime', emits: ['soc:hier-kin'] }
      ],
      fact: { kind: 'social', subject: 'social engine', attribute: 'status hierarchy', statement: 'The social horror is powered by: {v}.' }
    },
    {
      id: 'SO-002', category: 'conflict', mode: 'single', priority: 30,
      when: { any: ['genre:social'] },
      prompt: 'How do polite bystanders gaslight the protagonist when they point out something monstrous?',
      why: 'The sharpest sting of social horror is realizing the room would rather silence the witness than spoil dinner.',
      opportunities: 'Stage a bright social gathering—brunch, reception, dinner party—where dread sits right at the table.',
      complications: 'Make the bystanders’ excuses sound maddeningly reasonable on the surface.',
      options: [
        { id: 'tone', label: 'Policing their tone—“You’re making everyone uncomfortable” instead of addressing the fact', emits: ['soc:gas-tone'] },
        { id: 'concern', label: 'Weaponizing wellness—“You’ve been under so much stress lately, let’s get you some air”', emits: ['soc:gas-care'] },
        { id: 'joke', label: 'Laughing it off as charming eccentricity so pushing further looks humorless and paranoid', emits: ['soc:gas-joke'] },
        { id: 'debt', label: 'Reminding them how lucky and grateful they should be to have been invited here at all', emits: ['soc:gas-debt'] }
      ],
      fact: { kind: 'conflict', subject: 'social silencing', attribute: 'polite gaslighting', statement: 'Bystanders silence alarm by: {v}.' }
    },
    {
      id: 'SO-003', category: 'vulnerability', mode: 'single', priority: 35,
      when: { any: ['genre:social'] },
      prompt: 'What makes the protagonist acutely vulnerable to this group’s approval or patronage?',
      why: 'Walking away from a dinner party is easy—unless your rent, career, visa, or loved one’s future depends on smiling through dessert.',
      opportunities: 'Establish the material stake early so every forced smile aches.',
      complications: 'Avoid making the protagonist greedy; make the need deeply human.',
      options: [
        { id: 'precarious', label: 'Financial precarity—a scholarship, lease, job, or medical bill they cannot lose', emits: ['soc:vul-money'] },
        { id: 'outsider', label: 'Being the sole newcomer or outsider hyper-aware of every unspoken etiquette test', emits: ['soc:vul-out'] },
        { id: 'partner', label: 'A partner or loved one who desperately wants this group’s acceptance', emits: ['soc:vul-love'] },
        { id: 'ambition', label: 'A once-in-a-lifetime door finally opening after years of closed rooms', emits: ['soc:vul-door'] }
      ],
      fact: { kind: 'character', subject: 'social leverage', attribute: 'protagonist vulnerability', statement: 'The group holds leverage over the protagonist via: {v}.' }
    },
    {
      id: 'SO-004', category: 'secrets', mode: 'single', priority: 40,
      when: { any: ['genre:social'] },
      prompt: 'Who quietly pays the hidden price for this community’s effortless comfort?',
      why: 'Social horror exposes the human machinery tucked beneath polished floors.',
      opportunities: 'Show the protagonist noticing the quiet staff, missing predecessor, or fine-print clause everyone else steps around.',
      complications: 'Treat the exploited people as full human beings, never props.',
      options: [
        { id: 'servants', label: 'Silent staff, caretakers, or seasonal workers whose strange compliance nobody questions', emits: ['soc:cost-staff'] },
        { id: 'guests', label: 'Rotating “honored guests” or fellows who never quite leave at the end of the season', emits: ['soc:cost-guest'] },
        { id: 'scapegoat', label: 'One designated scapegoat or black sheep sacrificed whenever tension rises', emits: ['soc:cost-goat'] },
        { id: 'neighbors', label: 'An adjacent marginalized community quietly drained so this enclave stays immaculate', emits: ['soc:cost-edge'] }
      ],
      fact: { kind: 'revelation', subject: 'hidden price', attribute: 'who pays', statement: 'The enclave’s comfort is secretly paid by: {v}.' }
    },
    {
      id: 'SO-005', category: 'climax', mode: 'single', priority: 45,
      when: { any: ['genre:social'] },
      prompt: 'What breaks the polite veneer at the climax?',
      why: 'Social horror culminates when etiquette snaps—revealing the teeth underneath the linen tablecloth.',
      opportunities: 'Stage the rupture in the middle of a formal event—a toast, auction, ceremony, or dinner.',
      complications: 'Let the hosts stay eerily calm even while locking the doors.',
      options: [
        { id: 'toast', label: 'Refusing to drink, sign, or applaud during the central gathering—making every smile vanish at once', emits: ['soc:clx-toast'] },
        { id: 'expose', label: 'Dragging the hidden evidence directly into the sunlit room in front of all guests', emits: ['soc:clx-show'] },
        { id: 'offer', label: 'Being casually offered a seat at the real table—proving they passed the test by staying quiet so long', emits: ['soc:clx-seat'] },
        { id: 'hunt', label: 'The group calmly locking the gates and switching from hospitality to organized containment', emits: ['soc:clx-lock'] }
      ],
      fact: { kind: 'climax', subject: 'broken veneer', attribute: 'mask slips', statement: 'The polite facade shatters when: {v}.' }
    },
    {
      id: 'SO-006', category: 'ending', mode: 'single', priority: 50,
      when: { any: ['genre:social'] },
      prompt: 'How does polite society rewrite what happened afterward?',
      why: 'The chilling aftershock of social horror is watching the narrative get smoothly laundered by morning.',
      opportunities: 'Show a press release, rumor, or casual coffee conversation erasing the truth.',
      complications: 'Make sure the protagonist’s choice still leaves an indelible mark.',
      options: [
        { id: 'spin', label: 'The tragedy is spun as a “sad mental health episode” while the estate hosts next season’s gala', emits: ['soc:end-spin'] },
        { id: 'bought', label: 'The protagonist accepts the quiet settlement—and realizes they now dress and speak like the hosts', emits: ['soc:end-buy'] },
        { id: 'viral', label: 'They leak the truth—only to watch the public treat it as entertainment and move on in a week', emits: ['soc:end-shrug'] },
        { id: 'ruin', label: 'The enclave falls—yet every guest simply scatters to build gentler versions elsewhere', emits: ['soc:end-seed'] }
      ],
      fact: { kind: 'ending', subject: 'social aftermath', attribute: 'laundered truth', statement: 'Afterward, polite society handles what happened by: {v}.' }
    }
  ]);

  // ==================== ENVIRONMENTAL & ECO-HORROR (6) ====================
  Q.addBank('environmental', 'Environmental horror', [
    {
      id: 'EV-001', category: 'abnormality', mode: 'single', priority: 25,
      when: { any: ['genre:environmental', 'setting:wild'] },
      prompt: 'What subtle ecological anomaly first signals that nature is no longer behaving normally here?',
      why: 'Eco-horror starts small and observational: wrong bird silence, warm groundwater, spores growing in neat rows.',
      opportunities: 'Anchor the first scene in an ordinary field check, garden chore, or weather watch.',
      complications: 'Ground it in plausible biology before tipping into the uncanny.',
      options: [
        { id: 'silence', label: 'Total absence of insects and birds—replaced by one uncanny, rhythmic natural sound', emits: ['env:sig-quiet'] },
        { id: 'flora', label: 'Fungi, roots, or algae colonizing concrete, glass, and living tissue at alarming speed', emits: ['env:sig-grow'] },
        { id: 'water', label: 'Local groundwater turning warm, faintly sweet, or luminescent after rain', emits: ['env:sig-water'] },
        { id: 'fauna', label: 'Wildlife losing all fear of humans and gathering quietly along windows and porch steps', emits: ['env:sig-fauna'] }
      ],
      fact: { kind: 'clue', subject: 'ecological anomaly', attribute: 'first omen', statement: 'The environment first signals wrongness through: {v}.' }
    },
    {
      id: 'EV-002', category: 'source', mode: 'single', priority: 30,
      when: { any: ['genre:environmental'] },
      prompt: 'What human trespass or extraction awakened—or provoked—this ecological shift?',
      why: 'Environmental horror gains moral teeth when the ecosystem is answering something humans poured, buried, or cracked open.',
      opportunities: 'Make the trespass mundane and profitable—drilling, dumping, clear-cutting, thawing permafrost.',
      complications: 'Avoid preachy speeches; show the rusting equipment and the land’s silent answer.',
      options: [
        { id: 'thaw', label: 'Thawing permafrost, drained wetlands, or deep drilling releasing something ancient and dormant', emits: ['env:src-thaw'] },
        { id: 'waste', label: 'Decades of buried industrial runoff quietly mutating local flora into a hungry new organism', emits: ['env:src-waste'] },
        { id: 'clear', label: 'Bulldozing an old-growth boundary or aquifer that kept two ecosystems separated', emits: ['env:src-cut'] },
        { id: 'indiff', label: 'No human guilt at all—nature simply evolved a new niche, and humans fit inside it', emits: ['env:src-niche'] }
      ],
      fact: { kind: 'mechanism', subject: 'ecological trigger', attribute: 'root cause', statement: 'The environmental horror was triggered by: {v}.' }
    },
    {
      id: 'EV-003', category: 'manifestation', mode: 'single', priority: 35,
      when: { any: ['genre:environmental'] },
      prompt: 'How does the environment begin quietly reclaiming human bodies or shelters?',
      why: 'The deepest eco-horror erases the border between “indoors” and “outdoors”—and between human skin and soil.',
      opportunities: 'Track the breach step by step: porch → windowsill → pipes → lungs.',
      complications: 'Pair dread with strange, lush beauty so the takeover feels mesmerizing as well as terrifying.',
      options: [
        { id: 'spores', label: 'Airborne pollen or spores causing vivid shared calm—while roots take hold in the lungs', emits: ['env:rec-spore'] },
        { id: 'rot', label: 'Structures softening and sprouting overnight until doors can no longer open or shut', emits: ['env:rec-rot'] },
        { id: 'mimic', label: 'Plants or insects learning to mimic human voices, warmth, or silhouettes', emits: ['env:rec-mimic'] },
        { id: 'weather', label: 'A localized microclimate—endless heat, fog, or salt-rain—isolating the zone from help', emits: ['env:rec-wx'] }
      ],
      fact: { kind: 'manifestation', subject: 'ecological reclamation', attribute: 'how it invades', statement: 'The environment reclaims the human world via: {v}.' }
    },
    {
      id: 'EV-004', category: 'conflict', mode: 'single', priority: 40,
      when: { any: ['genre:environmental'] },
      prompt: 'What splits the human survivors inside the affected zone?',
      why: 'When survival tools fail, people divide between fighting nature, profiting from it, or surrendering to it.',
      opportunities: 'Let someone the protagonist loves genuinely begin to welcome the ecological change.',
      complications: 'Give every faction a rational survival argument.',
      options: [
        { id: 'quarantine', label: 'Outside authorities sealing the perimeter with the residents still inside to contain spread', emits: ['env:spl-quar'] },
        { id: 'denial', label: 'Town or company leaders insisting the readings are normal so tourism or extraction won’t halt', emits: ['env:spl-deny'] },
        { id: 'embrace', label: 'Infected neighbors growing serene and trying gently to pull the protagonist out of their mask', emits: ['env:spl-calm'] },
        { id: 'harvest', label: 'A rival group trying to bottle, study, or weaponize the phenomenon instead of fleeing', emits: ['env:spl-use'] }
      ],
      fact: { kind: 'conflict', subject: 'human fracture', attribute: 'divided response', statement: 'Inside the affected zone, humans fracture over: {v}.' }
    },
    {
      id: 'EV-005', category: 'climax', mode: 'single', priority: 45,
      when: { any: ['genre:environmental'] },
      prompt: 'What forces the final confrontation with the living landscape?',
      why: 'You cannot shoot a forest or punch an atmosphere; the climax must hinge on crossing the zone, burning a bridge, or choosing what to save.',
      opportunities: 'Put the protagonist’s physical breath, water, or shelter on the line.',
      complications: 'Keep the environment terrifyingly vast and indifferent.',
      options: [
        { id: 'cross', label: 'A desperate crossing through the heart of the blooming zone before visibility or air gives out', emits: ['env:clx-cross'] },
        { id: 'burn', label: 'Setting a firebreak or collapsing a shaft—knowing it will destroy the only home they knew', emits: ['env:clx-burn'] },
        { id: 'filter', label: 'Their last seal, mask, or safe room failing while the night outside pushes against the glass', emits: ['env:clx-seal'] },
        { id: 'adapt', label: 'Realizing escape is impossible—and choosing how much of themselves to keep when the barrier drops', emits: ['env:clx-drop'] }
      ],
      fact: { kind: 'climax', subject: 'ecological crisis', attribute: 'final crucible', statement: 'The environmental climax forces: {v}.' }
    },
    {
      id: 'EV-006', category: 'aftermath', mode: 'single', priority: 50,
      when: { any: ['genre:environmental'] },
      prompt: 'What quiet botanical or weather sign at the end proves the boundary is already broken?',
      why: 'Eco-horror ends best on a single tiny seed, spore, or crack in distant pavement.',
      opportunities: 'Contrast a bright, ordinary city or highway with one unmistakable green or glistening detail.',
      complications: 'Never preach; let the image carry the whole weight.',
      options: [
        { id: 'seed', label: 'A single unmistakable bloom or spore thread sprouting from a clean city sidewalk miles away', emits: ['env:end-seed'] },
        { id: 'breath', label: 'The protagonist exhaling on cold glass—and seeing faint pollen or warmth that shouldn’t be there', emits: ['env:end-lung'] },
        { id: 'map', label: 'Satellite or weather maps showing the silent green zone quietly expanding another mile overnight', emits: ['env:end-map'] },
        { id: 'quiet', label: 'Nature reclaiming the ruin in breathtaking stillness—as if humans were only ever a brief weather event', emits: ['env:end-calm'] }
      ],
      fact: { kind: 'ending', subject: 'ecological coda', attribute: 'unstoppable trace', statement: 'The final proof that nature won is: {v}.' }
    }
  ]);
})(typeof window !== 'undefined' ? window : globalThis);
