import type { LocalLexiconSense } from './closedClassLexicon';

/**
 * Comprehensive curated catalog of known GRE and SAT non-noun vocabulary
 * (Adjectives and Verbs only — zero nouns, zero hyphenated/dashed compounds,
 * zero numbers, zero offensive terms).
 *
 * Combined in `src/server/lexiconFilter.ts` with:
 *  - SCOWL US English frequency bands `10..70` (`wordlist-english`), which
 *    captures all standard American English adjectives and verbs sharing the
 *    same literary/academic frequency-of-usage tier as GRE & SAT vocabulary;
 *  - WordNet 3.1 SemCor corpus usage frequency (`index.sense` tag_cnt >= 1),
 *    which adds any remaining clean non-British WordNet base adjectives and
 *    verbs matching attested GRE/SAT corpus usage frequency.
 */

export const GRE_SAT_ADJECTIVES: readonly string[] = [
  // A
  'aberrant', 'abject', 'abortive', 'abrasive', 'abridged', 'abrupt', 'abstemious', 'abstruse',
  'abundant', 'abusive', 'abysmal', 'acarpous', 'accessible', 'accommodating', 'accomplished',
  'acerbic', 'achromatic', 'acidulous', 'acquisitive', 'acrid', 'acrimonious', 'acute', 'adamant',
  'adaptable', 'adept', 'adroit', 'adulatory', 'adventitious', 'adversarial', 'adverse',
  'aesthetic', 'affable', 'affected', 'affluent', 'aggrieved', 'aghast', 'agile', 'agnostic',
  'agrarian', 'alacritous', 'aleatory', 'allegorical', 'alluring', 'allusive', 'aloof',
  'altruistic', 'amatory', 'ambidextrous', 'ambient', 'ambiguous', 'ambivalent', 'ambrosial',
  'ambulatory', 'amenable', 'amiable', 'amicable', 'amiss', 'amoral', 'amorous', 'amorphous',
  'ample', 'anachronistic', 'analogous', 'anarchic', 'ancillary', 'anecdotal', 'anemic', 'animated',
  'anomalous', 'antagonistic', 'antecedent', 'antediluvian', 'anterior', 'anthropomorphic', 'antic',
  'antipathetic', 'antiquated', 'antiseptic', 'antithetical', 'apathetic', 'apocryphal',
  'apologetic', 'apoplectic', 'apostate', 'appalling', 'appealing', 'apposite', 'apprehensive',
  'approbatory', 'appropriate', 'apt', 'aquiline', 'arable', 'arbitrary', 'arboreal', 'arcane',
  'arch', 'archaic', 'archetypal', 'ardent', 'arduous', 'arid', 'aristocratic', 'aromatic',
  'arrant', 'arrogant', 'articulate', 'artificial', 'artless', 'ascendant', 'ascetic', 'ashen',
  'asinine', 'askance', 'askew', 'asperous', 'aspiring', 'assiduous', 'astute', 'asymmetric',
  'atavistic', 'atrocious', 'attenuated', 'attentive', 'atypical', 'audacious', 'august', 'auroral',
  'auspicious', 'austere', 'authentic', 'authoritarian', 'authoritative', 'autocratic', 'autonomous',
  'auxiliary', 'avaricious', 'averse', 'avid', 'avowed', 'avuncular', 'awry', 'axiomatic',

  // B
  'bacchanalian', 'baleful', 'balmy', 'banal', 'baneful', 'barbaric', 'barbarous', 'barefaced',
  'baroque', 'barren', 'base', 'bashful', 'bawdy', 'beatific', 'becoming', 'bedraggled',
  'befitting', 'beguiling', 'belated', 'beleaguered', 'bellicose', 'belligerent', 'beloved',
  'bemused', 'beneficent', 'beneficial', 'benevolent', 'benighted', 'benign', 'bereft', 'berserk',
  'besotted', 'biased', 'bibulous', 'bicameral', 'biennial', 'bilateral', 'bilious', 'bipartisan',
  'bizarre', 'blameless', 'bland', 'blase', 'blasphemous', 'blatant', 'bleak', 'blighted',
  'blissful', 'blithe', 'bloated', 'blunt', 'bohemian', 'boisterous', 'bold', 'bombastic',
  'bookish', 'boorish', 'bootless', 'bounteous', 'bountiful', 'bourgeois', 'bovine', 'braggart',
  'brash', 'brassy', 'brawny', 'brazen', 'brisk', 'bristling', 'brittle', 'brooding', 'brusque',
  'bucolic', 'budding', 'bulbous', 'bumptious', 'bungling', 'buoyant', 'burdensome', 'bureaucratic',
  'burgeoning', 'burlesque', 'burly', 'burnished', 'byzantine',

  // C
  'cabalistic', 'cacophonous', 'cadaverous', 'cagey', 'caitiff', 'calamitous', 'calcified',
  'calculating', 'callous', 'callow', 'calumnious', 'candid', 'canny', 'canonical', 'cantankerous',
  'capacious', 'capricious', 'captious', 'captivating', 'cardinal', 'careworn', 'carnal',
  'carnivorous', 'carping', 'cataclysmic', 'catalytic', 'catastrophic', 'categorical', 'catholic',
  'caustic', 'cautionary', 'cautious', 'cavalier', 'cavernous', 'celestial', 'celibate',
  'censorious', 'centrifugal', 'centripetal', 'cerebral', 'ceremonious', 'chagrined', 'chaotic',
  'charismatic', 'charitable', 'chary', 'chaste', 'chauvinistic', 'checkered', 'cherubic', 'chic',
  'chimerical', 'chivalrous', 'choleric', 'chronic', 'churlish', 'circuitous', 'circumscribed',
  'circumspect', 'circumstantial', 'civic', 'clairvoyant', 'clamorous', 'clandestine', 'clarion',
  'clement', 'clinical', 'cliquish', 'cloistered', 'cloying', 'coarse', 'coercive', 'coeval',
  'cogent', 'cognate', 'cognitive', 'cognizant', 'coherent', 'cohesive', 'collateral', 'collected',
  'colloquial', 'collusive', 'colossal', 'comatose', 'combative', 'comely', 'commanding',
  'commemorative', 'commendable', 'commensurable', 'commensurate', 'commodious', 'commonplace',
  'communal', 'compact', 'compatible', 'compelling', 'compendious', 'compensatory', 'competent',
  'complacent', 'complaisant', 'complementary', 'compliant', 'complicit', 'complimentary',
  'composed', 'comprehensive', 'compulsive', 'compulsory', 'compunctious', 'concave', 'conceited',
  'concerted', 'conciliatory', 'concise', 'conclusive', 'concomitant', 'concordant', 'concrete',
  'concurrent', 'condescending', 'conditional', 'conducive', 'confidential', 'confined',
  'conformist', 'confounded', 'congenial', 'congenital', 'congruent', 'congruous', 'conjectural',
  'conjugal', 'connubial', 'conscientious', 'consensual', 'conservative', 'consistent',
  'conspicuous', 'conspiratorial', 'constituent', 'constrained', 'constructive', 'consummate',
  'contagious', 'contemplative', 'contemporaneous', 'contemporary', 'contemptible', 'contemptuous',
  'contentious', 'contiguous', 'continent', 'contingent', 'continual', 'continuous', 'contorted',
  'contradictory', 'contrary', 'contrite', 'contrived', 'controversial', 'contumacious',
  'contumelious', 'convalescent', 'conventional', 'convergent', 'conversant', 'converse', 'convex',
  'convincing', 'convivial', 'convoluted', 'copious', 'coquettish', 'cordial', 'corporeal',
  'corpulent', 'corrective', 'correlative', 'corroborative', 'corrosive', 'corrupt', 'corruptible',
  'cosmetic', 'cosmic', 'cosmopolitan', 'counterfeit', 'counterproductive', 'courteous', 'courtly',
  'covert', 'covetous', 'coy', 'crabby', 'crafty', 'crass', 'craven', 'credible', 'creditable',
  'credulous', 'crepuscular', 'crestfallen', 'crisp', 'critical', 'crotchety', 'crucial', 'crude',
  'cryptic', 'crystalline', 'culinary', 'culpable', 'cultivated', 'cumbersome', 'cumbrous',
  'cumulative', 'cunning', 'cupiditous', 'curative', 'curmudgeonly', 'cursory', 'curt', 'cutting',
  'cyclical', 'cynical',

  // D
  'daft', 'dainty', 'dapper', 'daring', 'dated', 'dauntless', 'deadpan', 'debauched', 'debilitated',
  'debonair', 'decadent', 'deceitful', 'deceptive', 'deciduous', 'decisive', 'declarative',
  'decorous', 'decrepit', 'deductive', 'defamatory', 'defensible', 'deferential', 'defiant',
  'deficient', 'definitive', 'deft', 'defunct', 'degenerate', 'degrading', 'dejected', 'delectable',
  'deleterious', 'deliberate', 'delicate', 'delinquent', 'delirious', 'delusive', 'demagogic',
  'demented', 'demographic', 'demoniac', 'demonstrable', 'demonstrative', 'demure', 'deplorable',
  'depraved', 'deprecatory', 'deranged', 'derelict', 'derisive', 'derisory', 'derivative',
  'derogatory', 'desiccated', 'desolate', 'despicable', 'despondent', 'despotic', 'destitute',
  'desultory', 'detached', 'determinate', 'detestable', 'detrimental', 'devastating', 'deviant',
  'devious', 'devoid', 'devout', 'dexterous', 'diabolical', 'diagnostic', 'dialectical',
  'diaphanous', 'dichotomous', 'dictatorial', 'didactic', 'diffident', 'diffuse', 'dignified',
  'dilapidated', 'dilatory', 'diligent', 'diminutive', 'dingy', 'dionysian', 'diplomatic', 'dire',
  'disaffected', 'disarming', 'discerning', 'discomfited', 'disconsolate', 'discordant', 'discreet',
  'discrepant', 'discrete', 'discretionary', 'discriminating', 'discursive', 'disdainful',
  'disgruntled', 'disingenuous', 'disinterested', 'disjointed', 'disjunctive', 'dismal',
  'dismissive', 'disparaging', 'disparate', 'dispassionate', 'dispensable', 'dispirited',
  'disproportionate', 'disputatious', 'disreputable', 'disruptive', 'dissident', 'dissipated',
  'dissolute', 'dissonant', 'distended', 'distinctive', 'distraught', 'diurnal', 'divergent',
  'diverse', 'diverting', 'divisive', 'docile', 'doctrinaire', 'doddering', 'dogged', 'dogmatic',
  'doleful', 'dolorous', 'doltish', 'domineering', 'dormant', 'dorsal', 'doting', 'doughty', 'dour',
  'dowdy', 'downcast', 'drab', 'draconian', 'drastic', 'dreary', 'droll', 'dubious', 'ductile',
  'dulcet', 'dull', 'durable', 'duteous', 'dutiful', 'dynamic', 'dysfunctional', 'dyspeptic',
  'dystopian',

  // E
  'earnest', 'earthy', 'ebullient', 'eccentric', 'ecclesiastical', 'eclectic', 'economical',
  'ecstatic', 'ecumenical', 'edifying', 'eerie', 'effable', 'effectual', 'effeminate',
  'effervescent', 'effete', 'efficacious', 'effluent', 'effulgent', 'effusive', 'egalitarian',
  'egocentric', 'egoistic', 'egotistical', 'egregious', 'elaborate', 'elastic', 'elated',
  'eleemosynary', 'elegant', 'elegiac', 'elemental', 'elevated', 'elfin', 'elitist', 'elliptical',
  'eloquent', 'elusive', 'elysian', 'emaciated', 'emblematic', 'embryonic', 'emergent', 'emeritus',
  'eminent', 'emotive', 'empathetic', 'emphatic', 'empirical', 'emulous', 'enamored',
  'encyclopedic', 'endearing', 'endemic', 'endogenous', 'enduring', 'enervated', 'enervating',
  'engaging', 'engrossing', 'enigmatic', 'enlightened', 'enraptured', 'ensuing', 'enterprising',
  'enthralled', 'enticing', 'entrenched', 'ephemeral', 'epic', 'epicurean', 'epigrammatic',
  'episodic', 'epistemological', 'epistolary', 'equable', 'equanimous', 'equestrian', 'equine',
  'equitable', 'equivalent', 'equivocal', 'ergonomic', 'errant', 'erratic', 'erroneous', 'ersatz',
  'erudite', 'eschatological', 'esoteric', 'essential', 'estimable', 'estranged', 'ethereal',
  'ethical', 'ethnocentric', 'eulogistic', 'euphemistic', 'euphonious', 'euphoric', 'evanescent',
  'evangelical', 'evasive', 'evident', 'evocative', 'exacting', 'exalted', 'exasperating',
  'excoriating', 'exculpatory', 'excursive', 'execrable', 'exemplary', 'exempt', 'exhaustive',
  'exhilarating', 'exigent', 'exiguous', 'existential', 'exogenous', 'exorbitant', 'exotic',
  'expansive', 'expectant', 'expedient', 'expeditious', 'expendable', 'expiatory', 'explanatory',
  'explicit', 'exponential', 'expository', 'expressive', 'exquisite', 'extant', 'extemporaneous',
  'extemporary', 'extensive', 'extenuating', 'extinct', 'extortionate', 'extraneous', 'extravagant',
  'extrinsic', 'extroverted', 'exuberant', 'exultant',

  // F
  'fabled', 'facetious', 'facile', 'factional', 'factious', 'factitious', 'faddish', 'fallacious',
  'fallible', 'fallow', 'faltering', 'famished', 'fanatical', 'fanciful', 'farcical', 'fastidious',
  'fatalistic', 'fateful', 'fathomless', 'fatuous', 'faustian', 'fawning', 'feasible', 'feckless',
  'fecund', 'feeble', 'feigned', 'feisty', 'felicitous', 'feline', 'fell', 'felonious', 'feral',
  'ferocious', 'fertile', 'fervent', 'fervid', 'festive', 'fetid', 'fettered', 'feudal', 'fickle',
  'fictitious', 'fiduciary', 'fiendish', 'figurative', 'filial', 'finicky', 'finite', 'fiscal',
  'fitful', 'flabby', 'flaccid', 'flagging', 'flagrant', 'flamboyant', 'flammable', 'flattering',
  'flatulent', 'fledgling', 'fleet', 'fleeting', 'flexible', 'flighty', 'flimsy', 'flippant',
  'florid', 'floundering', 'flourishing', 'fluent', 'fluid', 'flustered', 'focal', 'foolhardy',
  'foppish', 'forbearing', 'forbidding', 'forceful', 'forcible', 'foreboding', 'foregoing',
  'forensic', 'forlorn', 'formidable', 'formulaic', 'forthcoming', 'forthright', 'fortuitous',
  'fossilized', 'foundational', 'fractious', 'fragile', 'fragmentary', 'fragrant', 'frail', 'frank',
  'frantic', 'fraternal', 'fraudulent', 'fraught', 'frazzled', 'frenetic', 'frenzied', 'fretful',
  'friable', 'frigid', 'frivolous', 'frolicsome', 'froward', 'frowzy', 'frugal', 'fruitless',
  'fugacious', 'fugitive', 'fulgent', 'fulsome', 'functional', 'fundamental', 'funereal',
  'fungible', 'furtive', 'fussy', 'fustian', 'fusty', 'futile',

  // G
  'gainful', 'gallant', 'galling', 'galvanic', 'gangling', 'garbled', 'gargantuan', 'garish',
  'garrulous', 'gastronomic', 'gauche', 'gaudy', 'gaunt', 'gauzy', 'gawky', 'gelatinous', 'gelid',
  'generative', 'generic', 'generous', 'genial', 'genteel', 'genuine', 'geriatric', 'germane',
  'germinal', 'ghastly', 'ghoulish', 'giddy', 'gifted', 'gigantic', 'gilded', 'glacial', 'glaring',
  'glib', 'gloomy', 'glossy', 'glum', 'glutinous', 'gluttonous', 'gnarled', 'gnomic', 'gossamer',
  'gothic', 'gracious', 'gradual', 'grandiloquent', 'grandiose', 'granular', 'graphic', 'grasping',
  'grating', 'gratis', 'gratuitous', 'grave', 'gregarious', 'grievous', 'grim', 'gripping',
  'grisly', 'gritty', 'grizzled', 'grotesque', 'groundless', 'grudging', 'grueling', 'gruesome',
  'gruff', 'guarded', 'guileful', 'guileless', 'gullible', 'gushy', 'gustatory', 'guttural',

  // H
  'habitable', 'habitual', 'hackneyed', 'haggard', 'halcyon', 'hale', 'hallowed', 'hallucinatory',
  'halting', 'haphazard', 'hapless', 'hardheaded', 'hardhearted', 'hardy', 'harmonic', 'harmonious',
  'harrowing', 'harsh', 'hasty', 'haughty', 'haunting', 'hazardous', 'headlong', 'headstrong',
  'heady', 'heartfelt', 'heartrending', 'hearty', 'heathen', 'hectic', 'hedonistic', 'heedful',
  'heedless', 'hefty', 'hegemonic', 'heinous', 'helical', 'herbaceous', 'herbivorous', 'herculean',
  'hereditary', 'heretical', 'hermetic', 'heroic', 'hesitant', 'heterodox', 'heterogeneous',
  'heuristic', 'hidebound', 'hideous', 'hierarchical', 'hieratic', 'hilarious', 'hirsute',
  'histrionic', 'hoarse', 'hoary', 'holistic', 'hollow', 'homely', 'homespun', 'homiletic',
  'homogeneous', 'homologous', 'honeyed', 'honorary', 'honorific', 'horrendous', 'horrific',
  'hortatory', 'horticultural', 'hospitable', 'hostile', 'hotheaded', 'hubristic', 'humane',
  'humanitarian', 'humble', 'humdrum', 'humiliating', 'husky', 'hybrid', 'hygienic', 'hyperbolic',
  'hypercritical', 'hypnotic', 'hypochondriac', 'hypocritical', 'hypothetical', 'hysterical',

  // I
  'iambic', 'iconic', 'iconoclastic', 'idealistic', 'ideological', 'idiomatic', 'idiosyncratic',
  'idle', 'idolatrous', 'idyllic', 'igneous', 'ignoble', 'ignominious', 'ignorant', 'illegible',
  'illegitimate', 'illiberal', 'illicit', 'illimitable', 'illiterate', 'illogical', 'illusory',
  'illustrative', 'illustrious', 'imitative', 'immaculate', 'immanent', 'immaterial', 'immeasurable',
  'immemorial', 'immense', 'imminent', 'immobile', 'immoderate', 'immodest', 'immutable',
  'impalpable', 'impartial', 'impassable', 'impassioned', 'impassive', 'impeccable', 'impecunious',
  'impending', 'impenetrable', 'impenitent', 'imperative', 'imperceptible', 'imperial',
  'imperialistic', 'imperious', 'imperishable', 'impermanent', 'impermeable', 'impersonal',
  'impertinent', 'imperturbable', 'impervious', 'impetuous', 'impious', 'impish', 'implacable',
  'implausible', 'implicit', 'impolitic', 'imponderable', 'importunate', 'imposing', 'impotent',
  'impoverished', 'impracticable', 'impractical', 'imprecise', 'impregnable', 'impressionable',
  'impressionistic', 'improbable', 'impromptu', 'improvident', 'imprudent', 'impudent', 'impuissant',
  'impulsive', 'imputable', 'inaccessible', 'inaccurate', 'inadequate', 'inadmissible',
  'inadvertent', 'inalienable', 'inane', 'inanimate', 'inapplicable', 'inapposite', 'inappreciable',
  'inapt', 'inarticulate', 'inaudible', 'inaugural', 'inauspicious', 'inborn', 'inbred',
  'incalculable', 'incandescent', 'incautious', 'incendiary', 'incensed', 'incessant', 'incidental',
  'incipient', 'incisive', 'inclement', 'inclusive', 'incognito', 'incoherent', 'incommensurable',
  'incommensurate', 'incommodious', 'incommunicable', 'incomparable', 'incompatible',
  'incomprehensible', 'inconceivable', 'inconclusive', 'incongruous', 'inconsequential',
  'inconsiderable', 'inconsistent', 'inconsolable', 'inconspicuous', 'inconstant', 'incontestable',
  'incontinent', 'incontrovertible', 'incorporeal', 'incorrigible', 'incorruptible', 'incredible',
  'incredulous', 'incremental', 'incriminating', 'inculpatory', 'incumbent', 'incurable',
  'incurious', 'indecipherable', 'indecisive', 'indecorous', 'indefatigable', 'indefeasible',
  'indefensible', 'indelible', 'indelicate', 'indescribable', 'indestructible', 'indeterminate',
  'indicative', 'indifferent', 'indigenous', 'indigent', 'indignant', 'indiscernible', 'indiscreet',
  'indiscriminate', 'indispensable', 'indisposed', 'indisputable', 'indissoluble', 'indistinct',
  'individualistic', 'indivisible', 'indolent', 'indomitable', 'indubitable', 'inductive',
  'indulgent', 'industrious', 'inebriated', 'ineffable', 'ineffaceable', 'ineffectual',
  'inefficacious', 'inelastic', 'ineligible', 'ineluctable', 'inept', 'inequitable', 'ineradicable',
  'inert', 'inescapable', 'inestimable', 'inevitable', 'inexcusable', 'inexhaustible', 'inexorable',
  'inexpedient', 'inexplicable', 'inexpressible', 'inextinguishable', 'inextricable', 'infallible',
  'infamous', 'infantile', 'infectious', 'infelicitous', 'inferential', 'inferior', 'infernal',
  'infinitesimal', 'infinite', 'infirm', 'inflammable', 'inflammatory', 'inflated', 'inflexible',
  'influential', 'informative', 'ingenious', 'ingenuous', 'inglorious', 'ingrained', 'ingratiating',
  'inherent', 'inhospitable', 'inhumane', 'inimical', 'inimitable', 'iniquitous', 'injudicious',
  'injurious', 'innate', 'innocuous', 'innovative', 'innumerable', 'inopportune', 'inordinate',
  'inorganic', 'inquisitive', 'insalubrious', 'insatiable', 'insatiate', 'inscrutable', 'insensate',
  'insensible', 'insensitive', 'inseparable', 'insidious', 'insightful', 'insignificant',
  'insincere', 'insinuating', 'insipid', 'insistent', 'insolent', 'insoluble', 'insolvent',
  'insouciant', 'instantaneous', 'instinctive', 'instructive', 'instrumental', 'insubordinate',
  'insubstantial', 'insufferable', 'insufficient', 'insular', 'insuperable', 'insupportable',
  'insurgent', 'insurmountable', 'intact', 'intangible', 'integral', 'intelligible', 'intemperate',
  'intense', 'intensive', 'intent', 'interchangeable', 'interdependent', 'interdisciplinary',
  'interim', 'interminable', 'intermittent', 'internecine', 'interrogative', 'interstitial',
  'intimate', 'intolerable', 'intolerant', 'intractable', 'intransigent', 'intransitive',
  'intrepid', 'intricate', 'intriguing', 'intrinsic', 'introspective', 'introverted', 'intrusive',
  'intuitive', 'inured', 'invalid', 'invaluable', 'invariable', 'invasive', 'inventive', 'inverse',
  'inveterate', 'invidious', 'invigorating', 'invincible', 'inviolable', 'inviolate', 'involuntary',
  'invulnerable', 'irascible', 'irate', 'irenic', 'iridescent', 'irksome', 'ironic', 'irrational',
  'irreconcilable', 'irrecoverable', 'irredeemable', 'irreducible', 'irrefutable', 'irregular',
  'irrelevant', 'irremediable', 'irreparable', 'irrepressible', 'irreproachable', 'irresistible',
  'irresolute', 'irretrievable', 'irreverent', 'irreversible', 'irrevocable', 'irritable',
  'isolated', 'isomorphic', 'itinerant',

  // J
  'jaded', 'jagged', 'jarring', 'jaundiced', 'jaunty', 'jejune', 'jingoistic', 'jittery', 'jocose',
  'jocular', 'jocund', 'jovial', 'jubilant', 'judgmental', 'judicial', 'judicious', 'juridical',
  'justifiable', 'juvenile',

  // K
  'kafkaesque', 'kaleidoscopic', 'kaput', 'keen', 'knavish', 'knightly', 'knotty', 'knowing',
  'knowledgeable',

  // L
  'labile', 'laborious', 'labyrinthine', 'lachrymose', 'lackadaisical', 'lackluster', 'laconic',
  'laggard', 'laic', 'lambent', 'lame', 'lamentable', 'languid', 'languorous', 'lank', 'lanky',
  'lapidary', 'larcenous', 'lascivious', 'latent', 'lateral', 'laudable', 'laudatory', 'lavish',
  'lax', 'leaden', 'lean', 'learned', 'leery', 'legalistic', 'legendary', 'legible', 'legitimate',
  'leisurely', 'lenient', 'leonine', 'lethal', 'lethargic', 'lewd', 'lexical', 'liable', 'libelous',
  'liberal', 'libertarian', 'libertine', 'libidinous', 'licentious', 'licit', 'lighthearted',
  'lilliputian', 'limber', 'liminal', 'limp', 'limpid', 'linear', 'lingering', 'linguistic',
  'lissome', 'listless', 'literal', 'literary', 'literate', 'lithe', 'litigious', 'liturgical',
  'livid', 'loath', 'loathsome', 'lofty', 'logical', 'logistical', 'loquacious', 'lordly', 'loutish',
  'lubricious', 'lucid', 'lucrative', 'ludicrous', 'lugubrious', 'lukewarm', 'luminous', 'lunar',
  'lupine', 'lurid', 'luscious', 'lush', 'lustrous', 'lusty', 'luxuriant', 'luxurious', 'lyrical',

  // M
  'macabre', 'machiavellian', 'macroscopic', 'maddening', 'magisterial', 'magnanimous', 'magnetic',
  'magnificent', 'magniloquent', 'majestic', 'makeshift', 'maladjusted', 'maladroit', 'malcontent',
  'malevolent', 'malicious', 'malign', 'malignant', 'malleable', 'malodorous', 'mammoth',
  'mandatory', 'maniacal', 'manic', 'manifest', 'manifold', 'manipulative', 'mannered', 'marginal',
  'marine', 'marital', 'maritime', 'marked', 'martial', 'marvelous', 'masochistic', 'massive',
  'masterful', 'masterly', 'matchless', 'materialistic', 'maternal', 'matriarchal', 'matrimonial',
  'mature', 'maudlin', 'mawkish', 'meager', 'meandering', 'measured', 'mechanistic', 'meddlesome',
  'medial', 'median', 'medicinal', 'medieval', 'mediocre', 'meditative', 'meek', 'megalomaniacal',
  'melancholic', 'melancholy', 'mellifluous', 'mellow', 'melodious', 'melodramatic', 'memorable',
  'menacing', 'mendacious', 'mendicant', 'menial', 'mercantile', 'mercenary', 'merciful',
  'merciless', 'mercurial', 'meretricious', 'meritorious', 'mesmeric', 'messianic', 'metabolic',
  'metamorphic', 'metaphorical', 'metaphysical', 'meteoric', 'methodical', 'meticulous', 'metrical',
  'metropolitan', 'mettlesome', 'miasmal', 'miasmic', 'microscopic', 'middling', 'migratory',
  'militant', 'millennial', 'mimetic', 'minatory', 'mincing', 'mindful', 'minimalist', 'minuscule',
  'minute', 'miraculous', 'mirthful', 'mirthless', 'misanthropic', 'miscellaneous', 'mischievous',
  'miscible', 'miserly', 'misguided', 'misleading', 'misogynistic', 'mitigating', 'mnemonic',
  'mobile', 'moderate', 'modest', 'modish', 'modular', 'mollifying', 'momentary', 'momentous',
  'monarchic', 'monastic', 'monetary', 'monochromatic', 'monogamous', 'monolithic', 'monotonous',
  'monstrous', 'monumental', 'moot', 'moralistic', 'morbid', 'mordant', 'moribund', 'morose',
  'mortal', 'mortified', 'motley', 'mottled', 'mournful', 'mulish', 'multifaceted', 'multifarious',
  'multilateral', 'multilingual', 'multitudinous', 'mundane', 'municipal', 'munificent', 'murky',
  'mutable', 'mute', 'mutinous', 'mutual', 'myopic', 'myriad', 'mystical', 'mythical',

  // N
  'nacreous', 'naive', 'narcissistic', 'narrative', 'nascent', 'natal', 'nationalistic', 'native',
  'natty', 'naturalistic', 'nauseous', 'nautical', 'navigable', 'nearsighted', 'nebulous',
  'necromantic', 'nefarious', 'neglectful', 'negligent', 'negligible', 'negotiable', 'neoclassical',
  'neolithic', 'neoteric', 'nepotistic', 'nettlesome', 'neurotic', 'neutral', 'newfangled',
  'nihilistic', 'nimble', 'nitpicking', 'noble', 'nocturnal', 'noisome', 'nomadic', 'nominal',
  'nonchalant', 'noncommittal', 'nonconformist', 'nondescript', 'nonpartisan', 'nonplussed',
  'normative', 'nostalgic', 'notable', 'noteworthy', 'notional', 'notorious', 'novel', 'noxious',
  'nuanced', 'nubile', 'nugatory', 'null', 'numerous', 'numinous', 'nuptial', 'nutritious',
  'nutritive',

  // O
  'oafish', 'obdurate', 'obedient', 'objectionable', 'objective', 'obligatory', 'obliging',
  'oblique', 'oblivious', 'obnoxious', 'obscure', 'obsequious', 'observant', 'obsessive',
  'obsolescent', 'obsolete', 'obstinate', 'obstreperous', 'obstructive', 'obtrusive', 'obtuse',
  'obvious', 'occasional', 'occidental', 'occult', 'odious', 'odoriferous', 'odorous', 'offbeat',
  'offhand', 'officious', 'oleaginous', 'olfactory', 'oligarchic', 'olympian', 'ominous',
  'omnipotent', 'omnipresent', 'omniscient', 'omnivorous', 'onerous', 'opaque', 'operative',
  'operose', 'opinionated', 'opportune', 'opportunistic', 'oppressive', 'opprobrious', 'optimal',
  'optimistic', 'opulent', 'oracular', 'oral', 'oratorical', 'organic', 'oriental', 'original',
  'ornamental', 'ornate', 'ornery', 'orthodox', 'orthogonal', 'orwellian', 'osseous', 'ossified',
  'ostensible', 'ostentatious', 'otherworldly', 'otiose', 'outgoing', 'outlandish', 'outmoded',
  'outrageous', 'outright', 'outspoken', 'outstanding', 'overbearing', 'overriding', 'overt',
  'overweening', 'overwhelming', 'overwrought', 'ovine', 'ovoid',

  // P
  'pacific', 'pacifist', 'pagan', 'painstaking', 'palatable', 'palatial', 'paleolithic',
  'palliative', 'pallid', 'palpable', 'paltry', 'panglossian', 'panoramic', 'pantheistic',
  'parabolic', 'paradigmatic', 'paradisiacal', 'paradoxical', 'paramount', 'paranoid', 'parasitic',
  'parched', 'parenthetical', 'parochial', 'parodic', 'paroxysmal', 'parsimonious', 'partial',
  'partisan', 'parturient', 'passable', 'passive', 'pastoral', 'patent', 'paternalistic',
  'pathetic', 'pathogenic', 'pathological', 'patriarchal', 'patrician', 'patrimonial', 'patriotic',
  'patronizing', 'paunchy', 'peaceable', 'peccable', 'peccant', 'peculiar', 'pecuniary',
  'pedagogical', 'pedantic', 'pedestrian', 'peerless', 'peevish', 'pejorative', 'pelagic',
  'pellucid', 'penal', 'pendulous', 'penetrating', 'penitent', 'penniless', 'pensive', 'penurious',
  'perceptible', 'perceptive', 'percussive', 'peremptory', 'perennial', 'perfidious', 'perfunctory',
  'perilous', 'periodic', 'peripatetic', 'peripheral', 'perishable', 'permanent', 'permeable',
  'permissible', 'permissive', 'pernicious', 'perpetual', 'perplexing', 'persistent', 'persnickety',
  'personable', 'perspicacious', 'perspicuous', 'persuasive', 'pert', 'pertinacious', 'pertinent',
  'perturbed', 'pervasive', 'perverse', 'pessimistic', 'pestiferous', 'pestilent', 'pestilential',
  'petite', 'petrified', 'petty', 'petulant', 'pharisaical', 'phenomenal', 'philanthropic',
  'philistine', 'philosophical', 'phlegmatic', 'phosphorescent', 'picaresque', 'picayune',
  'picturesque', 'piddling', 'pied', 'piercing', 'pigheaded', 'pious', 'piquant', 'piqued',
  'piratical', 'piscatorial', 'piteous', 'pithy', 'pitiable', 'pitiless', 'pivotal', 'placable',
  'placid', 'plaintive', 'plangent', 'plastic', 'platitudinous', 'platonic', 'plausible',
  'plebeian', 'plenary', 'plenteous', 'plentiful', 'plethoric', 'pliable', 'pliant', 'plucky',
  'pluralistic', 'plutocratic', 'poetic', 'poignant', 'pointed', 'poised', 'polar', 'polemical',
  'polished', 'politic', 'polychromatic', 'polyglot', 'polymorphous', 'polyphonic', 'pompous',
  'ponderable', 'ponderous', 'pontifical', 'populous', 'porcine', 'porous', 'portentous', 'portly',
  'posh', 'posterior', 'posthumous', 'postmodern', 'postprandial', 'potable', 'potent', 'potential',
  'practicable', 'practical', 'pragmatic', 'praiseworthy', 'preachy', 'precarious', 'precautionary',
  'precedent', 'precipitate', 'precipitous', 'precise', 'precocious', 'preconceived', 'precursory',
  'predatory', 'predominant', 'preeminent', 'preemptive', 'preexistent', 'prefatory', 'preferential',
  'pregnant', 'prehistoric', 'prejudicial', 'preliminary', 'premature', 'premeditated', 'premier',
  'premonitory', 'preoccupied', 'preparatory', 'preponderant', 'prepossessing', 'preposterous',
  'prescient', 'prescriptive', 'pressing', 'prestigious', 'presumable', 'presumptive',
  'presumptuous', 'pretentious', 'preternatural', 'prevailing', 'prevalent', 'preventive',
  'priceless', 'priggish', 'prim', 'primal', 'primary', 'prime', 'primeval', 'primitive',
  'primordial', 'princely', 'principal', 'principled', 'prior', 'prismatic', 'pristine', 'privative',
  'privileged', 'privy', 'probative', 'problematic', 'procrustean', 'prodigal', 'prodigious',
  'productive', 'profane', 'proficient', 'profligate', 'profound', 'profuse', 'prohibitive',
  'prolific', 'prolix', 'prolonged', 'promethean', 'prominent', 'promiscuous', 'promissory',
  'prompt', 'prone', 'pronounced', 'proper', 'prophetic', 'prophylactic', 'propitious',
  'proportional', 'proportionate', 'proprietary', 'prosaic', 'proscriptive', 'prospective',
  'prosperous', 'prostrate', 'protean', 'protective', 'protracted', 'provable', 'proverbial',
  'provident', 'providential', 'provincial', 'provisional', 'provisory', 'provocative', 'proximate',
  'prudent', 'prudential', 'prudish', 'prurient', 'prying', 'pseudonymous', 'psychosomatic',
  'pubescent', 'pudgy', 'puerile', 'pugnacious', 'puissant', 'pulchritudinous', 'punctilious',
  'punctual', 'pungent', 'punitive', 'puny', 'purgative', 'puritanical', 'purported', 'purposeful',
  'purposive', 'pusillanimous', 'putative', 'putrid', 'pyrotechnic', 'pyrrhic',

  // Q
  'quaint', 'qualified', 'qualitative', 'quantifiable', 'quantitative', 'quarrelsome', 'queasy',
  'quenchless', 'querulous', 'questionable', 'quiescent', 'quintessential', 'quirky', 'quixotic',
  'quizzical', 'quotidian',

  // R
  'rabid', 'racy', 'radiant', 'radical', 'raffish', 'ragged', 'rakish', 'rambunctious', 'rampant',
  'ramshackle', 'rancid', 'rancorous', 'random', 'rangy', 'rank', 'rapacious', 'rapt', 'rapturous',
  'rarefied', 'rash', 'rational', 'rationalistic', 'raucous', 'ravenous', 'ravishing', 'reactionary',
  'reactive', 'realistic', 'reassuring', 'rebarbative', 'rebellious', 'recalcitrant', 'receptive',
  'recessive', 'reciprocal', 'reckless', 'reclusive', 'reconcilable', 'recondite', 'recreant',
  'rectilinear', 'recumbent', 'recuperative', 'recurrent', 'redeemable', 'redolent', 'redoubtable',
  'redundant', 'reedy', 'refined', 'reflective', 'reflexive', 'reformist', 'refractory',
  'refulgent', 'refutable', 'regal', 'regenerative', 'regressive', 'regretful', 'rehabilitative',
  'relational', 'relative', 'relentless', 'relevant', 'reliable', 'reliant', 'reluctant',
  'remarkable', 'remediable', 'remedial', 'reminiscent', 'remiss', 'remittent', 'remorseful',
  'remorseless', 'remote', 'remunerative', 'renascent', 'renowned', 'reparable', 'repellent',
  'repentant', 'repetitious', 'repetitive', 'replete', 'reprehensible', 'repressive', 'reproachful',
  'reprobate', 'repugnant', 'repulsive', 'reputable', 'requisite', 'resentful', 'reserved',
  'residual', 'resigned', 'resilient', 'resolute', 'resonant', 'resounding', 'resourceful',
  'respectful', 'resplendent', 'responsive', 'restive', 'restless', 'restorative', 'restrained',
  'restrictive', 'resultant', 'resurgent', 'retaliatory', 'retentive', 'reticent', 'retiring',
  'retributive', 'retroactive', 'retrograde', 'retrospective', 'revelatory', 'reverberant',
  'revered', 'reverent', 'reverential', 'reversible', 'revocable', 'revolting', 'revolutionary',
  'revulsive', 'rhapsodic', 'rhetorical', 'rhythmic', 'ribald', 'rickety', 'ridiculous', 'rife',
  'righteous', 'rigid', 'rigorous', 'riotous', 'risible', 'risque', 'ritualistic', 'riveting',
  'robust', 'rococo', 'roguish', 'roiling', 'roistering', 'romantic', 'rootless', 'rotund',
  'roundabout', 'rousing', 'rowdy', 'rubicund', 'ruddy', 'rudimentary', 'rueful', 'rugged',
  'ruinous', 'ruminative', 'rural', 'rustic', 'ruthless',

  // S
  'sable', 'saccharine', 'sacerdotal', 'sacred', 'sacrificial', 'sacrilegious', 'sacrosanct',
  'sadistic', 'sagacious', 'sage', 'salacious', 'salient', 'saline', 'sallow', 'saltatory',
  'salubrious', 'salutary', 'salutatory', 'sanctimonious', 'sane', 'sanguinary', 'sanguine',
  'sanitary', 'sapid', 'sapient', 'sapless', 'sarcastic', 'sardonic', 'sartorial', 'sated',
  'satirical', 'saturated', 'saturnine', 'saucy', 'savage', 'savory', 'savvy', 'scabrous',
  'scandalous', 'scant', 'scanty', 'scarce', 'scathing', 'schematic', 'schismatic', 'scholarly',
  'scholastic', 'scintillating', 'sciolistic', 'scornful', 'scrawny', 'scrupulous', 'scurrilous',
  'scurvy', 'seamless', 'seamy', 'searing', 'seasoned', 'secluded', 'secretive', 'sectarian',
  'secular', 'sedate', 'sedative', 'sedentary', 'sedimentary', 'seditious', 'seductive', 'sedulous',
  'seedy', 'seemly', 'seething', 'selective', 'selfless', 'semantic', 'seminal', 'senescent',
  'senile', 'sensational', 'sensible', 'sensitive', 'sensual', 'sensuous', 'sententious',
  'sentient', 'sentimental', 'sepulchral', 'sequential', 'sequestered', 'seraphic', 'serendipitous',
  'serene', 'serpentine', 'serrated', 'serviceable', 'servile', 'sesquipedalian', 'sessile',
  'severe', 'shabby', 'shackled', 'shadowy', 'shady', 'shallow', 'sham', 'shambolic', 'shamefaced',
  'shameless', 'shattered', 'sheer', 'sheltered', 'shiftless', 'shifty', 'shoddy', 'shortsighted',
  'showy', 'shrewd', 'shrewish', 'shrill', 'sibilant', 'sidereal', 'signal', 'significant',
  'silvan', 'simian', 'simpering', 'simplistic', 'simulated', 'simultaneous', 'sincere', 'sinewy',
  'singular', 'sinister', 'sinuous', 'sisyphean', 'sizable', 'skeletal', 'skeptical', 'sketchy',
  'skewed', 'skillful', 'skimpy', 'skittish', 'slack', 'slanderous', 'slanted', 'slapdash',
  'slavish', 'sleazy', 'sleek', 'slender', 'slick', 'slight', 'slipshod', 'sloppy', 'slothful',
  'slovenly', 'sluggish', 'sly', 'smitten', 'smug', 'snarky', 'snide', 'snobbish', 'snooty',
  'soaring', 'sober', 'sociable', 'societal', 'sodden', 'soggy', 'sole', 'solemn', 'solicitous',
  'solitary', 'solomonic', 'soluble', 'solvent', 'somatic', 'somber', 'somnolent', 'sonorous',
  'sophistic', 'sophisticated', 'sophomoric', 'soporific', 'sordid', 'sottish', 'sovereign',
  'spacious', 'spare', 'sparing', 'sparse', 'spartan', 'spasmodic', 'spatial', 'specious',
  'spectacular', 'spectral', 'speculative', 'spendthrift', 'spent', 'spherical', 'spindly',
  'spineless', 'spirited', 'spiritless', 'spiritual', 'spiteful', 'splendid', 'splendiferous',
  'splenetic', 'spontaneous', 'sporadic', 'sportive', 'spotless', 'sprightly', 'spruce', 'spry',
  'spurious', 'squalid', 'squat', 'squeamish', 'stable', 'staccato', 'staggering', 'stagnant',
  'staid', 'stainless', 'stale', 'stalwart', 'standoffish', 'starchy', 'stark', 'startling',
  'stately', 'static', 'stationary', 'statuesque', 'statutory', 'staunch', 'steadfast', 'stealthy',
  'steeped', 'stellar', 'stentorian', 'stereotypical', 'sterile', 'sterling', 'stern', 'stertorous',
  'stifling', 'stilted', 'stimulating', 'stingy', 'stinting', 'stipendiary', 'stirring', 'stocky',
  'stodgy', 'stoic', 'stoical', 'stolid', 'stout', 'stouthearted', 'straightforward', 'strained',
  'strait', 'straitened', 'strategic', 'stratified', 'strenuous', 'stricken', 'strict', 'strident',
  'striking', 'stringent', 'structural', 'stubborn', 'studied', 'studious', 'stuffy', 'stultifying',
  'stunning', 'stunted', 'stupefying', 'stupendous', 'stuporous', 'sturdy', 'stygian', 'stylistic',
  'stylized', 'suave', 'subconscious', 'subdued', 'subjective', 'subjugated', 'sublime',
  'subliminal', 'submissive', 'subordinate', 'subsequent', 'subservient', 'subsidiary',
  'substantial', 'substantive', 'subterranean', 'subtle', 'subversive', 'successive', 'succinct',
  'succulent', 'sufferable', 'sufficient', 'suggestible', 'suggestive', 'suitable', 'sulky',
  'sullen', 'sultry', 'summary', 'sumptuary', 'sumptuous', 'sundry', 'superannuated', 'superb',
  'supercilious', 'superficial', 'superfluous', 'superior', 'superlative', 'supernal',
  'supernatural', 'supernumerary', 'superstitious', 'supine', 'supple', 'supplemental',
  'supplementary', 'suppliant', 'supportive', 'suppressive', 'supreme', 'surly', 'surmountable',
  'surplus', 'surreal', 'surreptitious', 'surrogate', 'susceptible', 'suspect', 'suspicious',
  'sustainable', 'sustained', 'svelte', 'swarthy', 'sweeping', 'sweltering', 'swift', 'sybaritic',
  'sycophantic', 'syllogistic', 'sylvan', 'symbiotic', 'symbolic', 'symmetrical', 'sympathetic',
  'symptomatic', 'synchronic', 'synchronous', 'synoptic', 'syntactic', 'synthetic', 'systematic',
  'systemic',

  // T
  'taboo', 'tacit', 'taciturn', 'tacky', 'tactful', 'tactical', 'tactile', 'tactless', 'tainted',
  'talented', 'talkative', 'tame', 'tangential', 'tangible', 'tangy', 'tantalizing', 'tantamount',
  'tardy', 'tarnished', 'tart', 'tasteful', 'tattered', 'tatty', 'taut', 'tautological', 'tawdry',
  'tawny', 'taxing', 'teachable', 'technical', 'technocratic', 'tectonic', 'tedious', 'teeming',
  'telegraphic', 'teleological', 'telescopic', 'telling', 'telltale', 'temerarious', 'temperamental',
  'temperate', 'tempestuous', 'temporal', 'temporary', 'tenable', 'tenacious', 'tendentious',
  'tender', 'tenebrous', 'tense', 'tensile', 'tentative', 'tenuous', 'tepid', 'terminal',
  'terpsichorean', 'terrene', 'terrestrial', 'terse', 'tertiary', 'testy', 'tetchy', 'tethered',
  'theatrical', 'theistic', 'thematic', 'theocratic', 'theological', 'theoretical', 'therapeutic',
  'thermal', 'thievish', 'thorough', 'thoroughgoing', 'threadbare', 'thrifty', 'thriving',
  'thunderous', 'ticklish', 'tidy', 'tightfisted', 'timeless', 'timely', 'timid', 'timorous',
  'tipsy', 'tireless', 'tiresome', 'titanic', 'titillating', 'titular', 'toadyish', 'toilsome',
  'tolerable', 'tolerant', 'tonal', 'tonic', 'toothsome', 'topical', 'torpid', 'torrid', 'tortuous',
  'torturous', 'totalitarian', 'tottering', 'touchy', 'tough', 'towering', 'toxic', 'tractable',
  'traditional', 'tragicomic', 'traitorous', 'tranquil', 'transcendent', 'transcendental',
  'transformative', 'transgressive', 'transient', 'transitional', 'transitive', 'transitory',
  'translucent', 'transmissible', 'transparent', 'transverse', 'traumatic', 'treacherous',
  'treasonable', 'treasonous', 'tremendous', 'tremulous', 'trenchant', 'trepidatious', 'tributary',
  'trifling', 'trig', 'trim', 'trite', 'triumphal', 'triumphant', 'trivial', 'troglodytic',
  'troublous', 'truant', 'truculent', 'truncated', 'trustworthy', 'trying', 'tumid', 'tumultuous',
  'turbid', 'turbulent', 'turgid', 'tutelary', 'typical', 'tyrannical', 'tyrannous',

  // U
  'ubiquitous', 'ulcerous', 'ulterior', 'ultimate', 'umbrageous', 'unabashed', 'unabridged',
  'unaccountable', 'unadorned', 'unadulterated', 'unalienable', 'unalloyed', 'unalterable',
  'unambiguous', 'unanimous', 'unappeasable', 'unassailable', 'unassuming', 'unavailing',
  'unbecoming', 'unbending', 'unbiased', 'unbidden', 'unblemished', 'unblinking', 'unblushing',
  'unbounded', 'unbridled', 'uncanny', 'unceasing', 'unceremonious', 'uncharitable', 'unchecked',
  'uncivil', 'uncommitted', 'uncommunicative', 'uncompromising', 'unconditional', 'uncongenial',
  'unconquerable', 'unconscionable', 'unconstrained', 'uncontested', 'unconventional', 'uncouth',
  'uncritical', 'unctuous', 'undaunted', 'undefiled', 'undeniable', 'underhanded', 'underlying',
  'understated', 'undeterred', 'undifferentiated', 'undiminished', 'undisciplined',
  'undiscriminating', 'undisguised', 'undismayed', 'undisputed', 'undivided', 'undue', 'undulating',
  'undying', 'unearthly', 'uneasy', 'unedifying', 'unencumbered', 'unequaled', 'unequivocal',
  'unerring', 'unethical', 'uneventful', 'unexampled', 'unexceptionable', 'unfailing',
  'unfathomable', 'unfeasible', 'unfeigned', 'unfettered', 'unflagging', 'unflappable',
  'unflinching', 'unforeseen', 'unfounded', 'unfruitful', 'ungainly', 'ungenerous', 'ungovernable',
  'ungoverned', 'ungracious', 'ungrounded', 'unguarded', 'unhampered', 'unheeding', 'unheralded',
  'unhesitating', 'unhindered', 'unhinged', 'unified', 'uniform', 'unilateral', 'unimpeachable',
  'unimpeded', 'uninhibited', 'uninspired', 'unintelligible', 'uninterested', 'uninterrupted',
  'unique', 'unitary', 'universal', 'unjustifiable', 'unkempt', 'unlawful', 'unleashed',
  'unlimited', 'unmanageable', 'unmannerly', 'unmatched', 'unmeasured', 'unmerited', 'unmindful',
  'unmistakable', 'unmitigated', 'unmoved', 'unnerving', 'unobjectionable', 'unobtrusive',
  'unopposed', 'unorthodox', 'unostentatious', 'unpalatable', 'unparalleled', 'unpardonable',
  'unperturbed', 'unplumbed', 'unprecedented', 'unpredictable', 'unprejudiced', 'unpremeditated',
  'unprepossessing', 'unpretentious', 'unprincipled', 'unproductive', 'unpromising', 'unprovoked',
  'unqualified', 'unquenchable', 'unquestionable', 'unquestioning', 'unquiet', 'unreasonable',
  'unreconciled', 'unrecoverable', 'unredeemed', 'unrefined', 'unregenerate', 'unrelenting',
  'unrelieved', 'unremarkable', 'unremitting', 'unrepentant', 'unrequited', 'unreserved',
  'unrestrained', 'unrivaled', 'unruffled', 'unruly', 'unsalable', 'unsanctioned', 'unsavory',
  'unscathed', 'unscrupulous', 'unseasonable', 'unseemly', 'unselfish', 'unsentimental',
  'unsettled', 'unsettling', 'unshakable', 'unshaken', 'unsightly', 'unsolicited', 'unsophisticated',
  'unsound', 'unsparing', 'unspeakable', 'unspoken', 'unstable', 'unstained', 'unstinting',
  'unstrained', 'unstudied', 'unsubstantiated', 'unsubtle', 'unsullied', 'unsung', 'unsupported',
  'unsurpassed', 'unsuspecting', 'unsustainable', 'unswerving', 'untainted', 'untamed', 'untapped',
  'untarnished', 'untenable', 'untethered', 'unthinkable', 'untimely', 'untiring', 'untold',
  'untouchable', 'untoward', 'untrammeled', 'untried', 'untutored', 'unutterable', 'unvarnished',
  'unvarying', 'unveiled', 'unverified', 'unversed', 'unwarranted', 'unwary', 'unwavering',
  'unwearied', 'unwearying', 'unwholesome', 'unwieldy', 'unwinking', 'unwitting', 'unwonted',
  'unworldly', 'unyielding', 'upbeat', 'upfront', 'uplifting', 'uppity', 'upright', 'uproarious',
  'upstanding', 'urbane', 'urgent', 'ursine', 'usurious', 'utilitarian', 'utopian', 'utter',
  'uxorious',

  // V
  'vacant', 'vacillating', 'vacuous', 'vagabond', 'vagrant', 'vague', 'vain', 'vainglorious',
  'valedictory', 'valiant', 'valid', 'valorous', 'vapid', 'vaporous', 'variable', 'variegated',
  'vaulting', 'vaunted', 'vegetative', 'vehement', 'veiled', 'venal', 'venerable', 'vengeful',
  'venial', 'venomous', 'venturesome', 'venturous', 'veracious', 'verbal', 'verbatim', 'verbose',
  'verdant', 'verifiable', 'verisimilar', 'veritable', 'vernacular', 'vernal', 'versatile',
  'versed', 'vertiginous', 'vestigial', 'veteran', 'vexatious', 'vexing', 'viable', 'vibrant',
  'vicarious', 'vicious', 'vigilant', 'vigorous', 'vile', 'villainous', 'vindictive', 'vintage',
  'virginal', 'virile', 'virtual', 'virtuous', 'virulent', 'visceral', 'viscid', 'viscous',
  'visionary', 'vital', 'vitreous', 'vitriolic', 'vituperative', 'vivacious', 'vivid', 'viviparous',
  'vocal', 'vociferous', 'voguish', 'void', 'volatile', 'volitional', 'voluble', 'voluminous',
  'voluntary', 'voluptuous', 'voracious', 'votive', 'vulgar', 'vulnerable', 'vulpine', 'vulturine',

  // W
  'waggish', 'wakeful', 'wan', 'waning', 'wanton', 'warlike', 'warped', 'warranted', 'wary',
  'waspish', 'wasteful', 'watchful', 'wavering', 'wayward', 'wearisome', 'weary', 'weathered',
  'weighty', 'weltering', 'wheedling', 'whimsical', 'wholehearted', 'wholesome', 'wicked',
  'widespread', 'willful', 'wily', 'winning', 'winsome', 'wiry', 'wistful', 'withdrawn', 'withered',
  'withering', 'witless', 'witty', 'wizened', 'woebegone', 'woeful', 'wolfish', 'wondrous', 'wont',
  'wonted', 'wordy', 'workaday', 'worldly', 'worthwhile', 'wrathful', 'wretched', 'wroth',
  'wrought', 'wry',

  // X, Y, Z
  'xenophobic', 'xeric', 'yearning', 'yeasty', 'yielding', 'zany', 'zealous', 'zestful',
] as const;

