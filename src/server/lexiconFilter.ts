import fs from 'fs';
import path from 'path';
import wordlistEnglish from 'wordlist-english';
import wordnetDb from 'wordnet-db';
import { cuss } from 'cuss';
import {
  CLOSED_CLASS_BY_CATEGORY,
  type LocalLexiconSense,
} from '../data/closedClassLexicon';
import {
  GRE_SAT_ADJECTIVE_SET,
  GRE_SAT_VERB_SET,
  GRE_SAT_STANDALONE_ADJECTIVES,
  GRE_SAT_FALLBACK_ADJ_DEFS,
  GRE_SAT_FALLBACK_VERB_DEFS,
} from '../data/greSatVocabulary';

export type LocalLexiconCategory =
  | 'adjectives'
  | 'verbs'
  | 'prepositions'
  | 'conjunctions'
  | 'determiners_articles';

export interface LocalLexiconPosGroup {
  partOfSpeech: string;
  definitions: LocalLexiconSense[];
}

export interface LocalLexiconDefinitionPayload {
  word: string;
  entries: LocalLexiconPosGroup[];
  excludedNounSenses: boolean;
  excludedOffensiveSenses: boolean;
  license: string;
}

/**
 * Self-contained, zero-API, commercial-friendly (MIT-licensed) English Lexicon engine.
 *
 * All word lists and definitions are loaded 100% locally at startup with zero external API calls:
 *  - WordNet 3.1 via `wordnet-db` (MIT License) for Adjective & Verb base words, definitions, examples,
 *    and SemCor corpus usage frequency (`index.sense`)
 *  - Curated GRE & SAT non-noun vocabulary (`greSatVocabulary.ts`) for comprehensive exam coverage
 *  - Curated closed-class dictionary (`closedClassLexicon.ts`) for Prepositions, Conjunctions, Determiners & Articles
 *  - SCOWL via `wordlist-english` (MIT License, US English tiers 10–70) calibrated to GRE & SAT usage frequency
 *  - `cuss` (MIT License) for profanity, vulgarity, and slur filtering
 */

const SCOWL_TIERS = [
  'english/10',
  'english/20',
  'english/35',
  'english/40',
  'english/50',
  'english/55',
  'english/60',
  'english/70',
  'english/american/10',
  'english/american/20',
  'english/american/35',
  'english/american/40',
  'english/american/50',
  'english/american/55',
  'english/american/60',
  'english/american/70',
] as const;

const SCOWL_BRITISH_ONLY_TIERS = [
  'english/british/10',
  'english/british/20',
  'english/british/35',
  'english/british/40',
  'english/british/50',
  'english/british/55',
  'english/british/60',
  'english/british/70',
] as const;

const COMMON_ENGLISH_WORDS: Set<string> = (() => {
  const set = new Set<string>();
  const data = wordlistEnglish as Record<string, string[]>;
  for (const tier of SCOWL_TIERS) {
    const words = data[tier];
    if (Array.isArray(words)) {
      for (const word of words) {
        if (typeof word === 'string' && /^[a-z]+$/i.test(word)) {
          set.add(word.toLowerCase());
        }
      }
    }
  }
  for (const core of ['a', 'an', 'the', 'onto', 'into', 'upon', 'amid', 'among', 'toward', 'while']) {
    set.add(core);
  }
  return set;
})();

const BRITISH_ONLY_SPELLINGS: Set<string> = (() => {
  const set = new Set<string>();
  const data = wordlistEnglish as Record<string, string[]>;
  for (const tier of SCOWL_BRITISH_ONLY_TIERS) {
    const words = data[tier];
    if (Array.isArray(words)) {
      for (const word of words) {
        if (typeof word === 'string' && /^[a-z]+$/i.test(word)) {
          const lower = word.toLowerCase();
          if (!COMMON_ENGLISH_WORDS.has(lower)) {
            set.add(lower);
          }
        }
      }
    }
  }
  return set;
})();

const BENIGN_CUSS_R1_ALLOWLIST = new Set([
  'abuse',
  'crack',
  'gable',
  'gross',
  'interracial',
  'nook',
  'oral',
  'peck',
  'pixie',
  'protestant',
  'radical',
  'radicals',
  'septic',
  'slaughter',
  'smack',
  'snatch',
  'spade',
  'spades',
  'swallow',
  'tinkle',
  'trap',
  'whit',
]);

const BLOCKED_OFFENSIVE_WORDS: Set<string> = (() => {
  const blocked = new Set<string>();
  for (const [term, rating] of Object.entries(cuss)) {
    const lower = term.toLowerCase();
    if (rating >= 2) {
      blocked.add(lower);
    } else if (rating === 1 && !BENIGN_CUSS_R1_ALLOWLIST.has(lower)) {
      blocked.add(lower);
    }
  }
  return blocked;
})();

const BLOCKED_OFFENSIVE_STEMS = [
  'fuck',
  'shit',
  'cunt',
  'bitch',
  'bastard',
  'nigg',
  'faggot',
  'whore',
  'slut',
  'asshole',
  'arsehole',
  'bullshit',
  'motherfuck',
  'twat',
  'wank',
  'douche',
  'retard',
  'cocksuck',
  'piss',
  'shag',
  'crap',
  'prick',
  'porn',
  'slutty',
  'horny',
  'scumbag',
  'goddam',
  'bedamn',
];

const SINGLE_LETTER_ALLOWED_BY_CATEGORY: Record<string, Set<string>> = {
  determiners_articles: new Set(['a']),
  articles: new Set(['a']),
  determiners: new Set(['a']),
};

