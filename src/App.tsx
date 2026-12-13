import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { WifiOff, ShieldOff } from 'lucide-react';
import { Header, ActiveTab } from './components/Header';
import { OpeningScreen } from './components/OpeningScreen';
import { WelcomePage } from './components/WelcomePage';
import { AuthorExplorer } from './components/AuthorExplorer';
import { StyleExplorer } from './components/StyleExplorer';
import { WordSection } from './components/WordSection';
import { LexiconSection } from './components/LexiconSection';
import { AuthorDetailModal } from './components/AuthorDetailModal';
import { StyleDetailModal } from './components/StyleDetailModal';
import { InstallGuideModal } from './components/InstallGuideModal';
import { ModalShell } from './components/ModalShell';
import { usePWAInstall } from './hooks/usePWAInstall';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import {
  checkKillSwitch,
  registerServiceWorker,
} from './utils/killSwitch';
import { AUTHORS } from './data/authors';
import { GRAMMATICAL_STYLES } from './data/grammaticalStyles';

const MODE_HEADINGS: Record<ActiveTab, string> = {
  word: 'Which words best describe your day?',
  welcome: 'Daily Syntactic Spotlight',
  lexicon: 'English Non-Noun Lexicon',
  authors: 'Historical Authors Directory',
  styles: 'English Grammatical Styles',
};

const PRIMARY_TABS: Array<{ id: ActiveTab; label: string; tourId?: string }> = [
  { id: 'word', label: 'Words of the Day' },
  { id: 'welcome', label: 'Home' },
  { id: 'lexicon', label: 'Lexicon', tourId: 'lexicon-tab' },
  { id: 'authors', label: 'Authors' },
  { id: 'styles', label: 'Styles' },
];