export const GRE_SAT_VERBS: readonly string[] = [
  // A
  'abandon', 'abase', 'abash', 'abate', 'abbreviate', 'abdicate', 'abet', 'abhor', 'abide',
  'abjure', 'ablate', 'abnegate', 'abolish', 'abominate', 'abort', 'abound', 'abrade', 'abridge',
  'abrogate', 'abscond', 'absolve', 'abstain', 'accede', 'accelerate', 'accentuate', 'acclaim',
  'acclimate', 'acclimatize', 'accommodate', 'accord', 'accost', 'accouter', 'accredit', 'accrete',
  'accrue', 'accumulate', 'acknowledge', 'acquiesce', 'acquire', 'acquit', 'actuate', 'adapt',
  'addle', 'adduce', 'adhere', 'adjoin', 'adjourn', 'adjudge', 'adjudicate', 'adjure', 'admonish',
  'adorn', 'adulate', 'adulterate', 'adumbrate', 'advert', 'advocate', 'affect', 'affiliate',
  'affirm', 'affix', 'afflict', 'affront', 'agglomerate', 'aggrandize', 'aggravate', 'aggregate',
  'aggress', 'aggrieve', 'agitate', 'agonize', 'alienate', 'alight', 'align', 'allay', 'allege',
  'alleviate', 'allocate', 'allot', 'alloy', 'allude', 'allure', 'ally', 'altercate', 'amalgamate',
  'amass', 'amble', 'ambush', 'ameliorate', 'amend', 'amerce', 'amortize', 'amplify', 'analogize',
  'analyze', 'anathematize', 'animate', 'annex', 'annihilate', 'annotate', 'annul', 'anoint',
  'antagonize', 'antedate', 'anticipate', 'apostatize', 'apostrophize', 'apotheosize', 'appall',
  'appease', 'append', 'appertain', 'applaud', 'apportion', 'appraise', 'appreciate', 'apprehend',
  'apprise', 'appropriate', 'approximate', 'arbitrate', 'arouse', 'arraign', 'array', 'arrogate',
  'articulate', 'ascend', 'ascertain', 'ascribe', 'asperse', 'aspire', 'assail', 'assay', 'assent',
  'assert', 'assess', 'asseverate', 'assimilate', 'assuage', 'assume', 'astonish', 'astound',
  'atone', 'atrophy', 'attain', 'attenuate', 'attest', 'attitudinize', 'attribute', 'attune',
  'audit', 'augment', 'augur', 'authenticate', 'authorize', 'avail', 'avenge', 'aver', 'avert',
  'avouch', 'avow',

  // B
  'babble', 'backfire', 'backslide', 'badger', 'baffle', 'bait', 'balk', 'balkanize', 'bamboozle',
  'bandy', 'banish', 'banter', 'barrage', 'barricade', 'barter', 'bask', 'batten', 'batter',
  'beatify', 'beckon', 'becloud', 'bedazzle', 'bedeck', 'bedevil', 'bedraggle', 'befall', 'befit',
  'befog', 'befuddle', 'beget', 'beggar', 'begrudge', 'beguile', 'behold', 'behoove', 'belabor',
  'belay', 'beleaguer', 'belie', 'belittle', 'bellow', 'bemoan', 'bemuse', 'benumb', 'bequeath',
  'berate', 'bereave', 'beseech', 'beseem', 'beset', 'besiege', 'besmirch', 'besot', 'bespatter',
  'bespeak', 'bestir', 'bestow', 'bestride', 'betake', 'bethink', 'betide', 'betoken', 'betray',
  'betroth', 'bewail', 'bewilder', 'bewitch', 'bias', 'bicker', 'bide', 'bifurcate', 'bilk',
  'billow', 'bisect', 'blackmail', 'blanch', 'blandish', 'blaspheme', 'blazon', 'blemish',
  'blench', 'blight', 'bloat', 'bludgeon', 'bluff', 'blunder', 'blunt', 'blurt', 'bluster', 'bode',
  'boggle', 'bolster', 'bombard', 'boondoggle', 'botch', 'bowdlerize', 'boycott', 'brace', 'brag',
  'brandish', 'brawl', 'bray', 'breach', 'bridle', 'bristle', 'broach', 'brood', 'brook',
  'browbeat', 'bruit', 'brutalize', 'buck', 'budge', 'buffer', 'buffet', 'bulldoze', 'bully',
  'bumble', 'bungle', 'buoy', 'burden', 'burgeon', 'burlesque', 'burnish', 'burrow', 'bushwhack',
  'bustle', 'buttonhole', 'buttress', 'bypass',

  // C
  'cabal', 'cache', 'cachinnate', 'cadge', 'cajole', 'calcify', 'calibrate', 'calumniate',
  'camouflage', 'canonize', 'cant', 'canvass', 'caper', 'capitulate', 'capsize', 'captivate',
  'careen', 'caricature', 'carom', 'carouse', 'carp', 'cascade', 'castigate', 'catalyze',
  'catapult', 'catechize', 'categorize', 'cater', 'caterwaul', 'caucus', 'cauterize', 'caution',
  'cavil', 'cavort', 'cease', 'cede', 'censor', 'censure', 'certify', 'chafe', 'chaff', 'chagrin',
  'challenge', 'champion', 'channel', 'characterize', 'charter', 'chasten', 'chastise', 'cheapen',
  'checkmate', 'cherish', 'chicane', 'chide', 'chisel', 'chortle', 'chronicle', 'cinch', 'cipher',
  'circulate', 'circumambulate', 'circumnavigate', 'circumscribe', 'circumvent', 'cite', 'civilize',
  'clamber', 'clamor', 'clarify', 'classify', 'cleanse', 'cleave', 'clinch', 'cloister', 'clout',
  'cloy', 'coagulate', 'coalesce', 'coax', 'cobble', 'coddle', 'codify', 'coerce', 'coexist',
  'cogitate', 'cohabit', 'cohere', 'coincide', 'collaborate', 'collapse', 'collate', 'colligate',
  'collocate', 'collude', 'colonize', 'combat', 'commemorate', 'commence', 'commend', 'commingle',
  'commiserate', 'commission', 'commune', 'commute', 'compact', 'compartmentalize', 'compass',
  'compel', 'compensate', 'compile', 'complement', 'complicate', 'comply', 'comport', 'compose',
  'compound', 'comprehend', 'compress', 'comprise', 'compromise', 'concatenate', 'conceal',
  'concede', 'conceive', 'concentrate', 'conceptualize', 'conciliate', 'conclude', 'concoct',
  'concur', 'condemn', 'condense', 'condescend', 'condole', 'condone', 'conduce', 'confabulate',
  'confederate', 'confer', 'confide', 'confine', 'confirm', 'confiscate', 'conflate', 'conform',
  'confound', 'confront', 'confute', 'congeal', 'congest', 'conglomerate', 'congregate',
  'conjecture', 'conjoin', 'conjure', 'connive', 'connote', 'conscript', 'consecrate', 'consent',
  'conserve', 'consign', 'console', 'consolidate', 'consort', 'conspire', 'consternate',
  'constitute', 'constrain', 'constrict', 'construe', 'consummate', 'contaminate', 'contemn',
  'contemplate', 'contend', 'contest', 'contextualize', 'contort', 'contract', 'contradict',
  'contravene', 'contrive', 'controvert', 'convalesce', 'convene', 'converge', 'converse', 'convey',
  'convict', 'convince', 'convoke', 'convolute', 'convulse', 'cooperate', 'coordinate', 'cope',
  'coronate', 'corral', 'correlate', 'correspond', 'corroborate', 'corrode', 'corrugate', 'corrupt',
  'cosset', 'counsel', 'countenance', 'counteract', 'counterbalance', 'counterfeit', 'countermand',
  'counterpoise', 'court', 'covenant', 'covet', 'cow', 'cower', 'cozen', 'cramp', 'crave', 'cringe',
  'cripple', 'criticize', 'critique', 'croon', 'crouch', 'crumble', 'crumple', 'crusade',
  'crystallize', 'cudgel', 'cull', 'culminate', 'cultivate', 'cumber', 'curate', 'curb', 'curdle',
  'curry', 'curtail',

  // D
  'dabble', 'dally', 'damascene', 'dampen', 'dandle', 'daub', 'daunt', 'dawdle', 'daze', 'dazzle',
  'deaden', 'debar', 'debark', 'debase', 'debate', 'debauch', 'debilitate', 'debunk', 'decamp',
  'decant', 'decapitate', 'decay', 'deceive', 'decelerate', 'decertify', 'decimate', 'decipher',
  'declaim', 'declare', 'decline', 'decode', 'decompose', 'deconstruct', 'decoy', 'decree', 'decry',
  'dedicate', 'deduce', 'deduct', 'deem', 'deface', 'defalcate', 'defame', 'default', 'defer',
  'defile', 'deflate', 'deflect', 'defoliate', 'deform', 'defraud', 'defray', 'defrock', 'defuse',
  'defy', 'degenerate', 'degrade', 'dehumanize', 'dehydrate', 'deify', 'deign', 'delegate',
  'deliberate', 'delimit', 'delineate', 'delude', 'deluge', 'delve', 'demarcate', 'demean',
  'demilitarize', 'demobilize', 'demolish', 'demonize', 'demonstrate', 'demoralize', 'demote',
  'demur', 'demystify', 'denature', 'denigrate', 'denominate', 'denote', 'denounce', 'denude',
  'depict', 'deplete', 'deplore', 'deploy', 'depolarize', 'deport', 'depose', 'deprave',
  'deprecate', 'depreciate', 'depredate', 'depress', 'deprive', 'depute', 'deputize', 'deracinate',
  'derail', 'derange', 'deride', 'derive', 'derogate', 'descant', 'descend', 'descry', 'desecrate',
  'desensitize', 'desert', 'desiccate', 'designate', 'desist', 'desolate', 'despair', 'despise',
  'despoil', 'despond', 'destine', 'detach', 'detain', 'deter', 'deteriorate', 'determine',
  'detest', 'dethrone', 'detonate', 'detract', 'devalue', 'devastate', 'deviate', 'devise',
  'devitalize', 'devolve', 'devote', 'devour', 'diagnose', 'dicker', 'dictate', 'differentiate',
  'diffract', 'diffuse', 'digest', 'dignify', 'digress', 'dilapidate', 'dilate', 'dillydally',
  'dilute', 'diminish', 'disabuse', 'disaffect', 'disavow', 'disband', 'disbar', 'disburden',
  'disburse', 'discard', 'discern', 'discharge', 'disclaim', 'disclose', 'discomfit', 'discompose',
  'disconcert', 'discount', 'discountenance', 'discourage', 'discourse', 'discredit',
  'discriminate', 'disdain', 'disembark', 'disembody', 'disenchant', 'disencumber',
  'disenfranchise', 'disengage', 'disentangle', 'disfigure', 'disfranchise', 'disgorge',
  'disgruntle', 'dishearten', 'dishevel', 'disillusion', 'disincline', 'disinherit', 'disintegrate',
  'disinter', 'disjoin', 'dislodge', 'dismantle', 'dismay', 'dismember', 'dismiss', 'disoblige',
  'disorient', 'disown', 'disparage', 'dispatch', 'dispel', 'dispense', 'disperse', 'dispirit',
  'displace', 'disport', 'dispose', 'dispossess', 'disprove', 'dispute', 'disqualify', 'disquiet',
  'disregard', 'disrobe', 'disrupt', 'dissect', 'dissemble', 'disseminate', 'dissent', 'dissertate',
  'dissever', 'dissimilate', 'dissimulate', 'dissipate', 'dissociate', 'dissolve', 'dissuade',
  'distend', 'distill', 'distinguish', 'distort', 'distract', 'distress', 'distribute', 'disunite',
  'dither', 'diverge', 'diversify', 'divert', 'divest', 'divine', 'divulge', 'document', 'dodge',
  'doff', 'domesticate', 'dominate', 'domineer', 'don', 'dote', 'douse', 'dovetail', 'downgrade',
  'downplay', 'dragoon', 'dramatize', 'drawl', 'dredge', 'drench', 'drivel', 'drone', 'drub',
  'drudge', 'dub', 'dulcify', 'dumbfound', 'dun', 'dupe', 'duplicate', 'dwarf', 'dwell', 'dwindle',

  // E
  'earmark', 'eavesdrop', 'ebb', 'eclipse', 'economize', 'eddy', 'edify', 'editorialize', 'educe',
  'efface', 'effectuate', 'effervesce', 'egress', 'eke', 'elaborate', 'elapse', 'elate', 'elevate',
  'elicit', 'elide', 'eliminate', 'elongate', 'elope', 'elucidate', 'elude', 'emanate',
  'emancipate', 'emasculate', 'embalm', 'embargo', 'embark', 'embattle', 'embed', 'embellish',
  'embezzle', 'embitter', 'emblazon', 'embody', 'embolden', 'emboss', 'embrace', 'embroider',
  'embroil', 'emend', 'emerge', 'emigrate', 'emit', 'emote', 'empathize', 'emphasize', 'empower',
  'emulate', 'emulsify', 'enable', 'enact', 'enamor', 'encapsulate', 'enchant', 'encircle',
  'enclose', 'encompass', 'encroach', 'encrust', 'encumber', 'endanger', 'endear', 'endeavor',
  'endorse', 'endow', 'endue', 'endure', 'energize', 'enervate', 'enfeeble', 'enfold', 'enforce',
  'enfranchise', 'engage', 'engender', 'engorge', 'engross', 'engulf', 'enhance', 'enjoin',
  'enkindle', 'enlighten', 'enliven', 'enmesh', 'ennoble', 'enrage', 'enrapture', 'enrich',
  'ensconce', 'enshrine', 'enshroud', 'enslave', 'ensnare', 'ensue', 'ensure', 'entail', 'entangle',
  'enthrall', 'enthrone', 'enthuse', 'entice', 'entitle', 'entomb', 'entrance', 'entrap', 'entreat',
  'entrench', 'entrust', 'entwine', 'enumerate', 'enunciate', 'envelop', 'envenom', 'envision',
  'epitomize', 'equate', 'equilibrate', 'equivocate', 'eradicate', 'erode', 'err', 'erupt',
  'escalade', 'escalate', 'eschew', 'espouse', 'espy', 'essay', 'establish', 'esteem', 'estimate',
  'estrange', 'etch', 'eulogize', 'euphemize', 'evacuate', 'evade', 'evaluate', 'evanesce',
  'evangelize', 'evaporate', 'eventuate', 'evict', 'evidence', 'evince', 'eviscerate', 'evoke',
  'evolve', 'exacerbate', 'exact', 'exaggerate', 'exalt', 'exasperate', 'excavate', 'exceed',
  'excel', 'excerpt', 'excise', 'exclude', 'excommunicate', 'excoriate', 'exculpate', 'execrate',
  'exemplify', 'exempt', 'exert', 'exfoliate', 'exhaust', 'exhibit', 'exhilarate', 'exhort',
  'exhume', 'exile', 'exonerate', 'exorcise', 'expand', 'expatiate', 'expatriate', 'expedite',
  'expel', 'expend', 'expiate', 'explicate', 'exploit', 'expose', 'expostulate', 'expound',
  'expropriate', 'expunge', 'expurgate', 'extemporize', 'extenuate', 'exterminate', 'extinguish',
  'extirpate', 'extol', 'extort', 'extract', 'extradite', 'extrapolate', 'extricate', 'extrude',
  'exude', 'exult',

  // F
  'fabricate', 'facilitate', 'falsify', 'falter', 'famish', 'fascinate', 'fathom', 'fatigue',
  'fawn', 'faze', 'feign', 'feint', 'felicitate', 'ferment', 'ferret', 'fester', 'festoon', 'fete',
  'fetter', 'feud', 'fiddle', 'fidget', 'filch', 'filibuster', 'filtrate', 'finesse', 'fixate',
  'fizzle', 'flabbergast', 'flag', 'flagellate', 'flail', 'flatter', 'flaunt', 'flay', 'fledge',
  'fleece', 'flinch', 'flit', 'flog', 'flounder', 'flourish', 'flout', 'fluctuate', 'flummox',
  'fluster', 'fob', 'foil', 'foist', 'foment', 'forage', 'foray', 'forbear', 'forbid', 'ford',
  'forebode', 'forecast', 'foreclose', 'foredoom', 'forego', 'foreordain', 'forerun', 'foresee',
  'foreshadow', 'foreshorten', 'forestall', 'foretell', 'forewarn', 'forfeit', 'forgather', 'forge',
  'forgo', 'formalize', 'formulate', 'forsake', 'forswear', 'fortify', 'fossilize', 'foster',
  'founder', 'fracture', 'fragment', 'franchise', 'fraternize', 'fray', 'frazzle', 'frequent',
  'fret', 'fritter', 'frolic', 'fructify', 'frustrate', 'fuddle', 'fudge', 'fulfill', 'fulminate',
  'fumble', 'fume', 'fumigate', 'furl', 'furlough', 'furnish', 'further', 'fuse',

  // G
  'gabble', 'gad', 'gainsay', 'gall', 'gallivant', 'galvanize', 'gambol', 'gape', 'garble',
  'garland', 'garner', 'garnish', 'garrison', 'garrote', 'gauge', 'gawk', 'geminate', 'generalize',
  'generate', 'gentrify', 'genuflect', 'germinate', 'gerrymander', 'gestate', 'gesticulate',
  'gibber', 'gibe', 'gild', 'gird', 'girdle', 'glamorize', 'glean', 'glimmer', 'glisten', 'gloat',
  'glorify', 'gloss', 'glower', 'glut', 'gnash', 'gnaw', 'goad', 'gobble', 'goggle', 'gorge',
  'gouge', 'govern', 'graft', 'grandstand', 'granulate', 'grapple', 'grasp', 'grate', 'gratify',
  'gravitate', 'graze', 'grieve', 'grimace', 'gripe', 'grovel', 'grudge', 'grumble', 'guffaw',
  'gull', 'gush', 'guttle', 'guzzle', 'gyrate',

  // H
  'habituate', 'haggle', 'hail', 'hale', 'hallow', 'hallucinate', 'halt', 'hamper', 'hamstring',
  'hanker', 'harangue', 'harass', 'harbinger', 'harbor', 'hark', 'harken', 'harmonize', 'harness',
  'harp', 'harrow', 'harry', 'hassle', 'hasten', 'haunt', 'hearken', 'hearten', 'heckle', 'hector',
  'hedge', 'heed', 'heighten', 'herald', 'hesitate', 'hew', 'hibernate', 'hie', 'hinder', 'hoard',
  'hoax', 'hobble', 'hobnob', 'hoist', 'homogenize', 'hone', 'hoodwink', 'horrify', 'horripilate',
  'hound', 'hover', 'huckster', 'huddle', 'humanize', 'humble', 'humbug', 'humiliate', 'humor',
  'hunker', 'hurdle', 'hurtle', 'husband', 'hustle', 'hybridize', 'hyperbolize', 'hypnotize',
  'hypostatize', 'hypothecate', 'hypothesize',

  // I
  'idealize', 'ideate', 'idolize', 'ignite', 'illuminate', 'illumine', 'illustrate', 'imbibe',
  'imbrue', 'imbue', 'imitate', 'immerse', 'immigrate', 'immolate', 'immobilize', 'immortalize',
  'immunize', 'immure', 'impair', 'impale', 'impanel', 'impart', 'impeach', 'impede', 'impel',
  'impend', 'imperil', 'impersonate', 'impinge', 'implant', 'implement', 'implicate', 'implode',
  'implore', 'imply', 'importune', 'impose', 'impound', 'impoverish', 'imprecate', 'impregnate',
  'imprint', 'improvise', 'impugn', 'impute', 'inaugurate', 'incandesce', 'incapacitate',
  'incarcerate', 'incarnate', 'incense', 'incinerate', 'incise', 'incite', 'incline', 'incommode',
  'incorporate', 'incriminate', 'incrust', 'incubate', 'inculcate', 'inculpate', 'incur',
  'indemnify', 'indenture', 'indict', 'indispose', 'individuate', 'indoctrinate', 'induce',
  'induct', 'indulge', 'indurate', 'inebriate', 'infatuate', 'infer', 'infest', 'infiltrate',
  'inflame', 'inflate', 'inflect', 'inflict', 'infract', 'infringe', 'infuriate', 'infuse',
  'ingeminate', 'ingest', 'ingratiate', 'inhere', 'inherit', 'inhibit', 'initiate', 'inlay',
  'innervate', 'innovate', 'inoculate', 'inquire', 'inscribe', 'insinuate', 'insist', 'inspire',
  'inspirit', 'instantiate', 'instigate', 'instill', 'institute', 'institutionalize', 'insulate',
  'integrate', 'intensify', 'inter', 'intercalate', 'intercede', 'intercept', 'interdict',
  'interfere', 'interject', 'interlace', 'interlard', 'interleave', 'interlope', 'intermingle',
  'intermit', 'intern', 'internalize', 'interpellate', 'interpenetrate', 'interpolate', 'interpose',
  'interpret', 'interrogate', 'intersect', 'intersperse', 'intertwine', 'intervene', 'interweave',
  'intimate', 'intimidate', 'intone', 'intoxicate', 'intrench', 'intrigue', 'introspect', 'intrude',
  'intuit', 'inundate', 'inure', 'invalidate', 'inveigh', 'inveigle', 'invert', 'investigate',
  'invigilate', 'invigorate', 'invoke', 'involve', 'irk', 'irradiate', 'irrigate', 'irritate',
  'irrupt', 'isolate', 'itemize', 'iterate', 'itinerate',

  // J
  'jabber', 'jade', 'jangle', 'jar', 'jaundice', 'jaunt', 'jeer', 'jeopardize', 'jest', 'jettison',
  'jibe', 'jilt', 'jinx', 'jockey', 'jollify', 'jolt', 'josh', 'jostle', 'jounce', 'joust',
  'jubilate', 'juggle', 'jumble', 'junket', 'justify', 'jut', 'juxtapose',

  // K
  'keel', 'keelhaul', 'keen', 'kibitz', 'kindle', 'knead', 'knell', 'kowtow',

  // L
  'lacerate', 'lacquer', 'lade', 'lallygag', 'lambaste', 'lament', 'laminate', 'lampoon',
  'languish', 'lapidate', 'lapse', 'laud', 'launder', 'lave', 'lavish', 'leach', 'leaven', 'leer',
  'legalize', 'legislate', 'legitimate', 'legitimize', 'lessen', 'levant', 'leverage', 'levitate',
  'levy', 'liaise', 'libel', 'liberalize', 'liberate', 'librate', 'ligate', 'liken', 'lilt',
  'limber', 'limn', 'linger', 'lionize', 'liquefy', 'liquidate', 'litigate', 'loiter', 'loll',
  'loom', 'loot', 'lop', 'lope', 'lounge', 'lour', 'lubricate', 'lucubrate', 'lull', 'lumber',
  'lunge', 'lurch', 'lure', 'lurk', 'luxuriate',

  // M
  'macerate', 'machinate', 'maculate', 'madden', 'magnify', 'maim', 'mainstream', 'maintain',
  'maledict', 'malign', 'malinger', 'maltreat', 'manacle', 'mandate', 'maneuver', 'mangle',
  'manhandle', 'manifest', 'manifold', 'manipulate', 'manumit', 'mar', 'maraud', 'marginalize',
  'maroon', 'marshal', 'martyr', 'marvel', 'masquerade', 'massacre', 'mastermind', 'masticate',
  'materialize', 'matriculate', 'mature', 'maul', 'maunder', 'maximize', 'meander', 'mechanize',
  'meddle', 'mediate', 'medicate', 'meditate', 'meld', 'meliorate', 'mellow', 'memorialize',
  'menace', 'mend', 'mentor', 'merge', 'merit', 'mesh', 'mesmerize', 'metabolize', 'metamorphose',
  'mete', 'mewl', 'miff', 'migrate', 'militarize', 'militate', 'mimic', 'mince', 'mingle',
  'miniaturize', 'minimize', 'mire', 'misapprehend', 'misappropriate', 'miscalculate', 'miscarry',
  'misconceive', 'misconstrue', 'misdirect', 'misgauge', 'misgive', 'misguide', 'misinform',
  'misinterpret', 'misjudge', 'mislead', 'mismanage', 'misplace', 'misquote', 'misrepresent',
  'misstate', 'mistrust', 'mitigate', 'mizzle', 'mobilize', 'mock', 'moderate', 'modernize',
  'modify', 'modulate', 'moil', 'molder', 'mollify', 'mollycoddle', 'molt', 'monetize', 'monger',
  'monitor', 'monopolize', 'mooch', 'moor', 'moot', 'mope', 'moralize', 'mortify', 'mosey',
  'mothball', 'motivate', 'mottle', 'mourn', 'muckrake', 'muddle', 'muffle', 'mulct', 'mull',
  'mummify', 'murmur', 'muse', 'mushroom', 'muss', 'muster', 'mutate', 'mute', 'mutilate', 'mutiny',
  'muzzle', 'mystify', 'mythologize',

  // N
  'nab', 'nag', 'narrate', 'nationalize', 'natter', 'naturalize', 'nauseate', 'navigate',
  'necessitate', 'negate', 'neglect', 'negotiate', 'nestle', 'nettle', 'neuter', 'neutralize',
  'nitpick', 'nix', 'nobble', 'nominate', 'nonplus', 'normalize', 'notate', 'notify', 'nourish',
  'nudge', 'nullify', 'nurture', 'nuzzle',

  // O
  'obfuscate', 'objectify', 'objurgate', 'obligate', 'oblige', 'obliterate', 'obscure', 'obsess',
  'obsolesce', 'obstruct', 'obtrude', 'obturate', 'obviate', 'occasion', 'occlude', 'offend',
  'officiate', 'offset', 'ogle', 'omit', 'ooze', 'opacify', 'opine', 'oppose', 'oppress', 'oppugn',
  'optimize', 'orate', 'orchestrate', 'ordain', 'orient', 'orientate', 'originate', 'ornament',
  'oscillate', 'osculate', 'ossify', 'ostracize', 'oust', 'outbalance', 'outbid', 'outbrave',
  'outclass', 'outdistance', 'outdo', 'outface', 'outflank', 'outfox', 'outgrow', 'outlast',
  'outlaw', 'outline', 'outlive', 'outmaneuver', 'outmarch', 'outmode', 'outnumber', 'outpace',
  'outperform', 'outrage', 'outrank', 'outrival', 'outrun', 'outshine', 'outsmart', 'outsource',
  'outstrip', 'outweigh', 'outwit', 'overawe', 'overbalance', 'overbear', 'overburden', 'overcast',
  'overcome', 'overcompensate', 'overdo', 'overdraw', 'overemphasize', 'overestimate', 'overexert',
  'overextend', 'overflow', 'overgeneralize', 'overhaul', 'overindulge', 'overlap', 'overload',
  'overlook', 'overmaster', 'overpower', 'overrate', 'overreach', 'overreact', 'override',
  'overrule', 'overrun', 'oversee', 'overshadow', 'overshoot', 'oversimplify', 'overstate',
  'overstep', 'overstrain', 'overstretch', 'overtake', 'overtax', 'overthrow', 'overtop',
  'overturn', 'overvalue', 'overween', 'overwhelm', 'oxidize',

  // P
  'pacify', 'palaver', 'pall', 'palliate', 'palpate', 'palpitate', 'palter', 'pamper', 'pander',
  'panhandle', 'pantomime', 'parade', 'parallel', 'paralyze', 'paraphrase', 'parasitize', 'parboil',
  'parcel', 'parch', 'pardon', 'pare', 'parlay', 'parley', 'parody', 'parrot', 'parry', 'parse',
  'partake', 'participate', 'particularize', 'partition', 'patent', 'patronize', 'patter',
  'pauperize', 'pauperize', 'pawn', 'peculate', 'peddle', 'peer', 'peeve', 'pelt', 'penalize',
  'pend', 'penetrate', 'perambulate', 'perceive', 'percolate', 'percuss', 'peregrinate', 'perfect',
  'perforate', 'perfuse', 'peril', 'perish', 'perjure', 'permeate', 'permit', 'permute', 'perorate',
  'perpetrate', 'perpetuate', 'perplex', 'persecute', 'persevere', 'persist', 'personalize',
  'personify', 'persuade', 'pertain', 'perturb', 'peruse', 'pervade', 'pervert', 'pester', 'peter',
  'petition', 'petrify', 'pettifog', 'philosophize', 'phonate', 'phrase', 'piddle', 'pierce',
  'pigeonhole', 'pilfer', 'pillage', 'pillory', 'pinion', 'pinpoint', 'pioneer', 'pique', 'pirate',
  'pirouette', 'pivot', 'placate', 'plagiarize', 'plague', 'plat', 'platitudinize', 'plead',
  'pledge', 'plight', 'plod', 'plumb', 'plume', 'plummet', 'plunder', 'plunge', 'ply', 'poach',
  'poise', 'polarize', 'poleax', 'polemicize', 'polish', 'politicize', 'poll', 'pollinate',
  'pollute', 'pommel', 'ponder', 'pontificate', 'popularize', 'populate', 'pore', 'portend',
  'portion', 'portray', 'pose', 'posit', 'possess', 'postdate', 'postpone', 'postulate', 'posture',
  'potter', 'pounce', 'prance', 'prate', 'prattle', 'preachify', 'precede', 'precipitate',
  'preclude', 'preconceive', 'predate', 'predecease', 'predestine', 'predetermine', 'predicate',
  'predict', 'predispose', 'predominate', 'preempt', 'preen', 'preexist', 'prefabricate', 'preface',
  'prefigure', 'prejudge', 'prejudice', 'prelude', 'premeditate', 'premise', 'preoccupy',
  'preordain', 'preponderate', 'prepossess', 'presage', 'prescribe', 'preserve', 'preside',
  'pressurize', 'presume', 'presuppose', 'pretend', 'pretermit', 'prevail', 'prevaricate',
  'prevent', 'prey', 'primp', 'prioritize', 'prise', 'privatize', 'privilege', 'prize', 'probe',
  'proclaim', 'procrastinate', 'procreate', 'procure', 'prod', 'profane', 'profess', 'proffer',
  'profiteer', 'prognosticate', 'prohibit', 'project', 'prolapse', 'proliferate', 'prolong',
  'promenade', 'promote', 'prompt', 'promulgate', 'pronounce', 'prop', 'propagandize', 'propagate',
  'propel', 'prophesy', 'propitiate', 'proportion', 'propose', 'propound', 'prorate', 'prorogue',
  'proscribe', 'prosecute', 'proselytize', 'prospect', 'prosper', 'prostrate', 'protest',
  'protract', 'protrude', 'protuberate', 'provoke', 'prowl', 'prune', 'pry', 'publicize', 'pucker',
  'pule', 'pullulate', 'pulsate', 'pulverize', 'pummel', 'punctuate', 'puncture', 'purge', 'purify',
  'purl', 'purloin', 'purport', 'pursue', 'purvey', 'pussyfoot', 'putrefy', 'putter', 'puzzle',

  // Q
  'quaff', 'quail', 'quake', 'qualify', 'quantify', 'quarantine', 'quarrel', 'quash', 'quaver',
  'quell', 'quench', 'query', 'quest', 'quibble', 'quicken', 'quieten', 'quip', 'quiver',

  // R
  'rack', 'radiate', 'radicalize', 'rail', 'rally', 'ramble', 'ramify', 'rampage', 'rankle',
  'ransack', 'ransom', 'rant', 'rarefy', 'rasp', 'ratify', 'ration', 'rationalize', 'ravage',
  'rave', 'ravel', 'raven', 'ravish', 'raze', 'reabsorb', 'reactivate', 'readapt', 'readjust',
  'reaffirm', 'realign', 'realize', 'reanimate', 'reap', 'reapportion', 'reappraise', 'reassert',
  'reassess', 'reassure', 'rebate', 'rebel', 'rebound', 'rebuff', 'rebuke', 'rebut', 'recall',
  'recant', 'recapitulate', 'recast', 'recede', 'recidivate', 'reciprocate', 'recite', 'reckon',
  'reclaim', 'recline', 'recoil', 'recollect', 'recompense', 'reconcile', 'reconnoiter',
  'reconstitute', 'reconstruct', 'reconvene', 'recount', 'recoup', 'recover', 'recriminate',
  'recrudesce', 'recruit', 'rectify', 'recuperate', 'recur', 'recuse', 'redact', 'redeem',
  'redeploy', 'redirect', 'redistribute', 'redouble', 'redound', 'redress', 'reduce', 'reduplicate',
  'reek', 'reel', 'reestablish', 'reevaluate', 'refashion', 'refine', 'reflate', 'reflect',
  'refocus', 'reform', 'reformulate', 'refract', 'refrain', 'refurbish', 'refute', 'regain',
  'regale', 'regenerate', 'regiment', 'regorge', 'regress', 'regularize', 'regulate', 'regurgitate',
  'rehabilitate', 'rehash', 'rehearse', 'reify', 'reign', 'reimburse', 'reimpose', 'rein',
  'reincarnate', 'reinforce', 'reinstate', 'reintegrate', 'reinterpret', 'reinvent', 'reinvigorate',
  'reiterate', 'reject', 'rejoice', 'rejuvenate', 'rekindle', 'relapse', 'relegate', 'relent',
  'relieve', 'relinquish', 'relish', 'relocate', 'rely', 'remand', 'remediate', 'remedy',
  'reminisce', 'remit', 'remodel', 'remonstrate', 'remunerate', 'rend', 'render', 'rendezvous',
  'renege', 'renegotiate', 'renew', 'renounce', 'renovate', 'reorganize', 'reorient', 'repatriate',
  'repeal', 'repel', 'repent', 'rephrase', 'repine', 'replenish', 'replicate', 'repose',
  'reprehend', 'repress', 'reprieve', 'reprimand', 'reprise', 'reproach', 'reprobate', 'reprove',
  'repudiate', 'repugn', 'repulse', 'repute', 'requisition', 'requite', 'rescale', 'rescind',
  'resect', 'resemble', 'resent', 'reserve', 'reshape', 'reside', 'resign', 'resile', 'resist',
  'resolve', 'resonate', 'resorb', 'resort', 'resound', 'respire', 'respite', 'restitute',
  'restore', 'restrain', 'restrict', 'restructure', 'resume', 'resurge', 'resurrect', 'resuscitate',
  'retain', 'retaliate', 'retch', 'reticulate', 'retort', 'retrace', 'retract', 'retreat',
  'retrench', 'retrieve', 'retrofit', 'retrogress', 'reunify', 'reunite', 'revalue', 'revamp',
  'reveal', 'revel', 'revenge', 'reverberate', 'revere', 'reverence', 'reverse', 'revert', 'revile',
  'revise', 'revitalize', 'revive', 'revivify', 'revoke', 'revolt', 'revolutionize', 'revolve',
  'rhapsodize', 'ricochet', 'riddle', 'ridicule', 'riffle', 'rifle', 'rift', 'rigidify', 'rile',
  'ripen', 'riposte', 'ritualize', 'rival', 'rive', 'rivet', 'roam', 'roil', 'roister', 'rollick',
  'romanticize', 'romp', 'rook', 'rot', 'rotate', 'rouse', 'roust', 'rout', 'rove', 'rubricate',
  'rue', 'ruffle', 'ruin', 'ruminate', 'rummage', 'rumple', 'rupture', 'rusticate',

  // S
  'sabotage', 'sacralize', 'sacrifice', 'safeguard', 'sag', 'salaam', 'salivate', 'sally', 'salute',
  'salvage', 'salve', 'sanctify', 'sanction', 'sandbag', 'sanitize', 'sap', 'saponify', 'sashay',
  'sass', 'sate', 'satiate', 'satirize', 'satisfy', 'saturate', 'saunter', 'saute', 'savage',
  'savor', 'savvy', 'scald', 'scalp', 'scamper', 'scandalize', 'scant', 'scapegoat', 'scarify',
  'scathe', 'scavenge', 'schematize', 'scheme', 'schmooze', 'scintillate', 'scoff', 'scold',
  'scorch', 'scorn', 'scotch', 'scour', 'scourge', 'scowl', 'scrabble', 'scramble', 'scrawl',
  'scribble', 'scrimp', 'scrounge', 'scruple', 'scrutinize', 'scud', 'scuffle', 'sculpt', 'scupper',
  'scurry', 'scuttle', 'sear', 'secede', 'secern', 'seclude', 'second', 'secrete', 'secularize',
  'secure', 'sedate', 'seduce', 'seep', 'seethe', 'segment', 'segregate', 'seize', 'senesce',
  'sensitize', 'sentimentalize', 'separate', 'sequester', 'sequestrate', 'serenade', 'sermonize',
  'serrate', 'sever', 'shackle', 'sham', 'shamble', 'shanghai', 'sharpen', 'shatter', 'shear',
  'sheathe', 'shepherd', 'shield', 'shillyshally', 'shimmer', 'shirk', 'shiver', 'shortchange',
  'shred', 'shriek', 'shrink', 'shrive', 'shrivel', 'shroud', 'shuck', 'shudder', 'shun', 'shunt',
  'sibilate', 'sideline', 'sidestep', 'sidetrack', 'sidle', 'sift', 'signalize', 'signify',
  'silence', 'silhouette', 'simmer', 'simper', 'simplify', 'simulate', 'singe', 'siphon', 'situate',
  'sizzle', 'skedaddle', 'skeletonize', 'skew', 'skewer', 'skim', 'skimp', 'skirmish', 'skirt',
  'skitter', 'skulk', 'skyrocket', 'slacken', 'slake', 'slander', 'slant', 'slash', 'slather',
  'slaughter', 'slaver', 'slay', 'sleuth', 'slight', 'slink', 'slither', 'slobber', 'slog',
  'slouch', 'slough', 'slumber', 'slump', 'slur', 'smear', 'smelt', 'smirch', 'smirk', 'smite',
  'smolder', 'smother', 'smudge', 'smuggle', 'snaffle', 'snag', 'snare', 'snarl', 'snatch', 'sneer',
  'snicker', 'snipe', 'snitch', 'snivel', 'snooker', 'snoop', 'snub', 'snuff', 'soar', 'sober',
  'socialize', 'soften', 'sojourn', 'solace', 'solder', 'solemnize', 'solicit', 'solidify',
  'soliloquize', 'solubilize', 'soothe', 'soothsay', 'sop', 'sophisticate', 'sough', 'sour',
  'souse', 'sow', 'span', 'spar', 'spare', 'spatter', 'spawn', 'spearhead', 'specialize', 'specify',
  'speckle', 'speculate', 'spellbind', 'spew', 'spite', 'splatter', 'splay', 'splice', 'splinter',
  'splurge', 'splutter', 'spoof', 'sprawl', 'spruce', 'spur', 'spurn', 'spurt', 'sputter',
  'squabble', 'squall', 'squander', 'squash', 'squat', 'squeal', 'squelch', 'squint', 'squirm',
  'stabilize', 'stagger', 'stagnate', 'stain', 'stalemate', 'stalk', 'stall', 'stammer', 'stampede',
  'stanch', 'standardize', 'startle', 'stash', 'stave', 'steady', 'steep', 'steepen', 'stem',
  'stereotype', 'sterilize', 'stet', 'stew', 'stickle', 'stiffen', 'stifle', 'stigmatize', 'still',
  'stimulate', 'stint', 'stipple', 'stipulate', 'stockpile', 'stoke', 'stomach', 'stonewall',
  'stoop', 'straddle', 'strafe', 'straggle', 'strain', 'straiten', 'strand', 'strangle',
  'strangulate', 'stratify', 'stray', 'streamline', 'strengthen', 'strew', 'striate', 'stride',
  'strive', 'stroll', 'structure', 'strut', 'stultify', 'stumble', 'stump', 'stun', 'stunt',
  'stupefy', 'stutter', 'stylize', 'stymie', 'subdivide', 'subdue', 'subject', 'subjoin',
  'subjugate', 'sublimate', 'sublime', 'submerge', 'submerse', 'submit', 'subordinate', 'suborn',
  'subpoena', 'subscribe', 'subserve', 'subside', 'subsidize', 'subsist', 'substantiate',
  'substitute', 'subsume', 'subtend', 'subtilize', 'subvene', 'subvert', 'succeed', 'succor',
  'succumb', 'suffice', 'suffocate', 'suffuse', 'sugarcoat', 'sulk', 'sully', 'summarize',
  'summate', 'summon', 'sunder', 'sup', 'superabound', 'superadd', 'superannuate', 'superimpose',
  'superinduce', 'superintend', 'superpose', 'supersede', 'supervene', 'supervise', 'supplant',
  'supple', 'supplement', 'supplicate', 'suppose', 'suppress', 'surcharge', 'surfeit', 'surge',
  'surmise', 'surmount', 'surpass', 'surrender', 'surveil', 'survey', 'suspend', 'suspire',
  'sustain', 'suture', 'swaddle', 'swagger', 'swamp', 'swat', 'swathe', 'sway', 'swelter', 'swerve',
  'swig', 'swill', 'swindle', 'swinge', 'swirl', 'swoon', 'swoop', 'swot', 'syllabify', 'syllabize',
  'symbolize', 'sympathize', 'synchronize', 'syncopate', 'syndicate', 'synergize', 'synthesize',
  'systematize', 'systemize',

  // T
  'tabulate', 'tackle', 'tailor', 'taint', 'tally', 'tame', 'tamp', 'tamper', 'tangle', 'tantalize',
  'taper', 'tarnish', 'tarry', 'tatter', 'tattle', 'taunt', 'tauten', 'teem', 'teeter', 'telescope',
  'temper', 'tempt', 'tend', 'tender', 'tenderize', 'tense', 'terminate', 'terrify', 'terrorize',
  'tessellate', 'testify', 'tether', 'thaw', 'theorize', 'thieve', 'thrash', 'thresh', 'thrive',
  'throb', 'throng', 'throttle', 'thrum', 'thrust', 'thwack', 'thwart', 'tide', 'tincture', 'tinge',
  'tint', 'tintinnabulate', 'tipple', 'tithe', 'titillate', 'titivate', 'titrate', 'titter',
  'toady', 'toddle', 'toil', 'tolerate', 'toll', 'tone', 'tope', 'topple', 'torment', 'torpedo',
  'torrefy', 'totalize', 'totter', 'toughen', 'tousle', 'tout', 'trace', 'traduce', 'traipse',
  'trammel', 'trample', 'tranquilize', 'transact', 'transcend', 'transcribe', 'transfer',
  'transfigure', 'transfix', 'transform', 'transfuse', 'transgress', 'transition', 'translate',
  'transliterate', 'translocate', 'transmigrate', 'transmit', 'transmogrify', 'transmute',
  'transpire', 'transplant', 'transpose', 'transubstantiate', 'transude', 'traumatize', 'travail',
  'traverse', 'travesty', 'trawl', 'tread', 'treble', 'trek', 'tremble', 'trench', 'trend',
  'trespass', 'triage', 'triangulate', 'trifle', 'trigger', 'trill', 'trim', 'triplicate',
  'trisect', 'triturate', 'triumph', 'trivialize', 'troll', 'tromp', 'trounce', 'truckle', 'trudge',
  'trump', 'trumpet', 'truncate', 'trundle', 'truss', 'tucker', 'tumble', 'tumefy', 'tussle',
  'tutor', 'twaddle', 'tweak', 'twiddle', 'twine', 'twit', 'typify', 'tyrannize',

  // U
  'ulcerate', 'ululate', 'umpire', 'unbalance', 'unbend', 'unbind', 'unbosom', 'unbridle',
  'unburden', 'uncloak', 'uncoil', 'uncover', 'undeceive', 'undercut', 'underestimate', 'undergird',
  'undergo', 'underlie', 'underline', 'undermine', 'underpin', 'underplay', 'underrate',
  'underscore', 'understate', 'undertake', 'undervalue', 'underwrite', 'undo', 'undulate',
  'unearth', 'unfetter', 'unfold', 'unfrock', 'unfurl', 'unhinge', 'unify', 'unionize', 'unite',
  'universalize', 'unleash', 'unlimber', 'unloose', 'unloosen', 'unman', 'unmask', 'unmuzzle',
  'unnerve', 'unravel', 'unruffle', 'unsay', 'unseat', 'unsettle', 'unshackle', 'unsheathe',
  'untangle', 'untether', 'unveil', 'unwind', 'unyoke', 'upbraid', 'upend', 'upgrade', 'upheave',
  'uphold', 'uplift', 'uproot', 'upset', 'upstage', 'upturn', 'urbanize', 'urge', 'usher', 'usurp',
  'utilize', 'utter',

  // V
  'vacate', 'vacillate', 'validate', 'valorize', 'value', 'vamoose', 'vamp', 'vandalize', 'vanish',
  'vanquish', 'vaporize', 'variegate', 'varnish', 'vary', 'vaticinate', 'vault', 'vaunt', 'veer',
  'vegetate', 'veil', 'vend', 'veneer', 'venerate', 'vent', 'ventilate', 'venture', 'verbalize',
  'verge', 'verify', 'vermiculate', 'versify', 'vesicate', 'vest', 'vet', 'veto', 'vex', 'vibrate',
  'victimize', 'victual', 'vie', 'vilify', 'vilipend', 'vindicate', 'violate', 'visualize',
  'vitalize', 'vitiate', 'vitrify', 'vituperate', 'vivify', 'vivisect', 'vocalize', 'vociferate',
  'void', 'volatilize', 'volley', 'vouch', 'vouchsafe', 'vow', 'vulcanize', 'vulgarize',

  // W
  'waddle', 'wade', 'waffle', 'waft', 'wage', 'wager', 'waggle', 'wail', 'waive', 'waken', 'wallop',
  'wallow', 'wamble', 'wander', 'wane', 'wangle', 'wanton', 'warble', 'ward', 'warp', 'warrant',
  'waver', 'wax', 'waylay', 'weaken', 'wean', 'weaponize', 'weary', 'weather', 'weave', 'wed',
  'wedge', 'ween', 'weigh', 'welch', 'weld', 'welsh', 'welter', 'wend', 'wheedle', 'whelm', 'whet',
  'whiffle', 'whimper', 'whine', 'whinny', 'whipsaw', 'whir', 'whisk', 'whitewash', 'whittle',
  'widen', 'wield', 'wile', 'wilt', 'wince', 'winnow', 'withdraw', 'wither', 'withhold',
  'withstand', 'witness', 'wizen', 'wobble', 'woo', 'woolgather', 'worsen', 'worst', 'wrack',
  'wrangle', 'wreak', 'wreathe', 'wrench', 'wrest', 'wrestle', 'wriggle', 'wring', 'writhe',
  'wrongfoot',

  // X, Y, Z
  'yammer', 'yap', 'yaw', 'yawn', 'yearn', 'yelp', 'yield', 'yoke', 'yowl', 'zap',
] as const;

