import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BackToTop } from '@/components/BackToTop';
import { PageLoader } from '@/components/PageLoader';
import { ResumeModal } from '@/components/ResumeModal';
import { AmbientBackdrop } from '@/components/AmbientBackdrop';
import { HeroSection } from '@/sections/HeroSection';
import { AboutSection } from '@/sections/AboutSection';
import { ExperienceSection } from '@/sections/ExperienceSection';
import { SkillsSection } from '@/sections/SkillsSection';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { ArchitectureSection } from '@/sections/ArchitectureSection';
import { CertificationsSection } from '@/sections/CertificationsSection';
import { ProfilesSection } from '@/sections/ProfilesSection';
import { ContactSection } from '@/sections/ContactSection';
import { checkAndDownloadResume } from '@/utils/resume';

export function HomePage() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleResumeClick = async () => {
    const result = await checkAndDownloadResume();
    if (result === 'missing') {
      setResumeModalOpen(true);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#04060c] text-ink">
      <AmbientBackdrop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-lg focus:bg-electric focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <PageLoader />
      <Navbar onResumeClick={handleResumeClick} />

      <main id="main-content">
        <HeroSection onResumeClick={handleResumeClick} />
        <AboutSection onResumeClick={handleResumeClick} />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <ArchitectureSection />
        <CertificationsSection />
        <ProfilesSection />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
