import { StyleExampleSentence } from '../types';

export const STYLE_EXAMPLES_PART2: Record<string, StyleExampleSentence[]> = {
  'negative-inversion-clauses': [
    {
      sentence: 'Rarely had the mountain valley witnessed such an early and relentless snowfall.',
      targetClause: 'Rarely had the mountain valley witnessed',
      explanation: 'Negative inversion fronting frequency adverb "Rarely" and inverting auxiliary "had" before the subject DP.',
      cadenceEffect: 'Builds dramatic historical portent and meteorological wonder.'
    },
    {
      sentence: 'Not only did the old bridge withstand the spring flood, but it also carried the entire retreating army safely.',
      targetClause: 'Not only did the old bridge withstand the spring flood',
      explanation: 'Correlative negative inversion using "Not only did..." with auxiliary support.',
      cadenceEffect: 'Creates sweeping heroic momentum.'
    },
    {
      sentence: 'Seldom does a scholar encounter a manuscript so remarkably preserved across five centuries.',
      targetClause: 'Seldom does a scholar encounter',
      explanation: 'Present-tense negative inversion emphasizing extraordinary rarity.',
      cadenceEffect: 'Communicates scholarly awe and refined elegance.'
    },
    {
      sentence: 'Hardly had the watchman sounded the bell when the first signal flares appeared on the southern horizon.',
      targetClause: 'Hardly had the watchman sounded the bell',
      explanation: 'Temporal negative inversion capturing instantaneous consequence.',
      cadenceEffect: 'Accelerates narrative tension to an electric pitch.'
    },
    {
      sentence: 'Never before had the council witnessed two bitter rivals unite in defense of common liberty.',
      targetClause: 'Never before had the council witnessed',
      explanation: 'Temporal negative preposing emphasizing unprecedented civic reconciliation.',
      cadenceEffect: 'Resounds with solemn constitutional grandeur.'
    }
  ],
  'parasitic-gap-clauses': [
    {
      sentence: 'Which ancient charter did the archivist restore without reading thoroughly first?',
      targetClause: 'without reading thoroughly first',
      explanation: 'Parasitic gap licensed inside adjunct "without reading [gap]" by matrix wh-movement of "Which ancient charter".',
      cadenceEffect: 'Displays intellectual forensic inquiry and syntactic virtuosity.'
    },
    {
      sentence: 'That fragile tapestry is the only relic he preserved without ever displaying to the public.',
      targetClause: 'without ever displaying to the public',
      explanation: 'Parasitic gap in a gerundival adjunct licensed by operator movement in a relative construction.',
      cadenceEffect: 'Hints at guarded affection and secret reverence.'
    },
    {
      sentence: 'Which confidential report did the envoy file away without verifying with the border post?',
      targetClause: 'without verifying with the border post',
      explanation: 'Syntactic parasitic gap construction interrogating procedural negligence.',
      cadenceEffect: 'Sharpens administrative and diplomatic intrigue.'
    },
    {
      sentence: 'This is the rare botanical specimen that the naturalist sketched before examining under his lens.',
      targetClause: 'before examining under his lens',
      explanation: 'Parasitic gap inside temporal adjunct ("before examining [gap]") dependent on the relative clause head.',
      cadenceEffect: 'Reflects patient scientific documentation.'
    },
    {
      sentence: 'Which contentious theorem did she defend without completely understanding its premises?',
      targetClause: 'without completely understanding its premises',
      explanation: 'Parasitic gap framing philosophical audacity.',
      cadenceEffect: 'Exposes daring intellectual risk.'
    }
  ],
  'simulative-adverbial-clauses': [
    {
      sentence: 'The autumn river flowed past the mossy pilings as if it were mourning the departure of summer.',
      targetClause: 'as if it were mourning the departure of summer',
      explanation: 'Simulative adverbial clause introduced by "as if" employing irrealis were-subjunctive to draw evocative metaphorical likeness.',
      cadenceEffect: 'Evokes poignant pathetic fallacy and lyrical sorrow.'
    },
    {
      sentence: 'The young apprentice handled the fragile astrolabe as though it were fashioned from brittle spun glass.',
      targetClause: 'as though it were fashioned from brittle spun glass',
      explanation: 'Manner simulative clause introduced by "as though" depicting utmost physical tenderness.',
      cadenceEffect: 'Conveys tactile reverence and delicate craft.'
    },
    {
      sentence: 'The great stone cathedral stood silent as though time itself had paused beneath its vaulted arches.',
      targetClause: 'as though time itself had paused beneath its vaulted arches',
      explanation: 'Simulative clause expressing transcendent metaphysical stillness.',
      cadenceEffect: 'Induces sacred, breathless awe.'
    },
    {
      sentence: 'He smiled faintly as if an old and gentle secret had just crossed his mind.',
      targetClause: 'as if an old and gentle secret had just crossed his mind',
      explanation: 'Simulative manner clause depicting interior psychological nuance.',
      cadenceEffect: 'Adds subtle warmth and nostalgic mystery.'
    },
    {
      sentence: 'The gale screamed through the canyon as though seeking vengeance upon the mountain granite.',
      targetClause: 'as though seeking vengeance upon the mountain granite',
      explanation: 'Elliptical simulative clause animating natural fury.',
      cadenceEffect: 'Unleashes raw elemental drama.'
    }
  ],
  'locative-inversion-clauses': [
    {
      sentence: 'Across the mist-shrouded valley stood the ruined watchtower of the ancient border kings.',
      targetClause: 'Across the mist-shrouded valley stood the ruined watchtower of the ancient border kings.',
      explanation: 'Locative inversion fronting the spatial prepositional phrase followed by intransitive verb "stood" and subject DP.',
      cadenceEffect: 'Opens a cinematic panorama and anchors history in landscape.'
    },
    {
      sentence: 'Beneath the ancient oak rested three generations of village stonemasons.',
      targetClause: 'Beneath the ancient oak rested three generations of village stonemasons.',
      explanation: 'Prepositional locative fronting with unaccusative verb "rested" prior to subject.',
      cadenceEffect: 'Bestows pastoral peace and memorial reverence.'
    },
    {
      sentence: 'From the dark mouth of the cavern emerged a solitary wanderer bearing a bronze lamp.',
      targetClause: 'From the dark mouth of the cavern emerged a solitary wanderer bearing a bronze lamp.',
      explanation: 'Directional locative inversion highlighting sudden entrance and illumination.',
      cadenceEffect: 'Creates striking visual revelation.'
    },
    {
      sentence: 'High upon the northern cliff perched the hermitage, solitary against the evening sky.',
      targetClause: 'High upon the northern cliff perched the hermitage',
      explanation: 'Locative inversion reserving end-focus for the architectural subject.',
      cadenceEffect: 'Emphasizes ascetic height and spiritual detachment.'
    },
    {
      sentence: 'Around the hearth sat the village elders, their hands warmed by the crackling pine embers.',
      targetClause: 'Around the hearth sat the village elders',
      explanation: 'Spatial inversion establishing communal circle before descriptive detail.',
      cadenceEffect: 'Fosters fireside warmth and oral tradition.'
    }
  ],
  'nominal-relative-clauses-with-ever': [
    {
      sentence: 'Whatever hardships the winter may bring, the mountain community will endure with customary fortitude.',
      targetClause: 'Whatever hardships the winter may bring,',
      explanation: 'Universal concessive-relative clause introduced by "Whatever" functioning as an unconditioned adverbial frame.',
      cadenceEffect: 'Infuses resolute communal stoicism.'
    },
    {
      sentence: 'Whoever enters this sanctuary leaves all political rancor at the bronze gates.',
      targetClause: 'Whoever enters this sanctuary',
      explanation: 'Nominal relative clause with "-ever" functioning as the canonical subject DP.',
      cadenceEffect: 'Projects universal sacred law and moral equality.'
    },
    {
      sentence: 'The library welcomes whichever scholars demonstrate an honest desire to learn.',
      targetClause: 'whichever scholars demonstrate an honest desire to learn',
      explanation: 'Determiner relative with "-ever" operating as direct object argument.',
      cadenceEffect: 'Expresses principled and open institutional generosity.'
    },
    {
      sentence: 'Wherever the mountain stream meanders, tall reeds and wild irises flourish in abundance.',
      targetClause: 'Wherever the mountain stream meanders,',
      explanation: 'Locative universal relative clause depicting continuous ecological vitality.',
      cadenceEffect: 'Flows with verdant pastoral rhythm.'
    },
    {
      sentence: 'However fierce the northern blizzard blew, the hearth inside the lodge remained comforting and bright.',
      targetClause: 'However fierce the northern blizzard blew,',
      explanation: 'Degree concessive relative modifying adjective "fierce".',
      cadenceEffect: 'Heightens domestic sanctuary against wild tempests.'
    }
  ],
  'absolute-exception-clauses': [
    {
      sentence: 'Excepting the elderly watchman who kept the fire, no living soul remained within the fortress walls.',
      targetClause: 'Excepting the elderly watchman who kept the fire,',
      explanation: 'Absolute exception clause using participial preposition "Excepting" with an overt object DP.',
      cadenceEffect: 'Highlights poignant isolation and singular devotion.'
    },
    {
      sentence: 'Barring unforeseen blizzards along the ridge, the caravan will reach the market before festival day.',
      targetClause: 'Barring unforeseen blizzards along the ridge,',
      explanation: 'Exceptive participial absolute framing the lone contingent hazard.',
      cadenceEffect: 'Sets practical commercial optimism against nature.'
    },
    {
      sentence: 'The harvest was completely gathered, excepting three small vineyards on the steep northern slope.',
      targetClause: 'excepting three small vineyards on the steep northern slope',
      explanation: 'Postposed absolute exception clause noting incomplete rustic detail.',
      cadenceEffect: 'Adds naturalistic texture and pastoral fidelity.'
    },
    {
      sentence: 'All manuscripts in the lower archive survived the inundation, excepting the cartographic scrolls.',
      targetClause: 'excepting the cartographic scrolls',
      explanation: 'Archival exception clause specifying localized cultural loss.',
      cadenceEffect: 'Lends precise historiographical reality.'
    },
    {
      sentence: 'Barring an immediate appeal to the senate, the border treaty will take effect at dawn.',
      targetClause: 'Barring an immediate appeal to the senate,',
      explanation: 'Fronted barring-clause denoting urgent procedural condition.',
      cadenceEffect: 'Imparts crisp legal countdown.'
    }
  ],
  'bare-relative-clauses': [
    {
      sentence: 'The old cedar tree standing beside the chapel has witnessed two centuries of quiet christenings.',
      targetClause: 'standing beside the chapel',
      explanation: 'Bare relative clause using direct present participle without relative pronoun or auxiliary.',
      cadenceEffect: 'Provides seamless, unencumbered descriptive flow.'
    },
    {
      sentence: 'The stone bridges built by the legion still carry the heavy harvest wagons across the river.',
      targetClause: 'built by the legion',
      explanation: 'Past-participial bare relative clause modifying subject noun directly.',
      cadenceEffect: 'Connects ancient monumental engineering with modern utility.'
    },
    {
      sentence: 'A solitary horseman seen upon the ridge signaled that the messengers had crossed the frontier.',
      targetClause: 'seen upon the ridge',
      explanation: 'Bare passive participial relative functioning as subject modifier.',
      cadenceEffect: 'Builds sharp visual focus against vast horizon.'
    },
    {
      sentence: 'The songs sung by the coastal fishermen echo across the quiet harbor at sunset.',
      targetClause: 'sung by the coastal fishermen',
      explanation: 'Phonetically stripped relative clause creating direct musical lyricism.',
      cadenceEffect: 'Evokes poignant maritime nostalgia.'
    },
    {
      sentence: 'The iron keys found inside the desk unlocked every chest in the master study.',
      targetClause: 'found inside the desk',
      explanation: 'Bare relative modifying concrete artifact.',
      cadenceEffect: 'Tightens narrative revelation and domestic discovery.'
    }
  ],
  'prepositional-clefts': [
    {
      sentence: 'It was from the high watchtower that the signal flares were first discerned.',
      targetClause: 'It was from the high watchtower that',
      explanation: 'Prepositional cleft focusing the locative PP "from the high watchtower" against the presupposition.',
      cadenceEffect: 'Sharpens vantage point and dramatic clarity.'
    },
    {
      sentence: 'It was with immense reluctance that the master blacksmith accepted the young apprentice’s departure.',
      targetClause: 'It was with immense reluctance that',
      explanation: 'Manner prepositional cleft focusing deep emotional resistance.',
      cadenceEffect: 'Highlights tender paternal pride and sorrow.'
    },
    {
      sentence: 'It was during the darkest hour of the winter solstice that the peace treaty was finally signed.',
      targetClause: 'It was during the darkest hour of the winter solstice that',
      explanation: 'Temporal prepositional cleft accentuating symbolic seasonal timing.',
      cadenceEffect: 'Deepens historical and poetic significance.'
    },
    {
      sentence: 'It was through patient observation of the stars that the navigators corrected their charts.',
      targetClause: 'It was through patient observation of the stars that',
      explanation: 'Instrumental prepositional cleft focalizing methodological virtue.',
      cadenceEffect: 'Honors scientific rigor and endurance.'
    },
    {
      sentence: 'It was in the secluded olive grove that the two philosophers held their most profound dialogues.',
      targetClause: 'It was in the secluded olive grove that',
      explanation: 'Locative cleft investing physical space with intellectual intimacy.',
      cadenceEffect: 'Paints tranquil classical setting.'
    }
  ],
  'retrospective-to-infinitive-clauses': [
    {
      sentence: 'The traveler awoke at dawn to find the mountain meadow blanketed in pristine white frost.',
      targetClause: 'to find the mountain meadow blanketed in pristine white frost',
      explanation: 'Retrospective to-infinitive clause denoting unexpected subsequent discovery rather than conscious teleological purpose.',
      cadenceEffect: 'Delivers poetic morning revelation and visual delight.'
    },
    {
      sentence: 'He returned to his childhood village after thirty years to discover that the ancient watermill had vanished.',
      targetClause: 'to discover that the ancient watermill had vanished',
      explanation: 'Retrospective outcome infinitive conveying nostalgic disillusionment.',
      cadenceEffect: 'Evokes poignant melancholy and passage of time.'
    },
    {
      sentence: 'The scholar opened the cedar chest to realize that the missing folio had been preserved all along.',
      targetClause: 'to realize that the missing folio had been preserved all along',
      explanation: 'Cognitive retrospective infinitive expressing sudden joyful relief.',
      cadenceEffect: 'Creates emotional release following long search.'
    },
    {
      sentence: 'The scouts scaled the rocky promontory only to find that the road ahead was blocked by rockfall.',
      targetClause: 'only to find that the road ahead was blocked by rockfall',
      explanation: 'Adversative retrospective infinitive paired with "only".',
      cadenceEffect: 'Sharpens dramatic obstacle and exhaustion.'
    },
    {
      sentence: 'She stepped out onto the balcony to hear the morning bells echoing across the cathedral square.',
      targetClause: 'to hear the morning bells echoing across the cathedral square',
      explanation: 'Acoustic retrospective infinitive offering sensory immersion.',
      cadenceEffect: 'Resonates with musical communal life.'
    }
  ],
  'correlative-adverbial-clauses-of-contrast': [
    {
      sentence: 'Whether the northern passes remain frozen or clear in March, the expedition will set out as planned.',
      targetClause: 'Whether the northern passes remain frozen or clear in March,',
      explanation: 'Correlative contrastive clause introduced by "Whether... or" setting alternative conditions that do not alter the main assertion.',
      cadenceEffect: 'Expresses unflinching commitment and iron resolve.'
    },
    {
      sentence: 'Whether we achieve victory or suffer defeat on the council floor, our duty to the truth is fulfilled.',
      targetClause: 'Whether we achieve victory or suffer defeat on the council floor,',
      explanation: 'Correlative clause of contrast establishing moral rectitude independent of pragmatic outcomes.',
      cadenceEffect: 'Elevates ethical dignity over worldly fortune.'
    },
    {
      sentence: 'Whether in prosperity or in adversity, the two families upheld their ancestral pledge of friendship.',
      targetClause: 'Whether in prosperity or in adversity,',
      explanation: 'Elliptical correlative contrast spanning extremes of circumstance.',
      cadenceEffect: 'Honors timeless fidelity.'
    },
    {
      sentence: 'Whether the wind blows gentle or fierce across the cape, the lighthouse keeper keeps the lamp trimmed.',
      targetClause: 'Whether the wind blows gentle or fierce across the cape,',
      explanation: 'Correlative adverbial clause contrasting natural states against duty.',
      cadenceEffect: 'Presents steady, stoic dependability.'
    },
    {
      sentence: 'Whether the manuscript is declared authentic or apocryphal, its poetic brilliance cannot be denied.',
      targetClause: 'Whether the manuscript is declared authentic or apocryphal,',
      explanation: 'Evaluative correlative clause setting scholastic debate beside intrinsic aesthetic worth.',
      cadenceEffect: 'Declares autonomous artistic value.'
    }
  ],
  'pro-verbal-do-clauses': [
    {
      sentence: 'The elder scholar examined the illuminated borders with great care, and his young pupil did so as well.',
      targetClause: 'did so as well',
      explanation: 'Pro-verbal "do so" clause standing in anaphorically for the full predicate "examined the illuminated borders with great care".',
      cadenceEffect: 'Establishes balanced pedagogical emulation.'
    },
    {
      sentence: 'If anyone can decipher the ancient runic seal, the master archivist can do so with ease.',
      targetClause: 'can do so with ease',
      explanation: 'Pro-verbal predicate substitution maintaining syntactic economy in conditional consequence.',
      cadenceEffect: 'Conveys confidence and expertise.'
    },
    {
      sentence: 'She resolved to speak the unvarnished truth at the tribunal, and she did so without wavering.',
      targetClause: 'and she did so without wavering',
      explanation: 'Pro-verbal "do so" confirming executed resolution.',
      cadenceEffect: 'Delivers decisive moral strength.'
    },
    {
      sentence: 'He promised to safeguard the secret correspondence, and he did so throughout the long occupation.',
      targetClause: 'and he did so throughout the long occupation',
      explanation: 'Anaphoric verbal substitution denoting protracted loyalty.',
      cadenceEffect: 'Underlines quiet historical honor.'
    },
    {
      sentence: 'The lead surveyor climbed the eastern ridge before dawn, and his assistants did likewise.',
      targetClause: 'did likewise',
      explanation: 'Pro-verbal parallel clause matching the physical exertion of the leader.',
      cadenceEffect: 'Creates synchronized exploratory motion.'
    }
  ],
  'tough-movement-clauses': [
    {
      sentence: 'This ancient dialect is remarkably difficult to master without living among the mountain herders.',
      targetClause: 'is remarkably difficult to master',
      explanation: 'Tough-movement construction raising the logical direct object of "master" to subject position with tough-predicate "difficult".',
      cadenceEffect: 'Frames intellectual discipline with approachable clarity.'
    },
    {
      sentence: 'The steep granite cliffs above the gorge were almost impossible to scale in wet weather.',
      targetClause: 'were almost impossible to scale',
      explanation: 'Tough-movement raising physical entity to subject of evaluative predicate "impossible".',
      cadenceEffect: 'Accentuates formidable natural barriers.'
    },
    {
      sentence: 'Her quiet integrity was easy to admire even for her most outspoken political adversaries.',
      targetClause: 'was easy to admire',
      explanation: 'Object-to-subject raising with evaluative adjective "easy" focusing universal respect.',
      cadenceEffect: 'Bestows uncontested moral radiance.'
    },
    {
      sentence: 'The intricate knot on the courier’s pouch was tough to untie with freezing fingers.',
      targetClause: 'was tough to untie',
      explanation: 'Tough-raising construction grounding narrative tension in physical sensation.',
      cadenceEffect: 'Creates tactile suspense.'
    },
    {
      sentence: 'Such profound philosophical treatises are hard to summarize in a few superficial paragraphs.',
      targetClause: 'are hard to summarize',
      explanation: 'Tough-predicate emphasizing scholarly depth and nuance.',
      cadenceEffect: 'Protects intellectual subtlety from oversimplification.'
    }
  ],
  'subject-to-subject-raising-clauses': [
    {
      sentence: 'The ancient stone aqueduct seems to have survived every earthquake for eight centuries.',
      targetClause: 'seems to have survived',
      explanation: 'Subject-to-subject raising lifting the embedded subject to matrix subject position with raising verb "seems".',
      cadenceEffect: 'Injects historical wonder tempered by scientific modesty.'
    },
    {
      sentence: 'The two reclusive scholars appear to share an unspoken understanding regarding the lost codex.',
      targetClause: 'appear to share',
      explanation: 'Epistemic raising verb "appear" linking matrix subject with infinitival complement.',
      cadenceEffect: 'Creates mysterious camaraderie and unspoken depth.'
    },
    {
      sentence: 'The winter frosts turned out to be far gentler than the mountain elders had predicted.',
      targetClause: 'turned out to be',
      explanation: 'Evidential raising construction expressing retrospective realization.',
      cadenceEffect: 'Delivers pleasant seasonal relief.'
    },
    {
      sentence: 'The missing merchant happened to cross the border on the very morning the treaty was signed.',
      targetClause: 'happened to cross',
      explanation: 'Aspectual raising verb "happened" capturing fateful serendipity.',
      cadenceEffect: 'Highlights providential timing.'
    },
    {
      sentence: 'The old herbal remedy proved to be surprisingly effective against the coastal fever.',
      targetClause: 'proved to be',
      explanation: 'Evaluative raising structure documenting practical triumph.',
      cadenceEffect: 'Vindicates traditional folk knowledge.'
    }
  ],
  'wh-ever-universal-concessive-clauses': [
    {
      sentence: 'Whatever trials may test our resolve along the frontier, we shall remain steadfast in our duty.',
      targetClause: 'Whatever trials may test our resolve along the frontier,',
      explanation: 'Wh-ever universal concessive adverbial clause creating an unconditional proposition that does not alter the main vow.',
      cadenceEffect: 'Rings with heroic dedication and steadfast loyalty.'
    },
    {
      sentence: 'Whoever claims the ancestral hall, the memory of its founders will abide in this valley.',
      targetClause: 'Whoever claims the ancestral hall,',
      explanation: 'Universal concessive clause asserting spiritual permanence over material ownership.',
      cadenceEffect: 'Transcends political upheaval with timeless dignity.'
    },
    {
      sentence: 'Whichever route the caravan selects through the mountain passes, the journey will require seven days.',
      targetClause: 'Whichever route the caravan selects through the mountain passes,',
      explanation: 'Alternative-concessive clause establishing invariant travel duration.',
      cadenceEffect: 'Provides calm, measured logistical reality.'
    },
    {
      sentence: 'Wherever the dispersed weavers traveled, their distinctive loom patterns preserved their heritage.',
      targetClause: 'Wherever the dispersed weavers traveled,',
      explanation: 'Locative universal concessive clause demonstrating cultural continuity through craft.',
      cadenceEffect: 'Weaves touching diaspora pride.'
    },
    {
      sentence: 'However deep the mountain snows accumulate this winter, our storehouses remain plentifully provisioned.',
      targetClause: 'However deep the mountain snows accumulate this winter,',
      explanation: 'Degree universal concessive asserting self-sufficient preparedness.',
      cadenceEffect: 'Gives comforting assurance against winter hardship.'
    }
  ],
  'directional-path-preposing-clauses': [
    {
      sentence: 'Down the winding mountain path rode three couriers bearing the royal seal.',
      targetClause: 'Down the winding mountain path rode three couriers bearing the royal seal.',
      explanation: 'Directional path preposing fronting the directional PP with motion verb "rode" directly preceding subject DP.',
      cadenceEffect: 'Infuses rapid cinematic velocity and dramatic arrival.'
    },
    {
      sentence: 'Into the misty harbor glided the solitary black schooner at midnight.',
      targetClause: 'Into the misty harbor glided the solitary black schooner at midnight.',
      explanation: 'Path preposing pairing directional PP with smooth verb of motion "glided".',
      cadenceEffect: 'Evokes eerie nautical elegance and hush.'
    },
    {
      sentence: 'Up the steep stone stairway climbed the weary astronomer, lantern in hand.',
      targetClause: 'Up the steep stone stairway climbed the weary astronomer',
      explanation: 'Directional preposing tracking physical vertical ascent before introducing the protagonist.',
      cadenceEffect: 'Emphasizes patient dedication to the stars.'
    },
    {
      sentence: 'Away across the salt marsh galloped the frightened herd before the thunderstorm broke.',
      targetClause: 'Away across the salt marsh galloped the frightened herd',
      explanation: 'Compound directional path preposing capturing wild animal flight.',
      cadenceEffect: 'Unleashes vivid kinetic power.'
    },
    {
      sentence: 'Out through the open terrace window drifted the mournful strains of the harpsichord.',
      targetClause: 'Out through the open terrace window drifted the mournful strains of the harpsichord.',
      explanation: 'Acoustic path preposing following sound dispersal into the garden.',
      cadenceEffect: 'Creates delicate sensory atmosphere and melancholy sweetness.'
    }
  ],
  'comparative-inversion-clauses': [
    {
      sentence: 'The ancient monastery withstood the winter storm, as did the stone chapel upon the crag.',
      targetClause: 'as did the stone chapel upon the crag',
      explanation: 'Comparative inversion using "as" with inverted auxiliary "did" and postverbal subject DP.',
      cadenceEffect: 'Establishes dignified architectural harmony and symmetry.'
    },
    {
      sentence: 'The elder scholars championed the revival of the language, as had their ancestors before them.',
      targetClause: 'as had their ancestors before them',
      explanation: 'Inverted comparative clause anchoring contemporary reform in historical precedent.',
      cadenceEffect: 'Deepens generational resonance and continuity.'
    },
    {
      sentence: 'The mountain rivers froze solid by mid-December, as was customary in those elevated northern valleys.',
      targetClause: 'as was customary in those elevated northern valleys',
      explanation: 'Comparative inversion verifying seasonal norms.',
      cadenceEffect: 'Paints pastoral authenticity and expected rhythm.'
    },
    {
      sentence: 'She understood the strategic importance of the mountain pass, as did few others on the council.',
      targetClause: 'as did few others on the council',
      explanation: 'Comparative inversion highlighting exceptional intellectual foresight.',
      cadenceEffect: 'Distinguishes the protagonist with quiet superiority.'
    },
    {
      sentence: 'The ironworks produced finer blades this autumn than had any foundry in the western provinces.',
      targetClause: 'than had any foundry in the western provinces',
      explanation: 'Comparative inversion with "than" asserting unmatched metallurgical supremacy.',
      cadenceEffect: 'Rings with artisanal mastery and regional pride.'
    }
  ],
  'bare-present-participle-adjunct-clauses': [
    {
      sentence: 'The naturalist walked along the riverbank, sketching every unusual marsh blossom in his leather journal.',
      targetClause: 'sketching every unusual marsh blossom in his leather journal',
      explanation: 'Bare present-participle adjunct clause functioning as an integrated depictive showing simultaneous activity.',
      cadenceEffect: 'Infuses graceful, observant rhythm and natural cadence.'
    },
    {
      sentence: 'The sentry leaned against the stone parapet, watching the distant signal flares fade into the dawn.',
      targetClause: 'watching the distant signal flares fade into the dawn',
      explanation: 'Depictive participial adjunct capturing lingering visual meditation.',
      cadenceEffect: 'Brings quiet atmospheric stillness at daybreak.'
    },
    {
      sentence: 'She spoke to the assembled citizens, holding the historic parchment high for all to see.',
      targetClause: 'holding the historic parchment high for all to see',
      explanation: 'Concurrent depictive gesture reinforcing civic speech.',
      cadenceEffect: 'Adds dramatic visual conviction to spoken words.'
    },
    {
      sentence: 'The old fisherman repaired his nets by the fire, humming an ancient ballad of the open seas.',
      targetClause: 'humming an ancient ballad of the open seas',
      explanation: 'Integrated participial adjunct layering acoustic domestic intimacy.',
      cadenceEffect: 'Warmly combines craft labor with oral song.'
    },
    {
      sentence: 'He wandered through the ruined library, touching the weathered stone lintels with solemn reverence.',
      targetClause: 'touching the weathered stone lintels with solemn reverence',
      explanation: 'Tactile depictive participle expressing deep historical awe.',
      cadenceEffect: 'Evokes poignant tactile connection with the past.'
    }
  ],
  'across-the-board-movement-clauses': [
    {
      sentence: 'Which rare illuminated manuscript did the master scholar discover in the cellar and restore in his workshop?',
      targetClause: 'discover in the cellar and restore in his workshop',
      explanation: 'Across-the-board (ATB) wh-movement extracting a single wh-phrase simultaneously out of both coordinated verb phrases.',
      cadenceEffect: 'Displays seamless syntactic balance and energetic economy.'
    },
    {
      sentence: 'That ancient watchtower is the landmark which the scouts climbed at dusk and abandoned at dawn.',
      targetClause: 'climbed at dusk and abandoned at dawn',
      explanation: 'ATB relative extraction linking symmetrical opposing diurnal actions.',
      cadenceEffect: 'Creates clean temporal symmetry.'
    },
    {
      sentence: 'Which strategic river crossing did the vanguard defend with courage and hold through the winter?',
      targetClause: 'defend with courage and hold through the winter',
      explanation: 'ATB movement coordinating military defense and sustained endurance.',
      cadenceEffect: 'Delivers heroic narrative continuity.'
    },
    {
      sentence: 'This is the delicate philosophy which she contemplated in solitude and championed in public.',
      targetClause: 'contemplated in solitude and championed in public',
      explanation: 'Dual-gap extraction pairing interior meditation with exterior advocacy.',
      cadenceEffect: 'Balances contemplation and action.'
    },
    {
      sentence: 'Which forgotten mountain trail did the travelers locate by memory and traverse without incident?',
      targetClause: 'locate by memory and traverse without incident',
      explanation: 'ATB coordinate structure tracking discovery and successful transit.',
      cadenceEffect: 'Flows with calm navigational triumph.'
    }
  ],
  'right-node-raising-clauses': [
    {
      sentence: 'The elder botanist meticulously sketched, and his young apprentice carefully pressed, the rarest alpine blossoms of the ridge.',
      targetClause: 'the rarest alpine blossoms of the ridge',
      explanation: 'Right Node Raising (RNR) coordinating two transitive verb clauses sharing a single right-peripheral direct object DP.',
      cadenceEffect: 'Produces heightened neoclassical suspense and unified payoff.'
    },
    {
      sentence: 'The northern garrisons admired, but the royal ministers in the capital distrusted, the independent frontier general.',
      targetClause: 'the independent frontier general',
      explanation: 'RNR construction contrasting divergent attitudes toward a single shared figure.',
      cadenceEffect: 'Sharpens political fracture with architectural poise.'
    },
    {
      sentence: 'She had dedicated decades to studying, while her contemporaries had dismissed as superstition, the ancient coastal dialects.',
      targetClause: 'the ancient coastal dialects',
      explanation: 'RNR coordinating asymmetrical scholarly evaluations around a single linguistic treasure.',
      cadenceEffect: 'Vindicates lonely intellectual pursuit.'
    },
    {
      sentence: 'The local villagers respected, and the wandering pilgrims revered, the solitary spring beside the mountain shrine.',
      targetClause: 'the solitary spring beside the mountain shrine',
      explanation: 'Coordinate clauses converging upon a sacred shared natural landmark.',
      cadenceEffect: 'Infuses harmonious communal veneration.'
    },
    {
      sentence: 'The master weaver designed, and seven skilled artisans executed, the grand heraldic tapestry.',
      targetClause: 'the grand heraldic tapestry',
      explanation: 'RNR linking artistic conception and communal manufacture.',
      cadenceEffect: 'Celebrates collaborative guild achievement.'
    }
  ],
  'pseudogapping-clauses': [
    {
      sentence: 'The master mason inspected the foundation stones, and the apprentice did the wooden lintels.',
      targetClause: 'the apprentice did the wooden lintels',
      explanation: 'Pseudogapping clause retaining auxiliary "did" and focal remnant "the wooden lintels" while deleting the lexical verb "inspect".',
      cadenceEffect: 'Produces brisk, rhythmic parallel contrast in artisanal tasks.'
    },
    {
      sentence: 'The senior archivist cataloged the ancient charters, and the junior scribe did the financial ledgers.',
      targetClause: 'the junior scribe did the financial ledgers',
      explanation: 'Elliptical pseudogapping dividing administrative labor with clean symmetry.',
      cadenceEffect: 'Streamlines archival workflow into balanced prose.'
    },
    {
      sentence: 'The cavalry held the southern ford, and the infantry did the rocky heights.',
      targetClause: 'the infantry did the rocky heights',
      explanation: 'Military pseudogapping contrasting tactical positions.',
      cadenceEffect: 'Delivers crisp martial efficiency.'
    },
    {
      sentence: 'The physician tended the wounded couriers, and the apothecary did the exhausted horses.',
      targetClause: 'the apothecary did the exhausted horses',
      explanation: 'Parallel pseudogapping distributing relief work following hardship.',
      cadenceEffect: 'Paints orderly humanitarian triage.'
    },
    {
      sentence: 'The poet celebrated the fleeting sunset, and the philosopher did the eternal stars.',
      targetClause: 'the philosopher did the eternal stars',
      explanation: 'Thematic pseudogapping contrasting romantic transience with metaphysical permanence.',
      cadenceEffect: 'Creates elegant philosophical counterpoint.'
    }
  ],
  'stripping-clauses': [
    {
      sentence: 'The ancient stone chapel survived the midnight hurricane, and completely intact.',
      targetClause: 'and completely intact',
      explanation: 'Stripping construction (bare argument ellipsis) leaving only a single focused adverbial adjunct.',
      cadenceEffect: 'Delivers a sharp, dramatic exclamation of triumph.'
    },
    {
      sentence: 'The master horologist repaired every clock in the cathedral, but not the broken carillon.',
      targetClause: 'but not the broken carillon',
      explanation: 'Negative stripping isolating an excepted direct object constituent.',
      cadenceEffect: 'Highlights the lingering, poignant flaw in an otherwise complete effort.'
    },
    {
      sentence: 'She loved the quiet solitude of the mountain observatory, and especially in winter.',
      targetClause: 'and especially in winter',
      explanation: 'Stripping with emphatic temporal focusing adverb.',
      cadenceEffect: 'Deepens intimate atmospheric preference.'
    },
    {
      sentence: 'The entire border garrison respected the veteran captain, and with good reason.',
      targetClause: 'and with good reason',
      explanation: 'Prepositional stripping validating communal judgment.',
      cadenceEffect: 'Adds firm, unchallengeable endorsement.'
    },
    {
      sentence: 'The scholars examined every parchment in the chest, but slowly.',
      targetClause: 'but slowly',
      explanation: 'Manner stripping focusing meticulous archival care.',
      cadenceEffect: 'Slows narrative pace to mirror patient scholarship.'
    }
  ],
  'comparative-subdeletion-clauses': [
    {
      sentence: 'The expedition encountered more frozen rivers than they had prepared warm timber sleds for the journey.',
      targetClause: 'than they had prepared warm timber sleds for the journey',
      explanation: 'Comparative subdeletion comparing non-identical nominal entities across matrix and subordinate clauses.',
      cadenceEffect: 'Articulates quantitative logistical imbalance with mathematical poise.'
    },
    {
      sentence: 'The library held more ancient illuminated folios than the museum possessed display cases to exhibit them.',
      targetClause: 'than the museum possessed display cases to exhibit them',
      explanation: 'Subdeletion contrasting abundant archival treasures with limited institutional infrastructure.',
      cadenceEffect: 'Accentuates scholarly wealth outstripping display.'
    },
    {
      sentence: 'She wrote more private letters of reconciliation than her estranged brother read words of apology.',
      targetClause: 'than her estranged brother read words of apology',
      explanation: 'Emotional subdeletion highlighting asymmetrical desire for peace.',
      cadenceEffect: 'Deepens interpersonal pathos.'
    },
    {
      sentence: 'The scouts reported more mountain passes open than the garrison had sentries to guard them.',
      targetClause: 'than the garrison had sentries to guard them',
      explanation: 'Tactical subdeletion contrasting vast geography with scarce human resources.',
      cadenceEffect: 'Builds strategic vulnerability.'
    },
    {
      sentence: 'The old garden yielded more fragrant herbs than the village apothecary had clay jars to store.',
      targetClause: 'than the village apothecary had clay jars to store',
      explanation: 'Pastoral subdeletion celebrating natural bounty outrunning domestic storage.',
      cadenceEffect: 'Exudes warm autumnal plenty.'
    }
  ],
  'sluicing-clauses': [
    {
      sentence: 'Someone had rekindled the brazier on the tower, but the watchman could not tell who.',
      targetClause: 'who',
      explanation: 'Sluicing (IP-ellipsis under wh-movement) where the entire interrogative proposition is elided, leaving only the wh-remnant "who".',
      cadenceEffect: 'Creates immediate nocturnal mystery and curiosity.'
    },
    {
      sentence: 'The courier was ordered to depart immediately for the frontier, yet nobody knew why.',
      targetClause: 'why',
      explanation: 'Reason sluice isolating causal enigma in military protocol.',
      cadenceEffect: 'Injects tactical bewilderment and suspense.'
    },
    {
      sentence: 'The missing manuscript reappeared in the refectory, though none could explain how.',
      targetClause: 'how',
      explanation: 'Manner sluice emphasizing unexplained archival recovery.',
      cadenceEffect: 'Adds folkloric or supernatural aura.'
    },
    {
      sentence: 'She knew they would meet again near the northern border, but she was not certain when.',
      targetClause: 'when',
      explanation: 'Temporal sluice balancing certainty of fate with temporal suspense.',
      cadenceEffect: 'Evokes poignant romantic patience.'
    },
    {
      sentence: 'The scouts discovered tracks near the frozen river, but they could not determine where.',
      targetClause: 'where',
      explanation: 'Locative sluice highlighting sensory disorientation in wilderness.',
      cadenceEffect: 'Heightens exploratory caution.'
    }
  ],
  'gapping-clauses': [
    {
      sentence: 'The master blacksmith forged the heavy iron anchor, and his apprentice, the delicate bronze nails.',
      targetClause: 'his apprentice, the delicate bronze nails',
      explanation: 'Gapping construction eliding the transitive verb "forged" in the second conjunct, leaving subject and object remnants.',
      cadenceEffect: 'Produces brisk, rhythmic parallel contrast in artisanal tasks.'
    },
    {
      sentence: 'The elder naturalist studied the flora of the valley, and the younger, the birds of the crags.',
      targetClause: 'the younger, the birds of the crags',
      explanation: 'Gapping distributing scientific domains between generations.',
      cadenceEffect: 'Creates harmonious academic division of labor.'
    },
    {
      sentence: 'The general planned the defense of the river, and the admiral, the blockade of the harbor.',
      targetClause: 'the admiral, the blockade of the harbor',
      explanation: 'Dual martial gapping demonstrating combined strategic balance.',
      cadenceEffect: 'Yields stately command coordination.'
    },
    {
      sentence: 'The poet captured the sorrow of twilight, and the painter, the brilliance of dawn.',
      targetClause: 'the painter, the brilliance of dawn',
      explanation: 'Aesthetic gapping pairing literary and visual artistry.',
      cadenceEffect: 'Harmonizes artistic sisterhood in parallel cadence.'
    },
    {
      sentence: 'The winter wind brought freezing hail, and the spring thaw, torrential rains.',
      targetClause: 'the spring thaw, torrential rains',
      explanation: 'Seasonal gapping contrasting natural transformations.',
      cadenceEffect: 'Enacts cyclical meteorological rhythm.'
    }
  ],
  'topic-fronting-clauses': [
    {
      sentence: 'That ancient stone bridge, the villagers had defended through three bitter sieges.',
      targetClause: 'That ancient stone bridge, the villagers had defended',
      explanation: 'Topic fronting (topicalization) preposing the direct object DP "That ancient stone bridge" to the sentence boundary while keeping canonical subject-verb order.',
      cadenceEffect: 'Frames the beloved monument before celebrating its defenders.'
    },
    {
      sentence: 'These fragile manuscripts, the monks refused to surrender to the invading captains.',
      targetClause: 'These fragile manuscripts, the monks refused to surrender',
      explanation: 'Topicalized direct object emphasizing sacred cultural treasure above all else.',
      cadenceEffect: 'Bestows heroic reverence and defiance.'
    },
    {
      sentence: 'The bitter cold of the northern passes, we endured without a murmur of complaint.',
      targetClause: 'The bitter cold of the northern passes, we endured',
      explanation: 'Fronted topic placing environmental hardship in primary focus.',
      cadenceEffect: 'Highlights collective stoic fortitude.'
    },
    {
      sentence: 'His ancestral forge, the young blacksmith would never sell for any sum of gold.',
      targetClause: 'His ancestral forge, the young blacksmith would never sell',
      explanation: 'Topicalization establishing immovable loyalty to heritage.',
      cadenceEffect: 'Affirms incorruptible artisanal honor.'
    },
    {
      sentence: 'Such quiet moments of understanding, they cherished long after their journey ended.',
      targetClause: 'Such quiet moments of understanding, they cherished',
      explanation: 'Fronted emotional topic preserving memory.',
      cadenceEffect: 'Resonates with nostalgic intimacy.'
    }
  ],
  'focus-fronting-clauses': [
    {
      sentence: 'Many an icy torrent did the travelers cross before reaching the mountain pass.',
      targetClause: 'Many an icy torrent did the travelers cross',
      explanation: 'Focus fronting of an emphatic quantified noun phrase triggering subject-auxiliary inversion.',
      cadenceEffect: 'Imparts epic archaic momentum and heroic endurance.'
    },
    {
      sentence: 'Not a single word of regret did the exiled philosopher utter during the long voyage.',
      targetClause: 'Not a single word of regret did the exiled philosopher utter',
      explanation: 'Negative focus fronting demonstrating unyielding intellectual pride.',
      cadenceEffect: 'Strikes with austere, uncompromising dignity.'
    },
    {
      sentence: 'Great was the relief of the villagers when the spring sun finally melted the river ice.',
      targetClause: 'Great was the relief of the villagers',
      explanation: 'Predicate adjective focus fronting inverting copula before subject DP.',
      cadenceEffect: 'Elevates communal joy into monumental celebration.'
    },
    {
      sentence: 'Bitter was the frost that struck the apple orchards in early November.',
      targetClause: 'Bitter was the frost',
      explanation: 'Fronted focus adjective magnifying environmental severity.',
      cadenceEffect: 'Delivers stark sensory sharpness.'
    },
    {
      sentence: 'Much have I learned from the silence of these ancient mountain valleys.',
      targetClause: 'Much have I learned',
      explanation: 'Quantified object focus fronting with poetic inversion.',
      cadenceEffect: 'Speaks with seasoned, contemplative wisdom.'
    }
  ],
  'subject-to-object-raising-clauses': [
    {
      sentence: 'The chief cartographer believed the newly discovered archipelago to be uninhabited.',
      targetClause: 'believed the newly discovered archipelago to be uninhabited',
      explanation: 'Subject-to-object raising (ECM) where the embedded subject DP "the newly discovered archipelago" receives accusative case from matrix verb "believed".',
      cadenceEffect: 'Creates detached, objective scientific prose.'
    },
    {
      sentence: 'The city council judged the master mason to be worthy of their highest civic honor.',
      targetClause: 'judged the master mason to be worthy of their highest civic honor',
      explanation: 'ECM construction with evaluative judgment verb "judged".',
      cadenceEffect: 'Bestows formal civic recognition with dignified cadence.'
    },
    {
      sentence: 'The expedition proved the mountain pass to be completely impassable during the winter months.',
      targetClause: 'proved the mountain pass to be completely impassable',
      explanation: 'Empirical ECM clause expressing verified physical fact.',
      cadenceEffect: 'Underlines geographic certainty.'
    },
    {
      sentence: 'She considered the quiet garden to be her true home in the bustling capital.',
      targetClause: 'considered the quiet garden to be her true home',
      explanation: 'Subject-to-object raising expressing deep personal sanctuary.',
      cadenceEffect: 'Draws a peaceful domestic boundary.'
    },
    {
      sentence: 'The elders declared the ancient treaty to be binding upon all seven border towns.',
      targetClause: 'declared the ancient treaty to be binding',
      explanation: 'Performative legal ECM structure establishing constitutional law.',
      cadenceEffect: 'Rings with sovereign judicial weight.'
    }
  ],
  'reciprocal-anaphor-clauses': [
    {
      sentence: 'The two estranged brothers regarded each other in profound silence across the threshold.',
      targetClause: 'regarded each other in profound silence',
      explanation: 'Reciprocal anaphor clause with bound reciprocal pronoun "each other" serving as direct object of transitive verb "regarded".',
      cadenceEffect: 'Generates intense interpersonal suspense and psychological reciprocity.'
    },
    {
      sentence: 'The weary sentries on the opposite towers signaled one another with torches as midnight struck.',
      targetClause: 'signaled one another with torches',
      explanation: 'Reciprocal clause linking multiple distant agents in nocturnal coordination.',
      cadenceEffect: 'Creates comforting solidarity across spatial distance.'
    },
    {
      sentence: 'The rival scholars respected each other despite their fierce theological disagreements.',
      targetClause: 'respected each other despite their fierce theological disagreements',
      explanation: 'Reciprocal construction uniting antagonists in mutual intellectual esteem.',
      cadenceEffect: 'Honors noble academic magnanimity.'
    },
    {
      sentence: 'The mountain villages assisted one another through the harsh winter months without hesitation.',
      targetClause: 'assisted one another through the harsh winter months',
      explanation: 'Communal reciprocal clause emphasizing mutual survival and frontier brotherhood.',
      cadenceEffect: 'Celebrates resilient social solidarity.'
    },
    {
      sentence: 'The old friends embraced each other warmly on the sunlit harbor dock.',
      targetClause: 'embraced each other warmly',
      explanation: 'Reciprocal anaphor expressing joyful reunion after long voyage.',
      cadenceEffect: 'Fills the scene with heartfelt emotional relief.'
    }
  ],
  'null-prep-relative-clauses': [
    {
      sentence: 'The cold November day the courier arrived at the outpost marked the beginning of the long truce.',
      targetClause: 'the courier arrived at the outpost',
      explanation: 'Null-prep relative clause modifying temporal noun "day" with complete omission of preposition "on which".',
      cadenceEffect: 'Brings lyrical nostalgia, conversational lightness, and musical naturalness.'
    },
    {
      sentence: 'He remembered the quiet meadow the two naturalists had camped during their initial survey of the ridge.',
      targetClause: 'the two naturalists had camped',
      explanation: 'Relative clause modifying locative head with omitted preposition "in which".',
      cadenceEffect: 'Creates intimate, frictionless pastoral remembrance.'
    },
    {
      sentence: 'The silent hour the morning fog lifts reveals every hidden reef in the outer bay.',
      targetClause: 'the morning fog lifts',
      explanation: 'Null-prep relative modifying temporal noun "hour" depicting maritime clarity.',
      cadenceEffect: 'Evokes luminous coastal dawn.'
    },
    {
      sentence: 'That was the precise year the ancient library reopened its bronze doors to the public.',
      targetClause: 'the ancient library reopened its bronze doors to the public',
      explanation: 'Temporal noun modification with zero preposition.',
      cadenceEffect: 'Marks historical renaissance with clean poise.'
    },
    {
      sentence: 'She returned to the quiet mountain cove the family had spent their summer retreats.',
      targetClause: 'the family had spent their summer retreats',
      explanation: 'Locative relative clause omitting governing preposition "in which".',
      cadenceEffect: 'Fills the sentence with tender ancestral resonance.'
    }
  ],
  'resumptive-pronoun-relative-clauses': [
    {
      sentence: 'That is the cartographer whom the admiralty feared that if he lost the ledger, the entire southern route would remain uncharted.',
      targetClause: 'whom the admiralty feared that if he lost the ledger',
      explanation: 'Resumptive pronoun "he" repairs an adjunct-island extraction inside the conditional clause modifying "the cartographer".',
      cadenceEffect: 'Maintains lucid reference through labyrinthine narrative suspense.'
    },
    {
      sentence: 'She spoke of a forgotten violinist whose music the critics wondered whether anyone would ever hear it performed in that hall again.',
      targetClause: 'whether anyone would ever hear it performed in that hall again',
      explanation: 'Resumptive object pronoun "it" anchors the antecedent "music" across an embedded wh-island.',
      cadenceEffect: 'Creates an intimate, spoken-aloud elegiac flow.'
    },
    {
      sentence: 'There stood the rusted iron gate that the villagers whispered about the night someone tried to force it open before dawn.',
      targetClause: 'that the villagers whispered about the night someone tried to force it open',
      explanation: 'Resumptive pronoun "it" rescues extraction out of a complex noun phrase island ("the night someone tried...").',
      cadenceEffect: 'Grounds gothic folklore in natural colloquial rhythm.'
    },
    {
      sentence: 'He was the sort of diplomat who, whenever a rumor began that he might resign, every embassy in the capital waited in silence.',
      targetClause: 'who, whenever a rumor began that he might resign',
      explanation: 'Resumptive subject pronoun "he" bridges a temporal adjunct island back to the relative head "diplomat".',
      cadenceEffect: 'Balances political intrigue with unhurried conversational authority.'
    },
    {
      sentence: 'We finally found the fragile manuscript that the archivist warned us that whoever handled it carelessly could crumble its edges.',
      targetClause: 'that whoever handled it carelessly could crumble its edges',
      explanation: 'Resumptive pronoun "it" salvages reference inside a subject free-relative island.',
      cadenceEffect: 'Delivers careful, earnest warning with effortless readability.'
    }
  ],
  'parenthetical-as-clauses': [
    {
      sentence: 'The treaty, as the ambassador later conceded, rested upon a single unwritten promise.',
      targetClause: 'as the ambassador later conceded',
      explanation: 'Medial parenthetical "as"-clause lifted into the host proposition to frame evidential attribution.',
      cadenceEffect: 'Adds measured diplomatic poise and understated irony.'
    },
    {
      sentence: 'Winter arrived three weeks early along the coast, as the harbor pilots had predicted since October.',
      targetClause: 'as the harbor pilots had predicted since October',
      explanation: 'Final parenthetical "as"-clause linking the verified event to earlier foresight.',
      cadenceEffect: 'Closes the sentence with quiet maritime inevitability.'
    },
    {
      sentence: 'Every stone arch in the cloister, as the mason proudly demonstrated, bears the faint chisel mark of its builder.',
      targetClause: 'as the mason proudly demonstrated',
      explanation: 'Slifted reporting clause embedded between subject and predicate to spotlight the architectural fact first.',
      cadenceEffect: 'Creates stately rhythm and attentive craft-minded precision.'
    },
    {
      sentence: 'A hasty verdict, as both jurists knew well, rarely survives the scrutiny of calmer seasons.',
      targetClause: 'as both jurists knew well',
      explanation: 'Parenthetical cognitive "as"-clause appealing to shared judicial wisdom.',
      cadenceEffect: 'Imparts aphoristic weight and classical restraint.'
    },
    {
      sentence: 'The distant lighthouse beam remained dark all night, as the watchman\'s logbook solemnly confirms.',
      targetClause: 'as the watchman\'s logbook solemnly confirms',
      explanation: 'Evidential "as"-clause corroborating a dramatic observation through documentary record.',
      cadenceEffect: 'Heightens documentary realism and quiet mystery.'
    }
  ],
  'left-dislocation-clauses': [
    {
      sentence: 'That cedar violin in the glass cabinet, my grandfather carved it during a single quiet winter.',
      targetClause: 'That cedar violin in the glass cabinet, ... carved it',
      explanation: 'Hanging topic NP "That cedar violin in the glass cabinet" sits at the left edge and is resumed by object pronoun "it".',
      cadenceEffect: 'Puts a cherished heirloom directly into the reader\'s hands before the story unfolds.'
    },
    {
      sentence: 'The old ferryman who crossed the channel at twilight, nobody in the parish ever forgot his lantern.',
      targetClause: 'The old ferryman who crossed the channel at twilight, ... his lantern',
      explanation: 'Left-dislocated topic resumed inside the matrix clause by possessive pronoun "his".',
      cadenceEffect: 'Evokes fireside oral storytelling and warm communal memory.'
    },
    {
      sentence: 'Those copper engravings from the royal atlas, the curator locked them inside the vault before the storm.',
      targetClause: 'Those copper engravings from the royal atlas, ... locked them',
      explanation: 'Plural hanging topic resumed by accusative pronoun "them" in canonical object position.',
      cadenceEffect: 'Focuses visual attention sharply while preserving brisk action.'
    },
    {
      sentence: 'My cousin from Lisbon, she could identify every merchant vessel on the horizon by its rigging alone.',
      targetClause: 'My cousin from Lisbon, she',
      explanation: 'Subject-resumed left dislocation introducing a vivid character before attributing her skill.',
      cadenceEffect: 'Brings conversational warmth and admiring portrait immediacy.'
    },
    {
      sentence: 'The steep cobblestone lane behind the cathedral, travelers seldom walk down it after the evening bells.',
      targetClause: 'The steep cobblestone lane behind the cathedral, ... down it',
      explanation: 'Hanging topic resumed as the prepositional object "it" inside the following clause.',
      cadenceEffect: 'Sets an atmospheric urban stage with hushed expectancy.'
    }
  ],
  'inverted-exclamative-clauses': [
    {
      sentence: 'Wasn\'t that a breathtaking procession of lanterns drifting down the mist-covered river!',
      targetClause: 'Wasn\'t that a breathtaking procession of lanterns',
      explanation: 'Negative polar interrogative inversion functioning as an enthusiastic exclamative rather than a question.',
      cadenceEffect: 'Invites immediate shared wonder with warm, natural exclamation.'
    },
    {
      sentence: 'Boy, did the orchestra sweep the entire gallery off its feet in the final movement!',
      targetClause: 'did the orchestra sweep the entire gallery off its feet',
      explanation: 'Subject-auxiliary inversion with "did" expressing intense astonishment at the performance.',
      cadenceEffect: 'Delivers spirited colloquial punch and contagious delight.'
    },
    {
      sentence: 'Is she ever a fearless debater when the assembly grows restless!',
      targetClause: 'Is she ever a fearless debater',
      explanation: 'Inverted polar exclamative reinforced by degree-intensifying "ever".',
      cadenceEffect: 'Conveys lively admiration with brisk dramatic cadence.'
    },
    {
      sentence: 'Didn\'t the autumn wind strip the orchard boughs clean in a single afternoon!',
      targetClause: 'Didn\'t the autumn wind strip the orchard boughs clean',
      explanation: 'Negative auxiliary inversion expressing vivid surprise at the speed of seasonal change.',
      cadenceEffect: 'Creates brisk, startled immediacy.'
    },
    {
      sentence: 'Was that a formidable climb up the granite ridge before sunrise!',
      targetClause: 'Was that a formidable climb',
      explanation: 'Positive copular subject-auxiliary inversion declaring extreme degree through exclamative intonation.',
      cadenceEffect: 'Rings with candid exhaustion and triumphant pride.'
    }
  ],
  'free-choice-indiscriminative-clauses': [
    {
      sentence: 'No matter how softly the snow fell across the courtyard, the sentinel heard every footstep along the gravel.',
      targetClause: 'No matter how softly the snow fell across the courtyard',
      explanation: 'Indiscriminative "no matter + wh-" clause declaring that the sentinel\'s vigilance held across every degree of quiet.',
      cadenceEffect: 'Builds taut, unyielding alertness and suspense.'
    },
    {
      sentence: 'Regardless of which harbor the brigantine entered, rumors of the vanished chart had already arrived ahead of her.',
      targetClause: 'Regardless of which harbor the brigantine entered',
      explanation: 'Free-choice adjunct with "regardless of which" emphasizing inescapable universality across locations.',
      cadenceEffect: 'Creates sweeping maritime destiny and haunting inevitability.'
    },
    {
      sentence: 'No matter who presided over the council chamber, the ancient charter could not be amended without unanimous consent.',
      targetClause: 'No matter who presided over the council chamber',
      explanation: 'Exhaustive "no matter who" adjunct subordinating individual authority to enduring law.',
      cadenceEffect: 'Carries institutional gravity and constitutional resolve.'
    },
    {
      sentence: 'Regardless of how persuasively the envoy argued his case, the magistrates refused to lift the evening curfew.',
      targetClause: 'Regardless of how persuasively the envoy argued his case',
      explanation: 'Indiscriminative degree clause showing complete invariance of the matrix refusal.',
      cadenceEffect: 'Delivers stern political finality.'
    },
    {
      sentence: 'No matter when the migratory cranes return to the marshes, the village children gather along the dike to count them.',
      targetClause: 'No matter when the migratory cranes return to the marshes',
      explanation: 'Temporal free-choice clause binding a cherished tradition to every possible arrival time.',
      cadenceEffect: 'Evokes enduring pastoral continuity and gentle devotion.'
    }
  ],
  'transparent-free-relatives': [
    {
      sentence: 'The surveyors paused before what appeared to be a sunken Roman aqueduct half-buried in heather.',
      targetClause: 'what appeared to be a sunken Roman aqueduct',
      explanation: 'Transparent free relative whose nominal meaning and singular count grammar derive directly from the nucleus "a sunken Roman aqueduct".',
      cadenceEffect: 'Captures cautious discovery with crisp, documentary elegance.'
    },
    {
      sentence: 'He offered the weary messengers what passed for hot broth in the snowbound outpost.',
      targetClause: 'what passed for hot broth',
      explanation: 'TFR using "what passed for" to frame an ironic, humble noun phrase inside the direct object slot.',
      cadenceEffect: 'Injects wry frontier humor and vivid sensory realism.'
    },
    {
      sentence: 'Her letter arrived written in what could only be described as an urgent, breathless calligraphy.',
      targetClause: 'what could only be described as an urgent, breathless calligraphy',
      explanation: 'Transparent free relative hedging an expressive descriptive NP as the complement of preposition "in".',
      cadenceEffect: 'Blends analytical restraint with rising emotional intrigue.'
    },
    {
      sentence: 'The distant horizon glowed what seemed to be a pale, metallic amber just before the squall broke.',
      targetClause: 'what seemed to be a pale, metallic amber',
      explanation: 'Adjectival/predicative TFR functioning transparently as a color predicate after "glowed".',
      cadenceEffect: 'Paints fleeting atmospheric light with delicate uncertainty.'
    },
    {
      sentence: 'At the center of the bazaar stood what locals called the Whispering Arch, worn smooth by centuries of sleeves.',
      targetClause: 'what locals called the Whispering Arch',
      explanation: 'Naming-predicate TFR serving seamlessly as the inverted subject of "stood".',
      cadenceEffect: 'Weaves local lore smoothly into architectural description.'
    }
  ],
  'incredulity-response-clauses': [
    {
      sentence: 'Him, abandon his post before the signal lantern went dark?!',
      targetClause: 'Him, abandon his post before the signal lantern went dark?!',
      explanation: 'Accusative subject "Him" paired with bare infinitive "abandon" rejects an unthinkable accusation without finite tense.',
      cadenceEffect: 'Bursts out with fierce loyalty and startled indignation.'
    },
    {
      sentence: 'What, me wear velvet slippers through a November gale across the moor?!',
      targetClause: 'What, me wear velvet slippers through a November gale across the moor?!',
      explanation: 'Classic Mad Magazine framing ("What, me...") combining default accusative case and an uninflected verb phrase.',
      cadenceEffect: 'Injects comic exaggeration and lively spoken protest.'
    },
    {
      sentence: 'Her, forget the exact latitude of a reef she charted thirty years ago?!',
      targetClause: 'Her, forget the exact latitude of a reef she charted thirty years ago?!',
      explanation: 'Non-finite incredulity clause echoing a doubtful suggestion only to dismiss it as absurd.',
      cadenceEffect: 'Conveys affectionate awe and brisk theatrical defense.'
    },
    {
      sentence: 'The duke, apologize in front of the entire guildhall?!',
      targetClause: 'The duke, apologize in front of the entire guildhall?!',
      explanation: 'Lexical noun phrase subject paired with bare infinitive "apologize" in a standalone scoffing exclamation.',
      cadenceEffect: 'Strikes wry social satire with crisp comedic timing.'
    },
    {
      sentence: 'Them, settle quietly on a hillside farm after ten voyages around the cape?!',
      targetClause: 'Them, settle quietly on a hillside farm after ten voyages around the cape?!',
      explanation: 'Plural accusative subject "Them" plus bare infinitive expressing amused disbelief at an improbable retirement.',
      cadenceEffect: 'Rings with salty humor and conversational immediacy.'
    }
  ],
  'pseudo-coordination-clauses': [
    {
      sentence: 'The watchmaker sat and polished the brass escapement long after the streetlamps flickered on.',
      targetClause: 'sat and polished the brass escapement',
      explanation: 'Posture pseudo-coordination ("sat and polished") fusing continuous posture and craftsmanship into one unified progressive event.',
      cadenceEffect: 'Settles the scene into quiet, absorbed concentration.'
    },
    {
      sentence: 'Please try and recall which courier delivered the sealed folio before noon.',
      targetClause: 'try and recall which courier delivered the sealed folio',
      explanation: 'Conative pseudo-coordination ("try and recall") functioning asymmetrically like an infinitival complement ("try to recall").',
      cadenceEffect: 'Sounds urgent, direct, and authentically conversational.'
    },
    {
      sentence: 'Without warning, the restless apprentice up and left for the northern shipyards before daybreak.',
      targetClause: 'up and left for the northern shipyards',
      explanation: 'Inceptive pseudo-coordination ("up and left") encoding sudden, unexpected initiation of a single departure.',
      cadenceEffect: 'Delivers abrupt narrative surprise with folksy punch.'
    },
    {
      sentence: 'Which forgotten ledger did the clerk go and retrieve from the cellar vault?',
      targetClause: 'go and retrieve from the cellar vault',
      explanation: 'Motion pseudo-coordination ("go and retrieve") permitting asymmetric wh-extraction from the second conjunct alone.',
      cadenceEffect: 'Maintains brisk forward inquiry without syntactic stiffness.'
    },
    {
      sentence: 'The harbor pilot stood and watched the barometer needle tremble through the humid dusk.',
      targetClause: 'stood and watched the barometer needle tremble',
      explanation: 'Asymmetric posture coordination framing watchful stillness as an inseparable part of observing the storm.',
      cadenceEffect: 'Builds quiet atmospheric tension and poised anticipation.'
    }
  ],
  'antecedent-contained-deletion-clauses': [
    {
      sentence: 'The young botanist sketched every alpine orchid that her mentor had.',
      targetClause: 'every alpine orchid that her mentor had',
      explanation: 'Elided VP ("sketched") sits inside the quantified object relative clause "that her mentor had [Ø]", nested within its own antecedent VP.',
      cadenceEffect: 'Produces crisp scholarly compression and clean parallel focus.'
    },
    {
      sentence: 'He answered every objection that the impatient tribunal could.',
      targetClause: 'every objection that the impatient tribunal could',
      explanation: 'Modal-stranded ACD clause ("could [Ø]") resolving the elided predicate "answer" via quantifier scoping over "every objection".',
      cadenceEffect: 'Conveys agile rhetorical mastery and effortless poise.'
    },
    {
      sentence: 'During the blockade, the quartermaster rationed whatever grain the northern garrison did.',
      targetClause: 'whatever grain the northern garrison did',
      explanation: 'ACD hosted inside a free-choice quantified object phrase with dummy auxiliary "did" stranding the elided verb phrase.',
      cadenceEffect: 'Strikes lean, documentary austerity and disciplined rhythm.'
    },
    {
      sentence: 'She visited the same coastal observatories that the royal astronomer had years earlier.',
      targetClause: 'the same coastal observatories that the royal astronomer had years earlier',
      explanation: 'Antecedent-contained VP ellipsis paired with a temporal remnant ("years earlier") linking two parallel journeys.',
      cadenceEffect: 'Weaves historical continuity into an economical cadence.'
    },
    {
      sentence: 'The restorer repaired every cracked fresco that the abbey\'s patrons asked him to.',
      targetClause: 'every cracked fresco that the abbey\'s patrons asked him to',
      explanation: 'Infinitival ACD ending on stranded "to", resolving the elided complement ("repair") cleanly outside the relative clause.',
      cadenceEffect: 'Finishes with restrained elegance and quiet thoroughness.'
    }
  ],
  'right-dislocation-clauses': [
    {
      sentence: 'It still smelled faintly of cedar and salt air, that weathered sea chest in the attic.',
      targetClause: 'that weathered sea chest in the attic',
      explanation: 'Cataphoric subject pronoun "It" is unpacked at the right edge by the full noun phrase "that weathered sea chest in the attic".',
      cadenceEffect: 'Lets sensory memory arrive first before gently naming its source.'
    },
    {
      sentence: 'He never once raised his voice in thirty years on the bench, old Judge Callahan.',
      targetClause: 'old Judge Callahan',
      explanation: 'Right-dislocated proper noun re-identifies subject "He" as an admiring afterthought.',
      cadenceEffect: 'Carries warm oral cadence and fond character portraiture.'
    },
    {
      sentence: 'They have outlasted three dynasties of kings, the stone cisterns beneath the citadel.',
      targetClause: 'the stone cisterns beneath the citadel',
      explanation: 'Plural pronoun "They" builds brief expectancy until the epexegetic right-dislocated subject lands with weight.',
      cadenceEffect: 'Gives architectural permanence a poised, dramatic reveal.'
    },
    {
      sentence: 'I could never bring myself to sell it, the silver pocket watch from the Lisbon harbor.',
      targetClause: 'the silver pocket watch from the Lisbon harbor',
      explanation: 'Object pronoun "it" is clarified at the sentence boundary by a treasured, emotionally resonant noun phrase.',
      cadenceEffect: 'Lingers with quiet confession and tender nostalgia.'
    },
    {
      sentence: 'She knew every hidden shoal along the estuary by heart, the blind ferrywoman.',
      targetClause: 'the blind ferrywoman',
      explanation: 'Epexegetic right-dislocation adds a striking final portrait that reframes the entire preceding sentence.',
      cadenceEffect: 'Leaves an unforgettable, cinematic closing impression.'
    }
  ],
  'correlative-comparative-clauses': [
    {
      sentence: 'The closer the caravan drew to the salt flats, the brighter the stars burned above the ridge.',
      targetClause: 'The closer the caravan drew to the salt flats, the brighter the stars burned',
      explanation: 'Paired "the + comparative" protasis and apodosis coupling spatial distance directly to celestial brilliance.',
      cadenceEffect: 'Creates sweeping, measured momentum and luminous symmetry.'
    },
    {
      sentence: 'The less the diplomat revealed at the banquet, the more anxiously the rival envoys watched his hands.',
      targetClause: 'The less the diplomat revealed at the banquet, the more anxiously the rival envoys watched',
      explanation: 'Inverse correlative comparative ("the less... the more") linking strategic restraint to rising political suspense.',
      cadenceEffect: 'Tightens psychological tension with aphoristic sharpness.'
    },
    {
      sentence: 'The deeper the miners cut into the slate seam, the louder the subterranean river echoed beneath their boots.',
      targetClause: 'The deeper the miners cut into the slate seam, the louder the subterranean river echoed',
      explanation: 'Biclausal proportional structure binding physical descent to escalating acoustic dread.',
      cadenceEffect: 'Builds steady, rhythmic claustrophobia and dramatic crescendo.'
    },
    {
      sentence: 'The older the parchment grew in the dry vault, the clearer its iron-gall ink stood against the vellum.',
      targetClause: 'The older the parchment grew in the dry vault, the clearer its iron-gall ink stood',
      explanation: 'Correlative degree clauses contrasting the passage of time with sharpening historical legibility.',
      cadenceEffect: 'Bestows poised, museum-quiet clarity and balance.'
    },
    {
      sentence: 'The sooner the treaty is sealed before the thaw, the fewer border towns will suffer another siege.',
      targetClause: 'The sooner the treaty is sealed before the thaw, the fewer border towns will suffer',
      explanation: 'Conditional-proportional "the... the..." comparative tying urgent diplomacy directly to spared human cost.',
      cadenceEffect: 'Strikes decisive civic urgency and statesmanlike cadence.'
    }
  ],
  'split-antecedent-relative-clauses': [
    {
      sentence: 'A cartographer met a shipwright who had both been apprenticed in the same Venetian arsenal.',
      targetClause: 'who had both been apprenticed in the same Venetian arsenal',
      explanation: 'Hydra relative clause whose single pronoun "who" binds two split antecedents ("A cartographer" and "a shipwright") through the plural joint predicate.',
      cadenceEffect: 'Draws two separate characters seamlessly into a shared past.'
    },
    {
      sentence: 'The archivist wrote to the clockmaker who had exchanged coded letters for twenty silent winters.',
      targetClause: 'who had exchanged coded letters for twenty silent winters',
      explanation: 'Split-antecedent relative clause with reciprocal verb "exchanged" linking matrix subject and prepositional object simultaneously.',
      cadenceEffect: 'Unveils hidden intimacy with elegant structural economy.'
    },
    {
      sentence: 'Across the crowded station, a botanist spotted a violinist who looked remarkably alike in the gaslight.',
      targetClause: 'who looked remarkably alike in the gaslight',
      explanation: 'Joint predicate "looked remarkably alike" forces the relative clause to take both "a botanist" and "a violinist" together as its split antecedent.',
      cadenceEffect: 'Creates a sudden spark of narrative coincidence and visual mystery.'
    },
    {
      sentence: 'The judge questioned a merchant about a smuggler who had once been inseparable partners on the river.',
      targetClause: 'who had once been inseparable partners on the river',
      explanation: 'Hydra construction uniting two non-adjacent NPs ("a merchant" and "a smuggler") under a single plural predicate ("inseparable partners").',
      cadenceEffect: 'Compresses dramatic courtroom revelation into one taut line.'
    },
    {
      sentence: 'That autumn, a young astronomer befriended a glassblower who together built the clearest lens in the province.',
      targetClause: 'who together built the clearest lens in the province',
      explanation: 'Collective adverb "together" anchors the relative clause simultaneously to both split antecedents across the matrix verb.',
      cadenceEffect: 'Celebrates collaborative discovery with brisk, unified grace.'
    }
  ],
  'swiping-clauses': [
    {
      sentence: 'The courier was arguing fiercely in the courtyard at dawn, though no one on the balcony could tell who with.',
      targetClause: 'who with',
      explanation: 'Swiping inverts minimal wh-word "who" before preposition "with" under IP-ellipsis ("who he was arguing with").',
      cadenceEffect: 'Sharpens whispered intrigue with brisk spoken naturalness.'
    },
    {
      sentence: 'The harbor master ordered two extra kegs of lamp oil before sunset, yet he never explained what for.',
      targetClause: 'what for',
      explanation: 'Sluiced wh-word "what" precedes preposition "for", compressing the full interrogative clause into two punchy syllables.',
      cadenceEffect: 'Leaves an uneasy sense of quiet preparation and suspense.'
    },
    {
      sentence: 'A sealed dispatch boat slipped past the breakwater after midnight, and even the signalman wondered where to.',
      targetClause: 'where to',
      explanation: 'Directional swiping ("where to") strands the elided motion clause while reversing formal "to where".',
      cadenceEffect: 'Captures maritime mystery with spare, effortless economy.'
    },
    {
      sentence: 'The two magistrates spoke in hushed tones behind the oak screen, leaving the clerks guessing what about.',
      targetClause: 'what about',
      explanation: 'Preposition "about" follows the bare wh-pronoun "what" in an elliptical indirect question.',
      cadenceEffect: 'Creates wry institutional curiosity and nimble pacing.'
    },
    {
      sentence: 'Her grandfather had carried that carved compass across three oceans, though she could never recall who from.',
      targetClause: 'who from',
      explanation: 'Swiping pairs "who" + "from" at the sentence boundary to spotlight an unrecoverable provenance.',
      cadenceEffect: 'Closes on a wistful, conversational note of half-remembered history.'
    }
  ],
  'sprouting-clauses': [
    {
      sentence: 'The weary travelers ate in complete silence by the hearth, though nobody asked what.',
      targetClause: 'though nobody asked what',
      explanation: 'Sprouting introduces wh-remnant "what" for the unexpressed implicit object of the intransitive use of "ate".',
      cadenceEffect: 'Conveys spare, austere restraint and quiet solidarity.'
    },
    {
      sentence: 'Without warning, the senior violinist resigned from the royal orchestra, yet he refused to reveal why.',
      targetClause: 'yet he refused to reveal why',
      explanation: 'Adjunct sprouting ("why") targets an implicit causal motive absent from the antecedent clause.',
      cadenceEffect: 'Hangs a dramatic curtain of unanswered personal mystery.'
    },
    {
      sentence: 'The sentry was signaling across the marsh with a hooded lantern, but the captain could not determine to whom.',
      targetClause: 'to whom',
      explanation: 'Prepositional sprouting ("to whom") queries an unstated recipient implied by the verb "signaling".',
      cadenceEffect: 'Heightens nocturnal tension with crisp tactical clarity.'
    },
    {
      sentence: 'She unlocked the rusted archive chest before the committee arrived, though none of the elders understood how.',
      targetClause: 'though none of the elders understood how',
      explanation: 'Manner sprouting ("how") leaves only the interrogative adverb to recover an implicit method.',
      cadenceEffect: 'Delivers wry admiration and nimble narrative compression.'
    },
    {
      sentence: 'The exiled poet returned to the coastal village in November, yet the townsfolk never learned from where.',
      targetClause: 'from where',
      explanation: 'Locative source sprouting ("from where") asks after an implicit origin left unstated in "returned".',
      cadenceEffect: 'Surrounds the homecoming with quiet romantic enigma.'
    }
  ],
  'fragment-answers': [
    {
      sentence: 'Who warned the mountain villages before the spring thaw broke the dam? — The telegraph clerk at the ridge.',
      targetClause: 'The telegraph clerk at the ridge.',
      explanation: 'Standalone DP fragment answering the subject wh-question via full underlying clausal ellipsis.',
      cadenceEffect: 'Delivers swift, journalistic clarity and heroic spotlighting.'
    },
    {
      sentence: 'Where did the cartographer conceal the ciphered atlas during the siege? — Inside the hollow cedar pillar.',
      targetClause: 'Inside the hollow cedar pillar.',
      explanation: 'Prepositional phrase fragment matching the locative slot of the question without repeating the verb phrase.',
      cadenceEffect: 'Strikes with crisp, suspenseful precision.'
    },
    {
      sentence: 'Which of the three envoys insisted on signing the truce before midnight? — Neither of the older two.',
      targetClause: 'Neither of the older two.',
      explanation: 'Quantified DP fragment reply compressing a full negative clause into an economical dramatic beat.',
      cadenceEffect: 'Adds sharp diplomatic surprise and theatrical poise.'
    },
    {
      sentence: 'How long did the lighthouse crew wait for the relief schooner in the fog? — Nearly eleven days.',
      targetClause: 'Nearly eleven days.',
      explanation: 'Measure-phrase fragment directly filling the durational wh-variable with zero verbal clutter.',
      cadenceEffect: 'Lets the stark weight of endurance speak for itself.'
    },
    {
      sentence: 'To whom did the aging botanist bequeath his pressed mountain specimens? — To his youngest apprentice.',
      targetClause: 'To his youngest apprentice.',
      explanation: 'Case- and preposition-matched PP fragment demonstrating strict syntactic connectivity to the prompt.',
      cadenceEffect: 'Concludes with dignified warmth and ceremonial crispness.'
    }
  ],
  'inverted-so-neither-clauses': [
    {
      sentence: 'The stone bridge withstood the winter flood, and so did the ancient millhouse beside the weir.',
      targetClause: 'and so did the ancient millhouse beside the weir',
      explanation: 'Positive additive "so" triggers subject-auxiliary inversion ("did the ancient millhouse") with VP ellipsis.',
      cadenceEffect: 'Echoes structural durability with stately rhythmic balance.'
    },
    {
      sentence: 'The chief justice would not bend to rumor, and neither would the clerks who served in his chamber.',
      targetClause: 'and neither would the clerks who served in his chamber',
      explanation: 'Negative additive "neither" fronts the modal "would" ahead of the parallel subject DP.',
      cadenceEffect: 'Reinforces principled resolve through mirror-like symmetry.'
    },
    {
      sentence: 'Our northern orchards blossomed two weeks early this spring, and so have the terraced vineyards along the valley.',
      targetClause: 'and so have the terraced vineyards along the valley',
      explanation: 'Perfect auxiliary "have" inverts before the plural subject following additive "so".',
      cadenceEffect: 'Sweeps the landscape together in lush seasonal harmony.'
    },
    {
      sentence: 'She had never forgotten the cadence of the harbor bells, nor had her brother after decades abroad.',
      targetClause: 'nor had her brother after decades abroad',
      explanation: 'Negative coordinator "nor" triggers past-perfect inversion ("had her brother") to unite shared memory.',
      cadenceEffect: 'Lends elegiac depth and classical parallelism.'
    },
    {
      sentence: 'The young astronomer questioned the accepted star tables, and so did every navigator who sailed past the cape.',
      targetClause: 'and so did every navigator who sailed past the cape',
      explanation: 'Dummy auxiliary "do" supports positive additive inversion across a broad collective subject.',
      cadenceEffect: 'Builds persuasive momentum and communal vindication.'
    }
  ],
  'double-modal-epistemic-clauses': [
    {
      sentence: 'If the creek drops another foot by sunrise, we might could haul the timber wagon across the gravel ford.',
      targetClause: 'might could haul the timber wagon',
      explanation: 'Epistemic "might" stacks before ability modal "could" to express cautious, weather-dependent possibility.',
      cadenceEffect: 'Captures grounded frontier practicality with warm regional cadence.'
    },
    {
      sentence: 'You might ought to latch the cedar shutters tightly before that dark squall clears the pasture.',
      targetClause: 'might ought to latch the cedar shutters',
      explanation: 'Hedging modal "might" softens deontic "ought to", turning a warning into neighborly counsel.',
      cadenceEffect: 'Sounds gentle, solicitous, and authentically idiomatic.'
    },
    {
      sentence: 'With an extra lantern on the porch, the late mail carrier might can spot our milepost through the mist.',
      targetClause: 'might can spot our milepost',
      explanation: 'Stacked "might can" pairs epistemic uncertainty with practical capability in classic Southern/Scots syntax.',
      cadenceEffect: 'Evokes quiet rural hospitality and hopeful resourcefulness.'
    },
    {
      sentence: 'We may should check the cistern valve once more before the November freeze settles in.',
      targetClause: 'may should check the cistern valve',
      explanation: 'Epistemic "may" precedes advisability modal "should" to propose a prudent precaution without commanding.',
      cadenceEffect: 'Conveys polite collaborative deliberation.'
    },
    {
      sentence: 'He reckoned the old blacksmith might would mend the cracked axle before market morning.',
      targetClause: 'might would mend the cracked axle',
      explanation: 'Dialectal modal stacking ("might would") layers uncertainty over volitional willingness.',
      cadenceEffect: 'Imbues the narration with unhurried storytelling charm.'
    }
  ],
  'echo-question-clauses': [
    {
      sentence: 'The cautious curator lent the illuminated manuscript to who?',
      targetClause: 'lent the illuminated manuscript to who?',
      explanation: 'In-situ wh-pronoun "who" stays inside the prepositional object slot with declarative word order to express stunned disbelief.',
      cadenceEffect: 'Snaps the dialogue upright with immediate comic shock.'
    },
    {
      sentence: 'You sailed that leaky skiff all the way across the sound in what kind of weather?',
      targetClause: 'in what kind of weather?',
      explanation: 'Echo question preserves declarative subject-verb order while spotlighting the prepositional phrase in situ.',
      cadenceEffect: 'Captures breathless alarm and vivid conversational realism.'
    },
    {
      sentence: 'The council voted to demolish the century-old clocktower for how much?',
      targetClause: 'for how much?',
      explanation: 'Stressed degree wh-phrase "how much" remains in final object position to challenge an outrageous figure.',
      cadenceEffect: 'Delivers pointed civic outrage with crisp dramatic timing.'
    },
    {
      sentence: 'Wait—the runaway courier hid the diplomatic pouch inside the mayor\'s what?',
      targetClause: 'inside the mayor\'s what?',
      explanation: 'In-situ possessive echo interrogative isolates a single astonishing noun inside an otherwise unchanged statement.',
      cadenceEffect: 'Triggers an unmistakable theatrical double-take.'
    },
    {
      sentence: 'Your quiet uncle studied classical counterpoint in Vienna with whom?',
      targetClause: 'with whom?',
      explanation: 'Formal echo question keeps declarative clause structure intact while querying the surprising companion in situ.',
      cadenceEffect: 'Blends refined surprise with delighted admiration.'
    }
  ]
};
