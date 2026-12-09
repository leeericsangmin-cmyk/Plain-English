export interface StyleExampleSentence {
  sentence: string;
  targetClause: string;
  explanation: string;
  cadenceEffect?: string;
}

export interface GrammaticalStyle {
  id: string;
  name: string;
  category: StyleCategory;
  simpleExplanation: string; // Plain English explanation for beginners and younger audiences
  simpleRecipe: string; // Simple "how to build it" formula in everyday words
  beginnerExampleSentence: string; // Ultra-simple, everyday friendly sentence for immediate approachable understanding
  definition: string;
  formula: string;
  syntacticFunction: string;
  abstractPattern: string;
  rhetoricalCadence: string;
  exampleSentences: StyleExampleSentence[]; // More sophisticated, elegant literary examples
}

export type StyleCategory =
  | 'Relative & Nominal'
  | 'Non-Finite & Participial'
  | 'Inversion & Fronting'
  | 'Ellipsis & Movement'
  | 'Adverbial & Conditional'
  | 'Information Packaging & Clefts'
  | 'Discourse & Modality';

export interface AuthorStyleUsage {
  rank: number; // 1 to 10
  styleId: string;
  styleName: string;
  frequencyScore: number; // 60 to 99 relative index
  syntacticRole: string; // Explains how the author wields this construction in their prose
}

export interface Author {
  id: string;
  name: string;
  era: AuthorEra;
  period: string; // e.g. "1564–1616"
  syntacticVoice: string; // Syntactic characteristics without naming works or quoting
  topStyles: AuthorStyleUsage[];
}

export type AuthorEra =
  | 'Classical & Medieval'
  | 'Renaissance & Early Modern'
  | 'Enlightenment & 18th Century'
  | 'Romantic Era'
  | 'Victorian & 19th Century'
  | 'Modernist Era'
  | 'Mid-to-Late 20th Century'
  | 'Contemporary & Postmodern';

export type WordCategory = 'Mood' | 'State of Being' | 'Surroundings';

export interface WiktionaryWord {
  id: string;
  word: string;
  partOfSpeech: 'adjective';
  category: WordCategory;
  pronunciation?: string;
  etymology?: string;
  definitions: string[];
  wiktionaryQuote?: {
    text: string;
    source?: string;
  };
  synonyms?: string[];
  wiktionaryUrl: string;
}

export interface WordVoteRecord {
  date: string;
  wordId: string;
  votedAt: number;
}

export interface DailyWordSurvey {
  date: string;
  words: WiktionaryWord[];
  votes: Record<string, number>;
  totalVotes: number;
}

export type LexiconCategory =
  | 'adjectives'
  | 'verbs'
  | 'prepositions'
  | 'conjunctions'
  | 'determiners_articles';

export interface LexiconWordListResponse {
  category: LexiconCategory;
  prefix: string;
  words: string[];
  nextCursor: string | null;
  matchingCount: number;
  totalInCategory: number;
}

export interface LexiconSummaryResponse {
  categoryCounts: Record<LexiconCategory, number>;
  totalWords: number;
}

export interface LexiconSense {
  definition: string;
  examples: string[];
}

export interface LexiconPartOfSpeechGroup {
  partOfSpeech: string;
  definitions: LexiconSense[];
}

export interface LexiconDefinitionResponse {
  word: string;
  entries: LexiconPartOfSpeechGroup[];
  excludedNounSenses?: boolean;
  excludedOffensiveSenses?: boolean;
  license: string;
}
