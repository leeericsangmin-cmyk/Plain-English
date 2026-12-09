import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getLocalLexiconSummary,
  getLocalLexiconWords,
  getLocalLexiconDefinition,
  type LocalLexiconCategory,
} from '../src/server/lexiconFilter';
import type { LexiconPartOfSpeechGroup } from '../src/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '..', 'public', 'lexicon-data');

const CATEGORIES: LocalLexiconCategory[] = [
  'adjectives',
  'verbs',
  'prepositions',
  'conjunctions',
  'determiners_articles',
];

fs.mkdirSync(outDir, { recursive: true });

const summary = getLocalLexiconSummary();
const wordsByCategory: Record<LocalLexiconCategory, string[]> = {
  adjectives: [],
  verbs: [],
  prepositions: [],
  conjunctions: [],
  determiners_articles: [],
};

const shards = new Map<string, Record<string, LexiconPartOfSpeechGroup[]>>();

for (const category of CATEGORIES) {
  const words = getLocalLexiconWords(category);
  wordsByCategory[category] = words;

  for (const word of words) {
    const key = word.toLowerCase();
    const firstChar = key[0] || 'other';
    const shardKey = /^[a-z]$/.test(firstChar) ? firstChar : 'other';

    let shard = shards.get(shardKey);
    if (!shard) {
      shard = {};
      shards.set(shardKey, shard);
    }

    if (!shard[key]) {
      const def = getLocalLexiconDefinition(word);
      if (def && def.entries.length > 0) {
        shard[key] = def.entries;
      }
    }
  }
}

fs.writeFileSync(
  path.join(outDir, 'index.json'),
  JSON.stringify({ summary, wordsByCategory })
);

for (const [shardKey, entriesMap] of shards.entries()) {
  fs.writeFileSync(
    path.join(outDir, `defs-${shardKey}.json`),
    JSON.stringify(entriesMap)
  );
}

console.log(
  `Generated static lexicon data: ${summary.totalWords} words across ${shards.size} letter shards.`
);
