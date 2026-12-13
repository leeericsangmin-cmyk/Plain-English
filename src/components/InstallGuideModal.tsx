import React, { useState } from 'react';
import { Download, Check } from 'lucide-react';
import { ModalShell } from './ModalShell';

interface InstallGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onInstall: () => Promise<boolean>;
}

export const InstallGuideModal: React.FC<InstallGuideModalProps> = ({
  isOpen,
  onClose,
  isInstallable,
  isInstalled,
  isIOS,
  onInstall,
}) => {
  const [isPrompting, setIsPrompting] = useState(false);
  const [installNote, setInstallNote] = useState<string | null>(null);

  const handleOneTapInstall = async () => {
    setIsPrompting(true);
    setInstallNote(null);
    try {
      const accepted = await onInstall();
      if (accepted) {
        setInstallNote('Syntaxis has been added to your device.');
      } else {
        setInstallNote('Install prompt dismissed. You can install anytime from this menu.');
      }
    } finally {
      setIsPrompting(false);
    }
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Install Syntaxis"
      size="md"
      footer={
        <>
          <span className="text-xs text-slate-400">
            {isInstalled ? 'Installed' : 'Works on iOS, Android & Desktop'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Close
          </button>
        </>
      }
    >
      <div className="p-5 space-y-5 text-sm text-slate-600 leading-relaxed">
        <p className="text-xs text-slate-600 leading-relaxed">
          Add Syntaxis to your home screen or desktop for full-screen, offline-ready access — even in airplane mode.
        </p>
        {isInstalled ? (
          <div className="p-3.5 rounded-lg bg-blue-50/70 border border-blue-200 text-xs text-blue-950 flex items-center gap-2">
            <Check className="w-4 h-4 text-blue-700 shrink-0" />
            <span>Syntaxis is already running in installed app mode.</span>
          </div>
        ) : isInstallable ? (
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs font-semibold text-slate-900">Ready for one-tap install</div>
              <p className="text-xs text-slate-600">
                Install Syntaxis directly through your browser.
              </p>
            </div>
            <button
              type="button"
              disabled={isPrompting}
              onClick={handleOneTapInstall}
              className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 rounded-lg transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isPrompting ? 'Opening...' : 'Install App'}</span>
            </button>
          </div>
        ) : null}

        {installNote && (
          <div className="p-3 rounded-lg bg-blue-50/70 border border-blue-200 text-xs text-blue-950">
            {installNote}
          </div>
        )}

        {/* iOS Safari Steps */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-xs font-semibold text-slate-900">
              iPhone &amp; iPad (Safari)
            </h3>
            {isIOS && (
              <span className="text-xs text-blue-700 font-medium">Detected device</span>
            )}
          </div>
          <div className="divide-y divide-slate-100 border-t border-slate-100 text-xs">
            <div className="py-2 flex items-baseline gap-3">
              <span className="font-mono text-slate-400 tabular-nums shrink-0">01</span>
              <span>
                Tap the <strong className="font-semibold text-slate-900">Share</strong> button in Safari&rsquo;s toolbar.
              </span>
            </div>
            <div className="py-2 flex items-baseline gap-3">
              <span className="font-mono text-slate-400 tabular-nums shrink-0">02</span>
              <span>
                Scroll down and tap <strong className="font-semibold text-slate-900">Add to Home Screen</strong>.
              </span>
            </div>
            <div className="py-2 flex items-baseline gap-3">
              <span className="font-mono text-slate-400 tabular-nums shrink-0">03</span>
              <span>
                Tap <strong className="font-semibold text-slate-900">Add</strong> in the top-right corner to place Syntaxis on your home screen.
              </span>
            </div>
          </div>
        </div>

        {/* Android Chrome & Desktop Steps */}
        <div className="space-y-2 pt-3 border-t border-slate-100">
          <h3 className="text-xs font-semibold text-slate-900">
            Android (Chrome) &amp; Desktop
          </h3>
          <div className="divide-y divide-slate-100 border-t border-slate-100 text-xs">
            <div className="py-2 flex items-baseline gap-3">
              <span className="font-mono text-slate-400 tabular-nums shrink-0">01</span>
              <span>
                Tap <strong className="font-semibold text-slate-900">Install App</strong> above when available, or open Chrome&rsquo;s menu (<span className="font-mono">⋮</span>).
              </span>
            </div>
            <div className="py-2 flex items-baseline gap-3">
              <span className="font-mono text-slate-400 tabular-nums shrink-0">02</span>
              <span>
                Select <strong className="font-semibold text-slate-900">Add to Home screen</strong> or <strong className="font-semibold text-slate-900">Install app</strong> and confirm.
              </span>
            </div>
          </div>
        </div>

        {/* In-App Browser Reminder */}
        <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
          <strong className="font-semibold text-slate-800">Opened from another app?</strong>{' '}
          If you opened Syntaxis inside an in-app browser (Instagram, TikTok, Messages, or Gmail), open the link in <strong className="font-semibold text-slate-800">Safari</strong> or <strong className="font-semibold text-slate-800">Chrome</strong> first to install it.
        </div>
      </div>
    </ModalShell>
  );
};
