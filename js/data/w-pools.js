/* Wildcard pools (v5.1 Wave 1 expansion). Original curated lists, Ritual & Reliquary.
   An item is a string, or [text, minimum intensity] for items too strong for subtle draws.
   HISTORY items are documented practices, summarised briefly; fiction is added only by the templates. */
(function (root) {
  'use strict';
  const W = root.AOF.W;

  W.addPools({
    roles: [
      'the youngest novice', 'the night porter', 'an archivist', 'a midwife', 'the bell-ringer', 'a widowed groundskeeper',
      'a visiting inspector', 'the cook', 'a choir child', 'an embalmer’s apprentice', 'a retired surgeon',
      'the person who signs the death certificates', 'a translator', 'a lodger who pays in cash', 'the eldest daughter',
      'a seminary dropout', 'the anatomy demonstrator', 'a locksmith', 'a hospice volunteer', 'a taxidermist', 'the laundress',
      'a portrait photographer', 'the village schoolteacher',
      'the night-shift orderly', 'the intake clerk', 'the compliance auditor', 'the maintenance technician', 'the quiet supervisor',
      'a former resident who stayed on as staff', 'the person who delivers supplies before dawn', 'a trusted family friend',
      'the estate executor', 'a pediatric sleep technician', 'the building superintendent', 'a forensic photographer',
      'the county surveyor', 'a live-in caretaker', 'an elderly neighbor who never closes her blinds', 'a junior triage nurse',
      'the probate appraiser', 'a restoration carpenter', 'the church organist', 'a quiet night dispatcher'
    ],
    places: [
      'the refectory', 'the bell tower', 'the cold room', 'a dry well', 'the laundry', 'a chapel now used for storage',
      'the attic nursery', 'a records room below the waterline', 'the greenhouse', 'the pantry', 'a corridor that was bricked up',
      'the infirmary', 'a lecture theatre with tiered benches', 'the ossuary', 'a railway waiting room', 'the walled garden',
      'a stairwell that does not appear on the floor plan', 'the sacristy', 'the boiler room', 'a guest room nobody is given',
      'the intake corridor', 'the weighing bay', 'the break room with the flickering tube', 'the locked filing basement',
      'the loading dock at shift change', 'the observation gallery behind tinted glass', 'the empty stairwell between floors',
      'the root cellar behind the furnace', 'the sunroom whose windows are painted shut', 'the crawlspace beneath the nursery',
      'the municipal cold-storage annex', 'the wet mudroom by the back porch', 'the fourth-floor exam suite',
      'the glass conservatory at midnight', 'the narrow service hallway behind the lobby', 'the drained indoor pool'
    ],
    objects: [
      'a hymnal with one page sewn shut', 'a jar of milk teeth', 'a reliquary with an empty window', 'a wax hand',
      'a sampler stitched in human hair', 'a pocket watch stopped at noon', 'a child’s shoe nailed above a door',
      'a bell without a clapper', 'a spool of surgical thread', 'a mirror kept under a sheet', 'a ledger of names with no dates',
      'a key that fits no lock in the house', 'a tin of communion wafers', 'a plaster death mask',
      'a specimen jar labelled in the narrator’s own handwriting', 'a baptismal font filled with soil', 'a glass eye in a velvet box',
      'a set of dentures in a christening gown', 'a photograph with one face scratched out', 'a measuring tape marked in an unknown unit',
      'a laminated ID badge with a scratched-out photo', 'a carbon-copy transfer form signed in advance', 'a stainless-steel clipboard with two sets of numbers',
      'a keycard that opens a wing nobody admits exists', 'a folded uniform still warm from the dryer', 'a glass vial marked only with a date',
      'a brass door chain mounted on the outside of a bedroom', 'a baby monitor picking up calm breathing from an empty room',
      'a sealed manila intake folder bearing tomorrow’s date', 'a spare house key left warm on the kitchen table',
      'a cassette tape labelled DO NOT PLAY AFTER SHIFT', 'a woven straw figure pinned neatly behind the curtains',
      'a silver locket containing a tightly folded strip of hospital wristband', 'an architect’s blueprint showing an extra windowless room'
    ],
    materials: [
      'wax', 'bone', 'tallow', 'lead', 'glass', 'linen', 'horsehair', 'ivory', 'rust', 'resin', 'salt', 'lime', 'ash',
      'beeswax', 'slate', 'wet plaster', 'milk', 'candle soot', 'stainless steel', 'cold tile', 'bleached cotton', 'carbon paper',
      'scuffed linoleum', 'fresh mortar', 'cracked porcelain', 'surgical gauze', 'tarnished copper', 'heavy velvet', 'dry chalk', 'frosted glass'
    ],
    ritualActs: [
      'the washing of feet', 'a vigil kept through the night', 'the shaving of the head', 'the binding of the hands',
      'meals eaten in total silence', 'a public confession', 'anointing with oil', 'the naming of a new member',
      'the measuring of the body', 'the cutting of hair', 'a procession around the walls', 'the burial of a small token',
      'the weekly weigh-in and signature', 'the quiet handover at shift change', 'the mandatory compliance check',
      'the annual boundary walk before first frost', 'the silent toast to the vacant chair', 'the scrubbing of the threshold before dawn',
      'the reciting of intake numbers before lights out', 'the sealing of every mirror during storms',
      ['bloodletting at the new moon', 3], ['the sewing shut of a garment while it is worn', 3], ['the removal of a tooth', 3],
      ['the slow replacement of personal belongings with numbered duplicates', 3], ['the calm grafting of tissue under bright lamps', 4]
    ],
    hiddenPurposes: [
      'to keep something asleep', 'to record who has already been changed', 'to feed something that never appears',
      'to count the living', 'to keep a promise made centuries ago', 'to stop time inside the walls', 'to find out who is lying',
      'to choose the next one', 'to keep the founder company', 'to teach the body to obey',
      'to prove to outside auditors that everyone stayed voluntarily', 'to test how much discomfort polite people will ignore',
      'to keep the local soil fertile for one more season', 'to blot out the memory of whoever lived here before',
      'to calibrate a threshold that only opens once a decade', 'to train the next keeper without telling them they applied',
      'to keep the dead from noticing they are no longer breathing', 'to sort newcomers into staff and supply',
      'to hold a debt off the rest of the town for another winter', 'to measure how quietly a person can be erased',
      ['to make the body ready for another occupant', 3], ['to harvest something the members do not know they grow', 4],
      ['to overwrite a living person with an earlier resident’s muscle memory', 4], ['to keep the house’s extra rooms fed so they stop expanding', 3]
    ],
    sensations: [
      'a tooth loosening', 'skin that feels a size too small', 'a pulse in the wrong place', 'cold spreading from the wrist',
      'numb lips', 'the ache of an old fracture', 'pressure behind the eyes', 'an itch beneath a fingernail', 'the taste of coins',
      'heat in the palms', 'a stiffness in the jaw on waking', 'a faint sweet warmth beneath cold plaster',
      'ears popping as if descending underground', 'a dry metallic film across the back teeth', 'hair rising along the nape in dead still air',
      'an inexplicable chill on only one side of the face', 'a soft vibration felt through bare soles on tile',
      'the sudden phantom weight of a hand resting on a shoulder', 'soreness along a scar that has not fully appeared yet',
      'a brief painless blankness where a finger meets cold glass', 'the taste of salt water in a dry room',
      ['the feeling of something turning over beneath the ribs', 3], ['a quiet click inside the collarbone whenever someone speaks their name', 3],
      ['skin going waxen and cool while the pulse speeds up', 4]
    ],
    sounds: [
      'a hymn sung one beat behind', 'a knock with no echo', 'breathing inside the wall', 'a bell ringing the wrong hour',
      'dripping that keeps perfect time', 'a voice reading names', 'rain on a roof that is not there', 'chairs scraping overhead',
      'a cough answered from another room', 'scissors in the next room',
      'a fluorescent ballast humming a half-step flat', 'a heavy bolt sliding shut on the far side of the door', 'a badge reader beeping in an empty wing',
      'bare feet padding down a locked hallway', 'a stainless tray rolling past at 3:14 a.m.', 'a kettle boiling dry in an empty house',
      'fingernails testing the far side of painted drywall', 'a wall clock ticking backward for three beats', 'polite applause from a darkened room',
      'a baby monitor static clearing into a calm whispered apology', 'dry leaves scraping across an attic floor with no windows',
      'a telephone ringing once every night on an unplugged line', 'a slow rhythmic tapping inside the radiator pipes',
      'two people humming the exact same lullaby out of sync', 'a dog stopping dead mid-bark outside the threshold', 'water draining from a tub nobody filled'
    ],
    times: [
      'at the hour of Compline', 'on the first frost', 'every fortieth day', 'at every birth in the village',
      'during the annual inventory', 'when the clocks are wound', 'on the night before a wedding', 'at the change of shift',
      'on the anniversary of the founding', 'whenever someone new arrives',
      'ten minutes before dawn', 'every Tuesday after inspection', 'during the quiet half-hour between shifts',
      'at high noon in cloudless daylight', 'whenever the tide covers the causeway', 'on the last Sunday of October',
      'during the three minutes the emergency generator switches over', 'every night when the porch lights click off',
      'the morning after a funeral', 'whenever an outside visitor leaves the gate'
    ],
    institutions: [
      'a teaching hospital', 'a convent school', 'a lighthouse service', 'a seed bank', 'a municipal archive',
      'a museum of anatomy', 'a boarding school', 'a county mortuary', 'a quarantine station', 'a family firm of undertakers',
      'a parish council', 'a home for retired clergy', 'a wax museum',
      'a private rehabilitation center', 'a licensed processing facility', 'a regional health directorate', 'a residential care trust',
      'a coastal sleep clinic', 'an endowed historical foundation', 'a gated wellness retreat', 'a county probate office',
      'a private archival depository', 'an agricultural research station', 'a quiet neighborhood association'
    ],
    relationships: [
      'twin sisters', 'a mother and the daughter who nursed her', 'two novices who share a cell',
      'a surgeon and the patient he saved', 'a widow and her late husband’s brother', 'a teacher and a former pupil',
      'an abbess and her chosen successor', 'two brothers who inherited one house', 'a nurse and the man she sits with each night',
      'two night-shift coworkers who never speak outside the gate', 'partners who promised never to keep secrets', 'a clerk and the supervisor who hired them',
      'a caretaker and the sole remaining heir', 'estranged siblings clearing out a parent’s house', 'an archivist and a nervous donor',
      'a newlywed couple moving into an inherited home', 'a doctor and the junior intern who notices the charts', 'two childhood friends who survived the same summer',
      'a landlord and a tenant who never leaves room 4B', 'a hospice aide and the family who refuses to visit',
      'an inspector and the polite facility director', 'a translator and the collector who bought the manuscript',
      'two neighbors sharing a thin party wall', 'a parent and a child who just came back from the woods'
    ],
    emotions: [
      'reverence', 'revulsion', 'gratitude', 'resentment', 'relief', 'shame', 'longing', 'suspicion', 'tenderness', 'envy',
      'pride', 'homesickness', 'complicity', 'quiet pity', 'humiliation', 'numbness', 'curiosity', 'politeness',
      'exhausted obedience', 'guilty comfort', 'protective dread', 'uneasy admiration'
    ],
    routines: [
      'the morning bell', 'folding the laundry', 'counting the silver', 'feeding the stove', 'the evening roll call',
      'checking the locks', 'washing the dead', 'setting the table', 'winding the clocks', 'airing the rooms',
      'logging the shift ledger', 'sanitizing the intake bay', 'checking every door badge before lights out',
      'taking evening temperatures down the ward', 'watering the sunroom plants before dusk', 'reading the bedtime story at eight',
      'signing the visitor log at the reception desk', 'pouring tea for the afternoon inspection', 'locking the cellar grate before rain',
      'wiping down the stainless counters before dawn', 'sweeping the front threshold every morning', 'sorting the mail by room number',
      'tuning the baby monitor before sleep', 'checking the mirror before stepping into the hall'
    ],
    changes: [
      'the bell is never rung again', 'one place too many is laid at dinner', 'the routine simply stops and nobody asks why',
      'everyone begins to agree with the abbess', 'the narrator’s handwriting changes', 'the hymn gains a verse no one taught them',
      'the windows are left open all winter', 'names stop being used',
      'the official count no longer matches the number of beds', 'someone’s name disappears from last week’s log as if they never worked there',
      'a locked wing suddenly stands wide open with fresh paint', 'the dog refuses to cross the kitchen threshold',
      'every clock in the building stops three minutes early', 'the hallway smells of clean bleach even on empty weekends',
      'all the photographs turn subtly warmer toward one stranger in the back row', 'the spare key returns to the hook still warm',
      'everyone starts apologizing to an empty chair', 'a child begins speaking in the calm cadence of the director',
      'the wallpaper peels back to show fresh tally marks dated next month', 'a doorway appears along a wall that used to hold only bookshelves',
      'the patient who never spoke whispers a warning in the protagonist’s own voice', 'the neighbor’s porch light stays on all day while the curtains stay drawn',
      'every wound in the ward heals overnight without leaving a scar', 'the road sign at the edge of town now points inward from both directions'
    ],
    constraints: [
      'Write the scene without ever naming the threat.', 'Use only sound: no visual description at all.',
      'Keep every sentence under twelve words.', 'Tell it as a list or an inventory.', 'The point-of-view character cannot speak for the whole scene.',
      'Write it as the minutes of a meeting.', 'Let the horror happen off the page: show only the next morning.',
      'Use none of these words: afraid, scared, terrified, creepy, eerie, ominous, unsettling.', 'Keep the whole scene in one room.',
      'Write it in the second person.', 'Every paragraph must contain one object being cleaned.', 'No one in the scene may lie, yet the reader must end up deceived.',
      'Describe the frightening thing only by what is missing from it.', 'Write it entirely in polite conversation.',
      'Stage the entire terrifying scene in bright, cheerful midday sunlight.', 'Every character must smile at least once while concealing panic.',
      'Write the scene as an official safety inspection checklist with one disturbing footnote.', 'Anchor every beat in temperature—hot, tepid, cold, freezing.',
      'Show a character comforting someone else while quietly realizing they are next.', 'End every paragraph with an ordinary household action.',
      'Write the scene through a closed door: only muffled sound, shadows under the sill, and guesswork.', 'Let two characters argue about something trivial while ignoring the horror right behind them.',
      'Tell the discovery entirely through five short clinical observations.', 'Begin the scene with relief, and curdle it by the final sentence.',
      'Have a minor character deliver the scariest line as a casual compliment.', 'Never let the protagonist look directly at the anomaly until the very last word.'
    ],
    surrealLogics: [
      'the building remembers every footstep and replays them at night', 'rooms are arranged by grief instead of by floor',
      'a person can be folded and posted like a letter', 'names are physical and can be lost down drains',
      'the dead outnumber the living, but only on paper', 'prayers settle as dust and must be swept',
      'the map is more accurate than the land', 'time is kept in jars in the pantry', 'every mirror shows the same stranger',
      'the house grows a room for each secret kept in it', 'echoes arrive before the sound',
      'every closed door opens onto whichever room you are trying hardest not to think about',
      'photographs age faster than the people inside them, showing what happens next week',
      'spoken apologies stay hanging in the hallway air like cold damp fog',
      'the elevator has a floor that only appears when you ride alone after midnight',
      'shadows stay pinned to the floorboards for ten seconds after a person leaves the room',
      'borrowed objects slowly take on the body temperature and pulse of whoever owned them last',
      'whenever someone lies inside the house, the ceiling drops a fraction of an inch',
      'every mirror reflects the room as it looked ten years ago—except for whoever is standing behind you',
      'unanswered letters keep slipping back under the front door in cleaner envelopes',
      'people who stay past winter gradually lose their reflection before losing their shadow',
      'a hallway stretches by six feet every time you hesitate at its entrance',
      'the town clock chimes thirteen whenever someone tries to leave before paying their debt',
      'forgotten childhood rooms quietly reattach themselves to the back of the apartment'
    ],
    conventions: [
      'the monster stays hidden until the end', 'the final survivor is the innocent one', 'the house is haunted by its past',
      'the outsider uncovers the truth', 'darkness is dangerous and light is safe', 'the transformation is unwanted',
      'the community is lying to the newcomer', 'the believer is naive', 'the scientist goes too far', 'the child sees what adults cannot',
      'leaving the house ends the haunting', 'the authority figure is the true villain', 'the monster wants to kill you',
      'burning the cursed object breaks the spell', 'the skeptics are always proved foolish', 'the protagonist’s memory can be trusted',
      'a locked door keeps danger outside', 'the victim wants to be rescued', 'silence means safety',
      'the frightening place looks ruined and decayed', 'the horror has a single clear origin', 'escaping alive counts as a victory'
    ],
    expectations: [
      'the protagonist wants to escape', 'the ritual is meant to harm', 'the institution hides its true purpose',
      'the sick want to be cured', 'the family protects its children', 'the oldest member knows the most',
      'the dead want to be remembered', 'the danger is outside the walls', 'the narrator is telling us everything they know',
      'the doctor is trying to keep the patient alive', 'the locked wing is meant to keep someone in',
      'the missing predecessor died trying to run', 'exposing the truth to the public will stop the machine',
      'the protagonist arrived here by accident', 'the polite host is pretending to care',
      'the monster hates the protagonist', 'the warning note was written by an ally',
      'daylight brings relief and safety', 'nobody else noticed the anomaly',
      'the cure is better than the disease', 'the newcomer is the only outsider in the room', 'the final door leads outside'
    ],
    assumptions: [
      'the victim is the one who is changing', 'the ritual is a punishment', 'the newcomer is the one at risk',
      'the thing in the walls wants to get out', 'the doctor is trying to heal', 'the secret is shameful', 'remembering is good',
      'leaving means safety', 'the protagonist is the hero of this story', 'the horror began recently',
      'the lock is meant to keep the threat away from the protagonist', 'the smiling witnesses are brainwashed rather than willing',
      'the ghost is the person who died here', 'the protagonist’s ally is still the same person who walked in',
      'silence means nobody is listening', 'the authority figure is in control of the horror',
      'the clean room is safer than the dirty one', 'the protagonist is seeing the threat for the first time',
      'the body belongs exclusively to the person inside it', 'destroying the house frees whoever is trapped there',
      'mercy and cruelty are opposites', 'the rescue party is coming to help'
    ],
    bodyChanges: [
      'fingerprints wearing smooth', 'the voice settling into someone else’s accent', 'hair growing in the pattern of an embroidered design',
      'sleep that leaves the joints set in a kneeling position', 'a reflection that lags half a second', 'teeth arriving in a new order',
      'a resting heartbeat slowing to match the hum of the building', 'old childhood scars fading cleanly overnight',
      'hands automatically performing a trade or ritual the person never learned', 'eyes stopping their reflex to blink in bright glare',
      'skin turning cool and slightly translucent under fluorescent light', 'a faint steady pulse beating behind an old healed incision',
      'wounds closing within minutes into pale, seamless tissue that feels subtly numb', 'body temperature matching the room instead of staying warm',
      'tears drying into fine pale salt crystals along the lashes', 'breathing syncing unconsciously with whoever stands nearest',
      ['skin taking on the texture of the material handled every day', 3], ['bones becoming faintly audible when they move', 3],
      ['the body ceasing to heal and beginning instead to copy', 4], ['a second set of fingernails forming beneath the first', 4],
      ['small pale stitches appearing neatly along joints during sleep', 4], ['swallowing food that leaves no warmth, while hunger shifts toward something stranger', 3],
      ['a second fainter pulse answering from just beneath the sternum', 4], ['joints bending smoothly a few degrees past human comfort without pain', 4]
    ],
    questions: [
      ['What if consent given in faith can never be taken back?', 4],
      ['What if the self is only a habit the body keeps?', 5],
      ['What if the suffering is working exactly as intended, and is good at its work?', 5],
      ['What if being loved is a slow way of being consumed?', 4],
      ['What if no one in the story is wrong, and it still ends in horror?', 4],
      ['What if the person changing is happier than anyone around them?', 4],
      ['What if mercy and cruelty here are the same act seen from two chairs?', 5],
      ['What if polite society already knows what happens behind that door—and quietly prefers not to lose the comfort it buys?', 4],
      ['What if the protagonist’s own decency is the exact lever the institution uses to break them?', 4],
      ['What if survival requires becoming someone the person you loved would no longer recognize?', 5],
      ['What if forgetting hurts less than remembering—and the monster is offering genuine relief?', 4],
      ['What if every rule designed to keep the community safe was actually built to keep the prey calm?', 4],
      ['What if being truly seen by another intelligence means being completely stripped of privacy forever?', 5],
      ['What if a house remembers grief more faithfully than the living family ever could?', 3],
      ['What if the border between “care” and “ownership” disappears the moment someone stops being able to say no?', 5],
      ['What if the person you are trying to rescue has already made their peace with the dark?', 4],
      ['What if the worst atrocity in the building is completely legal, well-funded, and staffed by kind people?', 4],
      ['What if home was never a shelter—only a cage you decorated yourself?', 4],
      ['What if your body knows what you are becoming weeks before your conscience admits it?', 4],
      ['What if ending the curse destroys the only miracle keeping the town alive?', 4],
      ['What if the dead are not angry—only terribly lonely and patient?', 3],
      ['What if the copy remembers loving your family better than the exhausted original ever did?', 5],
      ['What if truth does not set anyone free—it only hands them a heavier key?', 4],
      ['What if the kindness shown in chapter one was simply the marinade?', 4]
    ],
    senses: [
      'smell', 'touch', 'taste', 'temperature', 'sound', 'texture underfoot', 'weight and pressure',
      'humidity and dampness', 'vibration through floors or walls', 'peripheral vision only',
      'glare and afterimages', 'the dry static of stale air', 'echoes and dead acoustic space',
      'body heat radiating off someone nearby', 'the sting of chemical fumes in the nose',
      'inner-ear balance and vertigo', 'dryness in the mouth and throat', 'tightness in clothing or skin',
      'metallic tang on the tongue', 'drafts moving across bare ankles'
    ]
  });

  // Documented practices and objects. Each note is a short summary of well-attested history.
  W.HISTORY = [
    { name: 'anchoresses enclosed for life in cells built against church walls', documented: 'In medieval Europe some women and men (anchorites) were enclosed in a cell attached to a church for life, often with a small window toward the altar. Julian of Norwich is a well-known anchoress.' },
    { name: 'Victorian post-mortem photography', documented: 'In the 19th century families commissioned photographs of their dead, often arranged as if asleep, as memorial portraits. Popular claims about stands that held corpses upright are often exaggerated.' },
    { name: 'the anatomical wax models of La Specola in Florence', documented: 'From the late 18th century a workshop at the museum La Specola in Florence made detailed wax anatomical models for teaching; many survive and are on display.' },
    { name: 'mourning jewellery woven from the hair of the dead', documented: 'In the 18th and 19th centuries, especially in Victorian Britain, mourning jewellery often contained or was made from the hair of the person who had died.' },
    { name: 'the medieval theft of saints’ relics', documented: 'Medieval accounts describe relics being stolen from one church for another, sometimes presented as the saint’s own wish to move. Historians call this furta sacra.' },
    { name: 'resurrection men who sold corpses to anatomy schools', documented: 'In Britain before the Anatomy Act of 1832, body snatchers dug up fresh corpses to sell to anatomists. In Edinburgh in 1828 Burke and Hare murdered people to sell their bodies.' },
    { name: 'mortsafes, iron cages set over new graves', documented: 'In early 19th-century Scotland, iron frames called mortsafes were placed over new graves to stop body snatchers; some survive in churchyards.' },
    { name: 'safety coffins built against premature burial', documented: 'In the 18th and 19th centuries fear of being buried alive led to coffin designs with bells, cords or air tubes, and some were patented.' },
    { name: 'the Sedlec Ossuary, a chapel decorated with human bones', documented: 'The Sedlec Ossuary near Kutná Hora in the Czech Republic is a chapel whose decorations, including a chandelier, are made of human bones; the present arrangement dates from 1870.' },
    { name: 'the belief that some saints’ bodies do not decay', documented: 'In Catholic tradition some saints’ bodies are described as incorrupt. Some displayed remains have wax masks or have been treated to preserve them.' },
    { name: 'wax ex-votos shaped like body parts', documented: 'At many shrines, from the ancient world to today, people have left offerings shaped like the body part they wanted healed or that was healed, in wax, metal or clay.' },
    { name: 'foundling wheels set into convent walls', documented: 'From the Middle Ages into the 19th century, some hospitals and convents, especially in Italy, had a revolving wheel in the wall where an infant could be left anonymously.' },
    { name: 'sin-eating at funerals', documented: 'Sources from Wales and the Welsh border describe a custom in which a paid person ate bread or drank over a corpse to take on the dead person’s sins. Accounts are few and historians debate how widespread it was.' },
    { name: 'the New England vampire panic', documented: 'In 18th- and 19th-century New England, families sometimes exhumed relatives who had died of tuberculosis, believing the dead were draining the living. In 1892 in Exeter, Rhode Island, Mercy Brown’s heart was burned.' },
    { name: 'the danse macabre painted on church walls', documented: 'Late medieval art showed Death leading people of every rank, from pope to peasant, in a dance; versions were painted in churches and printed in books.' },
    { name: 'witch bottles buried beneath hearths', documented: 'In 17th-century England people buried bottles containing pins, nails, hair or urine near hearths or thresholds as protection against witchcraft; archaeologists have found many.' },
    { name: 'the dancing plague of Strasbourg in 1518', documented: 'In 1518 in Strasbourg many people danced uncontrollably for days. Contemporary records describe it; the cause is still debated.' },
    { name: 'trepanation, the drilling of holes in the skull', documented: 'Skulls from many prehistoric and later cultures show deliberate holes, and healed edges show that many people survived the operation.' },
    { name: 'cabinets of curiosities', documented: 'In 16th- and 17th-century Europe collectors kept rooms or cabinets of curiosities that mixed natural specimens, art, instruments and marvels, real and fake.' },
    { name: 'the canonical hours of monastic prayer', documented: 'Monastic communities prayed at fixed hours through the day and night, with names such as Matins, Lauds, Vespers and Compline.' },
    { name: 'arm reliquaries shaped like the relic inside', documented: 'Medieval churches made reliquaries in the shape of the body part they held, such as an arm or a foot, often in gilded metal.' },
    { name: 'the covering of mirrors and stopping of clocks after a death', documented: 'In Victorian Britain and many other places, households observed customs after a death such as covering mirrors and stopping clocks.' },
    { name: 'quarantine stations for ships and travellers', documented: 'From the 14th and 15th centuries cities such as Venice held travellers and goods in isolation for a set period; the word quarantine comes from the Italian for forty days.' },
    { name: 'Scheele’s Green arsenic wallpaper in 19th-century homes', documented: 'In the 19th century vivid green pigments containing arsenic (such as Scheele’s Green and Paris Green) were widely used in wallpapers, fabrics, and bookbindings, causing illness in damp rooms.' },
    { name: 'the London Necropolis Railway built specifically for funerals', documented: 'Opened in 1854, the London Necropolis Railway carried coffins and mourners directly from central London to Brookwood Cemetery in Surrey, with separate carriages by class.' },
    { name: 'Kirkbride Plan psychiatric asylums designed around light and symmetry', documented: 'In the mid-19th century Thomas Story Kirkbride promoted sprawling, bat-winged asylum architecture intended to cure patients through airflow, gardens, and strict spatial separation.' },
    { name: 'priest holes and hidden chambers built into Tudor estates', documented: 'During the 16th and 17th centuries in England, master carpenters such as Nicholas Owen built concealed hiding rooms behind chimneys, staircases, and panelling in country houses.' },
    { name: '19th-century spirit photography using glass-plate double exposures', documented: 'Beginning in the 1860s with photographers like William Mumler, portraits appeared to show translucent figures beside living sitters, sparking intense public debate and fraud trials.' },
    { name: 'Victorian tear catchers and mourning etiquette manuals', documented: 'Nineteenth-century Western mourning manuals prescribed exact months of crepe fabric, dull jet jewellery, and social seclusion—especially for widows—down to the width of black borders on stationery.' },
    { name: 'anatomical theatres open to paying public audiences', documented: 'From the Renaissance through the 18th century, European cities such as Padua, Leiden, and Bologna built tiered wooden anatomical theatres where winter dissections drew scholars and curious spectators.' },
    { name: 'plague pomanders and aromatic vinegar masks', documented: 'Because early modern medicine linked contagion to bad air (miasma), physicians and citizens carried pierced metal spheres stuffed with herbs, resin, and vinegar-soaked sponges.' }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
