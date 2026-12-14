import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GitHubSection } from './components/GitHubSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { GitHubRepoSummary, ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { downloadResumePdf } from './utils/pdfResume';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [liveRepos, setLiveRepos] = useState<GitHubRepoSummary[]>([]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="flex-1">
        <HeroSection
          onViewResume={() => setResumeOpen(true)}
          onDownloadResume={downloadResumePdf}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection liveRepos={liveRepos} />
        <GitHubSection onReposLoaded={setLiveRepos} />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownloadPdf={downloadResumePdf}
      />
    </div>
  );
}
