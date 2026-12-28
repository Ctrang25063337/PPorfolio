/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { LandOfOooBackdrop } from './components/AmbientMotion';
import { CoverPage } from './components/CoverPage';
import { FloatingUtilities } from './components/FloatingUtilities';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LightboxModal } from './components/LightboxModal';
import { ProfileEditModal } from './components/ProfileEditModal';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { ProjectsPage } from './components/ProjectsPage';
import { ReflectionPage } from './components/ReflectionPage';
import { Sidebar } from './components/Sidebar';
import { StarSparkleEffect } from './components/StarSparkleEffect';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import {
  PageRoute,
  PortfolioState,
  ProfileData,
  ProjectItem,
  ReflectionData,
} from './types';

const STORAGE_KEY = 'ooo-portfolio-state-v17';
const PREVIOUS_STORAGE_KEYS = [
  'ooo-portfolio-state-v16',
  'ooo-portfolio-state-v15',
  'ooo-portfolio-state-v14',
  'ooo-portfolio-state-v13',
  'ooo-portfolio-state-v12',
  'ooo-portfolio-state-v11',
  'ooo-portfolio-state-v10',
  'ooo-portfolio-state-v9',
];
const MIGRATED_KEY = 'ooo-portfolio-preserved-edits-v17';
const MIGRATED_BAI1_KEY = 'ooo-portfolio-bai1-sync-v2';
const MIGRATED_ALL_HEADERS_KEY = 'ooo-portfolio-bai2-6-headers-sync-v1';
const THEME_KEY = 'neo-chinese-portfolio-theme';

const LEGACY_DEFAULT_TITLES = new Set([
  'Thao tác cơ bản với tệp tin và thư mục',
  'Tổng quan về trí tuệ nhân tạo',
  'Giao tiếp và hợp tác trong môi trường số',
  'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
  'Sáng tạo nội dung số',
  'An toàn và liêm chính học thuật trong môi trường số',
]);

function mergePreservedProjectHeaders(
  baseProjects: PortfolioState['projects'],
  olderProjects: PortfolioState['projects']
): PortfolioState['projects'] {
  return baseProjects.map((proj) => {
    const prev = olderProjects.find((p) => p.id === proj.id);
    const def = DEFAULT_PORTFOLIO.projects.find((p) => p.id === proj.id);
    if (!prev || !def) return proj;

    const keepTitle =
      proj.title === def.title &&
      prev.title &&
      prev.title !== def.title &&
      !LEGACY_DEFAULT_TITLES.has(prev.title)
        ? prev.title
        : proj.title;

    const keepSubtitle =
      proj.subtitle === def.subtitle &&
      prev.subtitle &&
      prev.subtitle !== def.subtitle &&
      !prev.subtitle.startsWith('Tương ứng tệp ')
        ? prev.subtitle
        : proj.subtitle;

    const currentObjMatchesDefault =
      JSON.stringify(proj.objectives) === JSON.stringify(def.objectives);
    const keepObjectives =
      currentObjMatchesDefault &&
      Array.isArray(prev.objectives) &&
      prev.objectives.length > 0 &&
      JSON.stringify(prev.objectives) !== JSON.stringify(def.objectives)
        ? prev.objectives
        : proj.objectives;

    return {
      ...proj,
      title: keepTitle,
      subtitle: keepSubtitle,
      objectives: keepObjectives,
    };
  });
}