// Number words (cardinals, ordinals, multiplicatives, and hyphenated number compounds like fifty-one)
const NUMBER_TOKENS = new Set([
  'zero',
  'zeroth',
  'naught',
  'nought',
  'nil',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
  'twenty',
  'thirty',
  'forty',
  'fifty',
  'sixty',
  'seventy',
  'eighty',
  'ninety',
  'hundred',
  'thousand',
  'million',
  'billion',
  'trillion',
  'quadrillion',
  'quintillion',
  'zillion',
  'umpteen',
  'first',
  'second',
  'third',
  'fourth',
  'fifth',
  'sixth',
  'seventh',
  'eighth',
  'ninth',
  'tenth',
  'eleventh',
  'twelfth',
  'thirteenth',
  'fourteenth',
  'fifteenth',
  'sixteenth',
  'seventeenth',
  'eighteenth',
  'nineteenth',
  'twentieth',
  'thirtieth',
  'fortieth',
  'fiftieth',
  'sixtieth',
  'seventieth',
  'eightieth',
  'ninetieth',
  'hundredth',
  'thousandth',
  'millionth',
  'billionth',
  'trillionth',
  'nth',
  'umpteenth',
  'zillionth',
  'dozen',
  'dozens',
  'twofold',
  'threefold',
  'fourfold',
  'fivefold',
  'sixfold',
  'sevenfold',
  'eightfold',
  'ninefold',
  'tenfold',
  'hundredfold',
  'thousandfold',
]);

export function isNumberLexiconWord(word: string, category: string): boolean {
  const lower = word.toLowerCase().trim();
  if (!lower) return false;
  if (NUMBER_TOKENS.has(lower)) {
    // Keep 'second' as a genuine verb ("to second a proposal"), exclude as a number adjective
    if (lower === 'second' && category === 'verbs') return false;
    return true;
  }
  const tokens = lower.split(/[\s-]+/).filter(Boolean);
  if (tokens.length > 1 && tokens.some((t) => NUMBER_TOKENS.has(t))) {
    return true;
  }
  return false;
}

const ALTERNATE_SPELLING_EXCLUSIONS = new Set([
  'whilst',
  'amongst',
  'amidst',
  'towards',
  'forwards',
  'backwards',
  'afterwards',
  'upwards',
  'downwards',
  'inwards',
  'outwards',
  'betwixt',
  'unto',
  'grey',
  'greyish',
  'colour',
  'colourful',
  'colourless',
  'centre',
  'centred',
  'recognise',
  'organise',
  'analyse',
  'paralyse',
  'catalyse',
  'practise',
  'defence',
  'offence',
  'licence',
  'favour',
  'favourable',
  'honour',
  'honourable',
  'humour',
  'humourless',
  'labour',
  'neighbour',
  'neighbouring',
  'marvellous',
  'skilful',
  'wilful',
  'woollen',
  'jewellery',
  'travelling',
  'cancelled',
  'labelled',
  'modelled',
  'cheque',
  'programme',
  'catalogue',
  'dialogues',
  'unsaleable',
  'dis',
  'doze',
  'altho',
  'thru',
  'tho',
  'til',
  'sceptical',
  'instal',
  'imbed',
  'despatch',
  'inclose',
  'reenforce',
  'indorse',
  'intrust',
  'dextrous',
  'esthetic',
  'incertain',
  'silvan',
  'polemic',
]);

// Known alternative spellings in WordNet mapped to their preferred canonical headword
const CANONICAL_ADJ_REPLACEMENTS: Record<string, string> = {
  unsaleable: 'unsalable',
};

const STANDALONE_NON_INFLECTED_WORDS = new Set([
  'wicked',
  'sacred',
  'rugged',
  'naked',
  'talented',
  'clever',
  'honest',
  'modest',
  'earnest',
  'ragged',
  'crooked',
  'wretched',
  'beloved',
  'dogged',
  'jagged',
  'after',
  'inner',
  'outer',
  'upper',
  'left',
  'hinder',
  'during',
  'feed',
  'seed',
  'weed',
  'summons',
  'red',
  'liver',
  'sterling',
  'cunning',
  'darling',
  'eager',
  'bitter',
  'proper',
  'sober',
  'tender',
  'slender',
  'somber',
  'silver',
  'amber',
  'sheer',
  'utter',
  'former',
  'other',
  'either',
  'neither',
  'manifest',
]);

