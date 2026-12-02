import React from 'react';
import { ShellLogo } from './ShellLogo';
import { ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenArchitectureModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenArchitectureModal }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand & Address */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <ShellLogo size="md" />
            </div>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              Powering progress across global energy operations through disciplined engineering, cloud-native automation, and human-centred innovation.
            </p>
            <div className="text-slate-400 space-y-1">
              <div>Shell plc & Shell International Limited</div>
              <div>Shell Centre, London SE1 7NA, United Kingdom</div>
              <div>Registered in England & Wales (No. 04366849)</div>
              <div>Information Commissioner’s Office (ICO) Registration: <strong className="text-slate-300">Z5633890</strong></div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollTo('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Shell UK Digital
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('vacancies')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Open Vacancies
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('why-shell')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Reward & UK Benefits
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('apply')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Direct Application Form
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Candidate Privacy Notice
                </button>
              </li>
            </ul>
          </div>

          {/* Architecture & Engineering Standards */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Enterprise Governance
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              All candidate submissions are handled in strict compliance with the UK Data Protection Act 2018 and UK GDPR. Applications are processed through isolated reverse proxy relays with strict payload inspection.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenArchitectureModal}
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Inspect Enterprise Security Proxy</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © 2026 Shell plc. All rights reserved. The Shell logo is a registered trademark of Shell Brands International AG.
          </div>
          <div className="flex items-center gap-4">
            <a
              href="mailto:privacy-queries-UK@shell.com"
              className="hover:text-slate-300 transition-colors"
            >
              privacy-queries-UK@shell.com
            </a>
            <span aria-hidden="true">·</span>
            <span>UK Headquarters: London SE1 7NA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