function loadPortfolio(): PortfolioState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let current: PortfolioState = DEFAULT_PORTFOLIO;

    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PortfolioState>;
      if (parsed.profile && Array.isArray(parsed.projects) && parsed.reflection) {
        current = {
          profile: { ...DEFAULT_PORTFOLIO.profile, ...parsed.profile },
          projects: parsed.projects.length === 6 ? parsed.projects : DEFAULT_PORTFOLIO.projects,
          reflection: { ...DEFAULT_PORTFOLIO.reflection, ...parsed.reflection },
        };
      }
    }

    if (!localStorage.getItem(MIGRATED_KEY)) {
      for (const oldKey of PREVIOUS_STORAGE_KEYS) {
        const oldRaw = localStorage.getItem(oldKey);
        if (!oldRaw) continue;
        const oldParsed = JSON.parse(oldRaw) as Partial<PortfolioState>;
        if (oldParsed && Array.isArray(oldParsed.projects) && oldParsed.projects.length === 6) {
          current = {
            ...current,
            projects: mergePreservedProjectHeaders(current.projects, oldParsed.projects),
          };
          break;
        }
      }
      localStorage.setItem(MIGRATED_KEY, '1');
    }

    if (!localStorage.getItem(MIGRATED_BAI1_KEY)) {
      const defBai1 = DEFAULT_PORTFOLIO.projects.find((p) => p.id === 'bai-1');
      if (defBai1) {
        current = {
          ...current,
          projects: current.projects.map((proj) =>
            proj.id === 'bai-1'
              ? {
                  ...proj,
                  title: defBai1.title,
                  subtitle: defBai1.subtitle,
                  objectives: defBai1.objectives,
                  steps: defBai1.steps,
                }
              : proj
          ),
        };
      }
      localStorage.setItem(MIGRATED_BAI1_KEY, '1');
    }

    if (!localStorage.getItem(MIGRATED_ALL_HEADERS_KEY)) {
      current = {
        ...current,
        projects: current.projects.map((proj) => {
          if (proj.id === 'bai-1') return proj;
          const def = DEFAULT_PORTFOLIO.projects.find((p) => p.id === proj.id);
          if (!def) return proj;
          return {
            ...proj,
            title: def.title,
            subtitle: def.subtitle,
            objectives: def.objectives,
          };
        }),
      };
      localStorage.setItem(MIGRATED_ALL_HEADERS_KEY, '1');
    }

    return current;
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

