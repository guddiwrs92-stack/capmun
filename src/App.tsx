import React, { useState, useEffect } from 'react';
import {
  initialConferenceConfig,
  initialCommittees,
  initialSecretariat,
  initialSchedule,
  initialResources,
  initialGallery,
  initialSponsors,
  initialFaqs
} from './data/conferenceConfig';
import { ConferenceConfig, RegistrationType } from './types/mun';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { IntroSection } from './components/IntroSection';
import { AboutSection } from './components/AboutSection';
import { SecretaryGeneralMessage } from './components/SecretaryGeneralMessage';
import { CommitteesSection } from './components/CommitteesSection';
import { RegistrationSection } from './components/RegistrationSection';
import { RegistrationModal } from './components/RegistrationModal';
import { WhyAttendSection } from './components/WhyAttendSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ScheduleSection } from './components/ScheduleSection';
import { SecretariatSection } from './components/SecretariatSection';
import { AwardsSection } from './components/AwardsSection';
import { ResourcesSection } from './components/ResourcesSection';
import { GallerySection } from './components/GallerySection';
import { SponsorsSection } from './components/SponsorsSection';
import { InstagramSection } from './components/InstagramSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ComingSoonView } from './components/ComingSoonView';
import { OrganizerControls } from './components/OrganizerControls';

export default function App() {
  const [config, setConfig] = useState<ConferenceConfig>(() => {
    // Clear out any obsolete cached configs containing old shortName
    const saved = localStorage.getItem('capmun_config_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.shortName?.includes('OCSE')) {
          parsed.shortName = 'CAPMUN 2026';
        }
        return parsed;
      } catch (e) {
        return initialConferenceConfig;
      }
    }
    // Clean old localStorage key if present
    localStorage.removeItem('ocse_mun_config');
    localStorage.removeItem('capmun_config');
    return initialConferenceConfig;
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [isRegistrationOpen, setIsRegistrationOpen] = useState<boolean>(false);
  const [registrationType, setRegistrationType] = useState<RegistrationType>('delegate');
  const [preselectedCommitteeCode, setPreselectedCommitteeCode] = useState<string | undefined>(undefined);
  const [isOrganizerControlsOpen, setIsOrganizerControlsOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Save config changes to local storage
  useEffect(() => {
    localStorage.setItem('capmun_config_v2', JSON.stringify(config));
  }, [config]);

  // Dark mode HTML class handler
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Scroll active section detection
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'committees', 'secretariat', 'registration', 'resources', 'schedule', 'gallery', 'sponsors', 'faq', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleUpdateConfig = (newConfigPartial: Partial<ConferenceConfig>) => {
    setConfig((prev) => ({
      ...prev,
      ...newConfigPartial
    }));
  };

  const handleResetConfig = () => {
    setConfig(initialConferenceConfig);
    localStorage.removeItem('capmun_config_v2');
    localStorage.removeItem('ocse_mun_config');
    localStorage.removeItem('capmun_config');
  };

  const handleOpenRegistration = (type: RegistrationType = 'delegate', committeeCode?: string) => {
    setRegistrationType(type);
    setPreselectedCommitteeCode(committeeCode);
    setIsRegistrationOpen(true);
  };

  // Render "Coming Soon" View if coming soon mode is enabled
  if (config.isComingSoonMode) {
    return (
      <ComingSoonView
        config={config}
        onDisableComingSoon={() => handleUpdateConfig({ isComingSoonMode: false })}
        isDarkMode={isDarkMode}
      />
    );
  }

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-[#071426] text-[#F8FAFC]' : 'bg-white text-slate-900'
    }`}>
      {/* Navigation */}
      <Navbar
        config={config}
        onOpenRegistration={() => handleOpenRegistration('delegate')}
        onOpenOrganizerControls={() => setIsOrganizerControlsOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero */}
        <Hero
          config={config}
          onOpenRegistration={() => handleOpenRegistration('delegate')}
          isDarkMode={isDarkMode}
        />

        {/* 2. Intro */}
        <IntroSection isDarkMode={isDarkMode} />

        {/* 3. About CAPMUN */}
        <AboutSection config={config} isDarkMode={isDarkMode} />

        {/* 4. Secretary General Message */}
        <SecretaryGeneralMessage config={config} isDarkMode={isDarkMode} />

        {/* 5. Committees */}
        <CommitteesSection
          committees={initialCommittees}
          onRegisterCommittee={(code) => handleOpenRegistration('delegate', code)}
          isDarkMode={isDarkMode}
        />

        {/* 6. Registration & Timeline */}
        <RegistrationSection
          config={config}
          onOpenRegistration={handleOpenRegistration}
          isDarkMode={isDarkMode}
        />

        {/* 7. Why Attend? */}
        <WhyAttendSection isDarkMode={isDarkMode} />

        {/* 8. Conference Experience Timeline */}
        <ExperienceSection isDarkMode={isDarkMode} />

        {/* 9. Schedule */}
        <ScheduleSection schedule={initialSchedule} isDarkMode={isDarkMode} />

        {/* 10. Secretariat & Executive Board */}
        <SecretariatSection members={initialSecretariat} isDarkMode={isDarkMode} />

        {/* 11. Awards */}
        <AwardsSection isDarkMode={isDarkMode} />

        {/* 12. Resources */}
        <ResourcesSection resources={initialResources} isDarkMode={isDarkMode} />

        {/* 13. Gallery */}
        <GallerySection gallery={initialGallery} isDarkMode={isDarkMode} />

        {/* 14. Sponsors */}
        <SponsorsSection
          sponsors={initialSponsors}
          onOpenContact={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          isDarkMode={isDarkMode}
        />

        {/* 15. Instagram Social */}
        <InstagramSection config={config} isDarkMode={isDarkMode} />

        {/* 16. FAQ */}
        <FAQSection faqs={initialFaqs} isDarkMode={isDarkMode} />

        {/* 17. Contact */}
        <ContactSection config={config} isDarkMode={isDarkMode} />
      </main>

      {/* Footer */}
      <Footer
        config={config}
        onOpenOrganizerControls={() => setIsOrganizerControlsOpen(true)}
      />

      {/* Modals & Controls */}
      <RegistrationModal
        isOpen={isRegistrationOpen}
        initialType={registrationType}
        initialCommitteeCode={preselectedCommitteeCode}
        config={config}
        committees={initialCommittees}
        onClose={() => setIsRegistrationOpen(false)}
        isDarkMode={isDarkMode}
      />

      <OrganizerControls
        isOpen={isOrganizerControlsOpen}
        config={config}
        onUpdateConfig={handleUpdateConfig}
        onResetToDefault={handleResetConfig}
        onClose={() => setIsOrganizerControlsOpen(false)}
      />
    </div>
  );
}