export const GRE_SAT_ADJECTIVE_SET = new Set<string>(GRE_SAT_ADJECTIVES);
export const GRE_SAT_VERB_SET = new Set<string>(GRE_SAT_VERBS);

/**
 * Genuine standalone lexicalized GRE/SAT adjectives ending in `-ed` or `-ing`
 * (or morphologically overlapping a verb) that carry a distinct idiomatic
 * adjectival meaning on GRE/SAT exams and should not be stripped as plain
 * verb participles.
 */
export const GRE_SAT_STANDALONE_ADJECTIVES = new Set<string>([
  'abridged', 'accommodating', 'accomplished', 'affected', 'aggrieved', 'alluring', 'animated',
  'antiquated', 'appalling', 'appealing', 'aspiring', 'attenuated', 'avowed', 'becoming',
  'bedraggled', 'befitting', 'beguiling', 'belated', 'beleaguered', 'bemused', 'benighted',
  'bereft', 'besotted', 'biased', 'blighted', 'bloated', 'bristling', 'brooding', 'budding',
  'bungling', 'burgeoning', 'burnished', 'calcified', 'calculating', 'captivating', 'carping',
  'chagrined', 'checkered', 'circumscribed', 'cloistered', 'cloying', 'collected', 'commanding',
  'compelling', 'composed', 'concerted', 'condescending', 'confined', 'confounded', 'constrained',
  'contorted', 'contrived', 'convincing', 'convoluted', 'cultivated', 'cutting', 'daring', 'dated',
  'debauched', 'debilitated', 'degrading', 'dejected', 'demented', 'depraved', 'deranged',
  'desiccated', 'detached', 'devastating',
  'dignified', 'dilapidated', 'disaffected', 'disarming', 'discerning', 'discomfited',
  'discriminating', 'disgruntled', 'disinterested', 'disjointed', 'disparaging', 'dispirited',
  'dissipated', 'distended', 'distraught', 'diverting', 'doddering', 'domineering', 'doting',
  'edifying', 'elated', 'elevated', 'emaciated', 'enamored', 'endearing', 'enduring', 'enervated',
  'enervating', 'engaging', 'engrossing', 'enlightened', 'enraptured', 'ensuing', 'enterprising',
  'enthralled', 'enticing', 'entrenched', 'estranged', 'exacting', 'exalted', 'exasperating',
  'excoriating', 'exhilarating', 'extenuating', 'fabled', 'faltering', 'famished', 'fawning',
  'feigned', 'fettered', 'flagging', 'flattering', 'fledgling', 'fleeting', 'floundering',
  'flourishing', 'flustered', 'forbearing', 'forbidding', 'foreboding', 'foregoing', 'forlorn',
  'fossilized', 'frazzled', 'frenzied', 'galling', 'garbled', 'gifted', 'gilded', 'glaring',
  'gnarled', 'grasping', 'grating', 'gripping', 'grizzled', 'grudging', 'grueling', 'guarded',
  'hackneyed', 'hallowed', 'halting', 'harrowing', 'haunting', 'hidebound', 'honeyed',
  'humiliating', 'impassioned', 'impending', 'imposing', 'impoverished', 'inbred', 'incensed',
  'incriminating', 'indisposed', 'inebriated', 'inflated', 'ingrained', 'ingratiating', 'insinuating',
  'intriguing', 'introverted', 'inured', 'invigorating', 'isolated', 'jaded', 'jarring', 'jaundiced', 'knowing',
  'learned', 'lingering', 'maddening', 'maladjusted', 'mannered', 'marked', 'meandering', 'measured', 'menacing',
  'middling', 'mincing', 'misguided', 'misleading', 'mitigating', 'mollifying', 'mortified',
  'mottled', 'newfangled', 'nitpicking', 'nonplussed', 'nuanced', 'obliging', 'ossified',
  'outgoing', 'outmoded', 'outspoken', 'outstanding', 'overbearing', 'overriding', 'overweening',
  'overwhelming', 'overwrought', 'painstaking', 'parched', 'patronizing', 'penetrating', 'perplexing', 'perturbed',
  'petrified', 'piddling', 'pied', 'piercing', 'piqued', 'pointed', 'poised', 'polished',
  'preconceived', 'premeditated', 'preoccupied', 'prepossessing', 'pressing', 'prevailing',
  'principled', 'privileged', 'prolonged', 'pronounced', 'protracted', 'prying', 'purported',
  'qualified', 'rarefied', 'ravishing', 'reassuring', 'refined', 'renowned', 'reserved', 'resigned',
  'resounding', 'restrained', 'retiring', 'revered', 'revolting', 'riveting', 'roiling',
  'roistering', 'rousing', 'sated', 'saturated', 'scathing', 'scintillating', 'searing', 'seasoned',
  'secluded', 'seething', 'sequestered', 'serrated', 'shackled', 'shattered', 'sheltered',
  'simpering', 'simulated', 'skewed', 'slanted', 'smitten', 'soaring', 'sophisticated', 'sparing', 'spirited', 'staggering',
  'staid', 'startling', 'steeped', 'stifling', 'stilted', 'stimulating', 'stinting', 'stirring',
  'strained', 'straitened', 'stratified', 'stricken', 'striking', 'studied', 'stultifying',
  'stunning', 'stunted', 'stupefying', 'stylized', 'subdued', 'subjugated', 'superannuated',
  'sustained', 'sweeping', 'sweltering', 'tainted', 'tantalizing', 'tarnished', 'tattered',
  'taxing', 'teeming', 'telling', 'tethered', 'thriving', 'titillating', 'tottering', 'towering',
  'trifling', 'truncated', 'trying', 'unabashed', 'unabridged', 'unadorned', 'unadulterated', 'unalloyed',
  'unassuming', 'unavailing', 'unbecoming', 'unbending', 'unbiased', 'unbidden', 'unblemished',
  'unblinking', 'unblushing', 'unbounded', 'unbridled', 'unceasing', 'unchecked', 'uncommitted',
  'uncompromising', 'unconstrained', 'uncontested', 'undaunted', 'undefiled', 'underhanded',
  'underlying', 'understated', 'undeterred', 'undifferentiated', 'undiminished', 'undisciplined',
  'undiscriminating', 'undisguised', 'undismayed', 'undisputed', 'undivided', 'undulating',
  'undying', 'unedifying', 'unencumbered', 'unequaled', 'unexampled', 'unfailing', 'unfeigned',
  'unfettered', 'unflagging', 'unflinching', 'unforeseen', 'unfounded', 'ungoverned', 'ungrounded',
  'unguarded', 'unhampered', 'unheeding', 'unheralded', 'unhesitating', 'unhindered', 'unhinged',
  'unified', 'unimpeded', 'uninhibited', 'uninspired', 'uninterrupted', 'unleashed', 'unlimited',
  'unmatched', 'unmeasured', 'unmerited', 'unmitigated', 'unmoved', 'unnerving', 'unopposed',
  'unperturbed', 'unplumbed', 'unprecedented', 'unprejudiced', 'unpremeditated', 'unprepossessing',
  'unprincipled', 'unpromising', 'unprovoked', 'unqualified', 'unquestioning', 'unreconciled',
  'unredeemed', 'unrefined', 'unrelenting', 'unrelieved', 'unremitting', 'unrequited', 'unreserved',
  'unrestrained', 'unrivaled', 'unruffled', 'unsanctioned', 'unscathed', 'unsettled', 'unsettling',
  'unshaken', 'unsolicited', 'unsophisticated', 'unsparing', 'unspoken', 'unstained', 'unstinting',
  'unstrained', 'unstudied', 'unsubstantiated', 'unsullied', 'unsung', 'unsupported', 'unsurpassed',
  'unsuspecting', 'unswerving', 'untainted', 'untamed', 'untapped', 'untarnished', 'untethered',
  'untiring', 'untold', 'untrammeled', 'untried', 'untutored', 'unvarnished', 'unvarying',
  'unveiled', 'unverified', 'unversed', 'unwarranted', 'unwavering', 'unwearied', 'unwearying',
  'unwinking', 'unwitting', 'unwonted', 'unyielding', 'uplifting', 'upstanding', 'vacillating',
  'variegated', 'vaulting', 'vaunted', 'veiled', 'versed', 'vexing', 'waning', 'warped',
  'warranted', 'wavering', 'weathered', 'weltering', 'wheedling', 'winning', 'withdrawn',
  'withered', 'withering', 'wizened', 'wonted', 'wrought', 'yearning', 'yielding',
]);

