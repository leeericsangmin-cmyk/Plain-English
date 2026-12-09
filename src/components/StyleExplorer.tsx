import React, { useState, useMemo, useEffect } from 'react';
import { GRAMMATICAL_STYLES } from '../data/grammaticalStyles';
import { getAllCategories } from '../utils/styleCrossIndex';
import { Search, ChevronRight, Copy, Check, X } from 'lucide-react';
import { SentenceBreakdownModal, SentenceBreakdownItem } from './SentenceBreakdownModal';

interface StyleExplorerProps {
  onSelectAuthor: (authorId: string) => void;
  activeStyleModalId: string | null;
  setActiveStyleModalId: (id: string | null) => void;
  clearSignal?: number;
}

export const StyleExplorer: React.FC<StyleExplorerProps> = ({
  setActiveStyleModalId,
  clearSignal = 0,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [previewStyleId, setPreviewStyleId] = useState<string>(
    GRAMMATICAL_STYLES[0]?.id || ''
  );
  const [copiedFormula, setCopiedFormula] = useState(false);
  const [breakdownItem, setBreakdownItem] = useState<SentenceBreakdownItem | null>(null);

  useEffect(() => {
    if (clearSignal === 0) return;
    setSearchQuery('');
    setSelectedCategory('all');
  }, [clearSignal]);

  const categories = useMemo(() => getAllCategories(), []);

  const filteredStyles = useMemo(() => {
    return GRAMMATICAL_STYLES.filter((style) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        style.name.toLowerCase().includes(q) ||
        style.simpleExplanation.toLowerCase().includes(q) ||
        style.simpleRecipe.toLowerCase().includes(q) ||
        style.formula.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === 'all' || style.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const previewStyle = useMemo(() => {
    const match = filteredStyles.find((s) => s.id === previewStyleId);
    return match || filteredStyles[0] || null;
  }, [filteredStyles, previewStyleId]);

  const handleCopyFormula = () => {
    if (!previewStyle) return;
    navigator.clipboard.writeText(previewStyle.formula);
    setCopiedFormula(true);
    setTimeout(() => setCopiedFormula(false), 1800);
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch flex-1">
        {/* Left Pane: Search, Category Filter & 59 Styles List */}
        <section className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[420px] lg:max-h-[680px]">
          <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                Styles
              </span>
              <select
                aria-label="Filter by syntactic category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="h-8 px-2.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer max-w-[220px]"
              >
                <option value="all">
                  All Categories ({GRAMMATICAL_STYLES.length})
                </option>
                {categories.map((cat) => {
                  const count = GRAMMATICAL_STYLES.filter(
                    (s) => s.category === cat
                  ).length;
                  return (
                    <option key={cat} value={cat}>
                      {cat} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            <span className="font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
              {filteredStyles.length} / {GRAMMATICAL_STYLES.length}
            </span>
          </div>

          <div className="px-5 py-2.5 border-b border-slate-100 flex items-center gap-2">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="Search clause names, explanations, or formulas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-1 text-sm bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="p-1 text-slate-400 hover:text-slate-900 rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto px-5">
            {filteredStyles.length === 0 ? (
              <div className="h-full min-h-[240px] flex items-center justify-center text-center text-sm text-slate-400">
                No grammatical styles match your search or category filter.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredStyles.map((style, index) => {
                  const isActive = previewStyle?.id === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setPreviewStyleId(style.id)}
                      className={`w-full py-3.5 text-left flex items-start justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                        isActive
                          ? 'bg-blue-50/70 -mx-2 px-2'
                          : 'hover:bg-slate-50/70 -mx-2 px-2'
                      }`}
                    >
                      <div className="flex items-baseline gap-3 min-w-0">
                        <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <div className="font-mono text-xs text-slate-500 truncate">
                            {style.formula}
                          </div>
                          <div className="text-sm font-semibold text-slate-900 truncate">
                            {style.name}
                          </div>
                          <div className="text-xs text-slate-500 truncate">
                            {style.category}
                          </div>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 mt-1 ${
                          isActive ? 'text-blue-700' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Right Pane: Selected Style Blueprint & Examples */}
        <section className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[420px] lg:max-h-[680px]">
          <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                Blueprint
              </span>
              {previewStyle && (
                <span className="text-xs text-slate-500 truncate">
                  / {previewStyle.name}
                </span>
              )}
            </div>

            {previewStyle && (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyFormula}
                  className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {copiedFormula ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Formula</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStyleModalId(previewStyle.id)}
                  className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Full Detail
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 p-5 flex flex-col justify-between overflow-y-auto gap-5">
            {!previewStyle ? (
              <div className="flex-1 flex items-center justify-center text-sm text-slate-400">
                Select a grammatical style on the left to inspect its formula and examples.
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  <div className="pb-4 border-b border-slate-200 space-y-2.5">
                    <div className="space-y-0.5">
                      <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                        {previewStyle.name}
                      </h2>
                      <div className="text-xs text-slate-500">
                        {previewStyle.category}
                      </div>
                    </div>

                    <div className="font-mono text-xs bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-slate-800">
                      {previewStyle.formula}
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {previewStyle.simpleExplanation}
                    </p>
                  </div>

                  {/* Simple Example Callout */}
                  <div className="bg-blue-50/70 border border-blue-200 rounded-md px-3 py-2.5 space-y-1">
                    <div className="text-xs font-semibold text-blue-950">
                      Simple Example
                    </div>
                    <p className="text-sm text-blue-950 leading-relaxed">
                      "
                      {previewStyle.beginnerExampleSentence ||
                        previewStyle.exampleSentences?.[0]?.sentence ||
                        previewStyle.abstractPattern}
                      "
                    </p>
                  </div>

                  {/* Step-by-Step Recipe */}
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-slate-700">
                      How to Build It
                    </div>
                    <div className="font-mono text-xs bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-slate-700 leading-relaxed">
                      {previewStyle.simpleRecipe}
                    </div>
                  </div>

                  {/* Clickable Sample Sentences */}
                  <div className="space-y-1 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700">
                        Sample Sentences
                      </span>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {previewStyle.exampleSentences.length} total
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {previewStyle.exampleSentences.slice(0, 4).map((ex, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setBreakdownItem({
                              title: `${previewStyle.name} — Example ${String(idx + 1).padStart(2, '0')}`,
                              sentence: ex.sentence,
                              targetClause: ex.targetClause,
                              explanation: ex.explanation,
                              cadenceEffect: ex.cadenceEffect,
                              formula: previewStyle.formula,
                            })
                          }
                          className="w-full py-3 text-left flex items-start justify-between gap-3 hover:bg-slate-50/80 -mx-2 px-2 rounded transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          <div className="flex items-baseline gap-3 min-w-0">
                            <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0 space-y-1">
                              <div className="font-mono text-xs text-slate-500 truncate">
                                {ex.targetClause}
                              </div>
                              <p className="text-sm text-slate-900 leading-relaxed">
                                {ex.sentence}
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>Click any sample row to inspect clause breakdown</span>
                  <button
                    type="button"
                    onClick={() => setActiveStyleModalId(previewStyle.id)}
                    className="font-semibold text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                  >
                    View all {previewStyle.exampleSentences.length}
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      </div>

      <SentenceBreakdownModal
        item={breakdownItem}
        isOpen={Boolean(breakdownItem)}
        onClose={() => setBreakdownItem(null)}
      />
    </>
  );
};
