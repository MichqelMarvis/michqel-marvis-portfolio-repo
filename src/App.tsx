import { useCallback, useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CaseStudyView from './components/CaseStudyView';
import ContactSection from './components/ContactSection';
import DevelopmentSection from './components/DevelopmentSection';
import DiscordSection from './components/DiscordSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ImageLightbox from './components/ImageLightbox';
import Navbar from './components/Navbar';
import ProjectsIndexSection from './components/ProjectsIndexSection';
import ServicesSkillsSection from './components/ServicesSkillsSection';
import VirtualOpsSection from './components/VirtualOpsSection';
import { getProjectBySlug } from './data/projects';
import { ProjectScreenshot } from './types/portfolio';

interface LightboxState {
  images: ProjectScreenshot[];
  index: number;
  title: string;
}

const SECTION_IDS = [
  'home',
  'about',
  'development',
  'virtual-assistance',
  'discord-management',
  'projects',
  'services',
  'contact',
];

function parseHashSlug(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (hash.startsWith('#project/')) {
    const slug = hash.slice('#project/'.length).trim();
    if (getProjectBySlug(slug)) return slug;
  }
  return null;
}

export default function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => parseHashSlug());
  const [activeSection, setActiveSection] = useState<string>('home');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const activeProject = activeSlug ? getProjectBySlug(activeSlug) : undefined;

  // Sync URL hash <-> case study route for clean static Railway hosting & browser back/forward
  useEffect(() => {
    const onHashChange = () => {
      const slug = parseHashSlug();
      setActiveSlug(slug);
      if (slug) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update document title dynamically per case study for clean SEO/tab clarity
  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.shortTitle} | Michael Prince Marvis`;
    } else {
      document.title = 'Michael Prince Marvis | Software Developer, AI & Digital Operations';
    }
  }, [activeProject]);

  // Active section scroll spy on main portfolio view
  useEffect(() => {
    if (activeProject) return;

    const handleScroll = () => {
      const marker = window.scrollY + 180;
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeProject]);

  const handleSelectProject = useCallback((slug: string) => {
    window.location.hash = `project/${slug}`;
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackToPortfolio = useCallback(() => {
    setActiveSlug(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    window.setTimeout(() => {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const scrollNow = () => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setActiveSection(sectionId);
      };

      if (activeSlug) {
        setActiveSlug(null);
        window.history.pushState(null, '', window.location.pathname + window.location.search);
        window.setTimeout(scrollNow, 40);
      } else {
        scrollNow();
      }
    },
    [activeSlug]
  );

  const handleOpenLightbox = useCallback(
    (images: ProjectScreenshot[], index: number, title: string) => {
      setLightbox({ images, index, title });
    },
    []
  );

  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F2EFE8]">
      <Navbar
        activeSection={activeSection}
        isCaseStudyOpen={Boolean(activeProject)}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        {activeProject ? (
          <CaseStudyView
            project={activeProject}
            onBack={handleBackToPortfolio}
            onSelectProject={handleSelectProject}
            onOpenLightbox={handleOpenLightbox}
          />
        ) : (
          <>
            <HeroSection onNavigateSection={handleNavigateSection} />
            <AboutSection onNavigateSection={handleNavigateSection} />
            <DevelopmentSection onSelectProject={handleSelectProject} />
            <VirtualOpsSection
              onSelectProject={handleSelectProject}
              onOpenLightbox={handleOpenLightbox}
            />
            <DiscordSection
              onSelectProject={handleSelectProject}
              onOpenLightbox={handleOpenLightbox}
            />
            <ProjectsIndexSection onSelectProject={handleSelectProject} />
            <ServicesSkillsSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          currentIndex={lightbox.index}
          projectTitle={lightbox.title}
          onClose={() => setLightbox(null)}
          onChangeIndex={(nextIdx) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIdx } : null))
          }
        />
      )}
    </div>
  );
}
