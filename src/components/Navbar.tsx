import React, { useState } from 'react';
import { ShellLogo } from './ShellLogo';
import { Menu, X, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenArchitectureModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenArchitectureModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          {/* Zone 1: Shell Brand Lockup */}
          <a
            href="#"
            className="flex items-center gap-2 text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD1D21] rounded py-1 whitespace-nowrap shrink-0"
            aria-label="Shell UK Careers Home"
          >
            <ShellLogo size="md" />
          </a>

          {/* Zone 2: Navigation Links (Single Line, Clean Typography) */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-700">
            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-[#DD1D21] transition-colors py-1 cursor-pointer whitespace-nowrap shrink-0"
            >
              About Shell
            </button>
            <button
              onClick={() => scrollToSection('vacancies')}
              className="hover:text-[#DD1D21] transition-colors py-1 cursor-pointer whitespace-nowrap shrink-0"
            >
              Vacancies
            </button>
            <button
              onClick={() => scrollToSection('why-shell')}
              className="hover:text-[#DD1D21] transition-colors py-1 cursor-pointer whitespace-nowrap shrink-0"
            >
              Why Shell
            </button>
            <button
              onClick={() => scrollToSection('privacy')}
              className="hover:text-[#DD1D21] transition-colors py-1 cursor-pointer whitespace-nowrap shrink-0"
            >
              Privacy Notice
            </button>
            <button
              onClick={onOpenArchitectureModal}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors py-1 cursor-pointer whitespace-nowrap shrink-0 text-xs font-semibold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 px-2.5 rounded"
              title="View enterprise security & server proxy architecture"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-slate-600" />
              Enterprise Proxy
            </button>
          </nav>

          {/* Zone 3: Primary Action Button */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <button
              onClick={() => scrollToSection('apply')}
              className="bg-[#DD1D21] hover:bg-[#B71317] active:bg-[#930F13] text-white px-5 py-2.5 text-sm font-semibold rounded-md shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD1D21] focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
            >
              Apply to Shell
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={() => scrollToSection('apply')}
              className="bg-[#DD1D21] hover:bg-[#B71317] text-white px-3.5 py-1.5 text-xs font-semibold rounded shadow-sm whitespace-nowrap"
            >
              Apply
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 rounded-md focus:outline-none focus:ring-2 focus:ring-[#DD1D21]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => scrollToSection('about')}
            className="block w-full text-left py-2 text-base font-medium text-slate-800 hover:text-[#DD1D21] border-b border-slate-100"
          >
            About Shell
          </button>
          <button
            onClick={() => scrollToSection('vacancies')}
            className="block w-full text-left py-2 text-base font-medium text-slate-800 hover:text-[#DD1D21] border-b border-slate-100"
          >
            Vacancies
          </button>
          <button
            onClick={() => scrollToSection('why-shell')}
            className="block w-full text-left py-2 text-base font-medium text-slate-800 hover:text-[#DD1D21] border-b border-slate-100"
          >
            Why Shell
          </button>
          <button
            onClick={() => scrollToSection('privacy')}
            className="block w-full text-left py-2 text-base font-medium text-slate-800 hover:text-[#DD1D21] border-b border-slate-100"
          >
            Privacy Notice
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenArchitectureModal();
            }}
            className="flex items-center gap-2 w-full text-left py-2 text-sm font-semibold text-slate-700 hover:text-slate-900"
          >
            <ShieldCheck className="w-4 h-4 text-slate-600" />
            Enterprise Proxy Architecture
          </button>
        </div>
      )}
    </header>
  );
};