const IRREGULAR_VERB_INFLECTIONS = new Set([
  'was', 'were', 'been',
  'bore', 'born', 'borne',
  'beaten', 'became', 'began', 'begun', 'begotten',
  'bent', 'bade', 'bidden', 'bit', 'bitten', 'bled', 'blew', 'blown',
  'broke', 'broken', 'bred', 'brought', 'built', 'burnt', 'bought',
  'caught', 'chose', 'chosen', 'clad', 'cleft', 'cloven', 'clung', 'came', 'crept',
  'dealt', 'dug', 'did', 'done', 'drew', 'drawn', 'dreamt', 'drank', 'drunk', 'drunken', 'drove', 'driven',
  'ate', 'eaten',
  'fell', 'fallen', 'fed', 'felt', 'fought', 'found', 'fled', 'flung', 'flew', 'flown',
  'forbade', 'forbidden', 'forbore', 'forborne', 'forgot', 'forgotten', 'forgave', 'forgiven', 'forsook', 'forsaken', 'froze', 'frozen',
  'gilt', 'girt', 'got', 'gotten', 'gave', 'given', 'went', 'gone', 'graven', 'grew', 'grown', 'ground',
  'hung', 'had', 'heard', 'hewn', 'hid', 'hidden', 'held',
  'kept', 'knelt', 'knew', 'known',
  'laden', 'laid', 'led', 'leant', 'leapt', 'learnt', 'lent', 'lain', 'lit', 'lost',
  'made', 'meant', 'met', 'molten', 'mown',
  'paid', 'pent', 'proven',
  'ran', 'reft', 'rent', 'ridden', 'risen', 'riven', 'rode', 'rose', 'rung', 'rang',
  'said', 'saw', 'seen', 'sought', 'sold', 'sent', 'sewn', 'shaken', 'shod', 'shone', 'shook', 'shorn', 'shot', 'shown',
  'shrank', 'shrunk', 'shrunken', 'sang', 'sung', 'sank', 'sunk', 'sunken', 'sat', 'slew', 'slain', 'slept', 'slid', 'slidden',
  'slung', 'slunk', 'smelt', 'smote', 'smitten', 'sown', 'spoke', 'spoken', 'sped', 'spelt', 'spent', 'spilt', 'spun', 'spat',
  'spoilt', 'sprang', 'sprung', 'stood', 'stole', 'stolen', 'strewn', 'stricken', 'stridden', 'striven', 'strode', 'strove',
  'struck', 'strung', 'stuck', 'stung', 'stank', 'stunk', 'swore', 'sworn', 'swept', 'swollen', 'swam', 'swum', 'swung',
  'took', 'taken', 'taught', 'tore', 'torn', 'told', 'thought', 'threw', 'thrown', 'trod', 'trodden',
  'understood',
  'woke', 'woken', 'wore', 'worn', 'wove', 'woven', 'wept', 'won', 'wound', 'wrung', 'wrote', 'written', 'wrought',
  'outgrown', 'overbuilt', 'overcome', 'overdone', 'overdrawn', 'overgrown', 'overheard', 'overlaid', 'overpaid',
  'overridden', 'overrun', 'overseen', 'overslept', 'oversold', 'overspent', 'overtaken', 'overthrown',
  'rebuilt', 'redone', 'remade', 'repaid', 'retaken', 'retold', 'rewritten', 'rewound',
  'undone', 'underdone', 'undergone', 'underlaid', 'underpaid', 'undersold', 'understood', 'undertaken', 'underwritten',
  'upheld', 'withdrawn', 'withheld', 'withstood', 'mislaid', 'misled', 'misread', 'misspoken', 'misspent', 'mistaken', 'misunderstood',
  'foregone', 'foreknown', 'foreseen', 'foretold', 'forgiven', 'outdone', 'outspoken', 'outworn',
]);

const IRREGULAR_ADJ_INFLECTIONS = new Set([
  'better',
  'best',
  'worse',
  'worst',
  'further',
  'furthest',
  'farther',
  'farthest',
  'elder',
  'eldest',
  'lesser',
  'least',
  'more',
  'most',
  'latter',
  'latest',
  'innermost',
  'outermost',
  'uppermost',
  'utmost',
  'uttermost',
  'foremost',
  'hindmost',
  'nethermost',
  'nighest',
  'nigher',
]);

const PAST_PARTICIPLE_ONLY_ADJS = new Set([
  'deadlocked',
  'elasticized',
  'encysted',
  'henpecked',
  'knackered',
]);

function safeWordNetPath(filename: string): string {
  const baseDir = path.resolve(wordnetDb.path);
  const fullPath = path.resolve(baseDir, filename);
  if (!fullPath.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid WordNet index path');
  }
  return fullPath;
}

function loadWordNetIndexSet(filename: 'index.verb' | 'index.adj'): Set<string> {
  const fullPath = safeWordNetPath(filename);
  const rawContent = fs.readFileSync(fullPath, 'utf8');
  const set = new Set<string>();
  for (const line of rawContent.split('\n')) {
    if (!line || line.startsWith(' ')) continue;
    const spaceIdx = line.indexOf(' ');
    if (spaceIdx <= 0) continue;
    const lemma = line.slice(0, spaceIdx).replace(/_/g, ' ').trim().toLowerCase();
    if (lemma && /^[a-z]+$/.test(lemma)) {
      set.add(lemma);
    }
  }
  return set;
}

/**
 * Loads SemCor corpus usage frequency counts (`tag_cnt`) from WordNet 3.1 `index.sense`
 * for adjectives (ss_type 3/5) and verbs (ss_type 2). Used alongside SCOWL tiers 10–70
 * to admit clean English words matching GRE/SAT attested usage frequency.
 */
function loadWordNetCorpusFrequencySets(): {
  attestedAdj: Set<string>;
  attestedVerb: Set<string>;
} {
  const attestedAdj = new Set<string>();
  const attestedVerb = new Set<string>();
  const fullPath = safeWordNetPath('index.sense');
  if (!fs.existsSync(fullPath)) {
    return { attestedAdj, attestedVerb };
  }

  const rawContent = fs.readFileSync(fullPath, 'utf8');
  for (const line of rawContent.split('\n')) {
    if (!line) continue;
    const parts = line.split(' ');
    if (parts.length < 4) continue;
    const tagCnt = Number.parseInt(parts[3], 10);
    if (!Number.isFinite(tagCnt) || tagCnt < 1) continue;

    const senseKey = parts[0];
    const pctIdx = senseKey.indexOf('%');
    if (pctIdx <= 0) continue;
    const lemma = senseKey.slice(0, pctIdx).toLowerCase();
    if (!/^[a-z]+$/.test(lemma)) continue;

    const ssType = senseKey[pctIdx + 1];
    if (ssType === '3' || ssType === '5') {
      attestedAdj.add(lemma);
    } else if (ssType === '2') {
      attestedVerb.add(lemma);
    }
  }

  return { attestedAdj, attestedVerb };
}

