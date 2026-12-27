import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AcademicsPage } from './components/AcademicsPage';
import { AchievementsPage } from './components/AchievementsPage';
import { ContactPage } from './components/ContactPage';
import { CustomSubpartPage } from './components/CustomSubpartPage';
import { GalleryPage } from './components/GalleryPage';
import { HomePage } from './components/HomePage';
import { KvFooter } from './components/KvFooter';
import { KvHeader } from './components/KvHeader';
import { PortfolioMenuDrawer } from './components/PortfolioMenuDrawer';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import {
  DEFAULT_PROFILE,
  INITIAL_CUSTOM_SUBPARTS,
  KV_STORAGE_KEYS,
} from './data/kvData';
import type {
  CustomSubpart,
  CustomSubpartEntry,
  EducatorProfile,
  InquirySubmission,
  ParsedRoute,
  SubpartCategory,
  ThemeMode,
} from './types/kvPortfolio';
import { buildHashRoute, parseHashRoute } from './utils/portfolioRouter';
import {
  createCustomSubpart,
  createInquiryRecord,
  mergeProfileUpdate,
  safeLoadJson,
  safeSaveJson,
} from './utils/subpartStore';

function loadInitialTheme(): ThemeMode {
  try {
    return window.localStorage.getItem(KV_STORAGE_KEYS.theme) === 'dark'
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseHashRoute(window.location.hash),
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [profile, setProfile] = useState<EducatorProfile>(() =>
    safeLoadJson<EducatorProfile>(KV_STORAGE_KEYS.profile, DEFAULT_PROFILE),
  );
  const [customSubparts, setCustomSubparts] = useState<CustomSubpart[]>(() =>
    safeLoadJson<CustomSubpart[]>(
      KV_STORAGE_KEYS.subparts,
      INITIAL_CUSTOM_SUBPARTS,
    ),
  );
  const [inquiries, setInquiries] = useState<InquirySubmission[]>(() =>
    safeLoadJson<InquirySubmission[]>(KV_STORAGE_KEYS.inquiries, []),
  );

  // Sync URL hash changes (Back/Forward browser buttons)
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(KV_STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  // Persist user-editable data locally
  useEffect(() => {
    safeSaveJson(KV_STORAGE_KEYS.profile, profile);
  }, [profile]);

  useEffect(() => {
    safeSaveJson(KV_STORAGE_KEYS.subparts, customSubparts);
  }, [customSubparts]);

  useEffect(() => {
    safeSaveJson(KV_STORAGE_KEYS.inquiries, inquiries);
  }, [inquiries]);

  const navigateTo = (next: ParsedRoute) => {
    const targetHash = buildHashRoute(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleCreateSubpart = (input: {
    title: string;
    category: SubpartCategory;
    year: string;
    summary: string;
    initialEntry?: string;
  }) => {
    const created = createCustomSubpart(input, customSubparts);
    setCustomSubparts((prev) => [...prev, created]);
    setMenuOpen(false);
    navigateTo({ page: 'subpart', subpartId: created.id });
  };

  const handleDeleteSubpart = (id: string) => {
    setCustomSubparts((prev) => prev.filter((item) => item.id !== id));
    if (route.page === 'subpart' && route.subpartId === id) {
      navigateTo({ page: 'home' });
    }
  };

  const handleAddSubpartEntry = (
    subpartId: string,
    entry: Omit<CustomSubpartEntry, 'id'>,
  ) => {
    setCustomSubparts((prev) =>
      prev.map((sp) =>
        sp.id === subpartId
          ? {
              ...sp,
              entries: [
                ...sp.entries,
                {
                  ...entry,
                  id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                },
              ],
            }
          : sp,
      ),
    );
  };

  const handleDeleteSubpartEntry = (subpartId: string, entryId: string) => {
    setCustomSubparts((prev) =>
      prev.map((sp) =>
        sp.id === subpartId
          ? { ...sp, entries: sp.entries.filter((e) => e.id !== entryId) }
          : sp,
      ),
    );
  };

  const activeSubpart =
    route.page === 'subpart' && route.subpartId
      ? customSubparts.find((sp) => sp.id === route.subpartId)
      : undefined;

  return (
    <div className="flex min-h-screen flex-col text-[var(--ink-primary)]">
      <KvHeader
        professorName={profile.name}
        customCount={customSubparts.length}
        onNavigate={navigateTo}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            profile={profile}
            customSubparts={customSubparts}
            onNavigate={navigateTo}
            onOpenMenu={() => setMenuOpen(true)}
          />
        )}

        {route.page === 'about' && (
          <AboutPage
            profile={profile}
            onUpdateProfile={(input) =>
              setProfile((prev) => mergeProfileUpdate(prev, input))
            }
            onResetProfile={() => setProfile(DEFAULT_PROFILE)}
          />
        )}

        {route.page === 'academics' && <AcademicsPage />}

        {route.page === 'achievements' && <AchievementsPage />}

        {route.page === 'gallery' && <GalleryPage />}

        {route.page === 'contact' && (
          <ContactPage
            profile={profile}
            inquiries={inquiries}
            onSubmitInquiry={(input) =>
              setInquiries((prev) => [createInquiryRecord(input), ...prev])
            }
            onDeleteInquiry={(id) =>
              setInquiries((prev) => prev.filter((item) => item.id !== id))
            }
          />
        )}

        {route.page === 'subpart' && (
          <CustomSubpartPage
            subpart={activeSubpart}
            onNavigate={navigateTo}
            onAddEntry={handleAddSubpartEntry}
            onDeleteEntry={handleDeleteSubpartEntry}
            onDeleteSubpart={handleDeleteSubpart}
            onOpenMenu={() => setMenuOpen(true)}
          />
        )}
      </main>

      <KvFooter profile={profile} onNavigate={navigateTo} />

      <ScrollToTopButton />

      <PortfolioMenuDrawer
        open={menuOpen}
        route={route}
        schoolName={`${profile.title} · ${profile.school}`}
        customSubparts={customSubparts}
        theme={theme}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigateTo}
        onCreateSubpart={handleCreateSubpart}
        onDeleteSubpart={handleDeleteSubpart}
        onToggleTheme={setTheme}
      />
    </div>
  );
}
