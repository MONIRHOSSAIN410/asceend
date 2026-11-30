import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageView } from './types';
import { pathToView, viewToPath } from './utils/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LeadModal } from './components/LeadModal';
import { FloatingActions } from './components/FloatingActions';
import { HomeView } from './views/HomeView';

const AboutView = lazy(() => import('./views/AboutView').then((m) => ({ default: m.AboutView })));
const LeaderView = lazy(() => import('./views/LeaderView').then((m) => ({ default: m.LeaderView })));
const InvestorView = lazy(() => import('./views/InvestorView').then((m) => ({ default: m.InvestorView })));
const PrivacyPolicyView = lazy(() => import('./views/PrivacyPolicyView').then((m) => ({ default: m.PrivacyPolicyView })));
const AccreditationsView = lazy(() => import('./views/AccreditationsView').then((m) => ({ default: m.AccreditationsView })));
const RealEstateSectorView = lazy(() => import('./views/RealEstateSectorView').then((m) => ({ default: m.RealEstateSectorView })));
const DivisionDetailView = lazy(() => import('./views/DivisionDetailView').then((m) => ({ default: m.DivisionDetailView })));
const ProjectDetailView = lazy(() => import('./views/ProjectDetailView').then((m) => ({ default: m.ProjectDetailView })));
const MediaView = lazy(() => import('./views/MediaView').then((m) => ({ default: m.MediaView })));
const SustainabilityView = lazy(() => import('./views/SustainabilityView').then((m) => ({ default: m.SustainabilityView })));
const ContactView = lazy(() => import('./views/ContactView').then((m) => ({ default: m.ContactView })));

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>(() => {
    if (typeof window !== 'undefined') {
      return pathToView(window.location.pathname, window.location.hash);
    }
    return { type: 'home' };
  });

  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadModalType, setLeadModalType] = useState<'callback' | 'brochure'>('callback');
  const [selectedBrochureProject, setSelectedBrochureProject] = useState<string | undefined>();

  // Ensure Light Mode across entire app and clear any cached dark theme
  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.classList.remove('dark');
      localStorage.removeItem('aasceend_theme');
    }
  }, []);

  // Listen to browser Back/Forward navigation (popstate)
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && typeof event.state === 'object' && 'type' in event.state) {
        setCurrentView(event.state as PageView);
      } else {
        setCurrentView(pathToView(window.location.pathname, window.location.hash));
      }
      if (!window.location.hash || window.location.hash.startsWith('#/')) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync initial URL state with current view
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const view = pathToView(window.location.pathname, window.location.hash);
      const expectedPath = viewToPath(view);
      const currentPath = window.location.pathname;
      const hasInPageHash = Boolean(window.location.hash && !window.location.hash.startsWith('#/'));

      if (window.location.hash && window.location.hash.startsWith('#/')) {
        window.history.replaceState(view, '', expectedPath);
      } else if (currentPath !== expectedPath) {
        window.history.replaceState(view, '', expectedPath);
      } else if (!window.history.state || window.history.state.type !== view.type) {
        window.history.replaceState(
          view,
          '',
          expectedPath + (hasInPageHash ? window.location.hash : '')
        );
      }
    }
  }, []);

  const handleNavigate = (view: PageView) => {
    setCurrentView(view);
    if (typeof window !== 'undefined') {
      const newPath = viewToPath(view);
      const currentPath = window.location.pathname;
      if (currentPath !== newPath || window.location.hash) {
        window.history.pushState(view, '', newPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenCallback = () => {
    setLeadModalType('callback');
    setSelectedBrochureProject(undefined);
    setLeadModalOpen(true);
  };

  const handleOpenBrochure = (projectName: string) => {
    setLeadModalType('brochure');
    setSelectedBrochureProject(projectName);
    setLeadModalOpen(true);
  };

  // Generate unique key for view transition
  const getViewKey = (view: PageView) => {
    switch (view.type) {
      case 'home':
        return 'home';
      case 'about':
        return 'about';
      case 'leader':
        return `leader-${view.leaderId}`;
      case 'investor':
        return 'investor';
      case 'privacy':
        return 'privacy';
      case 'accreditations':
        return 'accreditations';
      case 'sector':
        return `sector-${view.sectorId}`;
      case 'division':
        return `division-${view.divisionId}`;
      case 'project':
        return `project-${view.projectId}`;
      case 'media':
        return `media-${view.tab}`;
      case 'sustainability':
        return `sustainability-${view.tab}`;
      case 'contact':
        return 'contact';
      default:
        return 'unknown';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900 font-sans selection:bg-green-600 selection:text-white transition-colors duration-300">
      
      {/* Top Global Navigation */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onRequestCall={handleOpenCallback}
      />

      {/* Main View Container with Smooth Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={getViewKey(currentView)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            <Suspense fallback={<div className="min-h-[60vh] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-[#006838] border-t-transparent animate-spin" /></div>}>
            {currentView.type === 'home' && (
              <HomeView
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'about' && (
              <AboutView
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'leader' && (
              <LeaderView
                leaderId={currentView.leaderId}
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'investor' && (
              <InvestorView
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'privacy' && (
              <PrivacyPolicyView
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'accreditations' && (
              <AccreditationsView
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'sector' && (
              <RealEstateSectorView
                sectorId={currentView.sectorId}
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'division' && (
              <DivisionDetailView
                divisionId={currentView.divisionId}
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'project' && (
              <ProjectDetailView
                projectId={currentView.projectId}
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
                onDownloadBrochure={handleOpenBrochure}
              />
            )}

            {currentView.type === 'media' && (
              <MediaView
                initialTab={currentView.tab}
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'sustainability' && (
              <SustainabilityView
                initialTab={currentView.tab}
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}

            {currentView.type === 'contact' && (
              <ContactView
                onNavigate={handleNavigate}
                onRequestCall={handleOpenCallback}
              />
            )}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Corporate Footer */}
      <Footer
        onNavigate={handleNavigate}
        onRequestCall={handleOpenCallback}
      />

      {/* Lead Modal (Callback or Brochure) */}
      <LeadModal
        isOpen={leadModalOpen}
        onClose={() => setLeadModalOpen(false)}
        type={leadModalType}
        defaultProject={selectedBrochureProject}
      />

      {/* Persistent Floating Controls (WhatsApp, Call, BackToTop) */}
      <FloatingActions onRequestCall={handleOpenCallback} />

    </div>
  );
}