function loadOptionalWordNetExcForms(filename: 'verb.exc' | 'adj.exc'): Set<string> {
  const fullPath = safeWordNetPath(filename);
  const set = new Set<string>();
  if (!fs.existsSync(fullPath)) return set;

  const rawContent = fs.readFileSync(fullPath, 'utf8');
  for (const line of rawContent.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const parts = trimmed.split(/\s+/);
    if (parts.length >= 2 && parts[0] !== parts[1]) {
      set.add(parts[0].toLowerCase());
    }
  }
  return set;
}

function loadWordNetParticipleAdjs(): Set<string> {
  const fullPath = safeWordNetPath('data.adj');
  const rawContent = fs.readFileSync(fullPath, 'utf8');
  const set = new Set<string>();
  for (const line of rawContent.split('\n')) {
    if (!line || line.startsWith(' ')) continue;
    const [meta] = line.split(' | ');
    const parts = meta.split(' ');
    const wCnt = Number.parseInt(parts[3], 16);
    if (!Number.isFinite(wCnt) || wCnt <= 0) continue;
    const words: string[] = [];
    for (let i = 0; i < wCnt; i++) {
      const rawWord = parts[4 + i * 2] || '';
      words.push(rawWord.replace(/\([^)]*\)$/, '').replace(/_/g, ' ').toLowerCase());
    }
    const pIdx = 4 + wCnt * 2;
    const pCnt = Number.parseInt(parts[pIdx], 10);
    if (!Number.isFinite(pCnt) || pCnt <= 0) continue;
    for (let j = 0; j < pCnt; j++) {
      const sym = parts[pIdx + 1 + j * 4];
      const st = parts[pIdx + 4 + j * 4] || '';
      if (sym === '<') {
        const srcNum = Number.parseInt(st.slice(0, 2), 16);
        if (srcNum > 0 && words[srcNum - 1]) {
          set.add(words[srcNum - 1]);
        } else if (srcNum === 0) {
          for (const w of words) set.add(w);
        }
      }
    }
  }
  return set;
}

const WORDNET_BASE_VERBS = loadWordNetIndexSet('index.verb');
const WORDNET_BASE_ADJECTIVES = loadWordNetIndexSet('index.adj');
const WORDNET_PARTICIPLE_ADJS = loadWordNetParticipleAdjs();
const WORDNET_VERB_EXC_FORMS = loadOptionalWordNetExcForms('verb.exc');
const WORDNET_ADJ_EXC_FORMS = loadOptionalWordNetExcForms('adj.exc');
const {
  attestedAdj: WORDNET_SEMCOR_ATTESTED_ADJS,
  attestedVerb: WORDNET_SEMCOR_ATTESTED_VERBS,
} = loadWordNetCorpusFrequencySets();

function hasMatchingBaseVerbForPast(word: string): boolean {
  if (!word.endsWith('ed') || word.length < 4) return false;
  const candidates: string[] = [word.slice(0, -2), word.slice(0, -1)];
  if (word.endsWith('ied') && word.length >= 5) {
    candidates.push(word.slice(0, -3) + 'y');
  }
  if (/([b-df-hj-np-tv-z])\1ed$/.test(word) && word.length >= 5) {
    candidates.push(word.slice(0, -3));
  }
  if (word.endsWith('cked') && word.length >= 6) {
    candidates.push(word.slice(0, -3));
  }
  return candidates.some((base) => base.length >= 2 && WORDNET_BASE_VERBS.has(base));
}

function hasMatchingBaseVerbForPresentParticiple(word: string): boolean {
  if (!word.endsWith('ing') || word.length < 5) return false;
  const candidates: string[] = [word.slice(0, -3), word.slice(0, -3) + 'e'];
  if (/([b-df-hj-np-tv-z])\1ing$/.test(word) && word.length >= 6) {
    candidates.push(word.slice(0, -4));
  }
  if (word.endsWith('ying') && word.length >= 5) {
    candidates.push(word.slice(0, -4) + 'ie');
  }
  if (word.endsWith('cking') && word.length >= 7) {
    candidates.push(word.slice(0, -4));
  }
  return candidates.some((base) => base.length >= 2 && WORDNET_BASE_VERBS.has(base));
}

function hasMatchingBaseVerbForThirdPerson(word: string): boolean {
  if (
    !word.endsWith('s') ||
    word.length < 4 ||
    word.endsWith('ss') ||
    word.endsWith('us') ||
    word.endsWith('is') ||
    word.endsWith('ous') ||
    word.endsWith('as')
  ) {
    return false;
  }
  const candidates: string[] = [word.slice(0, -1)];
  if (word.endsWith('es') && word.length >= 5) {
    candidates.push(word.slice(0, -2));
  }
  if (word.endsWith('ies') && word.length >= 5) {
    candidates.push(word.slice(0, -3) + 'y');
  }
  return candidates.some((base) => base.length >= 3 && WORDNET_BASE_VERBS.has(base));
}

