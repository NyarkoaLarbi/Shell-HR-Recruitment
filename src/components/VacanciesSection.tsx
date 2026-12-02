import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, PoundSterling, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface Vacancy {
  id: string;
  title: string;
  category: 'AI Automation' | 'Project Management' | 'Data Analytics';
  salaryRange: string;
  location: string;
  workModel: string;
  department: string;
  overview: string;
  responsibilities: string[];
  qualifications: string[];
  benefitsSummary: string;
}

export const VACANCIES: Vacancy[] = [
  {
    id: 'ai-automation-engineer',
    title: 'AI Automation Engineer',
    category: 'AI Automation',
    salaryRange: '£70,000 – £92,000 + Shell Bonus',
    location: 'London Shell Centre / Manchester',
    workModel: 'Hybrid (2–3 days on-site)',
    department: 'Digital Delivery & Automation Engineering',
    overview:
      'Lead the architecture and production deployment of intelligent event-driven automation pipelines. You will partner with operational engineering leads across Shell’s UK terminals, trading desks, and renewable assets to integrate autonomous workflow engines (n8n, Python serverless microservices, enterprise ERP bridges) that turn manual handoffs into resilient automated operations.',
    responsibilities: [
      'Design, test, and maintain resilient webhook and API integration pipelines connecting cloud ERPs, SCADA telemetry, and internal productivity hubs.',
      'Implement enterprise workflow architectures using n8n, Python, Docker, and modern CI/CD automation.',
      'Enforce security best practices, secrets management, payload integrity validation, and error-handling retries across distributed workflows.',
      'Collaborate with business process owners to translate complex manual business logic into declarative, observable DAGs.',
      'Monitor pipeline uptime, throughput, latency, and telemetry using Grafana and structured enterprise logging.',
    ],
    qualifications: [
      'Proven experience building production-grade automation workflows, ETL pipelines, or backend microservices in Python or TypeScript/Node.js.',
      'Hands-on expertise with workflow automation platforms (n8n, Airflow, Temporal, or similar declarative engines).',
      'Solid understanding of RESTful APIs, webhooks, authentication mechanisms (OAuth2, mTLS, API keys), and JSON/multipart schemas.',
      'Experience with containerisation (Docker/Kubernetes) and cloud environments (AWS, Azure, or GCP).',
      'Strong communication skills to articulate technical automation trade-offs to senior energy stakeholders.',
    ],
    benefitsSummary: '30 days leave · 12% pension match · Bupa Family · Shell Share Plan · £3,500 training grant',
  },
  {
    id: 'business-project-management',
    title: 'Business & Project Management',
    category: 'Project Management',
    salaryRange: '£65,000 – £85,000 + Shell Bonus',
    location: 'London Shell Centre / Aberdeen',
    workModel: 'Hybrid (2–3 days on-site)',
    department: 'Capital Projects & Digital Transformation',
    overview:
      'Drive high-impact capital modernisation and digital transformation initiatives across Shell’s UK energy infrastructure. In this role, you will lead cross-functional squads comprising data engineers, software architects, and physical asset managers, ensuring rigorous budget governance, risk mitigation, and rapid agile milestone delivery.',
    responsibilities: [
      'Own end-to-end delivery of multi-million pound digital enablement workstreams from business case sign-off to site-wide adoption.',
      'Champion agile execution across cross-functional squads while meeting Shell’s capital project governance and stage-gate frameworks.',
      'Manage multi-stakeholder relationships, steering committees, senior leadership briefings, and vendor contracts.',
      'Identify project dependencies, critical paths, risk mitigations, and change enablement strategies across operational sites.',
      'Track and report capital expenditure (CapEx) against forecasted budget milestones with extreme commercial rigor.',
    ],
    qualifications: [
      'Demonstrated track record delivering complex digital, technology, or capital programmes in energy, utilities, or heavy industrial sectors.',
      'Recognised qualification in Agile/Scrum (e.g. Scrum Master, SAFe) or structured project delivery (PRINCE2 / APM / PMP).',
      'Experience driving organizational change management and digital capability uplift across distributed teams.',
      'Exceptional stakeholder influence and financial acumen managing budgets exceeding £2M+.',
      'BSc or Master’s in Engineering, Business Administration, Computer Science, or equivalent commercial experience.',
    ],
    benefitsSummary: '30 days leave · 12% pension match · Bupa Family · Shell Share Plan · £3,500 training grant',
  },
  {
    id: 'ai-data-analyst',
    title: 'AI & Data Analyst',
    category: 'Data Analytics',
    salaryRange: '£55,000 – £74,000 + Shell Bonus',
    location: 'London Shell Centre / Manchester',
    workModel: 'Hybrid (2–3 days on-site)',
    department: 'Energy Analytics & Decision Intelligence',
    overview:
      'Unlock predictive insights from Shell’s high-frequency energy telemetry and commercial datasets. Working closely with trading desks and asset reliability teams, you will build predictive models, design executive analytics dashboards, and translate high-volume operational metrics into automated decision recommendations.',
    responsibilities: [
      'Perform exploratory analysis and time-series modeling on industrial IoT telemetry, wind turbine outputs, and power market pricing.',
      'Build and maintain robust analytical dashboards in Power BI, Streamlit, and modern web interfaces for executive operational leads.',
      'Develop automated feature pipelines and SQL/dbt data transformations across our Snowflake/Databricks cloud lakehouse.',
      'Partner with AI automation engineers to wire analytical anomaly alerts directly into proactive operational remediation workflows.',
      'Promote clean data governance, metadata cataloguing, and reproducibility across UK data analytics squads.',
    ],
    qualifications: [
      'Strong proficiency in Python (Pandas, NumPy, Scikit-learn) and advanced SQL (window functions, query optimisation).',
      'Proven experience building analytical dashboards and communicating data stories to operational stakeholders.',
      'Familiarity with modern data stack tooling (dbt, Snowflake, Databricks, BigQuery) and statistical time-series analysis.',
      'Curiosity for renewable energy economics, power grids, and low-carbon industrial transformations.',
      'Degree in Data Science, Mathematics, Computer Science, Economics, Engineering, or related quantitative discipline.',
    ],
    benefitsSummary: '30 days leave · 12% pension match · Bupa Family · Shell Share Plan · £3,500 training grant',
  },
];

