import React from 'react';
import { ArrowRight, Download, Feather } from 'lucide-react';

interface OpeningScreenProps {
  onOpenWorkspace: () => void;
  onOpenPrivacy: () => void;
  showInstallButton?: boolean;
  onOpenInstall?: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  onOpenWorkspace,
  onOpenPrivacy,
  showInstallButton = false,
  onOpenInstall,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-950">
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-xl w-full text-center space-y-8">
          <div className="space-y-4">
            <div className="w-14 h-14 mx-auto rounded-xl shadow-xs bg-slate-900 text-white flex items-center justify-center">
              <Feather className="w-6 h-6" strokeWidth={1.75} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
              Syntaxis
            </h1>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenWorkspace}
              className="px-6 py-3 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <span>Open Syntaxis</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {showInstallButton && onOpenInstall && (
              <button
                type="button"
                onClick={onOpenInstall}
                className="px-5 py-3 text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4" />
                <span>Install App</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <footer className="px-6 py-5 text-center">
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="text-xs text-slate-400 hover:text-slate-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          Privacy &amp; Terms
        </button>
      </footer>
    </div>
  );
};
