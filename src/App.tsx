import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Feather, WifiOff, AlertCircle, RefreshCw, ShieldOff } from 'lucide-react';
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
import {
  checkKillSwitch,
  registerServiceWorker,
  type KillSwitchStatus,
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

  const [killSwitchStatus, setKillSwitchStatus] = useState<KillSwitchStatus>('checking');
  const [isRetryingCheck, setIsRetryingCheck] = useState<boolean>(false);
  const isCheckingRef = useRef<boolean>(false);
  const isDecommissionedRef = useRef<boolean>(false);

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const runAvailabilityCheck = useCallback(async (isManualRetry = false) => {
    if (isDecommissionedRef.current || isCheckingRef.current) return;
    isCheckingRef.current = true;
    if (isManualRetry) {
      setIsRetryingCheck(true);
    }

    try {
      const result = await checkKillSwitch();
      if (result.status === 'decommissioned') {
        isDecommissionedRef.current = true;
      }
      setKillSwitchStatus(result.status);
      if (result.status === 'active') {
        void registerServiceWorker();
      }
    } finally {
      isCheckingRef.current = false;
      if (isManualRetry) {
        setIsRetryingCheck(false);
      }
    }
  }, []);

  useEffect(() => {
    void runAvailabilityCheck(false);

    const intervalId = window.setInterval(() => {
      if (!isDecommissionedRef.current) {
        void runAvailabilityCheck(false);
      }
    }, 60_000);

    const handleFocus = () => {
      if (!isDecommissionedRef.current) {
        void runAvailabilityCheck(false);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && !isDecommissionedRef.current) {
        void runAvailabilityCheck(false);
      }
    };

    const handleOnline = () => {
      if (!isDecommissionedRef.current) {
        void runAvailabilityCheck(false);
      }
    };

    const handleOffline = () => {
      if (!isDecommissionedRef.current) {
        setKillSwitchStatus('offline_locked');
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [runAvailabilityCheck]);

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

  if (killSwitchStatus !== 'active') {
    if (killSwitchStatus === 'checking') {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] text-slate-900 px-6 antialiased">
          <div className="max-w-sm w-full text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Feather className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div className="space-y-1">
              <h1 className="text-lg font-semibold tracking-tight text-slate-900">Syntaxis</h1>
              <p className="text-xs text-slate-500">Verifying availability&hellip;</p>
            </div>
          </div>
        </div>
      );
    }

    if (killSwitchStatus === 'decommissioned') {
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

    const statusConfig =
      killSwitchStatus === 'offline_locked'
        ? {
            icon: <WifiOff className="w-5 h-5" strokeWidth={1.75} />,
            title: 'Internet Connection Required',
            body: 'Syntaxis requires an active internet connection to verify availability. Your local browser data has been kept intact.',
            primaryLabel: 'Retry',
            showReload: false,
          }
        : killSwitchStatus === 'auth_refresh_required'
          ? {
              icon: <RefreshCw className="w-5 h-5" strokeWidth={1.75} />,
              title: 'Session Refresh Required',
              body: 'Your session needs to be refreshed before Syntaxis can verify availability. Your local browser data has not been cleared.',
              primaryLabel: 'Retry Check',
              showReload: true,
            }
          : {
              icon: <AlertCircle className="w-5 h-5" strokeWidth={1.75} />,
              title: 'Temporarily Unavailable',
              body: 'Syntaxis could not reach the server right now. This may be a brief wake-up or network hiccup—your local data has been preserved.',
              primaryLabel: 'Retry',
              showReload: false,
            };

    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] text-slate-900 px-6 antialiased">
        <div className="bg-white border border-slate-200 rounded-xl p-8 max-w-md w-full text-center space-y-5">
          <div className="w-12 h-12 mx-auto rounded-xl bg-slate-900 text-white flex items-center justify-center">
            {statusConfig.icon}
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-semibold tracking-tight text-slate-900">
              {statusConfig.title}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">{statusConfig.body}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              disabled={isRetryingCheck}
              onClick={() => void runAvailabilityCheck(true)}
              className="px-5 py-2.5 text-xs font-semibold bg-slate-900 text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {isRetryingCheck ? 'Checking...' : statusConfig.primaryLabel}
            </button>
            {statusConfig.showReload && (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                Reload App
              </button>
            )}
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
