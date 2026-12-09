import { StyleExampleSentence } from '../types';

export const STYLE_EXAMPLES_PART1: Record<string, StyleExampleSentence[]> = {
  'absolute-clauses': [
    {
      sentence: 'The lantern extinguished by the sudden gust, the archivist navigated the subterranean corridor by memory alone.',
      targetClause: 'The lantern extinguished by the sudden gust,',
      explanation: 'An absolute clause with overt subject ("The lantern") and participial verb ("extinguished") functioning as an adverbial adjunct.',
      cadenceEffect: 'Imparts immediate suspense and solemn narrative gravity.'
    },
    {
      sentence: 'All negotiations having collapsed at sundown, the border garrison readied their watchtowers for the night.',
      targetClause: 'All negotiations having collapsed at sundown,',
      explanation: 'Absolute construction denoting prior temporal completion through a perfect participle clause.',
      cadenceEffect: 'Produces a sense of irreversible historical transition.'
    },
    {
      sentence: 'His quill set down upon the parchment, the philosopher gazed through the tall window at the rising mist.',
      targetClause: 'His quill set down upon the parchment,',
      explanation: 'Nominative absolute construction establishing quiet cessation of physical action before mental contemplation.',
      cadenceEffect: 'Creates a meditative pause and stately visual stillness.'
    },
    {
      sentence: 'The snow now falling thick across the orchard, the sheep huddled against the stone wall in silence.',
      targetClause: 'The snow now falling thick across the orchard,',
      explanation: 'Present-participle absolute clause framing the environmental setting without coordinating conjunctions.',
      cadenceEffect: 'Invokes atmospheric density and sensory chill.'
    },
    {
      sentence: 'Their final provisions exhausted, the two travelers pressed into the canyon with renewed resolve.',
      targetClause: 'Their final provisions exhausted,',
      explanation: 'Passive participial absolute clause depicting dire circumstantial necessity prior to the main clause.',
      cadenceEffect: 'Builds terse, heroic momentum.'
    }
  ],
  'non-finite-clauses': [
    {
      sentence: 'Gathering the scattered drafts from the hearth, she sealed them within a heavy bronze chest.',
      targetClause: 'Gathering the scattered drafts from the hearth,',
      explanation: 'Present participial non-finite clause modifying the matrix subject and depicting concurrent physical motion.',
      cadenceEffect: 'Provides fluid kinematic motion and dramatic urgency.'
    },
    {
      sentence: 'To understand the quiet resilience of the villagers, one must travel the high mountain passes in midwinter.',
      targetClause: 'To understand the quiet resilience of the villagers,',
      explanation: 'Infinitival non-finite clause expressing contingency and teleological purpose.',
      cadenceEffect: 'Frames an intellectual journey with philosophical poise.'
    },
    {
      sentence: 'Having crossed the salt flats before daybreak, the caravan rested beside the dry riverbed.',
      targetClause: 'Having crossed the salt flats before daybreak,',
      explanation: 'Perfect participial non-finite clause establishing completed anterior action.',
      cadenceEffect: 'Gives rhythmic relief following prolonged exertion.'
    },
    {
      sentence: 'Looking out across the quiet harbor, the old navigator could still trace the vanished shipping lanes in his mind.',
      targetClause: 'Looking out across the quiet harbor,',
      explanation: 'Depictive non-finite participial adjunct providing a continuous psychological lens.',
      cadenceEffect: 'Brings lyrical nostalgia and reflective intimacy.'
    },
    {
      sentence: 'To preserve the fragile dyes from sunlight, the weavers worked solely by candle glow in the vaulted cellars.',
      targetClause: 'To preserve the fragile dyes from sunlight,',
      explanation: 'Fronted infinitival clause establishing strict purpose and practical justification.',
      cadenceEffect: 'Focuses reader attention on artisanal discipline and care.'
    }
  ],
  'comparative-clauses': [
    {
      sentence: 'The autumn winds carried a chill more piercing than the oldest elders had anticipated.',
      targetClause: 'than the oldest elders had anticipated',
      explanation: 'Comparative clause introduced by "than" denoting degree relative to the comparative adjective "more piercing".',
      cadenceEffect: 'Evokes foreboding and generational contrast.'
    },
    {
      sentence: 'She addressed the council with as much poise as an experienced ambassador might command.',
      targetClause: 'as an experienced ambassador might command',
      explanation: 'Comparative clause of equality introduced by the second "as".',
      cadenceEffect: 'Bestows dignified equilibrium and measured appraisal.'
    },
    {
      sentence: 'The silence within the vault was deeper than any solitary monk had ever experienced in prayer.',
      targetClause: 'than any solitary monk had ever experienced in prayer',
      explanation: 'Comparative clause expanding beyond spatial acoustic silence into spiritual depth.',
      cadenceEffect: 'Imparts sacred stillness and solemn wonder.'
    },
    {
      sentence: 'The young apprentice carved the archway as accurately as the master stonemason had instructed.',
      targetClause: 'as the master stonemason had instructed',
      explanation: 'Comparative clause of manner measuring performance against normative standard.',
      cadenceEffect: 'Communicates meticulous technical harmony and fidelity.'
    },
    {
      sentence: 'His second defense was far bolder than his initial testimony had suggested.',
      targetClause: 'than his initial testimony had suggested',
      explanation: 'Degree-clause introduced by "than" highlighting contrast with earlier assertions.',
      cadenceEffect: 'Creates rhetorical surprise and intellectual pivot.'
    }
  ],
  'comment-clauses': [
    {
      sentence: 'The merchant was, as it seemed to the observers, reluctant to display his rarest cartographic manuscripts.',
      targetClause: 'as it seemed to the observers,',
      explanation: 'Parenthetical disjunct comment clause modulating epistemic certainty and narrator stance.',
      cadenceEffect: 'Introduces observant irony and psychological nuance.'
    },
    {
      sentence: 'He had intended, you see, to depart before the mountain road became impassable with ice.',
      targetClause: 'you see,',
      explanation: 'Conversational comment clause appealing to common understanding and dialogic intimacy.',
      cadenceEffect: 'Fosters warm confidential rapport between teller and listener.'
    },
    {
      sentence: 'The treaty was, to be perfectly candid, a fragile compromise born of sheer exhaustion.',
      targetClause: 'to be perfectly candid,',
      explanation: 'Infinitival comment disjunct certifying honesty and sober realism.',
      cadenceEffect: 'Injects blunt historical candor into formal discourse.'
    },
    {
      sentence: 'She will arrive, I suspect, long before the evening bells begin their tolling.',
      targetClause: 'I suspect,',
      explanation: 'Epistemic parenthetical clause tempering predictive assertion with modest intuition.',
      cadenceEffect: 'Adds natural conversational cadence and gentle anticipation.'
    },
    {
      sentence: 'That ancient stone bridge, as everyone in the valley knows, was erected before the kingdom fell.',
      targetClause: 'as everyone in the valley knows,',
      explanation: 'Shared-knowledge comment clause embedding folklore directly into the narrative.',
      cadenceEffect: 'Anchors the scene in communal tradition and memory.'
    }
  ],
  'complement-clauses': [
    {
      sentence: 'The physician believed that the traveler had contracted the mountain fever several days earlier.',
      targetClause: 'that the traveler had contracted the mountain fever several days earlier',
      explanation: 'Finite declarative complement clause acting as direct object argument of the mental verb "believed".',
      cadenceEffect: 'Conveys diagnostic deliberation and intellectual focus.'
    },
    {
      sentence: 'They debated whether the northern signal tower should remain permanently staffed through the winter.',
      targetClause: 'whether the northern signal tower should remain permanently staffed through the winter',
      explanation: 'Interrogative complement clause filling the obligatory complement slot of the verb "debated".',
      cadenceEffect: 'Frames institutional deliberation and strategic dilemma.'
    },
    {
      sentence: 'The astronomer claimed that the faint green comet would reappear within sixty years.',
      targetClause: 'that the faint green comet would reappear within sixty years',
      explanation: 'Declarative complement clause acting as object of the assertive reporting verb "claimed".',
      cadenceEffect: 'Produces a sense of cosmic horizon and scientific projection.'
    },
    {
      sentence: 'She never doubted that the hidden letter would eventually come to light.',
      targetClause: 'that the hidden letter would eventually come to light',
      explanation: 'Complement clause embedded beneath negative cognitive verb denoting unshakeable certainty.',
      cadenceEffect: 'Builds quiet thematic inevitability.'
    },
    {
      sentence: 'The elders asked how the solitary hunter had found the trail in the driving blizzard.',
      targetClause: 'how the solitary hunter had found the trail in the driving blizzard',
      explanation: 'Wh-interrogative clausal complement functioning as direct argument of "asked".',
      cadenceEffect: 'Sparks curiosity and heroic admiration.'
    }
  ],
  'anticipatory-it-clauses': [
    {
      sentence: 'It became abundantly clear that the river ice would not melt before the spring equinox.',
      targetClause: 'It became abundantly clear that the river ice would not melt before the spring equinox.',
      explanation: 'Dummy "it" in canonical subject position with the heavy finite proposition extraposed to the end.',
      cadenceEffect: 'Delivers detached, authoritative, and neoclassical poise.'
    },
    {
      sentence: 'It proved impossible for the courier to cross the swollen river before nightfall.',
      targetClause: 'It proved impossible for the courier to cross the swollen river before nightfall.',
      explanation: 'Anticipatory it hosting an extraposed for-to infinitival subject clause.',
      cadenceEffect: 'Underscores unavoidable physical obstacle and tension.'
    },
    {
      sentence: 'It was thought advisable that the library archives be locked until the investigation concluded.',
      targetClause: 'It was thought advisable that the library archives be locked until the investigation concluded.',
      explanation: 'Impersonal extraposition structure distancing the speaker from institutional judgment.',
      cadenceEffect: 'Conveys bureaucratic gravity and cautious decorum.'
    },
    {
      sentence: 'It surprised no one that the oldest bell in the chapel cracked during the winter storm.',
      targetClause: 'It surprised no one that the oldest bell in the chapel cracked during the winter storm.',
      explanation: 'Extraposed subject clause preserving end-weight for the tragic acoustic detail.',
      cadenceEffect: 'Balances fatalistic acceptance with resonant imagery.'
    },
    {
      sentence: 'It is essential to understand the subtle shift in dialect across the river towns.',
      targetClause: 'It is essential to understand the subtle shift in dialect across the river towns.',
      explanation: 'Extraposed infinitival clause serving as logical subject of the evaluative adjective "essential".',
      cadenceEffect: 'Commands scholarly attention with crisp lucidity.'
    }
  ],
  'small-clauses': [
    {
      sentence: 'The commander considered the mountain pass impassable during heavy snowfall.',
      targetClause: 'the mountain pass impassable',
      explanation: 'Small clause complement containing subject ("the mountain pass") and predicate adjective ("impassable") without copular "to be".',
      cadenceEffect: 'Yields brisk, unadorned military pragmatism.'
    },
    {
      sentence: 'She felt the cool stone floor comforting against her tired feet.',
      targetClause: 'the cool stone floor comforting',
      explanation: 'Perceptual small clause linking subject DP and depictive participial predicate.',
      cadenceEffect: 'Brings sensory immediacy and intimate tactile relief.'
    },
    {
      sentence: 'The jury found the accused librarian blameless in the matter of the missing codex.',
      targetClause: 'the accused librarian blameless in the matter of the missing codex',
      explanation: 'Judicial small clause pairing direct object with predicate attribute.',
      cadenceEffect: 'Delivers decisive moral vindication.'
    },
    {
      sentence: 'We found the ancient garden untended and choked with wild ivy.',
      targetClause: 'the ancient garden untended and choked with wild ivy',
      explanation: 'Depictive small clause pairing object noun phrase with compound participial state.',
      cadenceEffect: 'Paints an evocative picture of melancholy neglect.'
    },
    {
      sentence: 'The traveler imagined the silent fortress impregnable against winter siege.',
      targetClause: 'the silent fortress impregnable against winter siege',
      explanation: 'Epistemic small clause expressing subjective mental appraisal directly.',
      cadenceEffect: 'Builds brooding architectural awe.'
    }
  ],
  'cleft-pseudo-cleft-clauses': [
    {
      sentence: 'It was the relentless dampness of the harbor that corroded the bronze gears of the clock tower.',
      targetClause: 'It was the relentless dampness of the harbor that',
      explanation: 'It-cleft focusing the environmental cause ("the relentless dampness...") against the presupposition.',
      cadenceEffect: 'Sharpens causal focus and dramatic clarity.'
    },
    {
      sentence: 'What troubled the cartographer most was the sudden discrepancy between the two ancient charts.',
      targetClause: 'What troubled the cartographer most was',
      explanation: 'Wh-pseudo-cleft fronting the nominalized condition to focalize the psychological trigger.',
      cadenceEffect: 'Creates investigative curiosity and intellectual weight.'
    },
    {
      sentence: 'It was on the third night of the storm that the watchmen heard footsteps upon the sea wall.',
      targetClause: 'It was on the third night of the storm that',
      explanation: 'Temporal prepositional cleft focusing the precise chronological turning point.',
      cadenceEffect: 'Heightens narrative tension right before a climactic encounter.'
    },
    {
      sentence: 'What the poet sought above all was a cadence that mirrored the movement of coastal tides.',
      targetClause: 'What the poet sought above all was',
      explanation: 'Pseudo-cleft packaging desires into a fronted relative phrase and focal complement.',
      cadenceEffect: 'Imparts artistic earnestness and rhythmic resonance.'
    },
    {
      sentence: 'It was not anger but quiet disappointment that prompted his departure before dawn.',
      targetClause: 'It was not anger but quiet disappointment that',
      explanation: 'Contrastive it-cleft clarifying moral motive by rejecting a misconception.',
      cadenceEffect: 'Offers delicate psychological precision.'
    }
  ],
  'reduced-relative-clauses': [
    {
      sentence: 'The ancient ledger found beneath the floorboards contained transactions dating back two centuries.',
      targetClause: 'found beneath the floorboards',
      explanation: 'Reduced past-participle relative clause modifying "ledger" with omitted relative pronoun and auxiliary.',
      cadenceEffect: 'Streamlines prose rhythm while sustaining historical texture.'
    },
    {
      sentence: 'The cloaked rider waiting near the bridge gave no reply to our repeated inquiries.',
      targetClause: 'waiting near the bridge',
      explanation: 'Reduced present-participle relative clause functioning as an adjectival restrictor.',
      cadenceEffect: 'Introduces quiet cinematic suspense.'
    },
    {
      sentence: 'The manuscripts illuminated by northern monks survived three separate fires in the refectory.',
      targetClause: 'illuminated by northern monks',
      explanation: 'Passive participial reduction directly adjoined to the subject head noun.',
      cadenceEffect: 'Celebrates artistic endurance with austere poise.'
    },
    {
      sentence: 'A solitary lantern swinging in the courtyard cast long, restless shadows against the stone gate.',
      targetClause: 'swinging in the courtyard',
      explanation: 'Present participial reduced clause conveying dynamic environmental movement.',
      cadenceEffect: 'Evokes atmospheric motion and brooding nighttime mood.'
    },
    {
      sentence: 'The warnings carved into the boundary marker were barely legible beneath the clinging lichen.',
      targetClause: 'carved into the boundary marker',
      explanation: 'Postnominal reduced relative phrase highlighting weathered durability.',
      cadenceEffect: 'Enhances archaeological mystery and antiquity.'
    }
  ],
  'contact-clauses': [
    {
      sentence: 'The forgotten remedy the apothecary prepared in haste relieved the fever by midnight.',
      targetClause: 'the apothecary prepared in haste',
      explanation: 'Zero-relative contact clause with total omission of relative pronoun "which/that" at object position.',
      cadenceEffect: 'Maintains tight narrative compactness and brisk flow.'
    },
    {
      sentence: 'The secret passage they discovered behind the tapestry had remained undisturbed for decades.',
      targetClause: 'they discovered behind the tapestry',
      explanation: 'Contact clause directly juxtaposing head noun and restricting subject-verb proposition.',
      cadenceEffect: 'Accelerates revelation without decorative syntactic friction.'
    },
    {
      sentence: 'The melody the blind harper played brought sudden tears to the veteran soldiers.',
      targetClause: 'the blind harper played',
      explanation: 'Contact clause directly linking the musical head noun to the agentive verb.',
      cadenceEffect: 'Produces lyrical immediacy and emotional directness.'
    },
    {
      sentence: 'The wooden chest the carpenter built for his daughter outlasted every house in the village.',
      targetClause: 'the carpenter built for his daughter',
      explanation: 'Zero relative clause expressing filial craft and domestic durability.',
      cadenceEffect: 'Renders poignant artisanal warmth.'
    },
    {
      sentence: 'The words she whispered in the garden lingered in his memory long after he rode away.',
      targetClause: 'she whispered in the garden',
      explanation: 'Unmarked relative contact clause focusing intimate remembrance.',
      cadenceEffect: 'Leaves a delicate, reverberating echo.'
    }
  ],
  'result-clauses': [
    {
      sentence: 'The fog settled so heavily across the valley that the lighthouse beam was extinguished within fifty paces.',
      targetClause: 'that the lighthouse beam was extinguished within fifty paces',
      explanation: 'Correlative result clause introduced by "so... that" denoting the severe consequence of the fog.',
      cadenceEffect: 'Dramatizes escalating sensory isolation.'
    },
    {
      sentence: 'She spoke with such solemn conviction that even the most skeptical delegates fell silent.',
      targetClause: 'that even the most skeptical delegates fell silent',
      explanation: 'Result clause linked to the intensified noun phrase "such solemn conviction".',
      cadenceEffect: 'Captures commanding rhetorical sway.'
    },
    {
      sentence: 'The library had accumulated so many rare folios that the oak floorboards began to bow in the center.',
      targetClause: 'that the oak floorboards began to bow in the center',
      explanation: 'Quantitative result clause expressing physical structural strain.',
      cadenceEffect: 'Adds tactile scholarly weight and architectural character.'
    },
    {
      sentence: 'The night grew so intensely quiet that the clicking of the clock sounded like miniature hammer strokes.',
      targetClause: 'that the clicking of the clock sounded like miniature hammer strokes',
      explanation: 'Result clause magnifying microscopic sound into dramatic focus.',
      cadenceEffect: 'Builds taut psychological stillness.'
    },
    {
      sentence: 'The winter frosts came so early that the late harvest had to be gathered by torchlight.',
      targetClause: 'that the late harvest had to be gathered by torchlight',
      explanation: 'Temporal correlative result clause depicting hurried rural labor.',
      cadenceEffect: 'Paints a vivid, communal tableau.'
    }
  ],
  'concessive-clauses': [
    {
      sentence: 'Although the timber frame groaned under the gale, the old mill withstood the midnight tempest.',
      targetClause: 'Although the timber frame groaned under the gale,',
      explanation: 'Concessive adverbial clause yielding an acknowledged circumstance that contrasts with the main assertion.',
      cadenceEffect: 'Establishes structural grit against natural fury.'
    },
    {
      sentence: 'While they recognized the immense hazards of the voyage, the cartographers refused to turn back.',
      targetClause: 'While they recognized the immense hazards of the voyage,',
      explanation: 'Concessive clause using "while" to balance intellectual awareness with adventurous tenacity.',
      cadenceEffect: 'Honors stoic commitment and exploration.'
    },
    {
      sentence: 'Though decades of damp air had faded the manuscript inks, the scribe’s calligraphy remained legible.',
      targetClause: 'Though decades of damp air had faded the manuscript inks,',
      explanation: 'Fronted concessive clause contrasting temporal decay with artistic permanence.',
      cadenceEffect: 'Inspires reverence for preserved wisdom.'
    },
    {
      sentence: 'Even if the council rejects our petition at dawn, we have spoken the truth without fear.',
      targetClause: 'Even if the council rejects our petition at dawn,',
      explanation: 'Hypothetical concessive clause demonstrating unyielding moral conviction.',
      cadenceEffect: 'Infuses heroic defiance into civic speech.'
    },
    {
      sentence: 'Much as he longed for his ancestral orchard, the scholar remained in exile to complete his treatise.',
      targetClause: 'Much as he longed for his ancestral orchard,',
      explanation: 'Degree-concessive clause highlighting personal sacrifice for higher intellectual duty.',
      cadenceEffect: 'Evokes poignant dignity and noble sorrow.'
    }
  ],
  'tag-clauses': [
    {
      sentence: 'The mountain pass remains open through November, does it not?',
      targetClause: 'does it not?',
      explanation: 'Formal negative tag clause appended to an affirmative declarative to request confirmation.',
      cadenceEffect: 'Maintains polite aristocratic inquiry.'
    },
    {
      sentence: 'You have observed these same peculiar migration patterns before, haven’t you?',
      targetClause: 'haven’t you?',
      explanation: 'Contracted epistemic tag seeking collaborative verification between naturalists.',
      cadenceEffect: 'Fosters conversational collegiality.'
    },
    {
      sentence: 'The watchman was not asleep when the iron gate opened, was he?',
      targetClause: 'was he?',
      explanation: 'Positive tag clause checking a negative proposition during interrogation.',
      cadenceEffect: 'Sharpens forensic suspicion and tension.'
    },
    {
      sentence: 'We can scarcely abandon the search after traveling this far, can we?',
      targetClause: 'can we?',
      explanation: 'Rhetorical tag reinforcing moral obligation.',
      cadenceEffect: 'Builds communal determination.'
    },
    {
      sentence: 'It was a splendid performance, wasn’t it?',
      targetClause: 'wasn’t it?',
      explanation: 'Affective tag inviting sympathetic aesthetic consensus.',
      cadenceEffect: 'Offers gentle social warmth.'
    }
  ],
  'comparative-clauses-of-degree': [
    {
      sentence: 'The further they climbed into the cloudbank, the more silent the alpine forest became.',
      targetClause: 'The further they climbed into the cloudbank, the more silent the alpine forest became.',
      explanation: 'Proportional correlative construction using twin comparative fronted phrases to express synchronized degree.',
      cadenceEffect: 'Enacts continuous atmospheric immersion.'
    },
    {
      sentence: 'The deeper the scholar probed into the ancient lexicon, the greater his admiration grew.',
      targetClause: 'The deeper the scholar probed into the ancient lexicon, the greater his admiration grew.',
      explanation: 'Correlative degree clause tracking intellectual inquiry and burgeoning reverence.',
      cadenceEffect: 'Mirrors cumulative mental ascent.'
    },
    {
      sentence: 'The longer the dispute dragged on, the colder the mutual regard between the families grew.',
      targetClause: 'The longer the dispute dragged on, the colder the mutual regard between the families grew.',
      explanation: 'Degree-correlation showing temporal erosion of goodwill.',
      cadenceEffect: 'Traces gradual estrangement with tragic inevitability.'
    },
    {
      sentence: 'The more sparingly words are deployed, the heavier their resonance falls upon the listener.',
      targetClause: 'The more sparingly words are deployed, the heavier their resonance falls upon the listener.',
      explanation: 'Correlative degree clause articulating a principle of literary brevity.',
      cadenceEffect: 'Embodies the very syntactic poise it describes.'
    },
    {
      sentence: 'The higher the signal flame rose, the clearer our position became to the valley below.',
      targetClause: 'The higher the signal flame rose, the clearer our position became to the valley below.',
      explanation: 'Visual proportional clause tying elevation of light to clarity of recognition.',
      cadenceEffect: 'Creates rising kinetic illumination.'
    }
  ],
  'subjunctive-clauses': [
    {
      sentence: 'The magistrate insisted that every ledger be examined by an impartial auditor.',
      targetClause: 'that every ledger be examined by an impartial auditor',
      explanation: 'Mandative subjunctive clause using base verb "be examined" following a verb of demand.',
      cadenceEffect: 'Projects solemn legal authority and uncompromising rigor.'
    },
    {
      sentence: 'The council recommended that the northern bridge remain guarded throughout the festival.',
      targetClause: 'that the northern bridge remain guarded throughout the festival',
      explanation: 'Mandative subjunctive clause with base form "remain" following advisory verb.',
      cadenceEffect: 'Imparts civic foresight and prudent vigilance.'
    },
    {
      sentence: 'If it were possible to reconstruct the lost library, no expense would be spared.',
      targetClause: 'If it were possible to reconstruct the lost library,',
      explanation: 'Irrealis were-subjunctive expressing counterfactual condition.',
      cadenceEffect: 'Summons wistful scholarly longing.'
    },
    {
      sentence: 'The guild rules mandate that each apprentice demonstrate mastery of the forge before receiving the silver ring.',
      targetClause: 'that each apprentice demonstrate mastery of the forge before receiving the silver ring',
      explanation: 'Subjunctive clause governed by institutional regulatory predicate.',
      cadenceEffect: 'Reinforces ceremonial tradition and craftsmanship.'
    },
    {
      sentence: 'Lest any traveler be misled by the old milestones, the scouts placed painted timber posts at each fork.',
      targetClause: 'Lest any traveler be misled by the old milestones,',
      explanation: 'Adverbial negative-purpose clause hosting base-verb subjunctive.',
      cadenceEffect: 'Combines archaic elegance with pragmatic protection.'
    }
  ],
  'purpose-clauses': [
    {
      sentence: 'The watchmen rekindled the brazier on the tower so that the inbound vessels might discern the harbor entrance.',
      targetClause: 'so that the inbound vessels might discern the harbor entrance',
      explanation: 'Finite purpose clause introduced by "so that" with modal auxiliary expressing intended teleological outcome.',
      cadenceEffect: 'Brings navigational clarity and protective warmth.'
    },
    {
      sentence: 'She organized the botanical specimens in alphabetical folios in order that future naturalists could consult them easily.',
      targetClause: 'in order that future naturalists could consult them easily',
      explanation: 'Formal purpose clause using "in order that" indicating deliberate pedagogical foresight.',
      cadenceEffect: 'Reflects systematic care and scholarly legacy.'
    },
    {
      sentence: 'The couriers rode through the mountain mist so as to deliver the treaty before midnight.',
      targetClause: 'so as to deliver the treaty before midnight',
      explanation: 'Infinitival purpose clause introduced by "so as to".',
      cadenceEffect: 'Accelerates narrative pace toward a critical deadline.'
    },
    {
      sentence: 'He dampened the forge embers with dry ash that they might preserve heat until dawn.',
      targetClause: 'that they might preserve heat until dawn',
      explanation: 'Literary purpose clause using simple "that" with subjunctive modal "might".',
      cadenceEffect: 'Imparts antique, folkloric craftsmanship.'
    },
    {
      sentence: 'The monks lowered the heavy storm shutters in order to protect the fragile stained glass from hail.',
      targetClause: 'in order to protect the fragile stained glass from hail',
      explanation: 'Infinitival purpose clause highlighting protective domestic intention.',
      cadenceEffect: 'Emphasizes reverence for vulnerable beauty.'
    }
  ],
  'free-relative-clauses': [
    {
      sentence: 'What the archivist discovered in the cellar changed our understanding of the border wars.',
      targetClause: 'What the archivist discovered in the cellar',
      explanation: 'Free relative clause introduced by "what" functioning as the grammatical subject DP of the sentence.',
      cadenceEffect: 'Concentrates historiographical revelation.'
    },
    {
      sentence: 'The wanderer accepted whatever hospitality the mountain folk could spare without question.',
      targetClause: 'whatever hospitality the mountain folk could spare',
      explanation: 'Nominal free relative clause acting as direct object argument.',
      cadenceEffect: 'Conveys humble gratitude and frontier kinship.'
    },
    {
      sentence: 'Whoever crosses the frozen marshes before twilight must carry a lantern and an iron staff.',
      targetClause: 'Whoever crosses the frozen marshes before twilight',
      explanation: 'Subject free relative clause generalizing personal reference to anyone fulfilling the condition.',
      cadenceEffect: 'Rings with cautionary folklore.'
    },
    {
      sentence: 'The craftsmen built where their ancestors had quarrying stone for seven generations.',
      targetClause: 'where their ancestors had quarrying stone for seven generations',
      explanation: 'Locative free relative clause operating as directional complement.',
      cadenceEffect: 'Connects physical toil to deep ancestral roots.'
    },
    {
      sentence: 'You may take whichever path through the forest seems least choked with briars.',
      targetClause: 'whichever path through the forest seems least choked with briars',
      explanation: 'Choice-based free relative clause functioning as direct object.',
      cadenceEffect: 'Grants quiet freedom in a wild landscape.'
    }
  ],
  'sentential-relative-clauses': [
    {
      sentence: 'The mountain pass remained impassable for three solid weeks, which forced the expedition to winter in the valley.',
      targetClause: ', which forced the expedition to winter in the valley',
      explanation: 'Sentential relative clause introduced by "which" evaluating the entire preceding clausal proposition rather than a single noun.',
      cadenceEffect: 'Summarizes causal consequence with broad historical detachment.'
    },
    {
      sentence: 'The young scribe had memorized the entire chronicle, which astonished the visiting delegates from the capital.',
      targetClause: ', which astonished the visiting delegates from the capital',
      explanation: 'Relative clause taking the full antecedent event as its referent.',
      cadenceEffect: 'Magnifies human accomplishment through communal reaction.'
    },
    {
      sentence: 'The river rose six inches overnight, which indicated that the mountain snows had begun to thaw rapidly.',
      targetClause: ', which indicated that the mountain snows had begun to thaw rapidly',
      explanation: 'Sentential relative interpreting environmental data.',
      cadenceEffect: 'Presents scientific observation with lucid flow.'
    },
    {
      sentence: 'None of the sentries had heard the gate creak, which made the sudden arrival of the envoy all the more mysterious.',
      targetClause: ', which made the sudden arrival of the envoy all the more mysterious',
      explanation: 'Sentential relative clause highlighting an uncanny narrative contradiction.',
      cadenceEffect: 'Injects gothic perplexity.'
    },
    {
      sentence: 'The negotiations concluded without a single raised voice, which was rare for councils of that contentious era.',
      targetClause: ', which was rare for councils of that contentious era',
      explanation: 'Evaluative sentential relative providing historical context and irony.',
      cadenceEffect: 'Offers wry, seasoned perspective.'
    }
  ],
  'inverted-conditional-clauses': [
    {
      sentence: 'Had the courier arrived an hour earlier, the garrison would have held the river crossing.',
      targetClause: 'Had the courier arrived an hour earlier,',
      explanation: 'Inverted conditional clause omitting "if" via subject-auxiliary inversion ("Had the courier arrived") in counterfactual past.',
      cadenceEffect: 'Dramatizes tragic timing and missed opportunity.'
    },
    {
      sentence: 'Were the library open to the public, hundreds of scholars would flock to these forgotten archives.',
      targetClause: 'Were the library open to the public,',
      explanation: 'Inverted irrealis conditional using fronted "Were" to express present hypothetical circumstance.',
      cadenceEffect: 'Lends patrician elegance and academic wistfulness.'
    },
    {
      sentence: 'Should the winter storm intensify by midnight, the beacon keepers must light the second brazier.',
      targetClause: 'Should the winter storm intensify by midnight,',
      explanation: 'Inverted future conditional using "Should" for contingency protocol.',
      cadenceEffect: 'Commands formal preparedness and alert readiness.'
    },
    {
      sentence: 'Had she known the true contents of the parchment, she never would have delivered it to the governor.',
      targetClause: 'Had she known the true contents of the parchment,',
      explanation: 'Inverted past perfect conditional conveying retrospective regret.',
      cadenceEffect: 'Deepens emotional tragedy and interior conflict.'
    },
    {
      sentence: 'Were he to abandon his ancestral forge, the tradition of seven generations would perish with him.',
      targetClause: 'Were he to abandon his ancestral forge,',
      explanation: 'Inverted infinitival conditional emphasizing heavy moral weight.',
      cadenceEffect: 'Elevates humble labor to heroic significance.'
    }
  ],
  'content-clauses': [
    {
      sentence: 'The persistent rumor that the old castle concealed an underground aqueduct proved true.',
      targetClause: 'that the old castle concealed an underground aqueduct',
      explanation: 'Noun complement content clause elaborating the abstract propositional content of the head noun "rumor".',
      cadenceEffect: 'Transforms spoken lore into architectural reality.'
    },
    {
      sentence: 'His conviction that honest craftsmanship outlasts political empires sustained him through decades of neglect.',
      targetClause: 'that honest craftsmanship outlasts political empires',
      explanation: 'Content clause defining the internal belief structure of "conviction".',
      cadenceEffect: 'Infuses moral endurance and philosophical steadfastness.'
    },
    {
      sentence: 'The realization that they were the last keepers of the language filled the elders with urgent purpose.',
      targetClause: 'that they were the last keepers of the language',
      explanation: 'Content clause unfolding the cognitive awakening denoted by "realization".',
      cadenceEffect: 'Evokes poignant cultural gravity.'
    },
    {
      sentence: 'She rejected the claim that the ancient charts were inaccurate or forged.',
      targetClause: 'that the ancient charts were inaccurate or forged',
      explanation: 'Complement content clause paired with the assertive head noun "claim".',
      cadenceEffect: 'Renders decisive scholarly defense.'
    },
    {
      sentence: 'The assumption that the winter would remain mild was shattered by the first blizzard of November.',
      targetClause: 'that the winter would remain mild',
      explanation: 'Content clause articulating a fragile belief before sudden collapse.',
      cadenceEffect: 'Creates sharp dramatic contrast with the elements.'
    }
  ],
  'verbless-clauses': [
    {
      sentence: 'Though weary from the mountain trek, the naturalist continued cataloging alpine blossoms by lantern light.',
      targetClause: 'Though weary from the mountain trek,',
      explanation: 'Verbless clause consisting of a concessive subordinator and predicate adjective phrase without overt verb or copula.',
      cadenceEffect: 'Focuses direct physical condition with crisp economy.'
    },
    {
      sentence: 'The manuscript, once lost in the monastic cellars, now rested in a glass case in the capital.',
      targetClause: 'once lost in the monastic cellars,',
      explanation: 'Parenthetical verbless clause compressing temporal history into concise adjunct.',
      cadenceEffect: 'Traces dramatic historical trajectory with swift grace.'
    },
    {
      sentence: 'When in doubt regarding the border trails, the guide consulted the position of the northern constellations.',
      targetClause: 'When in doubt regarding the border trails,',
      explanation: 'Verbless temporal/conditional clause pairing prepositional phrase with "when".',
      cadenceEffect: 'Delivers calm pragmatic wilderness wisdom.'
    },
    {
      sentence: 'Furious at the broken seal on the chest, the master merchant demanded an immediate reckoning.',
      targetClause: 'Furious at the broken seal on the chest,',
      explanation: 'Fronted verbless adjective clause serving as depictive psychological frame.',
      cadenceEffect: 'Ignites dramatic conflict from the very first syllable.'
    },
    {
      sentence: 'Silent beneath the starry sky, the ruins of the amphitheater seemed indifferent to the passage of centuries.',
      targetClause: 'Silent beneath the starry sky,',
      explanation: 'Verbless adjectival phrase evoking timeless monumental tranquility.',
      cadenceEffect: 'Induces philosophical awe and spatial vastness.'
    }
  ],
  'bare-infinitive-clauses': [
    {
      sentence: 'The solitary night watchman heard the heavy oak gate creak in the darkness.',
      targetClause: 'the heavy oak gate creak in the darkness',
      explanation: 'Bare-infinitive clause functioning as complement of perception verb "heard", lacking "to".',
      cadenceEffect: 'Heightens acoustic suspense and physical alert.'
    },
    {
      sentence: 'She watched the golden leaves fall onto the dark surface of the pool one by one.',
      targetClause: 'the golden leaves fall onto the dark surface of the pool one by one',
      explanation: 'Bare infinitive complement linked to the visual perception verb "watched".',
      cadenceEffect: 'Draws a slow, mesmerizing visual rhythm.'
    },
    {
      sentence: 'We felt the stone floor tremble as the underground torrent rushed through the channel.',
      targetClause: 'the stone floor tremble',
      explanation: 'Sensory bare-infinitive clause conveying immediate subterranean tactile shock.',
      cadenceEffect: 'Delivers visceral physical impact.'
    },
    {
      sentence: 'The doctor let the exhausted traveler sleep without interruption until noon.',
      targetClause: 'the exhausted traveler sleep without interruption until noon',
      explanation: 'Bare infinitive clause governed by the permissive causative verb "let".',
      cadenceEffect: 'Provides gentle humanitarian repose.'
    },
    {
      sentence: 'He noticed the young apprentice hesitate before tempering the sword blade in water.',
      targetClause: 'the young apprentice hesitate',
      explanation: 'Perception complement capturing microscopic psychological pause.',
      cadenceEffect: 'Highlights delicate craft tension.'
    }
  ],
  'optative-clauses': [
    {
      sentence: 'May the light of ancient wisdom guide your footsteps through this dark passage.',
      targetClause: 'May the light of ancient wisdom guide your footsteps through this dark passage.',
      explanation: 'Optative clause using fronted modal "May" to express a solemn wish or blessing.',
      cadenceEffect: 'Imparts sacred warmth and benediction.'
    },
    {
      sentence: 'Would that we had reached the mountain sanctuary before the blizzards closed the road.',
      targetClause: 'Would that we had reached the mountain sanctuary before the blizzards closed the road.',
      explanation: 'Archaic optative expressing deep longing for an unfulfilled past reality.',
      cadenceEffect: 'Resonates with poignant literary yearning.'
    },
    {
      sentence: 'Long live the quiet memory of those who tended the flame in bitter times.',
      targetClause: 'Long live the quiet memory of those who tended the flame in bitter times.',
      explanation: 'Inverted formulaic optative expressing enduring veneration.',
      cadenceEffect: 'Delivers noble commemorative rhythm.'
    },
    {
      sentence: 'May peace return to these mountain valleys before another winter settles.',
      targetClause: 'May peace return to these mountain valleys before another winter settles.',
      explanation: 'Optative prayer invoking reconciliation and seasonal restoration.',
      cadenceEffect: 'Breathes gentle hope into weary lands.'
    },
    {
      sentence: 'God grant that the courier find the pass open tomorrow.',
      targetClause: 'God grant that the courier find the pass open tomorrow.',
      explanation: 'Subjunctive-optative invocation for critical deliverance.',
      cadenceEffect: 'Heightens spiritual urgency on the eve of journey.'
    }
  ],
  'negative-purpose-clauses': [
    {
      sentence: 'The monks wrapped the ancient parchment in oiled silk lest the damp vault air damage the script.',
      targetClause: 'lest the damp vault air damage the script',
      explanation: 'Negative purpose clause introduced by "lest" with base subjunctive verb "damage" indicating precaution against hazard.',
      cadenceEffect: 'Evokes protective curatorial care and archaic decorum.'
    },
    {
      sentence: 'The scouts spoke only in whispers lest the mountain echoes betray their location to the riders below.',
      targetClause: 'lest the mountain echoes betray their location to the riders below',
      explanation: 'Lest-clause expressing vigilant caution in hostile territory.',
      cadenceEffect: 'Tightens stealthy suspense and tactical hush.'
    },
    {
      sentence: 'She banked the hearth fire carefully lest stray sparks ignite the dry reeds of the thatch.',
      targetClause: 'lest stray sparks ignite the dry reeds of the thatch',
      explanation: 'Negative purpose clause demonstrating domestic prudence.',
      cadenceEffect: 'Paints careful domestic vigilance.'
    },
    {
      sentence: 'The cartographer verified every bearing twice lest a single error mislead future navigators.',
      targetClause: 'lest a single error mislead future navigators',
      explanation: 'Subjunctive lest-clause articulating exacting professional duty.',
      cadenceEffect: 'Celebrates precision as an ethical standard.'
    },
    {
      sentence: 'They traveled by night lest the desert sun exhaust their horses.',
      targetClause: 'lest the desert sun exhaust their horses',
      explanation: 'Negative purpose clause explaining unconventional nocturnal journey.',
      cadenceEffect: 'Sets a mysterious, star-guided desert atmosphere.'
    }
  ],
  'exceptive-clauses': [
    {
      sentence: 'The valley was entirely deserted, save that a thin column of blue smoke rose from the hermitage.',
      targetClause: 'save that a thin column of blue smoke rose from the hermitage',
      explanation: 'Exceptive clause introduced by "save that" marking the solitary exception to an absolute statement.',
      cadenceEffect: 'Creates striking visual focus against vast emptiness.'
    },
    {
      sentence: 'All the records of the guild were lost, except that the master register remained in the stone vault.',
      targetClause: 'except that the master register remained in the stone vault',
      explanation: 'Exceptive clause introduced by "except that" rescuing essential institutional continuity from disaster.',
      cadenceEffect: 'Offers a beacon of survival in tragedy.'
    },
    {
      sentence: 'He spoke little of his travels, save that the northern mountains were more majestic than any song conveyed.',
      targetClause: 'save that the northern mountains were more majestic than any song conveyed',
      explanation: 'Exceptive clause breaking habitual reserve for transcendent beauty.',
      cadenceEffect: 'Imparts reverent wonder to an otherwise taciturn voice.'
    },
    {
      sentence: 'Nothing moved along the harbor promenade, save that the tide lapped steadily against the pilings.',
      targetClause: 'save that the tide lapped steadily against the pilings',
      explanation: 'Acoustic exceptive clause accentuating nocturnal coastal solitude.',
      cadenceEffect: 'Renders hypnotic, contemplative cadence.'
    },
    {
      sentence: 'The family possessed no wealth, except that they held the respect of every household in the district.',
      targetClause: 'except that they held the respect of every household in the district',
      explanation: 'Moral exceptive clause inverting material poverty into spiritual abundance.',
      cadenceEffect: 'Strikes a chord of dignified communal honor.'
    }
  ],
  'pied-piped-relative-clauses': [
    {
      sentence: 'The stone parapet upon which the sentry stood looked out over twenty leagues of dark pine forest.',
      targetClause: 'upon which the sentry stood',
      explanation: 'Pied-piped relative clause fronting the governing preposition "upon" alongside its relative pronoun "which".',
      cadenceEffect: 'Gives architectural elevation and classical dignity.'
    },
    {
      sentence: 'The principles to which she dedicated her life outlasted the tumultuous reign of three monarchs.',
      targetClause: 'to which she dedicated her life',
      explanation: 'Pied-piped prepositional relative clause demonstrating uncompromising moral allegiance.',
      cadenceEffect: 'Resounds with enduring ethical weight.'
    },
    {
      sentence: 'The subterranean spring from which the monastery drew its clear water had never failed in seven droughts.',
      targetClause: 'from which the monastery drew its clear water',
      explanation: 'Preposition fronting highlighting vital ecological origin.',
      cadenceEffect: 'Flows with steady, life-giving cadence.'
    },
    {
      sentence: 'The ancient treaties under which the border towns flourished were preserved in iron cylinders.',
      targetClause: 'under which the border towns flourished',
      explanation: 'Formal legal pied-piping embedding institutional governance into historical description.',
      cadenceEffect: 'Exudes constitutional solidity.'
    },
    {
      sentence: 'The quiet courtyard in which the scholars debated was shaded by a single colossal cedar.',
      targetClause: 'in which the scholars debated',
      explanation: 'Locative pied-piped clause framing philosophical discourse within nature.',
      cadenceEffect: 'Creates tranquil academic atmosphere.'
    }
  ],
  'exclamative-clauses': [
    {
      sentence: 'How swiftly the autumn twilight descends upon these northern mountain passes!',
      targetClause: 'How swiftly the autumn twilight descends upon these northern mountain passes!',
      explanation: 'Exclamative clause introduced by degree adverb "How" modifying an adverb of manner with canonical subject-verb order.',
      cadenceEffect: 'Captures spontaneous poetic wonder at seasonal change.'
    },
    {
      sentence: 'What magnificent courage the solitary lighthouse keeper showed during the midnight tempest!',
      targetClause: 'What magnificent courage the solitary lighthouse keeper showed during the midnight tempest!',
      explanation: 'Exclamative clause introduced by determinative "What" modifying an elevated noun phrase.',
      cadenceEffect: 'Renders heroic praise with impassioned cadence.'
    },
    {
      sentence: 'How strange it felt to hear the chapel bell ring after fifty years of silence!',
      targetClause: 'How strange it felt to hear the chapel bell ring after fifty years of silence!',
      explanation: 'Exclamative clause focusing an emotional and acoustic awakening.',
      cadenceEffect: 'Touches deep communal emotion and memory.'
    },
    {
      sentence: 'What quiet beauty the fresh snowfall brought to the ruined courtyard!',
      targetClause: 'What quiet beauty the fresh snowfall brought to the ruined courtyard!',
      explanation: 'Exclamative construction celebrating visual transformation of sorrow into peace.',
      cadenceEffect: 'Induces gentle aesthetic reverence.'
    },
    {
      sentence: 'How faithfully the old hound guarded the threshold through the stormy night!',
      targetClause: 'How faithfully the old hound guarded the threshold through the stormy night!',
      explanation: 'Degree exclamative honoring animal loyalty.',
      cadenceEffect: 'Touches the heart with warm domestic devotion.'
    }
  ],
  'proverbial-proportional-clauses': [
    {
      sentence: 'As the oak withstands the howling gale by bending, so a wise kingdom survives adversity through moderation.',
      targetClause: 'As the oak withstands the howling gale by bending, so a wise kingdom survives adversity through moderation.',
      explanation: 'Proverbial correlative construction pairing source metaphor in "As" with target ethical wisdom in "so".',
      cadenceEffect: 'Creates balanced, biblical, or philosophical gravitas.'
    },
    {
      sentence: 'As the deep roots feed the spring blossoms, so private study sustains public eloquence.',
      targetClause: 'As the deep roots feed the spring blossoms, so private study sustains public eloquence.',
      explanation: 'Symmetrical as-so comparative structure connecting organic natural process to intellectual labor.',
      cadenceEffect: 'Delivers resonant neoclassical balance.'
    },
    {
      sentence: 'As iron sharpens iron on the anvil, so honest debate tempers the intellect of true scholars.',
      targetClause: 'As iron sharpens iron on the anvil, so honest debate tempers the intellect of true scholars.',
      explanation: 'Correlative proverbial comparison drawing analogy from artisanal metalwork to dialectic.',
      cadenceEffect: 'Strikes with forceful moral resonance.'
    },
    {
      sentence: 'As the morning mist disperses before the sun, so false rumors vanish in the light of documented truth.',
      targetClause: 'As the morning mist disperses before the sun, so false rumors vanish in the light of documented truth.',
      explanation: 'As-so proportional structure contrasting ephemeral deception with enduring fact.',
      cadenceEffect: 'Brings clear, luminous vindication.'
    },
    {
      sentence: 'As the careful navigator charts the hidden reefs, so the statesman anticipates the hazards of sudden fortune.',
      targetClause: 'As the careful navigator charts the hidden reefs, so the statesman anticipates the hazards of sudden fortune.',
      explanation: 'Maritime analogy formulated via proportional correlation.',
      cadenceEffect: 'Imparts statesmanlike wisdom and tactical foresight.'
    }
  ],
  'hortative-clauses': [
    {
      sentence: 'Let us rekindle the watchfires on the ridge before the shadows lengthen across the pass.',
      targetClause: 'Let us rekindle the watchfires on the ridge',
      explanation: 'Hortative clause using "Let us" with bare infinitive verb phrase to rally communal action and resolve.',
      cadenceEffect: 'Inspires collective unity and vigilance.'
    },
    {
      sentence: 'Let every craftsman bring his finest work to the common hall without fear of unjust rivalry.',
      targetClause: 'Let every craftsman bring his finest work to the common hall',
      explanation: 'Third-person hortative construction establishing an egalitarian civic ethos.',
      cadenceEffect: 'Elevates communal pride and artisanal honor.'
    },
    {
      sentence: 'Let not the memory of their quiet sacrifice be forgotten in times of ease and celebration.',
      targetClause: 'Let not the memory of their quiet sacrifice be forgotten',
      explanation: 'Negative hortative warning against historical amnesia.',
      cadenceEffect: 'Rings with somber memorial dignity.'
    },
    {
      sentence: 'Let us examine the evidence with dispassionate care before reaching any hasty verdict.',
      targetClause: 'Let us examine the evidence with dispassionate care',
      explanation: 'Deliberative hortative counseling judicial temperance.',
      cadenceEffect: 'Restores calm rationality to heated disputes.'
    },
    {
      sentence: 'Let the travelers rest beneath the cedar grove while the midday heat abates.',
      targetClause: 'Let the travelers rest beneath the cedar grove',
      explanation: 'Hortative expression of pastoral hospitality.',
      cadenceEffect: 'Breathes tranquil shade and peaceful respite.'
    }
  ],
  'infinitival-relative-clauses': [
    {
      sentence: 'The librarian had many rare manuscripts to catalog before the winter courier arrived.',
      targetClause: 'to catalog before the winter courier arrived',
      explanation: 'Infinitival relative clause modifying head noun "manuscripts" with an implicit gap at object position.',
      cadenceEffect: 'Conveys steady, purposeful archival labor.'
    },
    {
      sentence: 'They had no warm shelter in which to endure the howling northern blizzard.',
      targetClause: 'in which to endure the howling northern blizzard',
      explanation: 'Prepositional infinitival relative clause expressing urgent circumstantial need.',
      cadenceEffect: 'Emphasizes vulnerability against hostile wilderness.'
    },
    {
      sentence: 'She was the first scholar from the provinces to decipher the bronze inscriptions.',
      targetClause: 'to decipher the bronze inscriptions',
      explanation: 'Infinitival relative modifying an ordinal nominal phrase ("the first scholar...").',
      cadenceEffect: 'Confers historic pioneering distinction.'
    },
    {
      sentence: 'There was scarcely enough dry timber to keep the signal fire burning through the storm.',
      targetClause: 'to keep the signal fire burning through the storm',
      explanation: 'Quantitative infinitival relative modifying "enough dry timber".',
      cadenceEffect: 'Maintains tense watchfulness against depletion.'
    },
    {
      sentence: 'He sought a quiet retreat in which to compose his philosophical memoirs.',
      targetClause: 'in which to compose his philosophical memoirs',
      explanation: 'Locative prepositional infinitival relative expressing peaceful literary ambition.',
      cadenceEffect: 'Exudes gentle, contemplative dignity.'
    }
  ]
};