/**
 * Clean, self-contained local definitions for curated GRE & SAT adjectives
 * whose entries are absent from WordNet 3.1 or whose only WordNet gloss uses
 * a disallowed relational/boilerplate prefix ("Of or relating to...").
 */
export const GRE_SAT_FALLBACK_ADJ_DEFS: Record<string, LocalLexiconSense[]> = {
  adversarial: [
    {
      definition: 'Marked by conflict, opposition, or mutually antagonistic interests.',
      examples: ['The negotiations grew increasingly adversarial as the deadline neared.'],
    },
  ],
  aggrieved: [
    {
      definition: 'Feeling resentful or wronged as a result of unfair treatment.',
      examples: ['Several aggrieved shareholders demanded an independent audit.'],
    },
  ],
  agrarian: [
    {
      definition: 'Centered on farming, cultivation of land, or rural agricultural life.',
      examples: ['The region shifted rapidly from an agrarian economy to an industrial hub.'],
    },
  ],
  amoral: [
    {
      definition: 'Lacking any moral sense or unconcerned with questions of right and wrong.',
      examples: ['Critics described the protagonist as coldly amoral rather than overtly malicious.'],
    },
  ],
  apoplectic: [
    {
      definition: 'Overcome with extreme rage or fury; visibly furious.',
      examples: ['The coach turned apoplectic after the disputed call.'],
    },
  ],
  arrant: [
    {
      definition: 'Complete, utter, and unmistakable—typically used to emphasize something bad.',
      examples: ['She dismissed the rumor as arrant nonsense.'],
    },
  ],
  asperous: [
    {
      definition: 'Rough, harsh, or uneven to the touch or ear.',
      examples: ['The dry desert wind carried an asperous grit across the ridge.'],
    },
  ],
  beleaguered: [
    {
      definition: 'Beset with persistent difficulties, pressure, or criticism; surrounded by trouble.',
      examples: ['The beleaguered transit agency struggled to restore full service.'],
    },
  ],
  blighted: [
    {
      definition: 'Spoiled, ruined, or visibly decayed through neglect or misfortune.',
      examples: ['Community gardens transformed the blighted lots into lively public spaces.'],
    },
  ],
  bloated: [
    {
      definition: 'Excessively swollen, inflated, or overgrown beyond efficient size.',
      examples: ['Auditors cut the bloated budget by nearly a third.'],
    },
  ],
  bristling: [
    {
      definition: 'Stiffly upright with tension, defensiveness, or crowded energy.',
      examples: ['The harbor was bristling with masts before the regatta began.'],
    },
  ],
  bureaucratic: [
    {
      definition: 'Overly concerned with rigid administrative rules, hierarchy, and red tape.',
      examples: ['Simple permits were delayed for months by bureaucratic procedures.'],
    },
  ],
  burgeoning: [
    {
      definition: 'Growing, expanding, or flourishing rapidly.',
      examples: ['A burgeoning interest in urban forestry reshaped city planning.'],
    },
  ],
  burlesque: [
    {
      definition: 'Mockingly imitative, absurdly exaggerated, or parodic in style.',
      examples: ['The play offered a burlesque sendup of Victorian melodrama.'],
    },
  ],
  byzantine: [
    {
      definition: 'Excessively complicated, intricate, and often characterized by devious maneuvering.',
      examples: ['The committee struggled to navigate the byzantine approval process.'],
    },
  ],
  calcified: [
    {
      definition: 'Hardened into rigid, unchanging habits or outdated institutional forms.',
      examples: ['Fresh leadership challenged the agency’s calcified routines.'],
    },
  ],
  carping: [
    {
      definition: 'Persistently faultfinding, complaining, or criticizing over petty matters.',
      examples: ['His carping remarks soured an otherwise celebratory dinner.'],
    },
  ],
  catalytic: [
    {
      definition: 'Triggering or accelerating dramatic change, reaction, or progress.',
      examples: ['The landmark speech played a catalytic role in unifying the coalition.'],
    },
  ],
  civic: [
    {
      definition: 'Concerned with citizenship, public duty, or the welfare of a city and its residents.',
      examples: ['Voting and volunteering are cornerstones of active civic engagement.'],
    },
  ],
  compensatory: [
    {
      definition: 'Intended to make up for a loss, injury, or deficiency.',
      examples: ['The court awarded compensatory damages to cover the repair costs.'],
    },
  ],
  complicit: [
    {
      definition: 'Involved with others in an unlawful, unethical, or questionable act.',
      examples: ['Auditors found that senior managers were complicit in concealing the debt.'],
    },
  ],
  compunctious: [
    {
      definition: 'Feeling uneasy guilt, remorse, or pangs of conscience.',
      examples: ['He sent a compunctious letter apologizing for his hasty words.'],
    },
  ],
  conjugal: [
    {
      definition: 'Belonging to marriage or the bond between spouses.',
      examples: ['The novel quietly explores the strains and loyalties of conjugal life.'],
    },
  ],
  connubial: [
    {
      definition: 'Marked by married life or the domestic harmony of wedlock.',
      examples: ['Neighbors admired their decades of quiet connubial devotion.'],
    },
  ],
  conspiratorial: [
    {
      definition: 'Secretive and suggestive of a shared plot or private intrigue.',
      examples: ['She leaned across the table and spoke in a conspiratorial whisper.'],
    },
  ],
  culinary: [
    {
      definition: 'Devoted to cooking, kitchen craft, or the preparation of fine food.',
      examples: ['The seaside town earned a reputation as a vibrant culinary destination.'],
    },
  ],
  cupiditous: [
    {
      definition: 'Driven by intense greed or an eager craving for wealth.',
      examples: ['The fable warns against cupiditous merchants who prize gold above trust.'],
    },
  ],
  declarative: [
    {
      definition: 'Stating a fact, principle, or assertion plainly and decisively.',
      examples: ['She favored short declarative sentences over ornate rhetoric.'],
    },
  ],
  demented: [
    {
      definition: 'Wildly irrational, frenzied, or severely disordered in mind.',
      examples: ['The satire mocked the villain’s demented obsession with control.'],
    },
  ],
  demographic: [
    {
      definition: 'Focused on the statistical makeup and shifting trends of human populations.',
      examples: ['Demographic changes prompted the district to build two new schools.'],
    },
  ],
  demoniac: [
    {
      definition: 'Frenzied, fierce, or driven by seemingly superhuman energy.',
      examples: ['The violinist played the finale with demoniac intensity.'],
    },
  ],
  dialectical: [
    {
      definition: 'Advancing truth through logical debate and the resolution of opposing ideas.',
      examples: ['The seminar used a dialectical method to test each philosophical claim.'],
    },
  ],
  dionysian: [
    {
      definition: 'Wildly spontaneous, sensual, ecstatic, and unrestrained by rigid order.',
      examples: ['The carnival erupted into a dionysian celebration of music and dance.'],
    },
  ],
  distended: [
    {
      definition: 'Swollen or stretched outward by internal pressure.',
      examples: ['Spring runoff left the riverbanks distended and muddy.'],
    },
  ],
  doughty: [
    {
      definition: 'Steadfast, brave, and persistently resolute in the face of hardship.',
      examples: ['A doughty band of volunteers kept the historic lighthouse intact.'],
    },
  ],
  draconian: [
    {
      definition: 'Excessively harsh, severe, or punitive, especially regarding laws or rules.',
      examples: ['Critics argued that the new regulations imposed draconian penalties for minor infractions.'],
    },
  ],
  effable: [
    {
      definition: 'Capable of being put into clear words or expressed adequately.',
      examples: ['The poet searched for effable images to capture fleeting grief.'],
    },
  ],
  elitist: [
    {
      definition: 'Favoring a privileged select group while looking down on the general public.',
      examples: ['Detractors criticized the admissions policy as insular and elitist.'],
    },
  ],
  epistemological: [
    {
      definition: 'Examining the nature, limits, and validity of human knowledge.',
      examples: ['The essay raises deep epistemological questions about eyewitness memory.'],
    },
  ],
  equestrian: [
    {
      definition: 'Centered on horseback riding or skilled horsemanship.',
      examples: ['The bronze equestrian statue dominates the central plaza.'],
    },
  ],
  ergonomic: [
    {
      definition: 'Designed for physical comfort, posture, and efficiency in everyday use.',
      examples: ['An ergonomic desk setup reduced strain during long editing sessions.'],
    },
  ],
  eschatological: [
    {
      definition: 'Concerned with ultimate destiny, final judgment, or the end of the world.',
      examples: ['The novel’s eschatological imagery reflects the anxieties of its era.'],
    },
  ],
  excoriating: [
    {
      definition: 'Bitingly harsh, scathing, and severely censorious.',
      examples: ['The reviewer published an excoriating critique of the rushed biography.'],
    },
  ],
  exponential: [
    {
      definition: 'Increasing or accelerating at an ever faster multiplicative rate.',
      examples: ['Solar adoption experienced exponential growth over the decade.'],
    },
  ],
  factional: [
    {
      definition: 'Divided by competing internal cliques or partisan groups.',
      examples: ['Factional disputes stalled the committee before any vote was called.'],
    },
  ],
  fatalistic: [
    {
      definition: 'Resigned to the belief that all events are predetermined and unavoidable.',
      examples: ['She rejected his fatalistic shrug and drafted a backup plan.'],
    },
  ],
  fathomless: [
    {
      definition: 'Too deep, vast, or mysterious to measure or fully comprehend.',
      examples: ['Stargazers peered into the fathomless darkness above the plateau.'],
    },
  ],
  faustian: [
    {
      definition: 'Sacrificing moral or spiritual principles in exchange for power, knowledge, or material gain.',
      examples: ['The novelist portrayed the merger as a faustian bargain that cost the studio its integrity.'],
    },
  ],
  feline: [
    {
      definition: 'Catlike in sleekness, stealth, or lithe grace.',
      examples: ['The dancer crossed the stage with quiet, feline agility.'],
    },
  ],
  feudal: [
    {
      definition: 'Structured around rigid medieval lordship, vassalage, or archaic hierarchy.',
      examples: ['Reformers dismantled the last remnants of the feudal land system.'],
    },
  ],
  fiduciary: [
    {
      definition: 'Bound by a legal and ethical duty to act faithfully in another’s financial interest.',
      examples: ['Trustees carry a strict fiduciary obligation to safeguard the endowment.'],
    },
  ],
  floundering: [
    {
      definition: 'Struggling clumsily or losing direction amidst confusion and difficulty.',
      examples: ['A sharp pivot rescued the floundering enterprise from insolvency.'],
    },
  ],
  foundational: [
    {
      definition: 'Serving as the essential base, groundwork, or core principle for everything built upon it.',
      examples: ['Clear definitions are foundational to rigorous scientific debate.'],
    },
  ],
  frazzled: [
    {
      definition: 'Worn out, frayed, and exhausted by stress or relentless demands.',
      examples: ['By Friday evening, the entire dispatch team looked thoroughly frazzled.'],
    },
  ],
  fustian: [
    {
      definition: 'Pompous, inflated, and grandiloquent in speech or writing.',
      examples: ['The senator’s fustian oratory masked a lack of concrete proposals.'],
    },
  ],
  galvanic: [
    {
      definition: 'Sudden, electric, and startlingly energizing in effect.',
      examples: ['Her speech had a galvanic effect on the weary volunteers.'],
    },
  ],
  gastronomic: [
    {
      definition: 'Celebratory of fine eating, gourmet cooking, and culinary delight.',
      examples: ['Autumn brings a gastronomic festival featuring regional cheeses and breads.'],
    },
  ],
  geriatric: [
    {
      definition: 'Focused on old age, aging populations, or medical care for older adults.',
      examples: ['The hospital expanded its geriatric clinic to meet rising demand.'],
    },
  ],
  gnomic: [
    {
      definition: 'Short, pithy, and enigmatically aphoristic in expression.',
      examples: ['The mentor offered gnomic remarks that only made sense years later.'],
    },
  ],
  gustatory: [
    {
      definition: 'Centered on the sense of taste or the enjoyment of flavors.',
      examples: ['The tasting menu was a memorable gustatory tour of coastal spices.'],
    },
  ],
  hegemonic: [
    {
      definition: 'Exercising predominant political, cultural, or economic authority over others.',
      examples: ['Historians traced how the empire maintained its hegemonic influence across trade routes.'],
    },
  ],
  helical: [
    {
      definition: 'Curving in a spiral or corkscrew path around a central axis.',
      examples: ['A helical staircase connected the observatory floor to the dome.'],
    },
  ],
  heuristic: [
    {
      definition: 'Enabling discovery or practical problem solving through hands-on trial and intuition.',
      examples: ['Engineers used a simple heuristic model to narrow down the best designs.'],
    },
  ],
  horticultural: [
    {
      definition: 'Devoted to the art and science of cultivating gardens, orchards, and ornamental plants.',
      examples: ['The botanical society hosted its annual horticultural showcase in May.'],
    },
  ],
  hubristic: [
    {
      definition: 'Marked by excessive pride, arrogance, or dangerous overconfidence.',
      examples: ['His hubristic dismissal of the warning signs led directly to the venture’s collapse.'],
    },
  ],
  iconic: [
    {
      definition: 'Widely recognized and revered as a defining emblem of an era, movement, or place.',
      examples: ['The suspension bridge remains an iconic landmark of the bay.'],
    },
  ],
  idiomatic: [
    {
      definition: 'Natural, fluent, and true to the characteristic phrasing of a native speaker.',
      examples: ['Her translation captured the idiomatic warmth of the original letters.'],
    },
  ],
  imperialistic: [
    {
      definition: 'Driven by the expansion of national power and dominion over other territories.',
      examples: ['The treatise condemned imperialistic ambitions across the continent.'],
    },
  ],
  impressionistic: [
    {
      definition: 'Conveying subjective mood, fleeting atmosphere, or broad impressions rather than strict detail.',
      examples: ['His travel journal offers an impressionistic sketch of twilight markets.'],
    },
  ],
  incommunicable: [
    {
      definition: 'Impossible to convey adequately to others in words or signs.',
      examples: ['The memoir wrestles with the incommunicable solitude of polar winters.'],
    },
  ],
  ineffaceable: [
    {
      definition: 'Impossible to erase, blot out, or remove from memory.',
      examples: ['That first orchestral performance left an ineffaceable impression on her.'],
    },
  ],
  interrogative: [
    {
      definition: 'Questioning, inquiring, or structured to ask a question.',
      examples: ['He raised an interrogative eyebrow when the estimate doubled.'],
    },
  ],
  interstitial: [
    {
      definition: 'Occupying narrow spaces, intervals, or gaps between larger elements.',
      examples: ['Moss flourished in the damp interstitial crevices of the stone wall.'],
    },
  ],
  juridical: [
    {
      definition: 'Concerned with law, courts, and the formal administration of justice.',
      examples: ['The scholar examined the juridical foundations of maritime treaties.'],
    },
  ],
  kafkaesque: [
    {
      definition: 'Marked by surreal, nightmarish complexity, senseless bureaucracy, or disorienting absurdity.',
      examples: ['Applicants faced a kafkaesque maze of contradictory forms and closed offices.'],
    },
  ],
  lapidary: [
    {
      definition: 'Chiseled, concise, and polished to jewel-like precision—especially in prose or inscriptions.',
      examples: ['Her lapidary essays pack an entire argument into a few crisp paragraphs.'],
    },
  ],
  larcenous: [
    {
      definition: 'Inclined toward theft, stealing, or dishonest appropriation.',
      examples: ['The comic opera centers on a charmingly larcenous band of smugglers.'],
    },
  ],
  legalistic: [
    {
      definition: 'Excessively rigid in sticking to the letter of rules while ignoring their broader spirit.',
      examples: ['A legalistic reading of the bylaws frustrated the community volunteers.'],
    },
  ],
  leonine: [
    {
      definition: 'Lionlike in fierce majesty, bold bearing, or thick-maned appearance.',
      examples: ['The conductor took the podium with a commanding, leonine presence.'],
    },
  ],
  lexical: [
    {
      definition: 'Focused on words, vocabulary, or dictionary meanings rather than sentence structure.',
      examples: ['The study tracked lexical shifts in newspapers over two centuries.'],
    },
  ],
  libertarian: [
    {
      definition: 'Advocating maximal individual liberty and strictly limited state intervention.',
      examples: ['The commentator brought a strongly libertarian perspective to the policy panel.'],
    },
  ],
  liminal: [
    {
      definition: 'Occupying a threshold or transitional boundary between two states or stages.',
      examples: ['Dawn is a liminal hour when the quiet city begins to stir.'],
    },
  ],
  lingering: [
    {
      definition: 'Lasting longer than expected; slow to fade or depart.',
      examples: ['A lingering scent of cedar remained in the workshop after closing.'],
    },
  ],
  liturgical: [
    {
      definition: 'Following prescribed ceremonial rites and formal public worship.',
      examples: ['The choir rehearsed ancient liturgical chants inside the stone nave.'],
    },
  ],
  logistical: [
    {
      definition: 'Concerned with the detailed planning, transport, and coordination of complex operations.',
      examples: ['Delivering fresh supplies across ten islands posed a major logistical challenge.'],
    },
  ],
  lunar: [
    {
      definition: 'Governed by the moon, its cycles, or its pale, cratered landscape.',
      examples: ['Coastal tides follow the steady pull of the lunar cycle.'],
    },
  ],
  lupine: [
    {
      definition: 'Wolflike in fierce hunger, lean build, or predatory alertness.',
      examples: ['The villain smiled with a sharp, lupine grin.'],
    },
  ],
  machiavellian: [
    {
      definition: 'Cunning, scheming, and unscrupulous in pursuing political or personal advantage.',
      examples: ['Her machiavellian strategy turned former rivals into unwitting allies.'],
    },
  ],
  manic: [
    {
      definition: 'Driven by wild, feverish, or frenetically heightened energy.',
      examples: ['The newsroom buzzed with manic excitement on election night.'],
    },
  ],
  marital: [
    {
      definition: 'Shared within marriage or involving the partnership of spouses.',
      examples: ['Open communication helped resolve their marital disagreements early.'],
    },
  ],
  matrimonial: [
    {
      definition: 'Celebratory of or tied to weddings and the institution of marriage.',
      examples: ['The museum displayed nineteenth-century matrimonial keepsakes and rings.'],
    },
  ],
  messianic: [
    {
      definition: 'Filled with fervent, zealous conviction about delivering a transformative mission.',
      examples: ['The founder spoke about clean transit with almost messianic fervor.'],
    },
  ],
  metropolitan: [
    {
      definition: 'Characteristic of a major cosmopolitan city and its surrounding urban region.',
      examples: ['New rail lines linked outlying towns to the metropolitan core.'],
    },
  ],
  millennial: [
    {
      definition: 'Spanning a thousand years or heralding a transformative new era.',
      examples: ['The monument celebrated a millennial milestone in the city’s charter.'],
    },
  ],
  mitigating: [
    {
      definition: 'Lessening the severity, harshness, or blame of a difficult situation.',
      examples: ['The judge weighed several mitigating factors before issuing the ruling.'],
    },
  ],
  mnemonic: [
    {
      definition: 'Designed to aid memory and recall through patterns, rhymes, or associations.',
      examples: ['Medical students rely on clever mnemonic devices to remember anatomy.'],
    },
  ],
  mollifying: [
    {
      definition: 'Calming, soothing, or softening anger and tension.',
      examples: ['Her calm, mollifying tone helped defuse the heated exchange.'],
    },
  ],
  monetary: [
    {
      definition: 'Measured in currency, money supply, or financial value.',
      examples: ['Central banks adjust monetary policy to stabilize inflation.'],
    },
  ],
  natal: [
    {
      definition: 'Marking the time or place of a person’s birth.',
      examples: ['He returned to his natal village after thirty years abroad.'],
    },
  ],
  nautical: [
    {
      definition: 'Associated with sailors, ships, seafaring, or ocean navigation.',
      examples: ['Brass compasses and nautical charts lined the captain’s study.'],
    },
  ],
  neolithic: [
    {
      definition: 'Belonging to the later Stone Age marked by early farming and polished stone tools.',
      examples: ['Archaeologists uncovered a neolithic settlement beneath the meadow.'],
    },
  ],
  neoteric: [
    {
      definition: 'Recent, modern, or newly minted in style or thought.',
      examples: ['Traditionalists eyed the studio’s neoteric typography with skepticism.'],
    },
  ],
  nepotistic: [
    {
      definition: 'Showing unfair favoritism to relatives or close friends in appointments or privileges.',
      examples: ['Transparent hiring standards helped curb nepotistic practices.'],
    },
  ],
  nihilistic: [
    {
      definition: 'Rejecting all established moral principles and asserting that existence lacks inherent meaning.',
      examples: ['The critic found the bleak ending needlessly nihilistic.'],
    },
  ],
  nitpicking: [
    {
      definition: 'Fussily preoccupied with tiny, trivial flaws or minor details.',
      examples: ['Her review avoided nitpicking and focused on the essay’s core logic.'],
    },
  ],
  normative: [
    {
      definition: 'Establishing, prescribing, or enforcing a standard of proper behavior or value.',
      examples: ['Ethics explores normative claims about how people ought to act.'],
    },
  ],
  nuanced: [
    {
      definition: 'Characterized by subtle shades of meaning, expression, or distinction.',
      examples: ['The historian offered a nuanced portrait of the treaty rather than a simple verdict.'],
    },
  ],
  nuptial: [
    {
      definition: 'Belonging to a wedding ceremony or the union of marriage.',
      examples: ['Lanterns illuminated the courtyard for the evening nuptial banquet.'],
    },
  ],
  olfactory: [
    {
      definition: 'Engaging or governed by the sense of smell.',
      examples: ['Freshly roasted coffee creates an unmistakable olfactory welcome.'],
    },
  ],
  oligarchic: [
    {
      definition: 'Controlled by a small, concentrated circle of powerful or wealthy rulers.',
      examples: ['Reformers challenged the republic’s entrenched oligarchic structure.'],
    },
  ],
  orwellian: [
    {
      definition: 'Characterized by authoritarian surveillance, propaganda, and the distortion of truth for control.',
      examples: ['Journalists warned against the orwellian euphemisms used in the official report.'],
    },
  ],
  ovine: [
    {
      definition: 'Sheeplike in meek compliance, gentleness, or unthinking conformity.',
      examples: ['The editorial lampooned the committee’s ovine obedience to its chair.'],
    },
  ],
  paleolithic: [
    {
      definition: 'Belonging to the earliest Stone Age era of nomadic hunting and chipped stone tools.',
      examples: ['Cave paintings offer a vivid window into paleolithic imagination.'],
    },
  ],
  panglossian: [
    {
      definition: 'Excessively or blindly optimistic even in the face of clear hardship or evidence to the contrary.',
      examples: ['The forecast struck analysts as panglossian given the sharp decline in orders.'],
    },
  ],
  pantheistic: [
    {
      definition: 'Identifying divinity with the entirety of nature and the cosmos.',
      examples: ['The poet’s pantheistic verses find reverence in every stream and pine.'],
    },
  ],
  paradisiacal: [
    {
      definition: 'Idyllically blissful, serene, and reminiscent of paradise.',
      examples: ['Clear lagoons and warm breezes gave the cove a paradisiacal calm.'],
    },
  ],
  parodic: [
    {
      definition: 'Playfully imitating another work or style for comic or satirical effect.',
      examples: ['The troupe’s parodic retelling delighted fans of the classic mystery.'],
    },
  ],
  pecuniary: [
    {
      definition: 'Involving money, financial gain, or monetary penalties.',
      examples: ['She declined the advisory post to avoid any pecuniary conflict of interest.'],
    },
  ],
  pedagogical: [
    {
      definition: 'Centered on teaching methods, instruction, and effective learning.',
      examples: ['The workshop introduced new pedagogical tools for laboratory classes.'],
    },
  ],
  pelagic: [
    {
      definition: 'Inhabiting or spanning the open ocean far from coastal waters.',
      examples: ['Albatrosses spend most of their lives gliding over pelagic expanses.'],
    },
  ],
  petrified: [
    {
      definition: 'Frozen with intense fear or turned rigid as stone.',
      examples: ['He stood petrified at the edge of the swaying suspension bridge.'],
    },
  ],
  piqued: [
    {
      definition: 'Provoked into mild resentment or sharpened into sudden curiosity.',
      examples: ['With her interest piqued, she stayed late to read the full archive.'],
    },
  ],
  piscatorial: [
    {
      definition: 'Devoted to angling, fishing, or the craft of catching fish.',
      examples: ['The lakeside inn displayed vintage rods and piscatorial prints.'],
    },
  ],
  platonic: [
    {
      definition: 'Purely affectionate or spiritual without romantic or physical desire; also ideal in form.',
      examples: ['They maintained a close platonic friendship throughout their decades of collaboration.'],
    },
  ],
  pluralistic: [
    {
      definition: 'Recognizing and valuing the coexistence of diverse cultures, beliefs, and viewpoints.',
      examples: ['A pluralistic society relies on mutual respect across differing traditions.'],
    },
  ],
  plutocratic: [
    {
      definition: 'Governed or dominated by the wealthiest class.',
      examples: ['Critics warned that unchecked lobbying could foster a plutocratic system.'],
    },
  ],
  polemical: [
    {
      definition: 'Strongly critical, disputatious, or aimed at attacking a specific viewpoint in debate.',
      examples: ['The essay shifted from calm analysis to a sharply polemical critique.'],
    },
  ],
  postmodern: [
    {
      definition: 'Playfully skeptical of grand narratives, mixing styles and questioning fixed conventions.',
      examples: ['The building’s postmodern facade blended classical arches with bold steel geometry.'],
    },
  ],
  prescriptive: [
    {
      definition: 'Laying down explicit rules about how something should be done rather than merely describing it.',
      examples: ['Modern dictionaries lean descriptive rather than strictly prescriptive.'],
    },
  ],
  privative: [
    {
      definition: 'Marked by absence, deprivation, or the lack of a usual quality or comfort.',
      examples: ['Years of privative austerity left the rural clinics understaffed.'],
    },
  ],
  procrustean: [
    {
      definition: 'Enforcing rigid conformity ruthlessly, regardless of individual differences or harm.',
      examples: ['A procrustean grading rubric left no room for inventive problem solving.'],
    },
  ],
  promethean: [
    {
      definition: 'Daringly creative, boldly original, or defying convention to bring transformative change.',
      examples: ['Her promethean ambition reshaped how astronomers modeled distant galaxies.'],
    },
  ],
  promissory: [
    {
      definition: 'Conveying or binding someone to a formal promise, especially of future payment.',
      examples: ['Both partners signed a clear promissory note before releasing the funds.'],
    },
  ],
  proscriptive: [
    {
      definition: 'Forbidding, prohibiting, or outlawing specific actions or expressions.',
      examples: ['The charter replaced proscriptive bans with flexible safety guidelines.'],
    },
  ],
  purported: [
    {
      definition: 'Claimed or alleged to be true, often with an undertone of doubt.',
      examples: ['Scholars questioned the authenticity of the purported medieval diary.'],
    },
  ],
  pyrrhic: [
    {
      definition: 'Achieved at such a devastating cost that the victory is tantamount to defeat.',
      examples: ['Winning the prolonged price war proved a pyrrhic victory that drained their reserves.'],
    },
  ],
  rationalistic: [
    {
      definition: 'Relying strictly on logical reason and intellect rather than emotion or tradition.',
      examples: ['Her rationalistic approach cut cleanly through the superstition surrounding the comet.'],
    },
  ],
  regenerative: [
    {
      definition: 'Capable of renewing, restoring, or revitalizing depleted systems or tissues.',
      examples: ['Regenerative farming practices rebuilt topsoil across the valley.'],
    },
  ],
  residual: [
    {
      definition: 'Remaining behind after the main part has been used, removed, or resolved.',
      examples: ['A residual chill lingered in the garden even after the sun climbed high.'],
    },
  ],
  resigned: [
    {
      definition: 'Quietly accepting an unpleasant or inevitable outcome without further protest.',
      examples: ['With a resigned sigh, he folded his umbrella and waited out the squall.'],
    },
  ],
  retaliatory: [
    {
      definition: 'Carried out in direct payback or reprisal for an earlier injury or slight.',
      examples: ['Diplomats worked swiftly to prevent a cycle of retaliatory tariffs.'],
    },
  ],
  revulsive: [
    {
      definition: 'Arousing sudden, intense disgust, recoil, or strong aversion.',
      examples: ['The documentary sparked a revulsive public backlash against illegal dumping.'],
    },
  ],
  roistering: [
    {
      definition: 'Noisily reveling, carousing, or celebrating with boisterous high spirits.',
      examples: ['A roistering crowd spilled out of the tavern after the championship victory.'],
    },
  ],
  saltatory: [
    {
      definition: 'Proceeding by sudden leaps, jumps, or abrupt discontinuous stages rather than gradual steps.',
      examples: ['The paper contrasted gradual erosion with saltatory bursts of evolutionary change.'],
    },
  ],
  salutatory: [
    {
      definition: 'Welcoming, greeting, or delivered as a formal opening address.',
      examples: ['The dean opened commencement with brief salutatory remarks.'],
    },
  ],
  sartorial: [
    {
      definition: 'Concerned with tailoring, fine clothing, or personal style of dress.',
      examples: ['He was admired as much for his sartorial elegance as for his diplomatic tact.'],
    },
  ],
  sated: [
    {
      definition: 'Fully satisfied to the point of having no remaining appetite or desire.',
      examples: ['After the five-course feast, the travelers sat back thoroughly sated.'],
    },
  ],
  savvy: [
    {
      definition: 'Shrewd, well-informed, and practically perceptive in navigating complex situations.',
      examples: ['A savvy negotiator spotted the hidden renewal clause immediately.'],
    },
  ],
  schismatic: [
    {
      definition: 'Prone to causing bitter splits or factional divisions within a unified group.',
      examples: ['A schismatic dispute divided the guild into two rival chapters.'],
    },
  ],
  scholastic: [
    {
      definition: 'Dedicated to formal schooling, academic learning, or intricate traditional disputation.',
      examples: ['Her scholastic rigor earned fellowships at two major universities.'],
    },
  ],
  semantic: [
    {
      definition: 'Focused on how words and symbols carry, shift, and distinguish meaning.',
      examples: ['What sounded like a deep disagreement turned out to be a semantic quibble.'],
    },
  ],
  simian: [
    {
      definition: 'Resembling or characteristic of apes or monkeys in appearance or agility.',
      examples: ['The climber moved across the cliff ledges with effortless simian grace.'],
    },
  ],
  simpering: [
    {
      definition: 'Marked by a coy, overly sweet, or affectedly self-conscious smile or manner.',
      examples: ['She grew impatient with the host’s simpering flattery.'],
    },
  ],
  societal: [
    {
      definition: 'Encompassing society as a whole or its broad collective institutions.',
      examples: ['Widespread literacy drove profound societal change across the century.'],
    },
  ],
  solomonic: [
    {
      definition: 'Displaying extraordinary wisdom, fairness, and discernment in settling difficult disputes.',
      examples: ['The mediator reached a solomonic compromise that satisfied both parties.'],
    },
  ],
  sophomoric: [
    {
      definition: 'Pretentious yet immature, juvenile, or lacking genuine depth and judgment.',
      examples: ['Reviewers dismissed the screenplay’s humor as loud and sophomoric.'],
    },
  ],
  spatial: [
    {
      definition: 'Involving physical space, dimensions, layout, and relative position.',
      examples: ['Architects rely on keen spatial reasoning to balance light and volume.'],
    },
  ],
  steeped: [
    {
      definition: 'Deeply saturated, immersed, or thoroughly imbued with a tradition, quality, or atmosphere.',
      examples: ['The hillside town is steeped in centuries of maritime folklore.'],
    },
  ],
  straitened: [
    {
      definition: 'Marked by severe financial hardship, scarcity, or sharply restricted means.',
      examples: ['Even during straitened times, the library kept its reading rooms open late.'],
    },
  ],
  stultifying: [
    {
      definition: 'Dully repetitive, stifling, and draining of enthusiasm or creative energy.',
      examples: ['He left the stultifying clerical post to train as an illustrator.'],
    },
  ],
  stylistic: [
    {
      definition: 'Distinguished by artistic manner, phrasing, or choices of expression rather than content.',
      examples: ['Two subtle stylistic edits tightened the opening chapter considerably.'],
    },
  ],
  syllogistic: [
    {
      definition: 'Structured around deductive reasoning from two premises to a logical conclusion.',
      examples: ['The debate coach broke down the opponent’s syllogistic flaw on the board.'],
    },
  ],
  sylvan: [
    {
      definition: 'Wooded, leafy, and pleasantly sheltered by forest trees.',
      examples: ['The footpath wound through a quiet sylvan hollow beside the brook.'],
    },
  ],
  syntactic: [
    {
      definition: 'Governed by the grammatical arrangement of words and clauses in sentences.',
      examples: ['Careful syntactic parallelism gave the closing speech its memorable cadence.'],
    },
  ],
  tactical: [
    {
      definition: 'Carefully planned to gain an immediate, practical advantage in a contest or operation.',
      examples: ['The captain made a bold tactical shift in the final quarter.'],
    },
  ],
  tarnished: [
    {
      definition: 'Dulled in luster or damaged in reputation and integrity.',
      examples: ['The scandal left a tarnished legacy that took years to repair.'],
    },
  ],
  technocratic: [
    {
      definition: 'Governed or guided primarily by technical experts and data-driven administration.',
      examples: ['Critics felt the technocratic proposal overlooked local community traditions.'],
    },
  ],
  tectonic: [
    {
      definition: 'Involving massive structural shifts—either in the earth’s crust or in society at large.',
      examples: ['Digital publishing triggered a tectonic transformation in the book trade.'],
    },
  ],
  teleological: [
    {
      definition: 'Explaining phenomena by the purpose, goal, or end they seem to serve.',
      examples: ['Modern biology cautions against teleological assumptions about evolution.'],
    },
  ],
  terpsichorean: [
    {
      definition: 'Gracefully devoted to dancing or the art of choreography.',
      examples: ['Critics praised the ensemble’s exuberant terpsichorean energy.'],
    },
  ],
  tertiary: [
    {
      definition: 'Ranked third in order, priority, or stage of development.',
      examples: ['Once core safety checks passed, the team addressed tertiary cosmetic details.'],
    },
  ],
  theistic: [
    {
      definition: 'Affirming belief in the existence of a deity or divine creator.',
      examples: ['The course compared classical theistic arguments alongside secular ethics.'],
    },
  ],
  thematic: [
    {
      definition: 'Organized around a unifying central subject, motif, or recurring idea.',
      examples: ['The curator arranged the retrospective in clear thematic galleries.'],
    },
  ],
  theocratic: [
    {
      definition: 'Governed by religious authorities who claim divine mandate as the basis of civil law.',
      examples: ['The chronicle traces the transition from a theocratic regime to a secular republic.'],
    },
  ],
  theological: [
    {
      definition: 'Examining religious doctrine, spiritual inquiry, and conceptions of the divine.',
      examples: ['The debate centered on centuries-old theological interpretations of mercy.'],
    },
  ],
  toxic: [
    {
      definition: 'Poisonous, harmful, or deeply corrosive to health or morale.',
      examples: ['Strict filtration prevented toxic runoff from reaching the marsh.'],
    },
  ],
  transformative: [
    {
      definition: 'Causing a deep, lasting, and fundamental change in character, form, or outlook.',
      examples: ['Access to public transit had a transformative impact on the neighborhood.'],
    },
  ],
  transgressive: [
    {
      definition: 'Deliberately crossing established moral, social, or artistic boundaries.',
      examples: ['What seemed transgressive in 1920 now hangs quietly in national museums.'],
    },
  ],
  transitional: [
    {
      definition: 'Marking an intermediate bridge or passage from one stage to another.',
      examples: ['A transitional board oversaw operations until permanent elections were held.'],
    },
  ],
  trepidatious: [
    {
      definition: 'Filled with nervous apprehension, hesitation, or anxious fear about what lies ahead.',
      examples: ['Even seasoned performers felt trepidatious before stepping onto the grand stage.'],
    },
  ],
  troglodytic: [
    {
      definition: 'Cave-dwelling, reclusive, or stubbornly primitive and out of step with modern life.',
      examples: ['The editorial mocked such troglodytic resistance to basic safety reforms.'],
    },
  ],
  unbidden: [
    {
      definition: 'Arising spontaneously without being asked, invited, or summoned.',
      examples: ['An unbidden memory of his childhood summers returned at the smell of pine.'],
    },
  ],
  undulating: [
    {
      definition: 'Moving or curving smoothly in a gentle wavelike rise and fall.',
      examples: ['The road wound across undulating hills carpeted with wild oats.'],
    },
  ],
  ungrounded: [
    {
      definition: 'Lacking solid factual support, firm justification, or practical footing.',
      examples: ['Investigators swiftly dismissed the ungrounded rumors.'],
    },
  ],
  unhinged: [
    {
      definition: 'Wildly unstable, erratic, or mentally unmoored.',
      examples: ['His unhinged outburst alienated even his closest supporters.'],
    },
  ],
  unleashed: [
    {
      definition: 'Released from restraint to act with full, unchecked force.',
      examples: ['The sudden thaw sent unleashed torrents racing down the canyon.'],
    },
  ],
  unsettling: [
    {
      definition: 'Disturbing one’s peace of mind; causing quiet unease or anxiety.',
      examples: ['An unsettling silence fell over the harbor before the squall arrived.'],
    },
  ],
  unsustainable: [
    {
      definition: 'Unable to be maintained over the long term without exhausting resources or failing.',
      examples: ['Economists warned that the rapid pace of groundwater pumping was unsustainable.'],
    },
  ],
  unwinking: [
    {
      definition: 'Steadily fixed, vigilant, and unblinking in gaze or attention.',
      examples: ['The owl watched the meadow with calm, unwinking eyes.'],
    },
  ],
  uplifting: [
    {
      definition: 'Inspiring hope, moral elevation, or renewed spirits.',
      examples: ['The choir’s encore provided an uplifting conclusion to the evening.'],
    },
  ],
  ursine: [
    {
      definition: 'Bearlike in build, lumbering gait, or heavy protective demeanor.',
      examples: ['The sculptor gave the guardian figure broad, ursine shoulders.'],
    },
  ],
  vaunted: [
    {
      definition: 'Widely boasted about, praised, or heralded—often more than results justify.',
      examples: ['The team’s vaunted defense struggled against the rookie’s pace.'],
    },
  ],
  vintage: [
    {
      definition: 'Of recognized classic excellence, enduring quality, or emblematic of an earlier era.',
      examples: ['The concert featured vintage jazz recordings restored from original tape.'],
    },
  ],
  waning: [
    {
      definition: 'Gradually diminishing in size, brilliance, strength, or influence.',
      examples: ['We watched the waning crescent moon fade into the morning sky.'],
    },
  ],
  warranted: [
    {
      definition: 'Well-justified, reasonable, and supported by sound evidence or necessity.',
      examples: ['Given the bridge’s age, the extra inspection was entirely warranted.'],
    },
  ],
  weltering: [
    {
      definition: 'Tossing, churning, or rolling in turbulent confusion or oppressive heat.',
      examples: ['Cargo ships pushed slowly through the weltering gray swells.'],
    },
  ],
  wheedling: [
    {
      definition: 'Using coaxing flattery or persistent cajolery to get one’s way.',
      examples: ['Despite his wheedling tone, the curator refused to lend the manuscript.'],
    },
  ],
  wont: [
    {
      definition: 'Accustomed or habitually inclined to act in a particular way.',
      examples: ['As she was wont to do, the editor checked every citation twice.'],
    },
  ],
  yearning: [
    {
      definition: 'Filled with deep, tender longing or wistful desire.',
      examples: ['The cello melody carried a quiet, yearning warmth through the hall.'],
    },
  ],
};

