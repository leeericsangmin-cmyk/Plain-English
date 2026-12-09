import React, { useState } from 'react';
import { GrammaticalStyle } from '../types';
import { getStyleOfTheDay, getFormattedToday } from '../utils/dailySelection';
import { InteractiveTour } from './InteractiveTour';
import { ArrowRight, ChevronRight, Copy, Check } from 'lucide-react';
import { ActiveTab } from './Header';

interface WelcomePageProps {
  styles: GrammaticalStyle[];
  onSelectStyleModal: (styleId: string) => void;
  onNavigateTab: (tab: ActiveTab) => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({
  styles,
  onSelectStyleModal,
  onNavigateTab,
}) => {
  const [isTourActive, setIsTourActive] = useState(false);
  const [copiedExample, setCopiedExample] = useState(false);

  const styleOfTheDay = getStyleOfTheDay(styles);
  const todayFormatted = getFormattedToday();

  const styleExample =
    styleOfTheDay.beginnerExampleSentence ||
    styleOfTheDay.exampleSentences?.[0]?.sentence ||
    '';

  const handleCopyExample = () => {
    if (!styleExample) return;
    navigator.clipboard.writeText(styleExample);
    setCopiedExample(true);
    setTimeout(() => setCopiedExample(false), 1800);
  };

  const sections: Array<{
    index: string;
    tab: ActiveTab;
    title: string;
    snippet: string;
    description: string;
  }> = [
    {
      index: '01',
      tab: 'word',
      title: 'Words of the Day',
      snippet: '4 daily Wiktionary adjectives · anonymous survey',
      description: 'Inspect mood, state-of-being, and surroundings adjectives and vote once per day.',
    },
    {
      index: '02',
      tab: 'lexicon',
      title: 'Lexicon',
      snippet: 'Built-in English lexicon · non-noun base words',
      description: 'Browse base adjectives, verbs, prepositions, conjunctions, determiners, and articles with instant built-in definitions.',
    },
    {
      index: '03',
      tab: 'authors',
      title: 'Authors Canon',
      snippet: '100 historical authors · top 10 ranked styles each',
      description: 'Compare syntactic voices across eight historical eras from Classical to Contemporary.',
    },
    {
      index: '04',
      tab: 'styles',
      title: 'Grammatical Styles',
      snippet: `${styles.length} clause constructions · formulas & recipes`,
      description: 'Explore plain-English explanations, structural formulas, and literary examples.',
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch flex-1">
        {/* Left Pane: Grammatical Style of the Day */}
        <section
          data-tour="style-card"
          className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[420px]"
        >
          <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                Grammatical Style of the Day
              </span>
              <span className="text-xs text-slate-500 truncate">
                / {styleOfTheDay.category}
              </span>
            </div>

            <span className="font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
              {todayFormatted}
            </span>
          </div>

          <div className="flex-1 p-5 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h2 className="text-2xl font-semibold tracking-tight text-slate-900 text-balance">
                  {styleOfTheDay.name}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {styleOfTheDay.simpleExplanation}
                </p>
              </div>

              <div className="bg-blue-50/70 border border-blue-200 rounded-md px-3.5 py-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-blue-950">
                    Simple Example
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyExample}
                    className="px-2 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-white rounded inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    {copiedExample ? (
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
                </div>
                <p className="text-sm text-blue-950 leading-relaxed">
                  "{styleExample}"
                </p>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-700">
                  Structural Recipe
                </div>
                <div className="font-mono text-xs bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-slate-700 leading-relaxed">
                  {styleOfTheDay.simpleRecipe}
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => onSelectStyleModal(styleOfTheDay.id)}
              className="px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white hover:bg-blue-700 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>Explore Style</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Right Pane: Syntaxis Index & Guided Tour */}
        <section className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[420px]">
          <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-slate-700">
              Syntaxis Index
            </span>

            <button
              type="button"
              data-tour="guide-btn"
              onClick={() => setIsTourActive(true)}
              className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              How to Navigate
            </button>
          </div>

          <div className="flex-1 p-5 flex flex-col justify-between">
            <div className="divide-y divide-slate-100">
              {sections.map((section) => (
                <button
                  key={section.tab}
                  type="button"
                  onClick={() => onNavigateTab(section.tab)}
                  className="w-full py-3.5 first:pt-0 text-left flex items-start justify-between gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                      {section.index}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <div className="font-mono text-xs text-slate-500">
                        {section.snippet}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {section.title}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {section.description}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 shrink-0 mt-1 transition-colors" />
                </button>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
              <span>100 historical authors · {styles.length} syntactic constructions</span>
              <span className="font-mono text-slate-400 tabular-nums">Daily refresh</span>
            </div>
          </div>
        </section>
      </div>

      <InteractiveTour
        isOpen={isTourActive}
        onClose={() => setIsTourActive(false)}
      />
    </>
  );
};
