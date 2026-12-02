import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { VacanciesSection } from './components/VacanciesSection';
import { ApplySection } from './components/ApplySection';
import { PrivacyNotice } from './components/PrivacyNotice';
import { Footer } from './components/Footer';
import { ArchitectureModal } from './components/ArchitectureModal';

export default function App() {
  const [selectedRole, setSelectedRole] = useState<string>('AI Automation Engineer');
  const [isArchitectureModalOpen, setIsArchitectureModalOpen] = useState(false);

  const handleSelectRole = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    const applyElement = document.getElementById('apply');
    if (applyElement) {
      applyElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreVacancies = () => {
    const el = document.getElementById('vacancies');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDirectApply = () => {
    const el = document.getElementById('apply');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#DD1D21] selection:text-white">
      {/* Top Navigation Bar adhering to Top Bar Contract */}
      <Navbar onOpenArchitectureModal={() => setIsArchitectureModalOpen(true)} />

      {/* Main Page Flow */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onExploreVacancies={handleExploreVacancies}
          onDirectApply={handleDirectApply}
        />

        {/* About Shell & Practices Section */}
        <AboutSection />

        {/* Vacancies Section (3 exact roles with accordion & category tabs) */}
        <VacanciesSection onSelectRole={handleSelectRole} />

        {/* Apply Section (#apply) with Dual-Mode Switcher */}
        <ApplySection
          selectedRoleFromVacancy={selectedRole}
          onOpenArchitectureModal={() => setIsArchitectureModalOpen(true)}
        />

        {/* UK GDPR & Data Protection Act 2018 Notice */}
        <PrivacyNotice />
      </main>

      {/* Quiet Corporate Footer */}
      <Footer onOpenArchitectureModal={() => setIsArchitectureModalOpen(true)} />

      {/* Enterprise Proxy & Security Architecture Modal */}
      <ArchitectureModal
        isOpen={isArchitectureModalOpen}
        onClose={() => setIsArchitectureModalOpen(false)}
      />
    </div>
  );
}
