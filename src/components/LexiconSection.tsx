import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Search,
  ChevronRight,
  X,
  Copy,
  Check,
  AlertCircle,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import {
  LexiconCategory,
  LexiconWordListResponse,
  LexiconSummaryResponse,
  LexiconDefinitionResponse,
} from '../types';
import {
  getStaticLexiconSummary,
  getStaticLexiconWords,
  getStaticLexiconDefinition,
} from '../utils/staticLexicon';

interface LexiconSectionProps {
  clearSignal?: number;
}

const CATEGORY_OPTIONS: Array<{ id: LexiconCategory; label: string }> = [
  { id: 'adjectives', label: 'Adjectives' },
  { id: 'verbs', label: 'Verbs' },
  { id: 'prepositions', label: 'Prepositions' },
  { id: 'conjunctions', label: 'Conjunctions' },
  { id: 'determiners_articles', label: 'Determiners & Articles' },
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const LexiconSection: React.FC<LexiconSectionProps> = ({ clearSignal = 0 }) => {
  const [category, setCategory] = useState<LexiconCategory>('adjectives');
  const [searchInput, setSearchInput] = useState<string>('');
  const [debouncedPrefix, setDebouncedPrefix] = useState<string>('');

  // Word list state (word titles only — no definitions loaded upfront)
  const [words, setWords] = useState<string[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [matchingCount, setMatchingCount] = useState<number>(0);
  const [totalInCategory, setTotalInCategory] = useState<number | null>(null);
  const [categoryCounts, setCategoryCounts] = useState<Record<LexiconCategory, number> | null>(
    null
  );
  const [totalLexiconWords, setTotalLexiconWords] = useState<number | null>(null);
  const [isLoadingWords, setIsLoadingWords] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [wordsError, setWordsError] = useState<string | null>(null);

  // On-demand definition state — starts with no word selected
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [definitionData, setDefinitionData] = useState<LexiconDefinitionResponse | null>(null);
  const [isLoadingDef, setIsLoadingDef] = useState<boolean>(false);
  const [defError, setDefError] = useState<string | null>(null);
  const [copiedDef, setCopiedDef] = useState<boolean>(false);

  const listAbortRef = useRef<AbortController | null>(null);
  const defAbortRef = useRef<AbortController | null>(null);
  const listContainerRef = useRef<HTMLDivElement | null>(null);
  const useStaticFallbackRef = useRef<boolean>(false);

  // Debounce prefix input to avoid hammering the proxy while typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedPrefix(searchInput.trim());
    }, 260);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Respond to top-bar Clear button
  useEffect(() => {
    if (clearSignal === 0) return;
    setCategory('adjectives');
    setSearchInput('');
    setDebouncedPrefix('');
    setSelectedWord(null);
    setDefinitionData(null);
    setDefError(null);
  }, [clearSignal]);

  const fetchWordPage = useCallback(
    async (
      targetCategory: LexiconCategory,
      targetPrefix: string,
      cursor: string | null,
      append: boolean
    ) => {
      if (listAbortRef.current) {
        listAbortRef.current.abort();
      }
      const controller = new AbortController();
      listAbortRef.current = controller;

      if (append) {
        setIsLoadingMore(true);
      } else {
        setIsLoadingWords(true);
      }
      setWordsError(null);

      try {
        let typed: LexiconWordListResponse;
        const preferStatic =
          useStaticFallbackRef.current ||
          (typeof navigator !== 'undefined' && navigator.onLine === false);

        if (preferStatic) {
          typed = await getStaticLexiconWords(targetCategory, targetPrefix, cursor, 50);
        } else {
          const params = new URLSearchParams({
            category: targetCategory,
            limit: '50',
          });
          if (targetPrefix) params.set('prefix', targetPrefix);
          if (cursor) params.set('cursor', cursor);

          try {
            const res = await fetch(`/api/lexicon/words?${params.toString()}`, {
              signal: controller.signal,
            });
            const contentType = res.headers.get('content-type') || '';

            if (res.status === 404 || !contentType.includes('application/json')) {
              useStaticFallbackRef.current = true;
              typed = await getStaticLexiconWords(targetCategory, targetPrefix, cursor, 50);
            } else {
              const data = await res.json();
              if (!res.ok) {
                throw new Error(data?.error || 'Could not load words from the Lexicon.');
              }
              typed = data as LexiconWordListResponse;
            }
          } catch (fetchErr: any) {
            if (fetchErr?.name === 'AbortError') throw fetchErr;
            // Network down / airplane mode: fall back to precached static lexicon
            typed = await getStaticLexiconWords(targetCategory, targetPrefix, cursor, 50);
          }
        }

        if (controller.signal.aborted) return;

        setWords((prev) => {
          if (!append) return typed.words || [];
          const existing = new Set(prev);
          const merged = [...prev];
          for (const w of typed.words || []) {
            if (!existing.has(w)) {
              existing.add(w);
              merged.push(w);
            }
          }
          return merged;
        });
        setNextCursor(typed.nextCursor ?? null);
        setMatchingCount(
          typeof typed.matchingCount === 'number' ? typed.matchingCount : (typed.words || []).length
        );
        setTotalInCategory(
          typeof typed.totalInCategory === 'number' ? typed.totalInCategory : null
        );
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
        setWordsError(err?.message || 'Unable to load words right now.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingWords(false);
          setIsLoadingMore(false);
        }
      }
    },
    []
  );

  // Helper to fetch/refresh Lexicon summary totals
  const refreshSummary = useCallback(async (syncCategory?: LexiconCategory) => {
    try {
      let data: LexiconSummaryResponse;
      const preferStatic =
        useStaticFallbackRef.current ||
        (typeof navigator !== 'undefined' && navigator.onLine === false);

      if (preferStatic) {
        data = await getStaticLexiconSummary();
      } else {
        try {
          const res = await fetch('/api/lexicon/summary');
          const contentType = res.headers.get('content-type') || '';
          if (res.status === 404 || !contentType.includes('application/json')) {
            useStaticFallbackRef.current = true;
            data = await getStaticLexiconSummary();
          } else {
            if (!res.ok) return;
            data = await res.json();
          }
        } catch {
          data = await getStaticLexiconSummary();
        }
      }

      if (data) {
        setCategoryCounts(data.categoryCounts);
        setTotalLexiconWords(data.totalWords);
        if (syncCategory && typeof data.categoryCounts?.[syncCategory] === 'number') {
          setTotalInCategory(data.categoryCounts[syncCategory]);
        }
      }
    } catch {
      // Non-blocking: per-category counts still arrive with word pages
    }
  }, []);

  // Fetch total Lexicon summary counts once on mount
  useEffect(() => {
    void refreshSummary();
  }, [refreshSummary]);

  // Fetch initial page whenever category or debounced prefix changes
  useEffect(() => {
    fetchWordPage(category, debouncedPrefix, null, false);
    if (listContainerRef.current) {
      listContainerRef.current.scrollTop = 0;
    }
    return () => {
      if (listAbortRef.current) {
        listAbortRef.current.abort();
      }
    };
  }, [category, debouncedPrefix, fetchWordPage]);

  // Load built-in local definition on click
  const loadDefinition = useCallback(
    async (word: string) => {
      if (defAbortRef.current) {
        defAbortRef.current.abort();
      }
      const controller = new AbortController();
      defAbortRef.current = controller;

      setSelectedWord(word);
      setDefinitionData(null);
      setDefError(null);
      setCopiedDef(false);
      setIsLoadingDef(true);

      try {
        let typed: LexiconDefinitionResponse | null = null;
        const preferStatic =
          useStaticFallbackRef.current ||
          (typeof navigator !== 'undefined' && navigator.onLine === false);

        if (preferStatic) {
          typed = await getStaticLexiconDefinition(word, category);
          if (!typed) {
            throw new Error(`No built-in non-noun Lexicon definition was found for "${word}".`);
          }
        } else {
          const params = new URLSearchParams({
            word,
            category,
          });
          try {
            const res = await fetch(`/api/lexicon/definition?${params.toString()}`, {
              signal: controller.signal,
            });
            const contentType = res.headers.get('content-type') || '';

            if (res.status === 404 && !contentType.includes('application/json')) {
              useStaticFallbackRef.current = true;
              typed = await getStaticLexiconDefinition(word, category);
              if (!typed) {
                throw new Error(`No built-in non-noun Lexicon definition was found for "${word}".`);
              }
            } else {
              const data = await res.json();
              if (!res.ok) {
                throw new Error(
                  data?.error || `Could not load definition for "${word}".`
                );
              }
              typed = data as LexiconDefinitionResponse;
            }
          } catch (fetchErr: any) {
            if (fetchErr?.name === 'AbortError') throw fetchErr;
            // Network down / airplane mode: fall back to precached static lexicon shard
            typed = await getStaticLexiconDefinition(word, category);
            if (!typed) {
              throw new Error(`No built-in non-noun Lexicon definition was found for "${word}".`);
            }
          }
        }

        if (controller.signal.aborted) return;
        setDefinitionData(typed);
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
        setDefError(err?.message || 'Unable to retrieve the definition right now.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingDef(false);
        }
      }
    },
    [category]
  );

  useEffect(() => {
    return () => {
      if (defAbortRef.current) {
        defAbortRef.current.abort();
      }
    };
  }, []);

  const handleSelectLetter = (letter: string) => {
    const lower = letter.toLowerCase();
    if (searchInput.trim().toLowerCase() === lower) {
      setSearchInput('');
      setDebouncedPrefix('');
    } else {
      setSearchInput(lower);
      setDebouncedPrefix(lower);
    }
  };

  const handleCopyDefinition = () => {
    if (!definitionData) return;
    const lines: string[] = [definitionData.word];
    for (const group of definitionData.entries) {
      lines.push(`\n${group.partOfSpeech}:`);
      group.definitions.forEach((sense, idx) => {
        lines.push(`${idx + 1}. ${sense.definition}`);
      });
    }
    lines.push('\nSource: Syntaxis Built-in Lexicon (WordNet 3.1, MIT)');
    navigator.clipboard.writeText(lines.join('\n'));
    setCopiedDef(true);
    setTimeout(() => setCopiedDef(false), 1800);
  };

  const activeCategoryLabel =
    CATEGORY_OPTIONS.find((opt) => opt.id === category)?.label || 'Words';

  const activeLetter =
    searchInput.trim().length === 1 ? searchInput.trim().toUpperCase() : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch flex-1">
      {/* Left Pane: Non-Noun Wiktionary Word List (Titles Only) */}
      <section className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[460px] lg:max-h-[680px]">
        {/* Header Bar */}
        <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
              Part of Speech
            </span>
            <select
              aria-label="Filter by non-noun part of speech"
              value={category}
              onChange={(e) => setCategory(e.target.value as LexiconCategory)}
              className="h-8 px-2.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer max-w-[240px]"
            >
              {CATEGORY_OPTIONS.map((opt) => {
                const count = categoryCounts?.[opt.id];
                return (
                  <option key={opt.id} value={opt.id}>
                    {typeof count === 'number'
                      ? `${opt.label} (${count.toLocaleString()})`
                      : opt.label}
                  </option>
                );
              })}
            </select>
          </div>

          <span className="font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
            {totalLexiconWords !== null
              ? `${totalLexiconWords.toLocaleString()} total words`
              : totalInCategory !== null
              ? `${totalInCategory.toLocaleString()} words`
              : ''}
          </span>
        </div>

        {/* Prefix Search Input */}
        <div className="px-5 py-2.5 border-b border-slate-100 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder={`Search ${activeCategoryLabel.toLowerCase()} by prefix (e.g., ser, bright, under)...`}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full py-1 text-sm bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput('');
                setDebouncedPrefix('');
              }}
              aria-label="Clear prefix search"
              className="p-1 text-slate-400 hover:text-slate-900 rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Alphabetical Jump Strip */}
        <div
          role="group"
          aria-label="Jump to starting letter"
          className="px-5 py-2 border-b border-slate-100 flex flex-wrap items-center gap-0.5"
        >
          {ALPHABET.map((letter) => {
            const isActive = activeLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                onClick={() => handleSelectLetter(letter)}
                className={`w-6 h-6 font-mono text-[11px] rounded transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>

        {/* Scrollable Word Names List */}
        <div ref={listContainerRef} className="flex-1 overflow-y-auto px-5">
          {wordsError ? (
            <div className="py-6">
              <div
                role="alert"
                className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 space-y-3"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{wordsError}</p>
                </div>
                <button
                  type="button"
                  onClick={() => fetchWordPage(category, debouncedPrefix, null, false)}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-red-200 text-red-800 hover:bg-red-100/50 rounded-md inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry</span>
                </button>
              </div>
            </div>
          ) : isLoadingWords ? (
            <div className="divide-y divide-slate-100 py-1" aria-label="Loading words">
              {Array.from({ length: 10 }).map((_, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="h-3 w-5 bg-slate-100 rounded animate-pulse" />
                    <div
                      className="h-4 bg-slate-100 rounded animate-pulse"
                      style={{ width: `${90 + ((idx * 37) % 90)}px` }}
                    />
                  </div>
                  <div className="h-3.5 w-3.5 bg-slate-100 rounded animate-pulse" />
                </div>
              ))}
            </div>
          ) : words.length === 0 ? (
            <div className="h-full min-h-[240px] flex flex-col items-center justify-center text-center px-4 gap-2">
              <p className="text-sm text-slate-500">
                No {activeCategoryLabel.toLowerCase()} found starting with &ldquo;
                {debouncedPrefix}&rdquo;.
              </p>
              {debouncedPrefix && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setDebouncedPrefix('');
                  }}
                  className="text-xs font-medium text-blue-700 hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                >
                  Clear prefix filter
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {words.map((word, index) => {
                const isSelected = selectedWord === word;
                return (
                  <button
                    key={word}
                    type="button"
                    onClick={() => loadDefinition(word)}
                    className={`w-full py-2.5 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                      isSelected
                        ? 'bg-blue-50/70 -mx-2 px-2'
                        : 'hover:bg-slate-50/70 -mx-2 px-2'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0 w-7">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-sm truncate ${
                          isSelected
                            ? 'font-semibold text-blue-950'
                            : 'font-medium text-slate-900'
                        }`}
                      >
                        {word}
                      </span>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-blue-700' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Left Pane Pagination Footer */}
        <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {debouncedPrefix
              ? `Showing ${words.length.toLocaleString()} of ${matchingCount.toLocaleString()} matching`
              : totalInCategory !== null
              ? `Showing ${words.length.toLocaleString()} of ${totalInCategory.toLocaleString()} words`
              : `Showing ${words.length.toLocaleString()} words`}
          </span>

          {nextCursor ? (
            <button
              type="button"
              disabled={isLoadingMore || isLoadingWords}
              onClick={() => fetchWordPage(category, debouncedPrefix, nextCursor, true)}
              className="px-3.5 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:bg-slate-100 disabled:text-slate-400 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {isLoadingMore && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{isLoadingMore ? 'Loading...' : 'Load more'}</span>
            </button>
          ) : (
            <span className="text-xs text-slate-400">
              {words.length > 0 ? 'End of list' : 'Nouns excluded'}
            </span>
          )}
        </div>
      </section>

      {/* Right Pane: Built-in Local Lexicon Definition (Non-Noun Only) */}
      <section className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[460px] lg:max-h-[680px]">
        {/* Header Bar */}
        <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
              Lexicon Definition
            </span>
            {selectedWord && (
              <span className="text-xs text-slate-500 truncate">
                / {selectedWord}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {definitionData && definitionData.entries.length > 0 && (
              <button
                type="button"
                onClick={handleCopyDefinition}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {copiedDef ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Definition Body */}
        <div className="flex-1 p-5 flex flex-col justify-between overflow-y-auto gap-5">
          {!selectedWord ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center px-6 gap-2">
              <p className="text-sm text-slate-400">
                Select a word on the left to view its built-in definition.
              </p>
              <p className="text-xs text-slate-400">
                Adjectives · Verbs · Prepositions · Conjunctions · Determiners &amp; Articles
              </p>
            </div>
          ) : isLoadingDef ? (
            <div className="space-y-5" aria-label="Loading definition">
              <div className="pb-4 border-b border-slate-200 space-y-2">
                <div className="h-7 w-44 bg-slate-100 rounded animate-pulse" />
                <div className="h-3.5 w-28 bg-slate-100 rounded animate-pulse" />
              </div>
              <div className="space-y-4">
                <div className="h-3.5 w-24 bg-slate-100 rounded animate-pulse" />
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="h-3.5 w-5 bg-slate-100 rounded animate-pulse mt-1" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-full bg-slate-100 rounded animate-pulse" />
                      <div className="h-4 w-3/4 bg-slate-100 rounded animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : defError ? (
            <div className="flex-1 flex flex-col justify-center">
              <div
                role="alert"
                className="p-4 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 space-y-3"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">{defError}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => loadDefinition(selectedWord)}
                    className="px-3 py-1.5 text-xs font-medium bg-white border border-red-200 text-red-800 hover:bg-red-100/50 rounded-md inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry</span>
                  </button>
                </div>
              </div>
            </div>
          ) : definitionData ? (
            <div className="space-y-5">
              {/* Word Header */}
              <div className="pb-4 border-b border-slate-200 space-y-1">
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
                  {definitionData.word}
                </h2>
                <div className="text-xs text-slate-500">
                  {definitionData.entries.length > 0
                    ? definitionData.entries.map((e) => e.partOfSpeech).join(' · ')
                    : 'No non-noun senses available'}
                </div>
              </div>

              {/* Filtered Non-Noun Definitions Grouped by Part of Speech */}
              {definitionData.entries.length === 0 ? (
                <div className="py-6 space-y-2 text-sm text-slate-600">
                  <p>
                    No non-noun definition is available for &ldquo;{definitionData.word}&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {definitionData.entries.map((group) => (
                    <div key={group.partOfSpeech} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-xs font-semibold text-slate-700">
                          {group.partOfSpeech}
                        </h3>
                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                          {group.definitions.length}{' '}
                          {group.definitions.length === 1 ? 'sense' : 'senses'}
                        </span>
                      </div>

                      <div className="divide-y divide-slate-100 border-t border-slate-100">
                        {group.definitions.map((sense, idx) => (
                          <div
                            key={idx}
                            className="py-3 flex items-baseline gap-3"
                          >
                            <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0 space-y-1.5">
                              <p className="text-sm text-slate-700 leading-relaxed">
                                {sense.definition}
                              </p>
                              {sense.examples.length > 0 && (
                                <div className="space-y-1">
                                  {sense.examples.map((ex, exIdx) => (
                                    <p
                                      key={exIdx}
                                      className="text-xs text-slate-500 italic leading-relaxed"
                                    >
                                      &ldquo;{ex}&rdquo;
                                    </p>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {(definitionData.excludedNounSenses ||
                definitionData.excludedOffensiveSenses) && (
                <p className="text-xs text-slate-400">
                  {definitionData.excludedNounSenses &&
                  definitionData.excludedOffensiveSenses
                    ? 'Noun and offensive/vulgar definitions for this word are excluded from display.'
                    : definitionData.excludedNounSenses
                    ? 'Noun definitions for this word are excluded from display.'
                    : 'Offensive or vulgar senses for this word are excluded from display.'}
                </p>
              )}
            </div>
          ) : null}

          {/* Quiet Attribution Footer */}
          <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
            <span>
              Built-in definitions powered by WordNet 3.1, SCOWL &amp; cuss (MIT). Nouns, numbers, and external API calls excluded.
            </span>
            <span className="font-mono text-slate-400">Local · Zero API</span>
          </div>
        </div>
      </section>
    </div>
  );
};