function parseHash(): { route: PageRoute; projectId: string | null } {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'bia') {
    return { route: 'cover', projectId: null };
  }
  if (hash === 'loi-mo-dau' || hash === 'gioi-thieu') {
    return { route: 'home', projectId: null };
  }
  if (hash === 'du-an') {
    return { route: 'projects', projectId: null };
  }
  if (hash.startsWith('du-an/')) {
    return { route: 'project-detail', projectId: hash.slice('du-an/'.length) };
  }
  if (hash === 'tong-ket') {
    return { route: 'reflection', projectId: null };
  }
  return { route: 'cover', projectId: null };
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioState>(loadPortfolio);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseHash().route);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    () => parseHash().projectId
  );
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; caption?: string } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    try {
      if (isDark) {
        root.classList.add('dark');
        localStorage.setItem(THEME_KEY, 'dark');
      } else {
        root.classList.remove('dark');
        localStorage.setItem(THEME_KEY, 'light');
      }
    } catch {
      // Ignore storage access errors in restricted production contexts
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
    } catch {
      // Ignore quota exceeded
    }
  }, [portfolio]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setCurrentRoute(next.route);
      setActiveProjectId(next.projectId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (route: PageRoute, projectId?: string) => {
    if (route === 'cover') {
      window.location.hash = 'bia';
      setCurrentRoute('cover');
      setActiveProjectId(null);
    } else if (route === 'home') {
      window.location.hash = 'loi-mo-dau';
      setCurrentRoute('home');
      setActiveProjectId(null);
    } else if (route === 'projects') {
      window.location.hash = 'du-an';
      setCurrentRoute('projects');
      setActiveProjectId(null);
    } else if (route === 'project-detail' && projectId) {
      window.location.hash = `du-an/${projectId}`;
      setCurrentRoute('project-detail');
      setActiveProjectId(projectId);
    } else if (route === 'reflection') {
      window.location.hash = 'tong-ket';
      setCurrentRoute('reflection');
      setActiveProjectId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProfile = (profile: ProfileData) => {
    setPortfolio((prev) => ({ ...prev, profile }));
  };

  const handleSaveProject = (updated: ProjectItem) => {
    setPortfolio((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === updated.id ? updated : p)),
    }));
  };

  const handleSaveReflection = (reflection: ReflectionData) => {
    setPortfolio((prev) => ({ ...prev, reflection }));
  };

  const handleResetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPortfolio(DEFAULT_PORTFOLIO);
  };

  const activeIndex = portfolio.projects.findIndex((p) => p.id === activeProjectId);
  const activeProject =
    activeIndex >= 0 ? portfolio.projects[activeIndex] : portfolio.projects[0];
  const prevProject = activeIndex > 0 ? portfolio.projects[activeIndex - 1] : undefined;
  const nextProject =
    activeIndex >= 0 && activeIndex < portfolio.projects.length - 1
      ? portfolio.projects[activeIndex + 1]
      : undefined;

  const isCover = currentRoute === 'cover';

  return (
    <div className="min-h-screen relative flex flex-col bg-[#BFE4DC] dark:bg-[#0E1A22] text-[#20302B] dark:text-[#F2EFE6] transition-colors duration-300">
      {/* Subtle storybook paper grain texture overlay */}
      <div className="paper-grain-overlay" aria-hidden="true" />

      {/* Sparkling 4-point star cursor trail & click burst */}
      <StarSparkleEffect />

      {/* Scenic Upright Land of Ooo Tree House Backdrop + Drifting Clouds + Fireflies */}
      <LandOfOooBackdrop />

      {/* Slim Institutional Header (Digital Portfolio | VNU & VNU-IDT | Cao Thuỳ Trang · MSSV) */}
      <Header
        profile={portfolio.profile}
        onGoCover={() => navigate('cover')}
      />

      {/* PAGE 1: Hardcover Flip-Open Cover Screen */}
      {isCover ? (
        <CoverPage profile={portfolio.profile} onFlipOpen={() => navigate('home')} />
      ) : (
        /* OPEN BOOK FOLIO LAYOUT (Sidebar Mục lục Left + Content Sheet Right) */
        <div className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto px-0 sm:px-4 md:px-6 py-0 sm:py-5 md:py-7">
          <div
            className="animate-folio-open flex flex-col sm:flex-row sm:items-stretch min-h-[calc(100vh-112px)]
              sm:rounded-[12px] border-y sm:border border-[#CBD6CD] dark:border-[#2A434C]
              bg-[#FAF8F2]/94 dark:bg-[#14232B]/93 backdrop-blur-md
              shadow-[0_28px_68px_-28px_rgba(32,48,43,0.32)] dark:shadow-[0_32px_76px_-28px_rgba(0,0,0,0.75)]"
          >
            {/* Permanently visible sticky left sidebar across every inner page */}
            <div className="shrink-0 bg-[#F1F5EE]/96 dark:bg-[#1B2E36]/96 border-b sm:border-b-0 sm:border-r border-[#CBD6CD] dark:border-[#2A434C] sm:rounded-l-[12px]">
              <Sidebar
                profile={portfolio.profile}
                projects={portfolio.projects}
                currentRoute={currentRoute}
                activeProjectId={activeProjectId}
                onNavigate={navigate}
                onOpenProfileEdit={() => setIsProfileModalOpen(true)}
              />
            </div>

            {/* Right Reading Panel */}
            <main className="flex-1 min-w-0 bg-[#FAF8F2]/95 dark:bg-[#14232B]/92 sm:rounded-r-[12px]">
              {currentRoute === 'home' && (
                <HomePage
                  profile={portfolio.profile}
                  onOpenProjects={() => navigate('project-detail', 'bai-1')}
                />
              )}

              {currentRoute === 'projects' && (
                <ProjectsPage
                  projects={portfolio.projects}
                  reflection={portfolio.reflection}
                  onSelectProject={(id) => navigate('project-detail', id)}
                  onOpenReflection={() => navigate('reflection')}
                />
              )}

              {currentRoute === 'project-detail' && activeProject && (
                <ProjectDetailPage
                  project={activeProject}
                  prevProject={prevProject}
                  nextProject={nextProject}
                  onBack={() => navigate('projects')}
                  onNavigateProject={(id) => navigate('project-detail', id)}
                  onSaveProject={handleSaveProject}
                  onOpenLightbox={(src, caption) => setLightbox({ src, caption })}
                />
              )}

              {currentRoute === 'reflection' && (
                <ReflectionPage
                  profile={portfolio.profile}
                  reflection={portfolio.reflection}
                  onSaveReflection={handleSaveReflection}
                />
              )}
            </main>
          </div>
        </div>
      )}

      {/* Bottom-right floating PDF + Light/Dark toggle */}
      <FloatingUtilities isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <LightboxModal
        imageSrc={lightbox?.src ?? null}
        caption={lightbox?.caption}
        onClose={() => setLightbox(null)}
      />

      <ProfileEditModal
        isOpen={isProfileModalOpen}
        profile={portfolio.profile}
        onSave={handleSaveProfile}
        onResetAll={handleResetAll}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </div>
  );
}
