import React, { useState, useMemo, useEffect } from 'react';
import { AuthorEra } from '../types';
import { AUTHORS } from '../data/authors';
import { GRAMMATICAL_STYLES } from '../data/grammaticalStyles';
import { Search, ChevronRight, X } from 'lucide-react';

interface AuthorExplorerProps {
  onSelectStyle: (styleId: string) => void;
  activeAuthorModalId: string | null;
  setActiveAuthorModalId: (id: string | null) => void;
  sortBy?: 'name' | 'period';
  clearSignal?: number;
}

const ALL_ERAS: AuthorEra[] = [
  'Classical & Medieval',
  'Renaissance & Early Modern',
  'Enlightenment & 18th Century',
  'Romantic Era',
  'Victorian & 19th Century',
  'Modernist Era',
  'Mid-to-Late 20th Century',
  'Contemporary & Postmodern',
];

export const AuthorExplorer: React.FC<AuthorExplorerProps> = ({
  onSelectStyle,
  setActiveAuthorModalId,
  sortBy = 'name',
  clearSignal = 0,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEra, setSelectedEra] = useState<string>('all');
  const [previewAuthorId, setPreviewAuthorId] = useState<string>(AUTHORS[0]?.id || '');

  useEffect(() => {
    if (clearSignal === 0) return;
    setSearchQuery('');
    setSelectedEra('all');
  }, [clearSignal]);

  const filteredAuthors = useMemo(() => {
    return AUTHORS.filter((author) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        author.name.toLowerCase().includes(q) ||
        author.syntacticVoice.toLowerCase().includes(q) ||
        author.topStyles.some((s) => s.styleName.toLowerCase().includes(q));
      const matchesEra = selectedEra === 'all' || author.era === selectedEra;
      return matchesSearch && matchesEra;
    }).sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return a.id.localeCompare(b.id);
    });
  }, [searchQuery, selectedEra, sortBy]);

  const previewAuthor = useMemo(() => {
    const match = filteredAuthors.find((a) => a.id === previewAuthorId);
    return match || filteredAuthors[0] || null;
  }, [filteredAuthors, previewAuthorId]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch flex-1">
      {/* Left Pane: Search, Era Filter & Authors List */}
      <section className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[420px] lg:max-h-[680px]">
        <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
              Authors
            </span>
            <select
              aria-label="Filter by literary era"
              value={selectedEra}
              onChange={(e) => setSelectedEra(e.target.value)}
              className="h-8 px-2.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer max-w-[210px]"
            >
              <option value="all">All Eras ({AUTHORS.length})</option>
              {ALL_ERAS.map((era) => {
                const count = AUTHORS.filter((a) => a.era === era).length;
                return (
                  <option key={era} value={era}>
                    {era} ({count})
                  </option>
                );
              })}
            </select>
          </div>

          <span className="font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
            {filteredAuthors.length} / {AUTHORS.length}
          </span>
        </div>

        {/* Search Input */}
        <div className="px-5 py-2.5 border-b border-slate-100 flex items-center gap-2">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search author name, syntactic style, or voice traits..."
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

        {/* Scrollable Directory List */}
        <div className="flex-1 overflow-y-auto px-5">
          {filteredAuthors.length === 0 ? (
            <div className="h-full min-h-[240px] flex items-center justify-center text-center text-sm text-slate-400">
              No authors match your search or era filter.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredAuthors.map((author, index) => {
                const isActive = previewAuthor?.id === author.id;
                return (
                  <button
                    key={author.id}
                    type="button"
                    onClick={() => setPreviewAuthorId(author.id)}
                    className={`w-full py-3.5 text-left flex items-start justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                      isActive ? 'bg-blue-50/70 -mx-2 px-2' : 'hover:bg-slate-50/70 -mx-2 px-2'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <div className="font-mono text-xs text-slate-500 truncate">
                          {author.era} · {author.period}
                        </div>
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {author.name}
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {author.syntacticVoice}
                        </p>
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

      {/* Right Pane: Selected Author Top 10 Styles Inspector */}
      <section className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[420px] lg:max-h-[680px]">
        <div className="min-h-[54px] px-5 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
              Top 10 Styles
            </span>
            {previewAuthor && (
              <span className="text-xs text-slate-500 truncate">
                / {previewAuthor.name}
              </span>
            )}
          </div>

          {previewAuthor && (
            <button
              type="button"
              onClick={() => setActiveAuthorModalId(previewAuthor.id)}
              className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Full Profile
            </button>
          )}
        </div>

        <div className="flex-1 p-5 flex flex-col justify-between overflow-y-auto gap-5">
          {!previewAuthor ? (
            <div className="flex-1 flex items-center justify-center text-sm text-slate-400">
              Select an author on the left to inspect their top 10 grammatical styles.
            </div>
          ) : (
            <>
              <div className="space-y-4">
                <div className="pb-4 border-b border-slate-200 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                      {previewAuthor.name}
                    </h2>
                    <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                      {previewAuthor.period}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">{previewAuthor.era}</div>
                  <p className="text-sm text-slate-600 leading-relaxed pt-1">
                    {previewAuthor.syntacticVoice}
                  </p>
                </div>

                <div className="divide-y divide-slate-100">
                  {previewAuthor.topStyles.map((item) => {
                    const styleDef = GRAMMATICAL_STYLES.find(
                      (s) => s.id === item.styleId
                    );

                    return (
                      <div
                        key={item.styleId}
                        className="py-3 flex items-start justify-between gap-3"
                      >
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                            {String(item.rank).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 space-y-0.5">
                            <button
                              type="button"
                              onClick={() => onSelectStyle(item.styleId)}
                              className="text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                            >
                              {item.styleName}
                            </button>
                            <div className="text-xs text-slate-500">
                              Affinity{' '}
                              <span className="font-mono tabular-nums text-slate-700">
                                {item.frequencyScore}/100
                              </span>
                              {styleDef ? ` · ${styleDef.category}` : ''}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectStyle(item.styleId)}
                            className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700">
                  Nominative Fair Use:{' '}
                </span>
                Author names, periods, and modeled stylistic weights are used strictly for educational commentary with no official affiliation or endorsement.
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};
