import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface HeroProps {
  onExploreVacancies: () => void;
  onDirectApply: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreVacancies, onDirectApply }) => {
  return (
    <section className="relative bg-white pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top 2-Column Split: Editorial Value Proposition & Architectural Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          {/* Left Column: Heading, Subtitle, Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Subtle Corporate Kicker (Clean unboxed text, no pill chip) */}
            <div className="text-xs font-semibold tracking-wider uppercase text-[#DD1D21]">
              Shell plc · UK Digital Technology & Energy Operations
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.12] text-balance">
              Powering progress through applied AI and digital innovation.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              We are accelerating the global energy transition by deploying autonomous workflow pipelines, modern cloud microservices, and predictive intelligence across Shell’s integrated upstream, offshore wind, and low-carbon energy assets.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreVacancies}
                className="inline-flex items-center gap-2 bg-[#DD1D21] hover:bg-[#B71317] active:bg-[#930F13] text-white px-6 py-3.5 text-sm font-semibold rounded-md shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD1D21] focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
              >
                Explore Open Vacancies
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onDirectApply}
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white px-6 py-3.5 text-sm font-semibold rounded-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
              >
                Direct Application Portal
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Quiet Location Assurance */}
            <div className="text-xs text-slate-500 pt-2 flex items-center gap-2">
              <span>Headquartered at Shell Centre, London SE1 7NA</span>
              <span aria-hidden="true">·</span>
              <span>Hybrid UK Hubs in London, Manchester & Aberdeen</span>
            </div>
          </div>

          {/* Right Column: 16:9 High-Resolution Visual of Shell Centre / London Skyline */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100 aspect-[16/9] lg:aspect-[4/3] group">
              <img
                src="/src/assets/images/shell_digital_centre_london_1794299967978.jpg"
                alt="Shell Digital Technology Centre overlooking River Thames and London Tower Bridge"
                className="w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-500"
                loading="eager"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  // Fallback container if image cannot be loaded
                  (e.target as HTMLElement).style.display = 'none';
                  const parent = (e.target as HTMLElement).parentElement;
                  if (parent) {
                    parent.classList.add('bg-gradient-to-tr', 'from-slate-900', 'to-slate-800', 'flex', 'items-center', 'justify-center', 'p-8');
                    parent.innerHTML = `
                      <div class="text-center text-white space-y-2">
                        <div class="text-xs font-bold uppercase tracking-wider text-[#FFD100]">Shell Centre London</div>
                        <div class="text-lg font-bold">UK Digital Innovation Campus</div>
                        <p class="text-xs text-slate-300">Overlooking the River Thames · Shell plc</p>
                      </div>
                    `;
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 text-white pointer-events-none">
                <p className="text-xs font-medium text-slate-200">
                  Shell Digital Technology Centre · River Thames, London
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Adjacent Proof Metrics Strip (Full-width row below the hero split) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-slate-100">
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
              100+
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Years Global Heritage
            </div>
            <p className="text-xs text-slate-600">
              Centuries of engineering excellence evolving into intelligent energy.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
              70+
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Countries Worldwide
            </div>
            <p className="text-xs text-slate-600">
              Global scale delivering power, chemicals, and digital platforms.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#DD1D21] tabular-nums">
              Net Zero
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Target by 2050
            </div>
            <p className="text-xs text-slate-600">
              Targeted decarbonisation and investments in renewable generation.
            </p>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
              30 Days
            </div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              UK Annual Leave
            </div>
            <p className="text-xs text-slate-600">
              Plus bank holidays, performance bonus, and comprehensive healthcare.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