function hasMatchingBaseAdjectiveForComparativeOrSuperlative(word: string): boolean {
  if (word.length >= 4 && word.endsWith('er')) {
    const candidates: string[] = [word.slice(0, -2), word.slice(0, -1)];
    if (word.endsWith('ier') && word.length >= 5) {
      candidates.push(word.slice(0, -3) + 'y');
    }
    if (/([b-df-hj-np-tv-z])\1er$/.test(word) && word.length >= 5) {
      candidates.push(word.slice(0, -3));
    }
    if (candidates.some((base) => base.length >= 2 && WORDNET_BASE_ADJECTIVES.has(base))) {
      return true;
    }
  }

  if (word.length >= 5 && word.endsWith('est')) {
    const candidates: string[] = [word.slice(0, -3), word.slice(0, -2)];
    if (word.endsWith('iest') && word.length >= 6) {
      candidates.push(word.slice(0, -4) + 'y');
    }
    if (/([b-df-hj-np-tv-z])\1est$/.test(word) && word.length >= 6) {
      candidates.push(word.slice(0, -4));
    }
    if (candidates.some((base) => base.length >= 2 && WORDNET_BASE_ADJECTIVES.has(base))) {
      return true;
    }
  }

  return false;
}

export function isInflectedOrVariantWord(word: string, category: string): boolean {
  const lower = word.trim().toLowerCase();
  if (!lower) return false;

  if (ALTERNATE_SPELLING_EXCLUSIONS.has(lower) || BRITISH_ONLY_SPELLINGS.has(lower)) {
    return true;
  }

  if (STANDALONE_NON_INFLECTED_WORDS.has(lower)) {
    return false;
  }

  if (category === 'adjectives' && GRE_SAT_STANDALONE_ADJECTIVES.has(lower)) {
    return false;
  }

  if (category === 'verbs') {
    return WORDNET_VERB_EXC_FORMS.has(lower);
  }

  if (lower.includes(' ')) {
    const parts = lower.split(/\s+/);
    return parts.some((part) => ALTERNATE_SPELLING_EXCLUSIONS.has(part));
  }

  if (IRREGULAR_VERB_INFLECTIONS.has(lower) || WORDNET_VERB_EXC_FORMS.has(lower)) {
    return true;
  }

  if (WORDNET_PARTICIPLE_ADJS.has(lower)) {
    return true;
  }

  if (hasMatchingBaseVerbForPast(lower)) {
    return true;
  }

  if (hasMatchingBaseVerbForPresentParticiple(lower)) {
    return true;
  }

  if (hasMatchingBaseVerbForThirdPerson(lower)) {
    return true;
  }

  if (category === 'adjectives') {
    if (IRREGULAR_ADJ_INFLECTIONS.has(lower) || WORDNET_ADJ_EXC_FORMS.has(lower)) {
      return true;
    }
    if (hasMatchingBaseAdjectiveForComparativeOrSuperlative(lower)) {
      return true;
    }
  }

  return false;
}

export function isOffensiveLexiconWord(word: string): boolean {
  const normalized = word.trim().toLowerCase();
  if (!normalized) return false;

  if (BLOCKED_OFFENSIVE_WORDS.has(normalized)) {
    return true;
  }

  const tokens = normalized.split(/[\s-]+/).filter(Boolean);
  for (const token of tokens) {
    if (BLOCKED_OFFENSIVE_WORDS.has(token)) {
      return true;
    }
    for (const stem of BLOCKED_OFFENSIVE_STEMS) {
      if (token.includes(stem)) {
        return true;
      }
    }
  }

  return false;
}

export function isCleanCommonLexiconWord(title: string, category: string): boolean {
  if (typeof title !== 'string') return false;
  const trimmed = title.trim();
  if (!trimmed || trimmed.length > 48) return false;

  // Strictly disallow any word containing a dash or hyphen anywhere in the Lexicon
  if (/[-–—]/.test(trimmed)) return false;

  const isClosedClass =
    category === 'prepositions' ||
    category === 'conjunctions' ||
    category === 'determiners_articles' ||
    category === 'determiners' ||
    category === 'articles';

  if (isClosedClass) {
    if (!/^[A-Za-z]+(?: [A-Za-z]+){0,2}$/.test(trimmed)) {
      return false;
    }
  } else {
    if (!/^[A-Za-z]+$/.test(trimmed)) {
      return false;
    }
  }

  const tokens = trimmed.split(/ +/);

  if (tokens.length === 1 && tokens[0].length === 1) {
    const allowedSingles = SINGLE_LETTER_ALLOWED_BY_CATEGORY[category];
    if (!allowedSingles || !allowedSingles.has(tokens[0].toLowerCase())) {
      return false;
    }
  }

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.length >= 2 && token === token.toUpperCase()) {
      return false;
    }
    if (/[a-z][A-Z]/.test(token)) {
      return false;
    }
    if (tokens.length > 1 && token.length === 1) {
      if (!isClosedClass || token.toLowerCase() !== 'a' || i !== 0) {
        return false;
      }
    }
  }

  if (isNumberLexiconWord(trimmed, category)) {
    return false;
  }

  if (isOffensiveLexiconWord(trimmed)) {
    return false;
  }

  const lower = trimmed.toLowerCase();
  const isCuratedGreSatWord =
    (category === 'adjectives' && GRE_SAT_ADJECTIVE_SET.has(lower)) ||
    (category === 'verbs' && GRE_SAT_VERB_SET.has(lower));
  const isSemCorFrequencyMatched =
    !BRITISH_ONLY_SPELLINGS.has(lower) &&
    ((category === 'adjectives' && WORDNET_SEMCOR_ATTESTED_ADJS.has(lower)) ||
      (category === 'verbs' && WORDNET_SEMCOR_ATTESTED_VERBS.has(lower)));

  if (!isCuratedGreSatWord && !isSemCorFrequencyMatched) {
    for (const token of tokens) {
      if (!COMMON_ENGLISH_WORDS.has(token.toLowerCase())) {
        return false;
      }
    }
  }

  if (isInflectedOrVariantWord(trimmed, category)) {
    return false;
  }

  return true;
}

