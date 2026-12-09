import React from 'react';
import { Author } from '../types';
import { GRAMMATICAL_STYLES } from '../data/grammaticalStyles';
import { ChevronRight } from 'lucide-react';
import { ModalShell } from './ModalShell';

interface AuthorDetailModalProps {
  author: Author | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectStyle: (styleId: string) => void;
}

export const AuthorDetailModal: React.FC<AuthorDetailModalProps> = ({
  author,
  isOpen,
  onClose,
  onSelectStyle,
}) => {
  if (!isOpen || !author) return null;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={author.name}
      size="xl"
      footer={
        <>
          <span className="text-xs text-slate-500">
            10 modeled syntactic styles for educational study
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Done
          </button>
        </>
      }
    >
      <div className="p-5 space-y-5">
        {/* Author metadata & voice summary */}
        <div className="pb-4 border-b border-slate-200 space-y-2">
          <div className="text-xs text-slate-500 font-mono tabular-nums">
            <span>{author.era}</span>
            <span className="mx-2 text-slate-300">/</span>
            <span>{author.period}</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{author.syntacticVoice}</p>
        </div>

        {/* Top 10 ranked styles */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-semibold text-slate-700">
              Top 10 Grammatical Styles Ranked
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              Relative affinity index
            </span>
          </div>

          <div className="divide-y divide-slate-100 border-t border-slate-100">
            {author.topStyles.map((item) => {
              const styleDef = GRAMMATICAL_STYLES.find((s) => s.id === item.styleId);
              const sampleSentence =
                styleDef?.beginnerExampleSentence ||
                styleDef?.exampleSentences?.[0]?.sentence ||
                styleDef?.abstractPattern ||
                '';

              return (
                <div key={item.styleId} className="py-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                        {String(item.rank).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectStyle(item.styleId);
                              onClose();
                            }}
                            className="text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                          >
                            {item.styleName}
                          </button>
                          {styleDef && (
                            <span className="text-xs text-slate-400">
                              / {styleDef.category}
                            </span>
                          )}
                        </div>
                        {sampleSentence && (
                          <p className="font-mono text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 leading-relaxed">
                            {sampleSentence}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {item.frequencyScore}/100
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectStyle(item.styleId);
                            onClose();
                          }}
                          className="px-2.5 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-md inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        >
                          <span>Inspect</span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nominative Fair Use disclaimer */}
        <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 leading-relaxed">
          <span className="font-semibold text-slate-700">Nominative Fair Use: </span>
          Author names, historical eras, and stylistic analyses are referenced strictly for educational and comparative linguistic study. Syntaxis is independent and not affiliated with or endorsed by {author.name} or any literary estate or publisher.
        </div>
      </div>
    </ModalShell>
  );
};
