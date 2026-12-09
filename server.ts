import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { getDailyWords, getBaselineVotes, getTodayKey } from './src/data/wiktionaryWords';
import {
  getLocalLexiconWords,
  getLocalLexiconSummary,
  getLocalLexiconDefinition,
  isOffensiveLexiconWord,
  type LocalLexiconCategory,
} from './src/server/lexiconFilter';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// CORS middleware for /api routes
app.use('/api', (_req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (_req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

// Health check & Kill Switch endpoint (also guards /health.json when running on Node/Express)
app.get(['/api/health', '/api/health/', '/health.json'], (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  if (process.env.APP_DECOMMISSIONED === 'true') {
    res.status(410).json({ status: 'decommissioned' });
    return;
  }

  res.status(200).json({
    status: 'ok',
    timestamp: Date.now(),
  });
});

// --- Anonymous Daily Word Survey Endpoints (100% Local) ---
interface DailySurveyData {
  votes: Record<string, number>;
  voters: Set<string>;
}

const dailySurveys = new Map<string, DailySurveyData>();

function getOrCreateSurvey(dateKey: string) {
  let survey = dailySurveys.get(dateKey);
  const words = getDailyWords(dateKey);
  if (!survey) {
    const baseVotes = getBaselineVotes(dateKey, words);
    survey = {
      votes: { ...baseVotes },
      voters: new Set<string>(),
    };
    dailySurveys.set(dateKey, survey);
  }

  const totalVotes = Object.values(survey.votes).reduce((sum, count) => sum + count, 0);

  return {
    date: dateKey,
    words,
    votes: survey.votes,
    totalVotes,
  };
}

// GET /api/words/today - Retrieve today's 4 daily adjectives and current survey tallies
app.get(['/api/words/today', '/api/words/today/'], (req: Request, res: Response) => {
  try {
    const queryDate = typeof req.query.date === 'string' ? req.query.date : getTodayKey();
    const survey = getOrCreateSurvey(queryDate);
    res.json(survey);
  } catch (error: any) {
    console.error('Error fetching word survey:', error);
    res.status(500).json({ error: 'Failed to retrieve daily word survey' });
  }
});

// POST /api/words/vote - Submit anonymous vote for today's word
app.post(['/api/words/vote', '/api/words/vote/'], (req: Request, res: Response) => {
  try {
    const { wordId, clientId, date } = req.body || {};
    const dateKey =
      typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : getTodayKey();

    if (!wordId || typeof wordId !== 'string') {
      res.status(400).json({ error: 'wordId is required.' });
      return;
    }

    if (!clientId || typeof clientId !== 'string') {
      res.status(400).json({ error: 'clientId is required for anonymous daily vote verification.' });
      return;
    }

    const words = getDailyWords(dateKey);
    const validWord = words.find((w) => w.id === wordId);
    if (!validWord) {
      res.status(400).json({ error: 'Invalid word selected for this date.' });
      return;
    }

    getOrCreateSurvey(dateKey);
    const surveyData = dailySurveys.get(dateKey)!;

    if (surveyData.voters.has(clientId)) {
      const totalVotes = Object.values(surveyData.votes).reduce((sum, count) => sum + count, 0);
      res.status(409).json({
        error: 'You have already voted today. Each user can vote only once until next day.',
        alreadyVoted: true,
        survey: {
          date: dateKey,
          words,
          votes: surveyData.votes,
          totalVotes,
        },
      });
      return;
    }

    surveyData.voters.add(clientId);
    surveyData.votes[wordId] = (surveyData.votes[wordId] || 0) + 1;
    const totalVotes = Object.values(surveyData.votes).reduce((sum, count) => sum + count, 0);

    res.json({
      success: true,
      message: 'Vote recorded anonymously.',
      alreadyVoted: false,
      survey: {
        date: dateKey,
        words,
        votes: surveyData.votes,
        totalVotes,
      },
    });
  } catch (error: any) {
    console.error('Error casting word vote:', error);
    res.status(500).json({ error: 'Failed to record vote' });
  }
});

// --- Self-Contained Local Non-Noun Lexicon Endpoints (Zero External API Calls) ---
const VALID_LEXICON_CATEGORIES = new Set<LocalLexiconCategory>([
  'adjectives',
  'verbs',
  'prepositions',
  'conjunctions',
  'determiners_articles',
]);

// GET /api/lexicon/summary - Exact per-category and total listed word counts across the Lexicon
app.get(['/api/lexicon/summary', '/api/lexicon/summary/'], (_req: Request, res: Response) => {
  try {
    res.json(getLocalLexiconSummary());
  } catch (error: any) {
    console.error('Error computing lexicon summary:', error?.message || error);
    res.status(500).json({ error: 'Unable to compute Lexicon totals right now.' });
  }
});

// GET /api/lexicon/words - Paginated, filtered local non-noun word titles with exact totals
app.get(['/api/lexicon/words', '/api/lexicon/words/'], (req: Request, res: Response) => {
  try {
    const rawCategory =
      typeof req.query.category === 'string' ? req.query.category.trim() : 'adjectives';
    if (!VALID_LEXICON_CATEGORIES.has(rawCategory as LocalLexiconCategory)) {
      res.status(400).json({ error: 'Invalid part-of-speech category.' });
      return;
    }

    const rawPrefix = typeof req.query.prefix === 'string' ? req.query.prefix.trim() : '';
    if (rawPrefix.length > 40) {
      res.status(400).json({ error: 'Search prefix must be 40 characters or fewer.' });
      return;
    }

    const rawCursor = typeof req.query.cursor === 'string' ? req.query.cursor.trim() : '';
    if (rawCursor.length > 100) {
      res.status(400).json({ error: 'Invalid pagination cursor.' });
      return;
    }

    const parsedLimit = Number.parseInt(String(req.query.limit || '50'), 10);
    const limit = Number.isFinite(parsedLimit) ? Math.min(Math.max(parsedLimit, 10), 100) : 50;
    const lowerPrefix = rawPrefix.toLowerCase();

    const allWords = getLocalLexiconWords(rawCategory as LocalLexiconCategory);

    if (rawPrefix && !/^[A-Za-z][A-Za-z\s-]*$/.test(rawPrefix)) {
      res.json({
        category: rawCategory,
        prefix: rawPrefix,
        words: [],
        nextCursor: null,
        matchingCount: 0,
        totalInCategory: allWords.length,
      });
      return;
    }

    const filtered = lowerPrefix
      ? allWords.filter((w) => w.toLowerCase().startsWith(lowerPrefix))
      : allWords;

    const offset = rawCursor && /^\d+$/.test(rawCursor) ? Number.parseInt(rawCursor, 10) : 0;
    const pageWords = filtered.slice(offset, offset + limit);
    const nextOffset = offset + pageWords.length;
    const nextCursor = nextOffset < filtered.length ? String(nextOffset) : null;

    res.json({
      category: rawCategory,
      prefix: rawPrefix,
      words: pageWords,
      nextCursor,
      matchingCount: filtered.length,
      totalInCategory: allWords.length,
    });
  } catch (error: any) {
    console.error('Error fetching lexicon words:', error?.message || error);
    res.status(500).json({
      error: 'Could not load words for the Lexicon. Please try again.',
    });
  }
});

// GET /api/lexicon/definition - Instant built-in local non-noun definitions (zero external API usage)
app.get(['/api/lexicon/definition', '/api/lexicon/definition/'], (req: Request, res: Response) => {
  try {
    const rawWord = typeof req.query.word === 'string' ? req.query.word.trim() : '';
    if (!rawWord || rawWord.length > 80) {
      res.status(400).json({ error: 'A valid word parameter is required.' });
      return;
    }

    if (/[\\/\0<>]|\.\./.test(rawWord)) {
      res.status(400).json({ error: 'Invalid characters in word parameter.' });
      return;
    }

    if (isOffensiveLexiconWord(rawWord)) {
      res.status(404).json({
        error: 'This entry is excluded by the Lexicon safety filter.',
      });
      return;
    }

    const rawCategory =
      typeof req.query.category === 'string' &&
      VALID_LEXICON_CATEGORIES.has(req.query.category.trim() as LocalLexiconCategory)
        ? req.query.category.trim()
        : undefined;

    const definition = getLocalLexiconDefinition(rawWord, rawCategory);
    if (!definition) {
      res.status(404).json({
        error: `No built-in non-noun Lexicon definition was found for "${rawWord}".`,
      });
      return;
    }

    res.json(definition);
  } catch (error: any) {
    console.error('Error loading local lexicon definition:', error?.message || error);
    res.status(500).json({
      error: 'Could not retrieve the definition right now. Please try again.',
    });
  }
});

// Guard all other /api/* routes from ever falling through to HTML SPA fallback
app.all('/api/*', (req: Request, res: Response) => {
  res.status(404).json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
});

async function startServer() {
  const PORT = process.env.PORT || 3000;

  // Ensure browsers always fetch the latest service worker script without caching
  app.use('/sw.js', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    next();
  });

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer();