export default function App() {
  const [showOpeningScreen, setShowOpeningScreen] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('welcome');
  const [authorSortBy, setAuthorSortBy] = useState<'name' | 'period'>('name');
  const [activeAuthorModalId, setActiveAuthorModalId] = useState<string | null>(null);
  const [activeStyleModalId, setActiveStyleModalId] = useState<string | null>(null);
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState<boolean>(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState<boolean>(false);
  const [clearSignal, setClearSignal] = useState<number>(0);

  const [isDecommissioned, setIsDecommissioned] = useState<boolean>(false);
  const isCheckingRef = useRef<boolean>(false);
  const isDecommissionedRef = useRef<boolean>(false);

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const isOnline = useOnlineStatus();

  const runOnlineKillSwitchCheck = useCallback(async () => {
    if (isDecommissionedRef.current || isCheckingRef.current) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

    isCheckingRef.current = true;
    try {
      const result = await checkKillSwitch();
      if (result.status === 'decommissioned') {
        isDecommissionedRef.current = true;
        setIsDecommissioned(true);
      }
    } finally {
      isCheckingRef.current = false;
    }
  }, []);

  useEffect(() => {
    // Register offline-first service worker immediately so the app & lexicon precache for offline use
    void registerServiceWorker();

    // Run non-blocking Kill Switch verification in the background only when online
    void runOnlineKillSwitchCheck();

    const intervalId = window.setInterval(() => {
      if (!isDecommissionedRef.current && navigator.onLine) {
        void runOnlineKillSwitchCheck();
      }
    }, 60_000);

    const handleFocus = () => {
      if (!isDecommissionedRef.current && navigator.onLine) {
        void runOnlineKillSwitchCheck();
      }
    };

    const handleVisibilityChange = () => {
      if (
        document.visibilityState === 'visible' &&
        !isDecommissionedRef.current &&
        navigator.onLine
      ) {
        void runOnlineKillSwitchCheck();
      }
    };

    const handleOnline = () => {
      if (!isDecommissionedRef.current) {
        void runOnlineKillSwitchCheck();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('online', handleOnline);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('online', handleOnline);
    };
  }, [runOnlineKillSwitchCheck]);

  const handleSelectAuthor = useCallback((authorId: string) => {
    setActiveAuthorModalId(authorId);
  }, []);

  const handleSelectStyle = useCallback((styleId: string) => {
    setActiveStyleModalId(styleId);
  }, []);

  const handleClearWorkspace = useCallback(() => {
    setClearSignal((prev) => prev + 1);
  }, []);

  const modalAuthor = useMemo(() => {
    return AUTHORS.find((a) => a.id === activeAuthorModalId) || null;
  }, [activeAuthorModalId]);

  const modalStyle = useMemo(() => {
    return GRAMMATICAL_STYLES.find((s) => s.id === activeStyleModalId) || null;
  }, [activeStyleModalId]);

  const privacyModal = (
    <ModalShell
      isOpen={isPrivacyOpen}
      onClose={() => setIsPrivacyOpen(false)}
      title="Privacy & Terms"
      size="md"
      footer={
        <>
          <span className="text-xs text-slate-400">Syntaxis</span>
          <button
            type="button"
            onClick={() => setIsPrivacyOpen(false)}
            className="px-4 py-2 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Close
          </button>
        </>
      }
    >
      <div className="p-5 space-y-4 text-sm text-slate-600 leading-relaxed">
        <div className="space-y-1">
          <h3 className="text-xs font-semibold text-slate-900">Anonymous Daily Word Survey</h3>
          <p className="text-xs leading-relaxed">
            Daily Word voting uses an anonymous browser identifier stored locally to limit voting to once per day. No accounts, cookies, or personal tracking profiles are created.
          </p>
        </div>

        <div className="space-y-1 pt-3 border-t border-slate-100">
          <h3 className="text-xs font-semibold text-slate-900">Nominative Fair Use &amp; Lexicon Licenses</h3>
          <p className="text-xs leading-relaxed">
            Historical author names, periods, and modeled stylistic profiles are presented solely for educational and comparative syntactic study with no official endorsement or affiliation. All Lexicon entries and definitions are built in locally with zero external API calls using WordNet 3.1 (MIT License), common-vocabulary frequency filtering via SCOWL / wordlist-english (MIT License), offensive-word filtering via cuss (MIT License), and Syntaxis&apos;s built-in closed-class reference lexicon.
          </p>
        </div>
      </div>
    </ModalShell>
  );

  const installModal = (
    <InstallGuideModal
      isOpen={isInstallModalOpen}
      onClose={() => setIsInstallModalOpen(false)}
      isInstallable={isInstallable}
      isInstalled={isInstalled}
      isIOS={isIOS}
      onInstall={install}
    />
  );

  const offlineNotice = !isOnline ? (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-xs"
    >
      <WifiOff className="w-3.5 h-3.5 text-slate-500 shrink-0" />
      <span>Offline mode · Working without internet</span>
    </div>
  ) : null;

  if (isDecommissioned) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] text-slate-900 px-6 antialiased">
        <div className="bg-white border border-slate-200 rounded-xl p-8 max-w-md w-full text-center space-y-5">
          <div className="w-12 h-12 mx-auto rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
            <ShieldOff className="w-5 h-5" strokeWidth={1.75} />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
              Syntaxis Has Been Retired
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              This edition of Syntaxis has been decommissioned and is no longer active. Offline caches and local browser data for this app have been cleared.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed pt-1">
              If you added Syntaxis to your home screen or desktop, you may safely remove the shortcut.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (showOpeningScreen) {
    return (
      <>
        <OpeningScreen
          onOpenWorkspace={() => setShowOpeningScreen(false)}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
          showInstallButton={!isInstalled}
          onOpenInstall={() => setIsInstallModalOpen(true)}
        />
        {offlineNotice}
        {privacyModal}
        {installModal}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 flex flex-col font-sans antialiased selection:bg-blue-100 selection:text-blue-950">
      {/* Main Workspace Top Header */}
      <Header
        onReturnToOpening={() => setShowOpeningScreen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onClearWorkspace={handleClearWorkspace}
        showInstallButton={!isInstalled}
        onOpenInstall={() => setIsInstallModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-8 flex flex-col gap-6">
        {/* Quiet Mode-Specific Heading */}
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance">
          {MODE_HEADINGS[activeTab]}
        </h1>

        {/* Segmented Toolbar Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Primary Mode Switch (Left) */}
          <div
            data-tour="nav-tabs"
            role="tablist"
            aria-label="Workspace modes"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto max-w-full"
          >
            {PRIMARY_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-tour={tab.tourId}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Secondary Mode / Sort Order Switch (Right) */}
          {activeTab === 'authors' && (
            <div
              role="tablist"
              aria-label="Author sort order"
              className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={authorSortBy === 'name'}
                onClick={() => setAuthorSortBy('name')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  authorSortBy === 'name'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                A–Z
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authorSortBy === 'period'}
                onClick={() => setAuthorSortBy('period')}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  authorSortBy === 'period'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Canon Order
              </button>
            </div>
          )}
        </div>

        {/* Active Dual-Pane Workspace */}
        {activeTab === 'word' && <WordSection clearSignal={clearSignal} />}

        {activeTab === 'welcome' && (
          <WelcomePage
            styles={GRAMMATICAL_STYLES}
            onSelectStyleModal={(styleId) => {
              setActiveStyleModalId(styleId);
            }}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'lexicon' && <LexiconSection clearSignal={clearSignal} />}

        {activeTab === 'authors' && (
          <AuthorExplorer
            onSelectStyle={handleSelectStyle}
            activeAuthorModalId={activeAuthorModalId}
            setActiveAuthorModalId={setActiveAuthorModalId}
            sortBy={authorSortBy}
            clearSignal={clearSignal}
          />
        )}

        {activeTab === 'styles' && (
          <StyleExplorer
            onSelectAuthor={handleSelectAuthor}
            activeStyleModalId={activeStyleModalId}
            setActiveStyleModalId={setActiveStyleModalId}
            clearSignal={clearSignal}
          />
        )}
      </main>

      {/* Quiet Main Workspace Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-4 text-center">
        <button
          type="button"
          onClick={() => setIsPrivacyOpen(true)}
          className="text-xs text-slate-400 hover:text-slate-600 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          Privacy &amp; Terms
        </button>
      </footer>

      {/* About Modal */}
      <ModalShell
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        title="About Syntaxis"
        size="md"
        footer={
          <>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              100 Authors · {GRAMMATICAL_STYLES.length} Styles
            </span>
            <button
              type="button"
              onClick={() => setIsAboutOpen(false)}
              className="px-4 py-2 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Done
            </button>
          </>
        }
      >
        <div className="p-5 space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            Syntaxis is an educational reference and writing workspace for studying English grammatical constructions across historical prose.
          </p>
          <div className="divide-y divide-slate-100 border-t border-slate-100 text-xs">
            <div className="py-2.5 flex items-baseline gap-3">
              <span className="font-mono text-slate-400 tabular-nums">01</span>
              <span>Words of the Day with anonymous daily community voting.</span>
            </div>
            <div className="py-2.5 flex items-baseline gap-3">
              <span className="font-mono text-slate-400 tabular-nums">02</span>
              <span>English Non-Noun Lexicon with built-in definitions (WordNet 3.1, MIT — zero external API calls).</span>
            </div>
            <div className="py-2.5 flex items-baseline gap-3">
              <span className="font-mono text-slate-400 tabular-nums">03</span>
              <span>100 historical authors mapped to their top 10 syntactic constructions.</span>
            </div>
            <div className="py-2.5 flex items-baseline gap-3">
              <span className="font-mono text-slate-400 tabular-nums">04</span>
              <span>{GRAMMATICAL_STYLES.length} English clause patterns with formulas, recipes, and curated examples.</span>
            </div>
          </div>
        </div>
      </ModalShell>

      {offlineNotice}
      {privacyModal}
      {installModal}

      {/* Global Author Detail Pop-up */}
      <AuthorDetailModal
        author={modalAuthor}
        isOpen={Boolean(modalAuthor)}
        onClose={() => setActiveAuthorModalId(null)}
        onSelectStyle={handleSelectStyle}
      />

      {/* Global Grammatical Style Detail Pop-up */}
      <StyleDetailModal
        style={modalStyle}
        isOpen={Boolean(modalStyle)}
        onClose={() => setActiveStyleModalId(null)}
        onSelectAuthor={handleSelectAuthor}
      />
    </div>
  );
}
