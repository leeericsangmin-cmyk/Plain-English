import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { ModalShell } from './ModalShell';

export interface SentenceBreakdownItem {
  title: string;
  sentence: string;
  targetClause: string;
  explanation: string;
  cadenceEffect?: string;
  formula?: string;
}

interface SentenceBreakdownModalProps {
  item: SentenceBreakdownItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const SentenceBreakdownModal: React.FC<SentenceBreakdownModalProps> = ({
  item,
  isOpen,
  onClose,
}) => {
  const [highlightActive, setHighlightActive] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen || !item) return null;

  const renderInteractiveSnippet = (sentence: string, targetClause: string) => {
    const cleanTarget = (targetClause || '').replace(/^[\s,.;:!?"'“”‘’()—–-]+|[\s,.;:!?"'“”‘’()—–-]+$/g, '').trim();
    if (!cleanTarget) return sentence;

    const lowerSentence = sentence.toLowerCase();
    const idx = lowerSentence.indexOf(cleanTarget.toLowerCase());
    if (idx === -1) return sentence;

    const before = sentence.slice(0, idx);
    const matched = sentence.slice(idx, idx + cleanTarget.length);
    const after = sentence.slice(idx + cleanTarget.length);

    return (
      <>
        {before}
        <span
          onMouseEnter={() => setHighlightActive(true)}
          onMouseLeave={() => setHighlightActive(false)}
          onClick={() => setHighlightActive((prev) => !prev)}
          className={`px-1 py-0.5 rounded transition-colors cursor-pointer ${
            highlightActive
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

  const handleCopy = () => {
    navigator.clipboard.writeText(item.sentence);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={item.title}
      size="lg"
      footer={
        <>
          <button
            type="button"
            onClick={handleCopy}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Sentence</span>
              </>
            )}
          </button>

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
        {/* Source snippet box */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 font-mono text-xs text-slate-900 leading-relaxed">
          {renderInteractiveSnippet(item.sentence, item.targetClause)}
        </div>

        <div className="divide-y divide-slate-100">
          {item.targetClause && (
            <div
              onMouseEnter={() => setHighlightActive(true)}
              onMouseLeave={() => setHighlightActive(false)}
              onClick={() => setHighlightActive((prev) => !prev)}
              className="py-3 first:pt-0 cursor-pointer"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">01</span>
                <div className="space-y-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-700">
                    Target Clause (hover or tap to highlight)
                  </div>
                  <div
                    className={`inline-block font-mono text-xs px-2 py-1 rounded transition-colors ${
                      highlightActive
                        ? 'bg-blue-100 text-blue-950 font-medium'
                        : 'bg-slate-50 text-slate-800 border border-slate-200'
                    }`}
                  >
                    {item.targetClause}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="py-3">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">02</span>
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-700">Syntactic Structure</div>
                <p className="text-sm text-slate-600 leading-relaxed">{item.explanation}</p>
              </div>
            </div>
          </div>

          {item.cadenceEffect && (
            <div className="py-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">03</span>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-700">Cadence Effect</div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.cadenceEffect}</p>
                </div>
              </div>
            </div>
          )}

          {item.formula && (
            <div className="pt-3">
              <div className="bg-blue-50/70 border border-blue-200 rounded-md px-3 py-2 text-xs text-blue-950 font-mono">
                {item.formula}
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
};