interface VacanciesSectionProps {
  onSelectRole: (roleTitle: string) => void;
}

export const VacanciesSection: React.FC<VacanciesSectionProps> = ({ onSelectRole }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>('ai-automation-engineer');

  const categories = ['All', 'AI Automation', 'Project Management', 'Data Analytics'];

  const filteredVacancies =
    activeCategory === 'All'
      ? VACANCIES
      : VACANCIES.filter((v) => v.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="vacancies" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-semibold tracking-wider uppercase text-[#DD1D21]">
              Current UK Opportunities
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight text-balance">
              Open digital innovation & transformation vacancies.
            </h2>
            <p className="text-base text-slate-600">
              Join Shell’s UK Digital Delivery squads. We provide structured technical career pathways, executive mentorship, and hybrid working flexibility across our flagship UK hubs.
            </p>
          </div>

          {/* Interactive Category Filter Tabs (Single-line buttons, no pill badges) */}
          <div className="inline-flex p-1 bg-slate-100 rounded-lg border border-slate-200 shrink-0 self-start md:self-end">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Vacancies List */}
        <div className="space-y-6">
          {filteredVacancies.map((vacancy) => {
            const isExpanded = expandedId === vacancy.id;

            return (
              <div
                key={vacancy.id}
                className="bg-white rounded-xl border border-slate-200 shadow-sm hover:border-slate-300 transition-all overflow-hidden"
              >
                {/* Header Row / Summary */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-3">
                      {/* Department and Category as clean unboxed text */}
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="text-[#DD1D21] font-semibold">{vacancy.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{vacancy.department}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                        {vacancy.title}
                      </h3>

                      {/* Location, Salary, Work Model with tabular numbers */}
                      <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-sm text-slate-700">
                        <div className="flex items-center gap-1.5 font-semibold text-slate-900 tabular-nums">
                          <PoundSterling className="w-4 h-4 text-[#DD1D21]" />
                          <span>{vacancy.salaryRange}</span>
                        </div>
                        <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
                        <div className="flex items-center gap-1.5 text-slate-600">
                          <MapPin className="w-4 h-4 text-slate-400" />
                          <span>{vacancy.location}</span>
                        </div>
                        <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
                        <div className="flex items-center gap-1.5 text-slate-600">
                          <Clock className="w-4 h-4 text-slate-400" />
                          <span>{vacancy.workModel}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions: Apply button & Expand Toggle */}
                    <div className="flex items-center gap-3 shrink-0 pt-2 lg:pt-0">
                      <button
                        onClick={() => toggleExpand(vacancy.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                        aria-expanded={isExpanded}
                      >
                        <span>{isExpanded ? 'Hide Details' : 'View Specification'}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={() => onSelectRole(vacancy.title)}
                        className="inline-flex items-center gap-1.5 bg-[#DD1D21] hover:bg-[#B71317] text-white px-5 py-2.5 text-xs font-semibold rounded-md shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD1D21] whitespace-nowrap cursor-pointer"
                      >
                        Apply for this role
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Teaser text when collapsed */}
                  {!isExpanded && (
                    <p className="mt-4 text-sm text-slate-600 line-clamp-2">
                      {vacancy.overview}
                    </p>
                  )}
                </div>

                {/* Expanded Details Drawer */}
                {isExpanded && (
                  <div className="px-6 pb-8 sm:px-8 border-t border-slate-100 bg-slate-50/50 space-y-6 pt-6">
                    {/* Role Overview */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Role Overview
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {vacancy.overview}
                      </p>
                    </div>

                    {/* Two Column Grid: Responsibilities & Qualifications */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-3 bg-white p-5 rounded-lg border border-slate-200">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                          Core Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {vacancy.responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-normal">
                              <span className="text-[#DD1D21] font-bold mt-0.5">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 bg-white p-5 rounded-lg border border-slate-200">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                          Qualifications & Competencies
                        </h4>
                        <ul className="space-y-2">
                          {vacancy.qualifications.map((qual, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-normal">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{qual}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Package & Bottom Quick Apply */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
                      <div className="text-xs text-slate-600">
                        <span className="font-semibold text-slate-900">Reward Highlights: </span>
                        {vacancy.benefitsSummary}
                      </div>

                      <button
                        onClick={() => onSelectRole(vacancy.title)}
                        className="inline-flex items-center justify-center gap-2 bg-[#DD1D21] hover:bg-[#B71317] text-white px-6 py-2.5 text-xs font-semibold rounded-md shadow-sm transition-all whitespace-nowrap cursor-pointer"
                      >
                        Apply for {vacancy.title}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
