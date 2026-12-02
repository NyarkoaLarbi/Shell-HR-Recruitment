import React from 'react';
import { Cpu, Briefcase, BarChart3, CheckCircle2, Award, HeartPulse, PiggyBank, GraduationCap, TrendingUp } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-semibold tracking-wider uppercase text-[#DD1D21]">
            Digital Transformation Context
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
            Building the digital nervous system of the world’s energy architecture.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Shell plc operates at the convergence of global physical infrastructure and modern cloud computation. From intelligent subsea monitoring to renewable trading algorithms, our digital squads build, maintain, and scale mission-critical systems that touch millions of lives daily.
          </p>
        </div>

        {/* Squad Workshop Visual & Digital Practices Bento Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Engineering Squad Imagery */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-white relative aspect-[4/3] group">
              <img
                src="/src/assets/images/shell_digital_squad_workshop_1794299967731.jpg"
                alt="Shell digital engineering squad collaborating in London Shell Centre"
                className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-sm font-bold">London Shell Centre · Squad Room 4B</p>
                <p className="text-xs text-slate-300">
                  Agile delivery practice engineering autonomous energy telemetry pipelines
                </p>
              </div>
            </div>

            {/* Quote / Cultural Tenet */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <p className="text-sm italic text-slate-700 leading-relaxed">
                “Our engineers have direct autonomy to select modern tooling, automate high-throughput business events, and design fault-tolerant systems for millions of energy customers across the globe.”
              </p>
              <div className="text-xs font-semibold text-slate-900">
                UK Head of Digital Architecture & Automation · Shell International Limited
              </div>
            </div>
          </div>

          {/* Three Digital Delivery Practices */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            {/* Practice 01 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-50 text-[#DD1D21] rounded-lg shrink-0">
                  <Cpu className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    01. Engineering Practice
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    AI Automation Engineering
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Deploying automated event-driven workflows, serverless microservices, and orchestration pipelines (including n8n, Python, and enterprise ERP integrations) that eliminate friction across multinational asset logistics and operational reporting.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>Autonomous n8n Pipelines</span>
                    <span aria-hidden="true">·</span>
                    <span>REST / Webhook Microservices</span>
                    <span aria-hidden="true">·</span>
                    <span>High-Reliability Event Buses</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Practice 02 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-50 text-[#FBBA00] rounded-lg shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    02. Transformation Practice
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Capital Projects & Digital Transformation
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Steering multi-million pound capital modernisation programmes across the UK and North Sea. Structuring agile cross-functional delivery pods, vendor orchestrations, and measurable change enablement.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>Enterprise Agile Squads</span>
                    <span aria-hidden="true">·</span>
                    <span>Multi-Million £ Portfolio Governance</span>
                    <span aria-hidden="true">·</span>
                    <span>Operational Change Enablement</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Practice 03 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-100 text-slate-800 rounded-lg shrink-0">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    03. Intelligence Practice
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Energy Analytics & Decision Intelligence
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Transforming real-time SCADA telemetry, offshore wind production curves, and wholesale power trading markets into predictive time-series models and actionable decision-making surfaces.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>Predictive Asset Telemetry</span>
                    <span aria-hidden="true">·</span>
                    <span>Energy Trading Dashboards</span>
                    <span aria-hidden="true">·</span>
                    <span>Statistical Time-Series Modeling</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Shell UK Benefits Section */}
        <div id="why-shell" className="pt-10 border-t border-slate-200 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold tracking-wider uppercase text-[#DD1D21]">
                Total Reward Framework
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Why build your career at Shell UK
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              A comprehensive compensation and wellbeing package designed to reward sustained impact, technical mastery, and long-term ownership.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Benefit 1 */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="text-[#DD1D21]">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Shell Share Purchase Plan
              </h3>
              <p className="text-xs text-slate-600 leading-normal">
                Global Employee Share Purchase Plan with up to 15% discount or 1:3 share matching for Shell plc shares.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="text-[#DD1D21]">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Annual Performance Bonus
              </h3>
              <p className="text-xs text-slate-600 leading-normal">
                Discretionary annual bonus aligned with Shell’s global delivery scorecards and your squad’s technical milestones.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="text-[#DD1D21]">
                <HeartPulse className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Bupa Family Healthcare
              </h3>
              <p className="text-xs text-slate-600 leading-normal">
                Fully funded private medical insurance for you and eligible dependants, including dental, optical, and mental health support.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="text-[#DD1D21]">
                <PiggyBank className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                Up to 12% Pension Match
              </h3>
              <p className="text-xs text-slate-600 leading-normal">
                Industry-leading non-contributory base plus matching up to 12% employer pension contribution on eligible UK earnings.
              </p>
            </div>

            {/* Benefit 5 */}
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="text-[#DD1D21]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                £3,500 Learning Fund
              </h3>
              <p className="text-xs text-slate-600 leading-normal">
                Dedicated annual technical budget for professional certifications, cloud accreditations, and global conferences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
