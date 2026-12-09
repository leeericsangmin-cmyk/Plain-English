import React, { useState } from 'react';
import { GrammaticalStyle } from '../types';
import { Copy, Check } from 'lucide-react';
import { ModalShell } from './ModalShell';

interface StyleDetailModalProps {
  style: GrammaticalStyle | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectAuthor?: (authorId: string) => void;
}

export const StyleDetailModal: React.FC<StyleDetailModalProps> = ({
  style,
  isOpen,
  onClose,
}) => {
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null);
  const [hoveredExampleIdx, setHoveredExampleIdx] = useState<number | null>(null);

  if (!isOpen || !style) return null;

  const firstExample =
    style.exampleSentences && style.exampleSentences.length > 0
      ? style.exampleSentences[0]
      : null;
  const simpleSentence = style.beginnerExampleSentence || firstExample?.sentence || '';

  const handleCopy = (text: string, id: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedIdx(id);
    setTimeout(() => setCopiedIdx(null), 1600);
  };

  const renderHighlightedSentence = (
    sentence: string,
    targetClause: string | undefined,
    isEmphasized: boolean
  ) => {
    if (!targetClause || !sentence) return sentence;
    const trimmed = targetClause.trim();
    if (!trimmed) return sentence;

    const lowerSentence = sentence.toLowerCase();
    let index = lowerSentence.indexOf(trimmed.toLowerCase());
    let matchLen = trimmed.length;

    if (index === -1) {
      const stripped = trimmed.replace(
        /^[\s,.;:!?"'“”‘’()—–-]+|[\s,.;:!?"'“”‘’()—–-]+$/g,
        ''
      );
      if (stripped) {
        index = lowerSentence.indexOf(stripped.toLowerCase());
        matchLen = stripped.length;
      }
    }

    if (index === -1) return sentence;

    const before = sentence.slice(0, index);
    const matched = sentence.slice(index, index + matchLen);
    const after = sentence.slice(index + matchLen);

    return (
      <>
        {before}
        <span
          className={`px-1 py-0.5 rounded transition-colors ${
            isEmphasized
              ? 'bg-blue-100 text-blue-950 font-medium'
              : 'bg-blue-50/70 text-blue-950 border-b border-blue-200'
          }`}
        >
          {matched}
        </span>
        {after}
      </>
    );
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={style.name}
      size="xl"
      footer={
        <>
          <span className="text-xs text-slate-500">
            Hover or tap any sample clause to highlight its structure.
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
        {/* Category & formula snippet */}
        <div className="pb-4 border-b border-slate-200 space-y-3">
          <div className="text-xs text-slate-500">
            <span>{style.category}</span>
            <span className="mx-2 text-slate-300">/</span>
            <span>{style.syntacticFunction}</span>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 font-mono text-xs text-slate-900">
            {style.formula}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {style.simpleExplanation}
          </p>
        </div>

        {/* Simple Everyday Example & Recipe */}
        <div className="space-y-3">
          <div className="bg-blue-50/70 border border-blue-200 rounded-lg px-4 py-3 flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-blue-950">Simple Everyday Example</div>
              <p className="text-sm text-blue-950 leading-relaxed">"{simpleSentence}"</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy(simpleSentence, 'simple')}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-white rounded-md inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {copiedIdx === 'simple' ? (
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
          </div>

          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-700">Step-by-Step Recipe</div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 font-mono text-xs text-slate-700 leading-relaxed">
              {style.simpleRecipe}
            </div>
          </div>
        </div>

        {/* Sample Sentences List with hover/tap highlighting */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-slate-700">Sample Sentences</h3>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {style.exampleSentences.length} examples
            </span>
          </div>

          <div className="divide-y divide-slate-100 border-t border-slate-100">
            {style.exampleSentences.map((example, idx) => {
              const isHighlighted = hoveredExampleIdx === idx;

              return (
                <div key={idx} className="py-3.5 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="space-y-1.5 min-w-0">
                        <p className="text-sm text-slate-900 leading-relaxed">
                          {renderHighlightedSentence(
                            example.sentence,
                            example.targetClause,
                            isHighlighted
                          )}
                        </p>

                        <div
                          onMouseEnter={() => setHoveredExampleIdx(idx)}
                          onMouseLeave={() => setHoveredExampleIdx(null)}
                          onClick={() =>
                            setHoveredExampleIdx((prev) => (prev === idx ? null : idx))
                          }
                          className="cursor-pointer space-y-1"
                        >
                          <div className="text-xs text-slate-500">
                            <span className="font-semibold text-slate-700">Clause: </span>
                            <span
                              className={`font-mono px-1.5 py-0.5 rounded transition-colors ${
                                isHighlighted
                                  ? 'bg-blue-100 text-blue-950 font-medium'
                                  : 'bg-slate-50 text-slate-700'
                              }`}
                            >
                              {example.targetClause}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {example.explanation}
                          </p>
                          {example.cadenceEffect && (
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Cadence: {example.cadenceEffect}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(example.sentence, `ex-${idx}`)}
                        className="px-2 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                        title="Copy example sentence"
                      >
                        {copiedIdx === `ex-${idx}` ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ModalShell>
  );
};
