import type {
  LexiconCategory,
  LexiconDefinitionResponse,
  LexiconPartOfSpeechGroup,
  LexiconSummaryResponse,
  LexiconWordListResponse,
} from '../types';

interface StaticLexiconIndex {
  summary: LexiconSummaryResponse;
  wordsByCategory: Record<LexiconCategory, string[]>;
}

const CATEGORY_TO_PRIMARY_POS: Record<LexiconCategory, string[]> = {
  adjectives: ['Adjective'],
  verbs: ['Verb'],
  prepositions: ['Preposition'],
  conjunctions: ['Conjunction'],
  determiners_articles: ['Article', 'Determiner'],
};

let indexPromise: Promise<StaticLexiconIndex> | null = null;
const shardPromises = new Map<string, Promise<Record<string, LexiconPartOfSpeechGroup[]>>>();

async function loadStaticIndex(): Promise<StaticLexiconIndex> {
  if (!indexPromise) {
    indexPromise = fetch('./lexicon-data/index.json')
      .then(async (res) => {
        if (!res.ok) {
          throw new Error('Could not load static lexicon index.');
        }
        return (await res.json()) as StaticLexiconIndex;
      })
      .catch((err) => {
        indexPromise = null;
        throw err;
      });
  }
  return indexPromise;
}

async function loadDefinitionShard(
  shardKey: string
): Promise<Record<string, LexiconPartOfSpeechGroup[]>> {
  let promise = shardPromises.get(shardKey);
  if (!promise) {
    promise = fetch(`./lexicon-data/defs-${shardKey}.json`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Could not load lexicon shard "${shardKey}".`);
        }
        return (await res.json()) as Record<string, LexiconPartOfSpeechGroup[]>;
      })
      .catch((err) => {
        shardPromises.delete(shardKey);
        throw err;
      });
    shardPromises.set(shardKey, promise);
  }
  return promise;
}

export async function getStaticLexiconSummary(): Promise<LexiconSummaryResponse> {
  const idx = await loadStaticIndex();
  return idx.summary;
}

export async function getStaticLexiconWords(
  category: LexiconCategory,
  prefix: string,
  cursor: string | null,
  limit = 50
): Promise<LexiconWordListResponse> {
  const idx = await loadStaticIndex();
  const allWords = idx.wordsByCategory[category] || [];
  const trimmedPrefix = prefix.trim();
  const lowerPrefix = trimmedPrefix.toLowerCase();

  if (trimmedPrefix && !/^[A-Za-z][A-Za-z\s-]*$/.test(trimmedPrefix)) {
    return {
      category,
      prefix: trimmedPrefix,
      words: [],
      nextCursor: null,
      matchingCount: 0,
      totalInCategory: allWords.length,
    };
  }

  const filtered = lowerPrefix
    ? allWords.filter((w) => w.toLowerCase().startsWith(lowerPrefix))
    : allWords;

  const offset = cursor && /^\d+$/.test(cursor) ? Number.parseInt(cursor, 10) : 0;
  const pageWords = filtered.slice(offset, offset + limit);
  const nextOffset = offset + pageWords.length;
  const nextCursor = nextOffset < filtered.length ? String(nextOffset) : null;

  return {
    category,
    prefix: trimmedPrefix,
    words: pageWords,
    nextCursor,
    matchingCount: filtered.length,
    totalInCategory: allWords.length,
  };
}

export async function getStaticLexiconDefinition(
  word: string,
  preferredCategory?: LexiconCategory
): Promise<LexiconDefinitionResponse | null> {
  const key = word.trim().toLowerCase();
  if (!key) return null;

  const firstChar = key[0] || 'other';
  const shardKey = /^[a-z]$/.test(firstChar) ? firstChar : 'other';
  const shard = await loadDefinitionShard(shardKey);
  const rawEntries = shard[key];
  if (!rawEntries || rawEntries.length === 0) return null;

  let entries = rawEntries;
  if (preferredCategory) {
    const primaryList = CATEGORY_TO_PRIMARY_POS[preferredCategory] || [];
    entries = [...rawEntries].sort((a, b) => {
      const aPrimary = primaryList.includes(a.partOfSpeech) ? 0 : 1;
      const bPrimary = primaryList.includes(b.partOfSpeech) ? 0 : 1;
      return aPrimary - bPrimary;
    });
  }

  return {
    word: word.trim(),
    entries,
    excludedNounSenses: false,
    excludedOffensiveSenses: false,
    license: 'WordNet 3.1 (MIT) · Built-in Local Lexicon',
  };
}