const OFFENSIVE_USAGE_LABEL_REGEX =
  /\([^)]*\b(?:vulgar|offensive|derogatory|ethnic slur|racial slur|pejorative|profane|obscene|taboo|expletive|coarse slang)\b[^)]*\)|\b(?:ethnic slur|racial slur|coarse slang)\b/i;

/**
 * Excludes relational/boilerplate, synonym-only, alternative-form, past-participle,
 * and numerical definitions from the Lexicon.
 */
const DISALLOWED_DEFINITION_PATTERNS: RegExp[] = [
  // "Of, pertaining to...", "Of or pertaining to...", "Of, relating to...", "Of or relating to...",
  // "Of or belonging to...", "Of or concerning...", "Of or involving...", "Of or characteristic of..."
  /^(?:\([^)]{1,140}\)\s*,?\s*)*of[\s,]+(?:or\s+)?(?:pertaining|relating|belonging|concerning|involving|characteristic)\b/i,
  // "Relating to, containing,...", "Relating to...", "Pertaining to..."
  /^(?:\([^)]{1,140}\)\s*,?\s*)*(?:relating|pertaining)\s+to\b/i,
  // "In the form or style of...", "In the form of...", "In the style of...", "In the manner of...", "Shaped in the form of..."
  /^(?:\([^)]{1,140}\)\s*,?\s*)*(?:shaped\s+)?in\s+the\s+(?:form|style|manner|shape)\s+(?:or\s+(?:style|form|manner|shape)\s+)?of\b/i,
  // "Synonym of..."
  /^(?:\([^)]{1,140}\)\s*,?\s*)*synonym\s+of\b/i,
  // "Affected by, or pertaining to...", "Affected by...", "Affected with..."
  /^(?:\([^)]{1,140}\)\s*,?\s*)*affected\s+(?:by|with)\b/i,
  // "Alternative form/spelling of..."
  /^(?:\([^)]{1,140}\)\s*,?\s*)*(?:alternative|alternate|archaic|obsolete|nonstandard|variant)\s+(?:form|spelling|variant)\s+of\b/i,
  // "Simple past and past participle of..."
  /^(?:\([^)]{1,140}\)\s*,?\s*)*(?:simple\s+past|past\s+tense|past\s+participle)\b[\s\S]{0,30}\bof\b/i,
  // Cardinal & ordinal number glosses
  /\b(?:cardinal|ordinal)\s+number\b|^(?:\([^)]{1,140}\)\s*,?\s*)*(?:being\s+(?:one|two|three|four|five|six|seven|eight|nine|ten)\s+more\s+than|coming\s+next\s+after\s+the\s+(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|\w+th)|denoting\s+a\s+quantity\s+consisting\s+of)\b/i,
];

export function isDisallowedDefinitionSense(definitionText: string): boolean {
  if (typeof definitionText !== 'string') return true;
  const trimmed = definitionText.trim();
  if (!trimmed) return true;
  if (OFFENSIVE_USAGE_LABEL_REGEX.test(trimmed)) return true;
  return DISALLOWED_DEFINITION_PATTERNS.some((re) => re.test(trimmed));
}

