/* Version 3.0 Phase 2: The Prose Mutation Chamber (AOF.Mutate).
   100% offline deterministic horror rewriting lenses + word-level LCS diff + safe revision apply
   + specialized $0 AI Bridge / BYOK rewrite prompt builder. */
(function (root) {
  'use strict';
  const AOF = root.AOF = root.AOF || {};
  const MT = AOF.Mutate = {};

  MT.LENSES = [
    {
      key: 'strip',
      name: 'Surgical Strip (Zero Distance)',
      tag: 'Immediacy',
      desc: 'Cuts distancing filter verbs (saw, felt, noticed, realized), weak intensifiers (very, suddenly, really), and filler hedges so the reader is trapped directly inside the moment.',
      aiDirective: 'Eliminate psychic distance. Remove all filter verbs (saw, heard, felt, noticed, realized, watched, seemed), weak adverbs (very, suddenly, really, just), and telling-emotion shortcuts. Present the sensory horror directly through concrete nouns and active verbs.'
    },
    {
      key: 'staccato',
      name: 'Staccato Panic Cut',
      tag: 'Terror Spike',
      desc: 'Fractures long multi-clause sentences into sharp, breathless beats for chases, discoveries, and claustrophobic terror spikes.',
      aiDirective: 'Fracture sentence rhythm into sharp, claustrophobic staccato beats. Keep sentences short and percussive; break breath at moments of realization or physical threat. Preserve all canon facts.'
    },
    {
      key: 'slowburn',
      name: 'Gothic Slow-Burn & Hypnosis',
      tag: 'Dread Cadence',
      desc: 'Weaves choppy short statements into long, breath-stealing gothic cadences with lingering pauses before a sharp closing snap.',
      aiDirective: 'Slow the prose into a lush, hypnotic gothic dread cadence. Combine choppy clauses with semicolons and atmospheric subordination, lingering on texture and stillness before ending on a crisp unsettling beat.'
    },
    {
      key: 'clinical',
      name: 'Clinical / Institutional Sterility',
      tag: 'Bureaucratic Horror',
      desc: 'Recasts raw violence, panic, and suffering into polite institutional and medical euphemisms—making atrocity sound like routine paperwork.',
      aiDirective: 'Recast the passage in chillingly polite clinical and institutional language. Replace raw emotional or violent words with sterile procedural euphemisms (intake, yield, non-compliance, specimen, protocol) so the horror comes from bureaucratic calm.'
    },
    {
      key: 'visceral',
      name: 'Visceral Body-Horror Grounding',
      tag: 'Somatic Dread',
      desc: 'Replaces abstract fear labels (terrified, afraid, horrified, anxious) with concrete involuntary bodily reactions—breath, throat, bile, pulse, and temperature.',
      aiDirective: 'Replace every abstract emotion label with concrete, involuntary physical sensations (sternum, throat, teeth, sweat, bile, temperature, numbness). Never name the emotion—make the reader feel it in the body.'
    },
    {
      key: 'gaslight',
      name: 'Unreliable / Gaslight Doubt',
      tag: 'Epistemic Fracture',
      desc: 'Introduces subtle memory cracks, self-contradiction, and polite institutional doubt so certainty erodes line by line.',
      aiDirective: 'Subtly undermine the narrator’s certainty without breaking coherence. Introduce hairline memory fissures, polite institutional corrections, and lingering doubt about whether they remembered—or consented to—what happened.'
    },
    {
      key: 'decay',
      name: 'Sensory Rot & Material Evidence',
      tag: 'Tactile Decay',
      desc: 'Replaces generic scenery adjectives (old, dirty, dark, broken, bad smell) with concrete material wear—blistered plaster, brackish damp, pitted metal, and tactile evidence.',
      aiDirective: 'Ground every setting and object in concrete material decay and wear (blistered paint, fresh mortar, spalling brick, brackish damp, pitted steel, sour linen). Show age and hidden history through physical surfaces rather than vague spooky adjectives.'
    },
    {
      key: 'folk',
      name: 'Folk Omen & Hospitality Trap',
      tag: 'Uncanny Custom',
      desc: 'Shifts blunt phrasing into polite rural etiquette, seasonal omens, and smiling hospitality traps where kindness feels like preparation.',
      aiDirective: 'Recast the passage in the cadence of daylight folk horror: warm hospitality, unspoken local custom, boundary thresholds, handmade tokens, and serene smiles that conceal an ancient debt.'
    },
    {
      key: 'claustro',
      name: 'Claustrophobic Compression',
      tag: 'Airless Squeeze',
      desc: 'Compresses sprawling phrasing, cuts breathing room, and emphasizes narrowing thresholds, stale air, sealed exits, and physical proximity.',
      aiDirective: 'Tighten physical and syntactic space simultaneously. Emphasize low ceilings, painted-shut sashes, dead air, blind stairwell turns, and shrinking exits so the reader feels the walls pressing closer with each line.'
    },
    {
      key: 'understate',
      name: 'Chilling Understatement / Deadpan',
      tag: 'Bone-Dry Restraint',
      desc: 'Strips exclamation marks, melodrama, and shrill horror clichés into calm, flat, unblinking understatement where the reader supplies the terror.',
      aiDirective: 'Strip all melodrama, exclamation marks, and theatrical horror adjectives (terrifying, horrifying, evil, nightmarish). Deliver the worst facts in calm, understated, matter-of-fact prose so the quiet contrast creates deeper dread.'
    }
  ];

  MT.getLens = (key) => MT.LENSES.find((l) => l.key === key) || MT.LENSES[0];

  function tidySentenceCaps(text) {
    return String(text || '')
      .replace(/[ \t]{2,}/g, ' ')
      .replace(/ +([,.;:!?])/g, '$1')
      .replace(/([.!?]\s+|\n|^)([a-z])/g, (_, pre, ch) => pre + ch.toUpperCase())
      .replace(/\s+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function applyReplacements(text, rules, notes) {
    let out = text;
    for (const [re, rep, label] of rules) {
      let hits = 0;
      out = out.replace(re, (...args) => {
        hits++;
        return typeof rep === 'function' ? rep(...args) : rep;
      });
      if (hits && label) notes.push(label + ' (×' + hits + ')');
    }
    return out;
  }

  // ---------- 6 Deterministic Lens Transforms ----------
  function mutateStrip(text, intensity, notes) {
    const rules = [
      [/\b(very|really|extremely|completely|totally|literally|basically|actually|quite|somewhat|slightly)\s+/gi, '', 'Removed weak intensifiers'],
      [/\bsuddenly,?\s+/gi, '', 'Cut “suddenly” (let the action strike directly)'],
      [/\b(she|he|they|I)\s+(saw|noticed|watched)\s+(the|a|an)\s+/gi, (_, _p, _v, art) => art + ' ', 'Cut visual filter verb'],
      [/\b(she|he|they|I)\s+heard\s+(the|a|an)\s+/gi, (_, _p, art) => art + ' ', 'Cut auditory filter verb'],
      [/\b(she|he|they|I)\s+(realized|knew|felt|sensed)\s+that\s+/gi, '', 'Stripped internal filter wrapper'],
      [/\b(she|he|they|I)\s+(realized|noticed)\s+/gi, '', 'Stripped cognitive filter']
    ];
    if (intensity >= 2) {
      rules.push(
        [/\band\s+(saw|heard|noticed|watched|felt)\s+(the|a|an)\s+/gi, '. $2 ', 'Split compound filter clause'],
        [/\bseemed\s+to\s+be\b/gi, 'was', 'Replaced hedging “seemed to be”'],
        [/\bappeared\s+to\s+be\b/gi, 'was', 'Replaced hedging “appeared to be”'],
        [/\bjust\s+/gi, '', 'Trimmed filler “just”']
      );
    }
    if (intensity >= 3) {
      rules.push(
        [/\bstarted\s+to\s+([a-z]+)/gi, '$1ed', 'Cut “started to” wind-up'],
        [/\bbegan\s+to\s+([a-z]+)/gi, '$1ed', 'Cut “began to” wind-up'],
        [/\b(a\s+little|a\s+bit\s+of)\s+/gi, '', 'Cut hedge quantifier']
      );
    }
    return tidySentenceCaps(applyReplacements(text, rules, notes));
  }

  function mutateStaccato(text, intensity, notes) {
    let splits = 0;
    const paras = String(text || '').split(/\n{2,}/).map((p) => {
      let out = p;
      out = out.replace(/,\s+(and|but|while|as|yet)\s+/gi, () => { splits++; return '. '; });
      out = out.replace(/;\s+/g, () => { splits++; return '. '; });
      if (intensity >= 2) {
        out = out.replace(/\s+—\s+|\s+--\s+/g, () => { splits++; return '. '; });
        out = out.replace(/,\s+(because|before|until|where)\s+/gi, (_, conj) => { splits++; return '. ' + conj[0].toUpperCase() + conj.slice(1) + ' '; });
      }
      if (intensity >= 3) {
        // Isolate short <=5-word shock sentences onto their own stark line
        out = out.replace(/([.!?])\s+([^.!?]{2,36}[.!?])(?=\s|$)/g, (_, end, shortS) => {
          const wc = shortS.trim().split(/\s+/).length;
          return wc <= 6 ? end + '\n\n' + shortS : end + ' ' + shortS;
        });
      }
      return out;
    });
    if (splits) notes.push('Fractured ' + splits + ' long clause(s) into staccato panic beats');
    if (intensity >= 3) notes.push('Isolated short shock beats onto stark standalone lines');
    return tidySentenceCaps(paras.join('\n\n'));
  }

  function mutateSlowburn(text, intensity, notes) {
    let joins = 0;
    const connectors = ['; ', ', where ', ', even as ', '—and '];
    const paras = String(text || '').split(/\n{2,}/).map((p) => {
      const sents = p.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
      if (sents.length < 2) return p;
      const out = [];
      let i = 0;
      while (i < sents.length) {
        const cur = sents[i];
        const next = sents[i + 1];
        const curW = cur.split(/\s+/).length;
        const nextW = next ? next.split(/\s+/).length : 99;
        // Preserve the very last short sentence as a closing snap!
        const isFinalSnap = i === sents.length - 2 && nextW <= 7;
        const limit = intensity === 1 ? 10 : intensity === 2 ? 14 : 18;
        if (next && !isFinalSnap && curW <= limit && nextW <= limit && !/[?!]$/.test(cur)) {
          const conn = connectors[joins % connectors.length];
          const loweredNext = /^[A-Z][a-z]/.test(next) && !/^I\b/.test(next) ? next[0].toLowerCase() + next.slice(1) : next;
          out.push(cur.replace(/\.$/, '') + conn + loweredNext);
          joins++;
          i += 2;
        } else {
          out.push(cur);
          i++;
        }
      }
      return out.join(' ');
    });
    if (joins) notes.push('Wove ' + joins + ' choppy pair(s) into longer hypnotic dread cadences');
    else notes.push('Cadence already flows long—preserved closing snap beats');
    return tidySentenceCaps(paras.join('\n\n'));
  }

  function mutateClinical(text, intensity, notes) {
    const rules = [
      [/\b(terrified|horrified|panicked|frantic)\b/gi, 'exhibiting acute non-compliance', 'Bureaucratic fear euphemism'],
      [/\b(afraid|scared|frightened|anxious|nervous)\b/gi, 'displaying intake apprehension', 'Clinical apprehension term'],
      [/\b(blood|crimson smear|gore)\b/gi, 'uncollected fluid residue', 'Sanitized biological term'],
      [/\b(screamed|shrieked|wailed)\b/gi, 'vocalized distress', 'Sterile vocalization term'],
      [/\b(cried|wept|sobbed)\b/gi, 'displayed lachrymation', 'Clinical distress term'],
      [/\b(dead|corpse|body)\b/gi, 'expired specimen', 'Institutional reclassification'],
      [/\b(killed|murdered|slaughtered)\b/gi, 'processed for final disposition', 'Procedural atrocity euphemism'],
      [/\b(caged|trapped|locked up|imprisoned)\b/gi, 'retained in holding', 'Administrative containment term'],
      [/\b(lying|lied)\b/gi, 'issuing revised protocol guidance', 'Institutional gaslight phrasing'],
      [/\b(pain|agony|suffering)\b/gi, 'reported discomfort event', 'Medicalized suffering term'],
      [/\b(meat|flesh)\b/gi, 'graded tissue yield', 'Commodified anatomy term'],
      [/\b(prisoner|victim|patient)\b/gi, 'assigned unit', 'Dehumanizing label']
    ];
    if (intensity >= 2) {
      rules.push(
        [/\b(something breathed)\b/gi, 'an unlogged respiratory cycle registered', 'Detached clinical observation'],
        [/\b(bleach and warm copper)\b/gi, 'approved sanitation solvent and trace iron', 'Sanitized sensory inventory'],
        [/\b(monster|creature|beast)\b/gi, 'unclassified anomaly', 'Institutional taxonomy'],
        [/\b(ran|fled|bolted)\b/gi, 'attempted unauthorized egress', 'Security report phrasing']
      );
    }
    let out = applyReplacements(text, rules, notes);
    if (intensity >= 3 && out.trim()) {
      out = '[INCIDENT LOG · COMPLIANCE REVIEW]\n\n' + out + '\n\n[DISPOSITION: Standard calm maintained. No irregularity recorded.]';
      notes.push('Framed passage with institutional compliance log header/footer');
    }
    return tidySentenceCaps(out);
  }

  function mutateVisceral(text, intensity, notes) {
    const somatic = [
      [/\b(she|he|they)\s+(was|were|felt)\s+(very\s+|so\s+)?terrified\b/gi, (_, p) => (p.toLowerCase() === 'they' ? 'A cold hollow opened behind their sternum and their breath locked dry' : 'A cold hollow opened behind ' + (p.toLowerCase() === 'she' ? 'her' : 'his') + ' sternum and breath locked dry'), 'Grounded “terrified” in sternum/breath'],
      [/\b(she|he|they)\s+(was|were|felt)\s+(very\s+|so\s+)?(afraid|scared|frightened)\b/gi, (_, p) => 'the hair along ' + (p.toLowerCase() === 'she' ? 'her' : p.toLowerCase() === 'he' ? 'his' : 'their') + ' forearms prickled cold while pulse hammered behind the teeth', 'Grounded fear in skin & pulse'],
      [/\b(she|he|they)\s+(was|were|felt)\s+(very\s+|so\s+)?horrified\b/gi, 'warm metallic bile rose sharp at the back of the throat', 'Grounded “horrified” in visceral nausea'],
      [/\b(she|he|they)\s+(was|were|felt)\s+(very\s+|so\s+)?panicked\b/gi, 'vision tunneled pale at the edges and fingers stiffened uselessly', 'Grounded “panicked” in vision/hands'],
      [/\b(she|he|they)\s+(was|were|felt)\s+(very\s+|so\s+)?(anxious|nervous)\b/gi, 'knuckles bleached white against cold metal, lungs counting shallow half-breaths', 'Grounded anxiety in hands & breathing'],
      [/\b(she|he|they)\s+(was|were|felt)\s+shocked\b/gi, 'sound dropped out of the room and the ribs forgot their next breath', 'Grounded shock in hearing/lungs'],
      [/\b(very\s+)?(creepy|scary|spooky)\b/gi, 'wrong in a way that made the teeth ache', 'Replaced vague horror adjective with somatic wrongness']
    ];
    if (intensity >= 2) {
      somatic.push(
        [/\b(smelled\s+faintly\s+of)\b/gi, 'coated the back of the tongue with', 'Deepened smell into visceral taste/mucosa'],
        [/\b(heard\s+the)\b/gi, 'felt the vibration of the', 'Turned sound into skeletal vibration']
      );
    }
    let out = applyReplacements(text, somatic, notes);
    if (intensity >= 3 && AOF.LEX && AOF.LEX.entries && AOF.LEX.entries.length) {
      const visc = AOF.LEX.entries.filter((e) => e.library === 'visceral' && e.physical && e.physical.length);
      if (visc.length) {
        const pick = visc[text.length % visc.length];
        notes.push('Lexicon somatic cue available: “' + pick.term + '” — ' + pick.physical[0]);
      }
    }
    return tidySentenceCaps(out);
  }

  function mutateGaslight(text, intensity, notes) {
    const rules = [
      [/\b(she|he|they|I)\s+knew\s+/gi, '$1 could almost swear ', 'Fractured certainty (“knew” → doubt)'],
      [/\b(she|he|they|I)\s+realized\s+/gi, '$1 wondered—though the log said otherwise—whether ', 'Introduced institutional self-doubt'],
      [/\bwas\s+lying\b/gi, 'had only ever spoken kindly, even if the numbers refused to match', 'Softened accusation into gaslit hesitation'],
      [/\bhad\s+been\s+written\b/gi, 'looked freshly written—or had it always been there?—', 'Added memory fissure']
    ];
    let out = applyReplacements(text, rules, notes);
    if (intensity >= 2) {
      const paras = out.split(/\n{2,}/);
      if (paras.length >= 1) {
        const fissures = [
          ' (At least, that was how the corridor looked before the lights steadied.)',
          ' Nobody else in the hall glanced up, which meant the mistake was almost certainly hers.',
          ' Or perhaps she had signed the page herself and simply forgotten the ink drying.'
        ];
        const count = intensity >= 3 ? Math.min(2, paras.length) : 1;
        for (let i = 0; i < count; i++) {
          const idx = i === 0 ? 0 : paras.length - 1;
          paras[idx] = paras[idx].trim() + fissures[(text.length + i) % fissures.length];
        }
        out = paras.join('\n\n');
        notes.push('Injected ' + count + ' subtle epistemic/memory crack(s)');
      }
    }
    return tidySentenceCaps(out);
  }

  function mutateDecay(text, intensity, notes) {
    const rules = [
      [/\b(old|ancient|aged)\s+(wall|plaster|paint|house|building|room)\b/gi, 'blistered, damp-stained $2', 'Replaced generic age with tactile surface decay'],
      [/\b(dirty|filthy|gross|disgusting)\b/gi, 'sour and pitted with neglect', 'Grounded dirt in concrete wear'],
      [/\b(bad|foul|horrible|terrible)\s+(smell|odor|odour|scent)\b/gi, 'brackish tang of wet plaster and stale copper', 'Sharpened vague smell into concrete olfactory layers'],
      [/\b(dark|dim|gloomy)\s+(room|hall|hallway|corridor|cellar|basement)\b/gi, 'shadow-clogged, damp-smelling $2', 'Anchored darkness in air and material'],
      [/\b(broken|cracked|damaged)\s+(door|window|glass|floor|tile|lock)\b/gi, 'swollen, corroded $2', 'Replaced generic damage with structural decay'],
      [/\b(smelled\s+bad|stank)\b/gi, 'carried the warm, sour must of wet wool and old rust', 'Deepened olfactory evidence']
    ];
    if (intensity >= 2) {
      rules.push(
        [/\b(the\s+floor)\b/gi, 'the scuffed, cold-sweating floor', 'Textured floor surface'],
        [/\b(the\s+wall)\b/gi, 'the flaking, damp-softened wall', 'Textured wall surface'],
        [/\b(water)\b/gi, 'brackish, tepid water', 'Gave water decaying sensory weight'],
        [/\b(air)\b/gi, 'stale, mildew-heavy air', 'Loaded air with decay texture']
      );
    }
    let out = applyReplacements(text, rules, notes);
    if (intensity >= 3 && AOF.LEX && AOF.LEX.entries) {
      const dec = AOF.LEX.entries.filter((e) => e.library === 'decay' || e.library === 'material');
      if (dec.length) {
        const pick = dec[text.length % dec.length];
        notes.push('Lexicon decay/material anchor: “' + pick.term + '” — ' + pick.definition);
      }
    }
    return tidySentenceCaps(out);
  }

  function mutateFolk(text, intensity, notes) {
    const rules = [
      [/\b(locked|shut|closed)\s+(the\s+door)\b/gi, 'drew the threshold latch politely', 'Reframed door action as boundary custom'],
      [/\b(stranger|outsider|visitor)\b/gi, 'honoured guest', 'Applied folk hospitality irony'],
      [/\b(rules|regulations|protocol)\b/gi, 'the old custom of the parish', 'Translated institutional rule into folk obligation'],
      [/\b(doctor|director|officer|manager)\b/gi, 'elder', 'Shifted authority figure into rural/folk register'],
      [/\b(whispered|muttered)\b/gi, 'murmured politely beneath their breath', 'Softened voice into eerie courtesy'],
      [/\b(monster|creature|entity|threat)\b/gi, 'what keeps the boundary stones', 'Reframed threat into mythic local euphemism']
    ];
    if (intensity >= 2) {
      rules.push(
        [/\b(smiled)\b/gi, 'smiled with the warm, unhurried certainty of a good host', 'Infused smile with hospitality-trap dread'],
        [/\b(kitchen|hallway|corridor|lobby)\b/gi, 'hearth-room', 'Shifted interior into rural/domestic register'],
        [/\b(night|midnight)\b/gi, 'first frost', 'Anchored time in seasonal folk cadence']
      );
    }
    let out = applyReplacements(text, rules, notes);
    if (intensity >= 3 && out.trim()) {
      out = out + '\n\nNobody raised a voice; everyone simply smiled, poured a fresh cup, and waited for the calendar to finish its work.';
      notes.push('Appended folk-hospitality cadence coda');
    }
    return tidySentenceCaps(out);
  }

  function mutateClaustro(text, intensity, notes) {
    const rules = [
      [/\b(large|big|wide|spacious|huge|vast)\b/gi, 'narrow', 'Compressed open spatial scale'],
      [/\b(corridor|hallway)\b/gi, 'narrow, airless passage', 'Tightened corridor geometry'],
      [/\b(room)\b/gi, 'low-ceilinged room', 'Lowered ceiling pressure'],
      [/\b(window|windows)\b/gi, 'painted-shut $1', 'Removed visual/air escape routes'],
      [/\b(door|exit|gate)\b/gi, 'swollen, tight-fitted $1', 'Added mechanical exit friction'],
      [/\b(breathed|breathing)\b/gi, 'drew shallow, stale breaths', 'Compressed lung/air rhythm']
    ];
    if (intensity >= 2) {
      rules.push(
        [/\b(quiet|silent|still)\b/gi, 'airless and dead-quiet', 'Replaced quiet with suffocating stillness'],
        [/,\s+(which|that|where)\s+/gi, '—', 'Compressed subordinate clauses with tight dashes']
      );
    }
    let out = applyReplacements(text, rules, notes);
    if (intensity >= 3) {
      // Tighten paragraph gaps & trim parenthetical detours
      out = out.replace(/\([^)]{4,60}\)/g, '');
      out = out.replace(/,\s+and\s+/gi, '. ');
      notes.push('Stripped parenthetical detours and compressed compound clauses for airless pacing');
    }
    return tidySentenceCaps(out);
  }

  function mutateUnderstate(text, intensity, notes) {
    let bangs = 0;
    let out = String(text || '').replace(/!+/g, () => { bangs++; return '.'; });
    if (bangs) notes.push('Flattened ' + bangs + ' exclamation mark(s) into cold full stops');
    const rules = [
      [/\b(utterly|horribly|terribly|desperately|frantically|wildly|violently|madly)\s+/gi, '', 'Cut melodramatic adverb'],
      [/\b(terrifying|horrifying|nightmarish|monstrous|evil|sinister|demonic|ghastly)\b/gi, 'unusual', 'Replaced theatrical horror adjective with deadpan understatement'],
      [/\b(screamed|shrieked|yelled|howled)\b/gi, 'said quietly', 'Lowered volume from scream to chilling calm'],
      [/\b(a\s+chill\s+ran\s+down\s+(?:my|her|his|their)\s+spine)\b/gi, 'the room felt two degrees colder', 'Replaced horror cliché with understated temperature drop'],
      [/\b((?:my|her|his|their)\s+blood\s+ran\s+cold)\b/gi, 'they set the cup down carefully', 'Replaced melodramatic cliché with calm behavioral beat'],
      [/\b((?:my|her|his|their)\s+heart\s+(?:pounded|raced|hammered)\s+in\s+(?:my|her|his|their)\s+chest)\b/gi, 'they counted to four before answering', 'Replaced heart-pounding cliché with restrained control']
    ];
    if (intensity >= 2) {
      rules.push(
        [/\b(terrified|horrified|petrified|panicked)\b/gi, 'quite still', 'Swapped peak terror label for eerie stillness'],
        [/\b(horrible|awful|dreadful|gruesome)\b/gi, 'regrettable', 'Applied bone-dry deadpan framing'],
        [/\b(very|so|extremely|incredibly)\s+/gi, '', 'Stripped intensifying fluff']
      );
    }
    out = applyReplacements(out, rules, notes);
    if (intensity >= 3 && out.trim()) {
      out = out.replace(/\b(must|had to)\s+escape\b/gi, 'preferred not to stay');
      notes.push('Applied ruthless deadpan compression across remaining urgency verbs');
    }
    return tidySentenceCaps(out);
  }

  MT.mutate = function (text, lensKey, intensity) {
    const raw = String(text || '').trim();
    const lens = MT.getLens(lensKey);
    const lvl = Math.min(3, Math.max(1, Number(intensity) || 2));
    const notes = [];
    if (!raw) return { lens, intensity: lvl, before: '', after: '', notes: ['Enter or load a passage first.'], changed: false };

    let after = raw;
    if (lens.key === 'strip') after = mutateStrip(raw, lvl, notes);
    else if (lens.key === 'staccato') after = mutateStaccato(raw, lvl, notes);
    else if (lens.key === 'slowburn') after = mutateSlowburn(raw, lvl, notes);
    else if (lens.key === 'clinical') after = mutateClinical(raw, lvl, notes);
    else if (lens.key === 'visceral') after = mutateVisceral(raw, lvl, notes);
    else if (lens.key === 'gaslight') after = mutateGaslight(raw, lvl, notes);
    else if (lens.key === 'decay') after = mutateDecay(raw, lvl, notes);
    else if (lens.key === 'folk') after = mutateFolk(raw, lvl, notes);
    else if (lens.key === 'claustro') after = mutateClaustro(raw, lvl, notes);
    else if (lens.key === 'understate') after = mutateUnderstate(raw, lvl, notes);

    if (!notes.length) notes.push('No matching patterns triggered at intensity ' + lvl + '—try raising intensity or using the AI Mutation Prompt for deeper literary restructuring.');
    return {
      lens,
      intensity: lvl,
      before: raw,
      after,
      notes,
      changed: after !== raw,
      beforeWords: AOF.countWords(raw),
      afterWords: AOF.countWords(after)
    };
  };

  // Run multiple lenses in parallel on the same passage for Side-by-Side Lens Comparison
  MT.compareLenses = function (text, lensKeys, intensity, ctx) {
    const keys = (lensKeys && lensKeys.length ? lensKeys : ['strip', 'visceral', 'understate']).slice(0, 3);
    const baseScore = AOF.Microscope ? AOF.Microscope.analyze(text, ctx || {}).scores.overall : null;
    return keys.map((k) => {
      const res = MT.mutate(text, k, intensity);
      const nextScore = AOF.Microscope ? AOF.Microscope.analyze(res.after, ctx || {}).scores.overall : null;
      return Object.assign(res, {
        baseScore,
        nextScore,
        scoreDelta: (baseScore != null && nextScore != null) ? (nextScore - baseScore) : null
      });
    });
  };

  // ---------- Word-Level LCS Diff ----------
  MT.diffWords = function (before, after) {
    const a = String(before || '').split(/(\s+)/).filter(Boolean);
    const b = String(after || '').split(/(\s+)/).filter(Boolean);
    // Guard against huge passages (>900 tokens): fallback to paragraph diff for instant speed
    if (a.length * b.length > 350000) {
      return [{ type: 'del', text: before }, { type: 'ins', text: after }];
    }
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const out = [];
    let i = 0, j = 0;
    const push = (type, text) => {
      if (out.length && out[out.length - 1].type === type) out[out.length - 1].text += text;
      else out.push({ type, text });
    };
    while (i < m && j < n) {
      if (a[i] === b[j]) { push('same', a[i]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { push('del', a[i]); i++; }
      else { push('ins', b[j]); j++; }
    }
    while (i < m) { push('del', a[i++]); }
    while (j < n) { push('ins', b[j++]); }
    return out;
  };

  // ---------- Safe Apply to Manuscript Scene (Auto-Saves Revision First) ----------
  MT.applyToScene = async function (repo, sceneId, nextText, lensName) {
    if (!AOF.M) throw new Error('Manuscript module unavailable.');
    const sc = repo.get('scenes', sceneId);
    if (!sc) throw new Error('Target scene no longer exists.');
    if ((sc.text || '') !== nextText) {
      await AOF.M.saveRevision(repo, sceneId, 'Before Prose Mutation (' + (lensName || 'Lens') + ')', true);
      await AOF.M.saveText(repo, sceneId, nextText);
    }
    return repo.get('scenes', sceneId);
  };

  // ---------- Save Mutated Output as Fragment Candidate ----------
  MT.saveAsFragment = async function (repo, pid, text, lensName) {
    if (!AOF.F || !AOF.F.add) throw new Error('Fragments module unavailable.');
    return AOF.F.add(repo, pid, {
      kind: 'scene-beat',
      level: 4,
      text: String(text || '').trim(),
      note: 'Mutated via Prose Mutation Chamber · ' + (lensName || 'Lens'),
      status: 'candidate'
    });
  };

  // ---------- Specialized $0 AI Bridge / BYOK Rewrite Prompt ----------
  MT.aiPrompt = function (repo, pid, bid, text, lensKey, intensity) {
    const lens = MT.getLens(lensKey);
    const p = repo && pid ? repo.get('projects', pid) : null;
    const canon = (repo && pid && AOF.Story)
      ? AOF.Story.inBranch(repo, 'facts', pid, bid || AOF.Story.activeBranch(repo, pid))
          .filter((f) => f.status === 'canon' && !AOF.Story.isCraftFact(f))
          .slice(0, 10)
          .map((f) => '- ' + f.statement)
      : [];
    const lvlLabel = intensity === 1 ? 'Subtle (light surgical polish)' : intensity === 3 ? 'Extreme (full stylistic transformation)' : 'Moderate (noticeable rhythmic and lexical shift)';
    return [
      'You are an exacting literary horror line-editor inside The Anatomy of Fear Engine.',
      p ? 'PROJECT: ' + p.title + (p.logline ? ' — ' + p.logline : '') : '',
      'MUTATION LENS: ' + lens.name + ' (' + lens.tag + ')',
      'INTENSITY: ' + lvlLabel,
      'DIRECTIVE: ' + lens.aiDirective,
      canon.length ? '\nLOCKED CANON (DO NOT CONTRADICT OR SPOIL UNNECESSARILY):\n' + canon.join('\n') : '',
      '\nPASSAGE TO MUTATE:\n"""\n' + String(text || '').trim() + '\n"""',
      '\nReturn ONLY:\n1) The rewritten passage (preserving plot facts & character names).\n2) Three brief bullet notes explaining the exact craft choices that heightened dread.'
    ].filter(Boolean).join('\n');
  };
})(typeof window !== 'undefined' ? window : globalThis);
