import React, { useState, useEffect, useMemo } from 'react';
import {
  Check,
  ExternalLink,
  Copy,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { WiktionaryWord, DailyWordSurvey } from '../types';
import { getDailyWords, getTodayKey, getBaselineVotes } from '../data/wiktionaryWords';
import { getFormattedToday } from '../utils/dailySelection';

function getAnonymousClientId(): string {
  const STORAGE_KEY = 'syntaxis_anon_client_id';
  try {
    let id = localStorage.getItem(STORAGE_KEY);
    if (!id) {
      id = 'anon_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
      localStorage.setItem(STORAGE_KEY, id);
    }
    return id;
  } catch {
    return 'anon_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
  }
}

interface WordSectionProps {
  clearSignal?: number;
}

export const WordSection: React.FC<WordSectionProps> = ({ clearSignal = 0 }) => {
  const todayKey = useMemo(() => getTodayKey(), []);
  const todayFormatted = useMemo(() => getFormattedToday(), []);
  const defaultWords = useMemo(() => getDailyWords(todayKey), [todayKey]);

  const [words, setWords] = useState<WiktionaryWord[]>(defaultWords);
  const [votes, setVotes] = useState<Record<string, number>>(() =>
    getBaselineVotes(todayKey, defaultWords)
  );
  const [totalVotes, setTotalVotes] = useState<number>(() => {
    const base = getBaselineVotes(todayKey, defaultWords);
    return Object.values(base).reduce((a, b) => a + b, 0);
  });

  // None selected by default until user clicks one of the four words (or has already voted today)
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [inspectedWordId, setInspectedWordId] = useState<string | null>(null);
  const [userVotedWordId, setUserVotedWordId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  // Respond to header Clear button without overwriting an already-cast daily vote
  useEffect(() => {
    if (clearSignal === 0) return;
    if (!userVotedWordId) {
      setSelectedWordId(null);
      setInspectedWordId(null);
      setFeedbackMessage(null);
      setErrorMessage(null);
    } else {
      setInspectedWordId(userVotedWordId);
      setFeedbackMessage(null);
      setErrorMessage(null);
    }
  }, [clearSignal, userVotedWordId]);

  useEffect(() => {
    let storedVote: string | null = null;
    try {
      storedVote = localStorage.getItem(`syntaxis_word_vote_${todayKey}`);
    } catch {
      storedVote = null;
    }
    if (storedVote) {
      setUserVotedWordId(storedVote);
      setSelectedWordId(storedVote);
      setInspectedWordId(storedVote);
      setVotes((prev) => ({
        ...prev,
        [storedVote]: (prev[storedVote] || 0) + 1,
      }));
      setTotalVotes((prev) => prev + 1);
    }
  }, [todayKey]);

  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return;
    }

    let isMounted = true;
    async function fetchSurvey() {
      try {
        const res = await fetch(`/api/words/today?date=${todayKey}`);
        if (!res.ok) return;
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) return;
        const data: DailyWordSurvey = await res.json();
        if (isMounted && data) {
          if (data.words && data.words.length === 4) {
            setWords(data.words);
          }
          if (data.votes) {
            setVotes(data.votes);
            setTotalVotes(data.totalVotes);
          }
        }
      } catch {
        // Fallback to deterministic local baseline
      }
    }

    fetchSurvey();
    return () => {
      isMounted = false;
    };
  }, [todayKey]);

  const handleWordClick = (word: WiktionaryWord) => {
    setInspectedWordId(word.id);
    setErrorMessage(null);
    if (!userVotedWordId) {
      setSelectedWordId(word.id);
    }
  };

  const handleVoteSubmit = async () => {
    if (!selectedWordId) {
      setErrorMessage('Please select one of the four words first.');
      return;
    }

    if (userVotedWordId) {
      setFeedbackMessage('You have already voted today. You can vote again tomorrow.');
      return;
    }

    setIsSubmitting(true);
    setFeedbackMessage(null);
    setErrorMessage(null);

    const clientId = getAnonymousClientId();

    try {
      const res = await fetch('/api/words/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wordId: selectedWordId,
          clientId,
          date: todayKey,
        }),
      });

      const data = await res.json();

      if (res.ok || res.status === 409) {
        try {
          localStorage.setItem(`syntaxis_word_vote_${todayKey}`, selectedWordId);
        } catch {
          // Ignore storage quota / privacy mode errors
        }
        setUserVotedWordId(selectedWordId);

        if (data.survey) {
          setVotes(data.survey.votes);
          setTotalVotes(data.survey.totalVotes);
        } else {
          setVotes((prev) => ({
            ...prev,
            [selectedWordId]: (prev[selectedWordId] || 0) + 1,
          }));
          setTotalVotes((prev) => prev + 1);
        }

        if (res.status === 409) {
          setFeedbackMessage('You have already voted today. Showing today’s community results.');
        } else {
          setFeedbackMessage('Your anonymous vote has been recorded.');
        }
      } else {
        throw new Error(data.error || 'Failed to submit vote');
      }
    } catch {
      try {
        localStorage.setItem(`syntaxis_word_vote_${todayKey}`, selectedWordId);
      } catch {
        // Ignore storage errors
      }
      setUserVotedWordId(selectedWordId);
      setVotes((prev) => ({
        ...prev,
        [selectedWordId]: (prev[selectedWordId] || 0) + 1,
      }));
      setTotalVotes((prev) => prev + 1);
      setFeedbackMessage('Your anonymous vote has been recorded locally.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inspectedWord = inspectedWordId
    ? words.find((w) => w.id === inspectedWordId) || null
    : null;
  const chosenWord =
    userVotedWordId || selectedWordId
      ? words.find((w) => w.id === (userVotedWordId || selectedWordId)) || null
      : null;

  const userWordVotes = chosenWord ? votes[chosenWord.id] || 0 : 0;
  const userWordPercent =
    chosenWord && totalVotes > 0 ? Math.round((userWordVotes / totalVotes) * 100) : 0;

  const handleShare = () => {
    if (!chosenWord) return;
    const text = `Today I chose "${chosenWord.word}" on Syntaxis: "Which words best describe your day?" (${userWordPercent}% of people agreed).`;
    navigator.clipboard.writeText(text);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch flex-1">
      {/* Left Pane: Four Adjectives & Primary Action */}
      <section className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[420px]">
        <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-slate-700">
            Today's Four Adjectives
          </span>
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {todayFormatted}
          </span>
        </div>

        <div className="flex-1 p-5 flex flex-col justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {words.map((w, index) => {
              const isSelected = selectedWordId === w.id;
              const isInspected = inspectedWordId === w.id;
              const isVoted = userVotedWordId === w.id;

              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => handleWordClick(w)}
                  className={`rounded-lg p-4 border text-left transition-colors flex flex-col justify-between min-h-[124px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isVoted || isSelected
                      ? 'bg-blue-50/70 border-blue-200 text-blue-950'
                      : isInspected
                      ? 'bg-slate-50 border-slate-300 text-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60 text-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs text-slate-500">{w.category}</span>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="text-xl font-semibold tracking-tight text-slate-900">
                      {w.word}
                    </div>
                  </div>

                  {/* Card Footer: 1-2 synonyms on the left of the selection circle */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <span
                      className="text-xs text-slate-500 italic truncate min-w-0"
                      title={w.synonyms ? w.synonyms.slice(0, 2).join(', ') : undefined}
                    >
                      {w.synonyms && w.synonyms.length > 0
                        ? w.synonyms.slice(0, 2).join(', ')
                        : ''}
                    </span>

                    <span className="shrink-0 flex items-center">
                      {isVoted ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-950">
                          <Check className="w-3.5 h-3.5 text-blue-700" />
                          <span>Your choice</span>
                        </span>
                      ) : isSelected ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-950">
                          <Check className="w-3.5 h-3.5 text-blue-700" />
                          <span>Selected</span>
                        </span>
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-slate-300 inline-block" />
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {feedbackMessage && (
            <div className="p-3.5 rounded-lg bg-blue-50/70 border border-blue-200 text-xs text-blue-950 flex items-center justify-between gap-3">
              <span>{feedbackMessage}</span>
              <button
                type="button"
                onClick={() => setFeedbackMessage(null)}
                className="text-xs text-slate-500 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>

        {/* Left Pane Bottom Bar */}
        <div className="px-5 py-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            {userVotedWordId && chosenWord
              ? `Voted today: ${chosenWord.word}`
              : chosenWord
              ? `Selected: ${chosenWord.word}`
              : 'No word selected'}
          </span>

          {!userVotedWordId ? (
            <button
              type="button"
              onClick={handleVoteSubmit}
              disabled={isSubmitting || !selectedWordId}
              className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isSubmitting ? 'Submitting...' : 'This is the word!'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleShare}
              className="px-3.5 py-2 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Result</span>
                </>
              )}
            </button>
          )}
        </div>
      </section>

      {/* Right Pane: Wiktionary Definition & Anonymous Daily Survey */}
      <section className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[420px]">
        <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
              Wiktionary &amp; Survey
            </span>
            {inspectedWord && (
              <span className="text-xs text-slate-500 truncate">
                / {inspectedWord.word}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {inspectedWord && (
              <a
                href={inspectedWord.wiktionaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>Wiktionary</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <span className="font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
              {totalVotes.toLocaleString()} votes
            </span>
          </div>
        </div>

        <div className="flex-1 p-5 flex flex-col justify-between gap-6 overflow-auto">
          {/* Top Half: Wiktionary Definition (cleanly omits pronunciation, citation, synonyms per prior adjustments) */}
          {!inspectedWord ? (
            <div className="py-10 flex items-center justify-center text-center">
              <p className="text-sm text-slate-400">
                Select one of the four words on the left to read its Wiktionary definition.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="pb-3 border-b border-slate-200 flex items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                    {inspectedWord.word}
                  </h2>
                  <span className="font-mono text-xs text-slate-500 italic">
                    {inspectedWord.partOfSpeech}
                  </span>
                </div>
                <span className="text-xs text-slate-500">{inspectedWord.category}</span>
              </div>

              <div className="divide-y divide-slate-100">
                {inspectedWord.definitions.map((def, idx) => (
                  <div key={idx} className="py-2.5 first:pt-0 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">{def}</p>
                  </div>
                ))}
              </div>

              {inspectedWord.etymology && (
                <div className="bg-slate-50 border border-slate-200 rounded-md px-3 py-2 space-y-1">
                  <div className="text-xs font-semibold text-slate-700">Etymology</div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {inspectedWord.etymology}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Bottom Half: Anonymous Daily Survey Tallies */}
          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                Daily Anonymous Survey
              </span>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                Refreshes tomorrow
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {words.map((w, idx) => {
                const count = votes[w.id] || 0;
                const percentage =
                  totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                const isUserChoice = userVotedWordId === w.id;

                return (
                  <div key={w.id} className="py-2.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span className="font-mono text-slate-400 tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-semibold truncate ${
                            isUserChoice ? 'text-blue-950' : 'text-slate-900'
                          }`}
                        >
                          {w.word}
                        </span>
                        <span className="text-slate-400 hidden sm:inline">
                          / {w.category}
                        </span>
                        {isUserChoice && (
                          <span className="text-blue-700 font-medium">
                            · Your vote
                          </span>
                        )}
                      </div>

                      <div className="font-mono text-slate-600 tabular-nums shrink-0">
                        <span className="font-medium text-slate-900">{percentage}%</span>
                        <span className="text-slate-400 ml-2">
                          ({count.toLocaleString()})
                        </span>
                      </div>
                    </div>

                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isUserChoice ? 'bg-blue-700' : 'bg-slate-900/75'
                        }`}
                        style={{ width: `${Math.max(percentage, 2)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>Anonymous · One vote per day · No sign-in</span>
              <span className="font-mono">en.wiktionary.org</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