function formatCleanSentence(raw: string): string {
  const normalized = raw
    .replace(/`([^']+)'/g, "'$1'")
    .replace(/\s+/g, ' ')
    .trim();
  if (!normalized) return '';

  // Capitalize the first letter unless it starts with a parenthetical label
  let formatted = normalized;
  if (/^[a-z]/.test(formatted)) {
    formatted = formatted[0].toUpperCase() + formatted.slice(1);
  }
  if (!/[.!?]$/.test(formatted)) {
    formatted += '.';
  }
  return formatted;
}

function parseWordNetGloss(rawGloss: string): LocalLexiconSense | null {
  const trimmed = rawGloss.trim();
  if (!trimmed) return null;

  const firstExampleIdx = trimmed.search(/;\s*"/);
  const defRaw = firstExampleIdx === -1 ? trimmed : trimmed.slice(0, firstExampleIdx).trim();
  if (!defRaw) return null;

  if (isDisallowedDefinitionSense(defRaw)) {
    return null;
  }

  const definition = formatCleanSentence(defRaw);
  if (!definition) return null;

  const examples: string[] = [];
  if (firstExampleIdx !== -1) {
    const rest = trimmed.slice(firstExampleIdx + 1);
    const quoteRe = /"([^"]+)"/g;
    let match: RegExpExecArray | null;
    while ((match = quoteRe.exec(rest)) !== null && examples.length < 2) {
      const candidate = match[1].trim();
      if (candidate && !isOffensiveLexiconWord(candidate)) {
        examples.push(formatCleanSentence(candidate));
      }
    }
  }

  return { definition, examples };
}

function loadWordNetDefinitionsMap(
  filename: 'data.adj' | 'data.verb'
): Map<string, LocalLexiconSense[]> {
  const fullPath = safeWordNetPath(filename);
  const rawContent = fs.readFileSync(fullPath, 'utf8');
  const map = new Map<string, LocalLexiconSense[]>();

  for (const line of rawContent.split('\n')) {
    if (!line || line.startsWith(' ')) continue;
    const pipeIdx = line.indexOf(' | ');
    if (pipeIdx < 0) continue;

    const meta = line.slice(0, pipeIdx);
    const gloss = line.slice(pipeIdx + 3).trim();
    const sense = parseWordNetGloss(gloss);
    if (!sense) continue;

    const parts = meta.split(' ');
    const wCnt = Number.parseInt(parts[3], 16);
    if (!Number.isFinite(wCnt) || wCnt <= 0) continue;

    for (let i = 0; i < wCnt; i++) {
      const rawWord = (parts[4 + i * 2] || '')
        .replace(/\([^)]*\)$/, '')
        .replace(/_/g, ' ')
        .trim()
        .toLowerCase();
      if (!rawWord) continue;

      let list = map.get(rawWord);
      if (!list) {
        list = [];
        map.set(rawWord, list);
      }
      // Avoid duplicate identical definitions on the same headword
      if (!list.some((existing) => existing.definition === sense.definition)) {
        list.push(sense);
      }
    }
  }

  return map;
}

function deduplicateLexiconSpellingVariants(
  words: string[]
): string[] {
  const groups = new Map<string, string[]>();
  for (const word of words) {
    const collapsedKey = word.toLowerCase().replace(/[\s-]+/g, '');
    const arr = groups.get(collapsedKey);
    if (arr) {
      arr.push(word);
    } else {
      groups.set(collapsedKey, [word]);
    }
  }

  const deduped: string[] = [];
  for (const group of groups.values()) {
    if (group.length === 1) {
      deduped.push(group[0]);
      continue;
    }

    const closedSingle = group.find((w) => !w.includes('-') && !w.includes(' '));
    if (closedSingle) {
      deduped.push(closedSingle);
      continue;
    }
    const spaced = group.find((w) => w.includes(' ') && !w.includes('-'));
    deduped.push(spaced || group[0]);
  }

  return deduped.sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
}

interface LocalLexiconIndex {
  wordsByCategory: Record<LocalLexiconCategory, string[]>;
  definitionsByWord: Map<string, LocalLexiconPosGroup[]>;
  displayWordByLower: Map<string, string>;
}

let cachedLocalLexiconIndex: LocalLexiconIndex | null = null;

function buildLocalLexiconIndex(): LocalLexiconIndex {
  if (cachedLocalLexiconIndex) return cachedLocalLexiconIndex;

  const adjDefsMap = loadWordNetDefinitionsMap('data.adj');
  const verbDefsMap = loadWordNetDefinitionsMap('data.verb');

  // Map canonicalized adjective aliases
  for (const [alias, canonical] of Object.entries(CANONICAL_ADJ_REPLACEMENTS)) {
    const aliasDefs = adjDefsMap.get(alias);
    if (aliasDefs && aliasDefs.length > 0 && !adjDefsMap.has(canonical)) {
      adjDefsMap.set(canonical, aliasDefs);
    }
  }

  // Merge clean local fallback definitions for GRE/SAT words absent from WordNet
  // or whose only WordNet gloss was a disallowed relational/boilerplate phrase
  for (const [word, senses] of Object.entries(GRE_SAT_FALLBACK_ADJ_DEFS)) {
    const existing = adjDefsMap.get(word);
    if (!existing || existing.length === 0) {
      const cleanSenses = senses.filter((s) => !isDisallowedDefinitionSense(s.definition));
      if (cleanSenses.length > 0) {
        adjDefsMap.set(word, cleanSenses);
      }
    }
  }
  for (const [word, senses] of Object.entries(GRE_SAT_FALLBACK_VERB_DEFS)) {
    const existing = verbDefsMap.get(word);
    if (!existing || existing.length === 0) {
      const cleanSenses = senses.filter((s) => !isDisallowedDefinitionSense(s.definition));
      if (cleanSenses.length > 0) {
        verbDefsMap.set(word, cleanSenses);
      }
    }
  }

  // Build filtered Adjectives & Verbs strictly requiring >= 1 clean local definition
  const buildWordNetCategory = (
    category: 'adjectives' | 'verbs',
    defsMap: Map<string, LocalLexiconSense[]>,
    curatedGreSatSet: Set<string>
  ): string[] => {
    const indexFile = category === 'adjectives' ? 'index.adj' : 'index.verb';
    const rawContent = fs.readFileSync(safeWordNetPath(indexFile), 'utf8');
    const wordSet = new Set<string>();

    const tryAddCandidate = (rawCandidate: string) => {
      let rawLemma = rawCandidate.trim();
      if (!rawLemma) return;

      const lower = rawLemma.toLowerCase();
      if (category === 'adjectives') {
        if (PAST_PARTICIPLE_ONLY_ADJS.has(lower)) return;
        if (Object.prototype.hasOwnProperty.call(CANONICAL_ADJ_REPLACEMENTS, lower)) {
          rawLemma = CANONICAL_ADJ_REPLACEMENTS[lower];
        }
      }

      if (!isCleanCommonLexiconWord(rawLemma, category)) return;

      // Guarantee every listed word has at least 1 clean, non-disallowed local definition
      const senses = defsMap.get(rawLemma.toLowerCase());
      if (!senses || senses.length === 0) return;

      wordSet.add(rawLemma);
    };

    for (const line of rawContent.split('\n')) {
      if (!line || line.startsWith(' ')) continue;
      const spaceIdx = line.indexOf(' ');
      if (spaceIdx <= 0) continue;
      const rawLemma = line.slice(0, spaceIdx).replace(/_/g, ' ').trim();
      tryAddCandidate(rawLemma);
    }

    // Ensure every curated GRE & SAT non-noun word with a clean local definition is included
    for (const word of curatedGreSatSet) {
      tryAddCandidate(word);
    }

    return deduplicateLexiconSpellingVariants(Array.from(wordSet));
  };

  const adjectives = buildWordNetCategory('adjectives', adjDefsMap, GRE_SAT_ADJECTIVE_SET);
  const verbs = buildWordNetCategory('verbs', verbDefsMap, GRE_SAT_VERB_SET);

  const prepositions = CLOSED_CLASS_BY_CATEGORY.prepositions
    .filter(
      (entry) =>
        entry.definitions.length > 0 &&
        !/[-–—]/.test(entry.word) &&
        !isNumberLexiconWord(entry.word, 'prepositions')
    )
    .map((entry) => entry.word)
    .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));

  const conjunctions = CLOSED_CLASS_BY_CATEGORY.conjunctions
    .filter(
      (entry) =>
        entry.definitions.length > 0 &&
        !/[-–—]/.test(entry.word) &&
        !isNumberLexiconWord(entry.word, 'conjunctions')
    )
    .map((entry) => entry.word)
    .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));

  const determinersArticles = CLOSED_CLASS_BY_CATEGORY.determiners_articles
    .filter(
      (entry) =>
        entry.definitions.length > 0 &&
        !/[-–—]/.test(entry.word) &&
        !isNumberLexiconWord(entry.word, 'determiners_articles')
    )
    .map((entry) => entry.word)
    .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));

  // Build unified multi-POS local definition lookup table across all 5 non-noun categories
  const definitionsByWord = new Map<string, LocalLexiconPosGroup[]>();
  const displayWordByLower = new Map<string, string>();

  const appendGroup = (
    word: string,
    partOfSpeech: string,
    definitions: LocalLexiconSense[]
  ) => {
    if (!definitions || definitions.length === 0) return;
    const lower = word.toLowerCase();
    if (!displayWordByLower.has(lower)) {
      displayWordByLower.set(lower, word);
    }
    let groups = definitionsByWord.get(lower);
    if (!groups) {
      groups = [];
      definitionsByWord.set(lower, groups);
    }
    const existing = groups.find(
      (g) => g.partOfSpeech.toLowerCase() === partOfSpeech.toLowerCase()
    );
    if (existing) {
      for (const def of definitions) {
        if (!existing.definitions.some((d) => d.definition === def.definition)) {
          existing.definitions.push(def);
        }
      }
    } else {
      groups.push({ partOfSpeech, definitions: [...definitions] });
    }
  };

  for (const word of adjectives) {
    const senses = adjDefsMap.get(word.toLowerCase());
    if (senses && senses.length > 0) {
      appendGroup(word, 'Adjective', senses);
    }
  }

  for (const word of verbs) {
    const senses = verbDefsMap.get(word.toLowerCase());
    if (senses && senses.length > 0) {
      appendGroup(word, 'Verb', senses);
    }
  }

  for (const category of ['prepositions', 'conjunctions', 'determiners_articles'] as const) {
    for (const entry of CLOSED_CLASS_BY_CATEGORY[category]) {
      if (isNumberLexiconWord(entry.word, category)) continue;
      const cleanSenses = entry.definitions.filter(
        (s) => !isDisallowedDefinitionSense(s.definition)
      );
      if (cleanSenses.length > 0) {
        appendGroup(entry.word, entry.partOfSpeech, cleanSenses);
      }
    }
  }

  cachedLocalLexiconIndex = {
    wordsByCategory: {
      adjectives,
      verbs,
      prepositions,
      conjunctions,
      determiners_articles: determinersArticles,
    },
    definitionsByWord,
    displayWordByLower,
  };

  return cachedLocalLexiconIndex;
}

export function getLocalLexiconWords(category: LocalLexiconCategory): string[] {
  const index = buildLocalLexiconIndex();
  return index.wordsByCategory[category] || [];
}

export function getLocalLexiconSummary(): {
  categoryCounts: Record<LocalLexiconCategory, number>;
  totalWords: number;
} {
  const index = buildLocalLexiconIndex();
  const categoryCounts: Record<LocalLexiconCategory, number> = {
    adjectives: index.wordsByCategory.adjectives.length,
    verbs: index.wordsByCategory.verbs.length,
    prepositions: index.wordsByCategory.prepositions.length,
    conjunctions: index.wordsByCategory.conjunctions.length,
    determiners_articles: index.wordsByCategory.determiners_articles.length,
  };
  const totalWords =
    categoryCounts.adjectives +
    categoryCounts.verbs +
    categoryCounts.prepositions +
    categoryCounts.conjunctions +
    categoryCounts.determiners_articles;

  return { categoryCounts, totalWords };
}

export function getLocalLexiconDefinition(
  word: string,
  preferredCategory?: string
): LocalLexiconDefinitionPayload | null {
  const trimmed = word.trim();
  if (!trimmed || isOffensiveLexiconWord(trimmed)) return null;

  const index = buildLocalLexiconIndex();
  const lower = trimmed.toLowerCase();
  const groups = index.definitionsByWord.get(lower);
  if (!groups || groups.length === 0) return null;

  const preferredPosMap: Record<string, string[]> = {
    adjectives: ['adjective'],
    verbs: ['verb'],
    prepositions: ['preposition'],
    conjunctions: ['conjunction'],
    determiners_articles: ['determiner', 'article'],
  };

  const preferredOrder = preferredCategory ? preferredPosMap[preferredCategory] || [] : [];
  const orderedEntries = [...groups].sort((a, b) => {
    const aPreferred = preferredOrder.includes(a.partOfSpeech.toLowerCase()) ? 0 : 1;
    const bPreferred = preferredOrder.includes(b.partOfSpeech.toLowerCase()) ? 0 : 1;
    return aPreferred - bPreferred;
  });

  return {
    word: index.displayWordByLower.get(lower) || trimmed,
    entries: orderedEntries,
    excludedNounSenses: false,
    excludedOffensiveSenses: false,
    license: 'WordNet 3.1 (MIT) · Built-in Local Lexicon',
  };
}
