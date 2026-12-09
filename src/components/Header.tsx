import React from 'react';

export type ActiveTab = 'welcome' | 'lexicon' | 'authors' | 'styles' | 'word';

interface HeaderProps {
  onReturnToOpening: () => void;
  onOpenAbout: () => void;
  onClearWorkspace: () => void;
  showInstallButton?: boolean;
  onOpenInstall?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onReturnToOpening,
  onOpenAbout,
  onClearWorkspace,
  showInstallButton = false,
  onOpenInstall,
}) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200/80 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onReturnToOpening}
          className="text-lg font-bold tracking-tight text-slate-900 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          Syntaxis
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAbout}
            className="px-3.5 py-2 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            About
          </button>
          {showInstallButton && onOpenInstall && (
            <button
              type="button"
              onClick={onOpenInstall}
              className="px-3.5 py-2 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Install App
            </button>
          )}
          <button
            type="button"
            onClick={onClearWorkspace}
            className="px-4 py-2 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Clear
          </button>
        </div>
      </div>
    </header>
  );
};