export const GRE_SAT_FALLBACK_VERB_DEFS: Record<string, LocalLexiconSense[]> = {
  betake: [
    {
      definition: 'To cause oneself to go or resort to a place or course of action.',
      examples: ['When winter storms rolled in, the travelers decided to betake themselves to the inn.'],
    },
  ],
  contextualize: [
    {
      definition: 'To place a fact, statement, or event within its broader surrounding circumstances.',
      examples: ['The preface helps readers contextualize the letters within nineteenth-century politics.'],
    },
  ],
  curate: [
    {
      definition: 'To select, organize, and present items carefully using expert judgment.',
      examples: ['She spent a year helping curate the archive of regional photography.'],
    },
  ],
  depredate: [
    {
      definition: 'To plunder, pillage, or lay waste to by predatory attack or ravaging.',
      examples: ['Locust swarms began to depredate the valley crops before harvest.'],
    },
  ],
  eke: [
    {
      definition: 'To obtain or stretch out a bare sufficiency through steady, painstaking effort.',
      examples: ['The small printshop managed to eke out a living during the downturn.'],
    },
  ],
  finesse: [
    {
      definition: 'To handle a delicate or difficult situation with subtle skill, tact, and artful maneuvering.',
      examples: ['The diplomat knew how to finesse contentious clauses without stalling talks.'],
    },
  ],
  forerun: [
    {
      definition: 'To precede and serve as an early sign or harbinger of something to come.',
      examples: ['Brief tremors often forerun a larger shift along the fault line.'],
    },
  ],
  keelhaul: [
    {
      definition: 'To reprimand, punish, or subject to severe, relentless criticism.',
      examples: ['Columnists were quick to keelhaul the board over its accounting lapses.'],
    },
  ],
  mainstream: [
    {
      definition: 'To bring a niche practice, idea, or group into wide everyday acceptance.',
      examples: ['Affordable batteries helped mainstream electric bicycles across European cities.'],
    },
  ],
  mete: [
    {
      definition: 'To dispense, measure out, or allot justice, punishment, or rewards.',
      examples: ['The tribunal aimed to mete out fair penalties proportionate to each offense.'],
    },
  ],
  parasitize: [
    {
      definition: 'To live on or draw resources from a host organism or system without contributing in return.',
      examples: ['Certain mistletoe species parasitize oak branches for water and minerals.'],
    },
  ],
  sally: [
    {
      definition: 'To rush out briskly or set forth boldly on an excursion, venture, or retort.',
      examples: ['Once the fog lifted, the hikers decided to sally forth along the ridge.'],
    },
  ],
  scapegoat: [
    {
      definition: 'To unfairly single out and blame a person or group for wider problems or mistakes.',
      examples: ['The committee refused to scapegoat junior analysts for an executive oversight.'],
    },
  ],
  scathe: [
    {
      definition: 'To harm, scorch, or assail with fiercely withering criticism.',
      examples: ['The playwright’s sharp satire was designed to scathe complacent officials.'],
    },
  ],
  shortchange: [
    {
      definition: 'To cheat by giving less than is owed, deserved, or promised.',
      examples: ['Cutting maintenance budgets will inevitably shortchange future commuters.'],
    },
  ],
  soothsay: [
    {
      definition: 'To foretell or prophesy future events, often in a dramatic or oracular manner.',
      examples: ['Market pundits love to soothsay long before the quarterly figures arrive.'],
    },
  ],
  synergize: [
    {
      definition: 'To combine distinct efforts or elements so their joint effect exceeds their separate parts.',
      examples: ['The two laboratories partnered to synergize materials science and clean energy research.'],
    },
  ],
  triage: [
    {
      definition: 'To sort and prioritize urgent problems or cases so limited resources go where they matter most.',
      examples: ['During the outage, engineers had to triage hospital power feeds first.'],
    },
  ],
  unfetter: [
    {
      definition: 'To release from chains, restraints, or restrictive limitations; to set free.',
      examples: ['Reforms were designed to unfetter small publishers from outdated licensing hurdles.'],
    },
  ],
  unruffle: [
    {
      definition: 'To smooth out agitation, restore calm, or soothe disturbed composure.',
      examples: ['A warm cup of tea and quiet music helped unruffle her nerves before the recital.'],
    },
  ],
  unshackle: [
    {
      definition: 'To free from literal or figurative chains, restrictions, or oppressive constraints.',
      examples: ['Open standards helped unshackle independent creators from closed distribution networks.'],
    },
  ],
  untether: [
    {
      definition: 'To detach from a tether, anchor, or fixed boundary, allowing free movement.',
      examples: ['Portable recorders allowed ethnomusicologists to untether their work from studios.'],
    },
  ],
  valorize: [
    {
      definition: 'To assign high moral, cultural, or economic worth to something; to praise or elevate.',
      examples: ['The essays caution against narratives that valorize reckless ambition over stewardship.'],
    },
  ],
  wizen: [
    {
      definition: 'To shrivel, wrinkle, or dry up with age, drought, or harsh exposure.',
      examples: ['Autumn frosts quickly wizen the late orchard apples left on the bough.'],
    },
  ],
  wrongfoot: [
    {
      definition: 'To catch off balance, surprise, or maneuver an opponent into an awkward position.',
      examples: ['Her unexpected opening question seemed to wrongfoot the seasoned debater.'],
    },
  ],
};
