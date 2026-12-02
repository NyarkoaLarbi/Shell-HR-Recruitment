import React from 'react';
import { Shield, Lock, UserCheck, Clock, Mail, Building2, FileCheck } from 'lucide-react';

export const PrivacyNotice: React.FC = () => {
  return (
    <section id="privacy" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3">
          <div className="text-xs font-semibold tracking-wider uppercase text-[#DD1D21]">
            UK Data Protection Act 2018 & UK GDPR
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Recruitment Privacy Notice & Candidate Data Governance
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
            This notice describes how Shell plc and Shell International Limited collect, manage, and safeguard candidate personal data during the UK digital recruitment and selection lifecycle.
          </p>
        </div>

        {/* 4 Governance Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pillar 1: Data Controller */}
          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-3 text-slate-900">
              <Building2 className="w-5 h-5 text-[#DD1D21]" />
              <h3 className="text-base font-bold">Data Controller Identity</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              The joint data controllers for this portal are <strong>Shell plc</strong> (registered in England & Wales, Company No. 04366849) and <strong>Shell International Limited</strong>, headquartered at Shell Centre, London SE1 7NA. Registered with the UK Information Commissioner’s Office (ICO) under registration reference <strong>Z5633890</strong>.
            </p>
          </div>

          {/* Pillar 2: Lawful Basis */}
          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-3 text-slate-900">
              <Lock className="w-5 h-5 text-[#DD1D21]" />
              <h3 className="text-base font-bold">Lawful Basis for Processing</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              We process candidate details under Article 6(1)(b) of UK GDPR (steps prior to entering an employment contract) and Article 6(1)(f) (our legitimate commercial interests in evaluating candidate suitability for engineering squads), complemented by explicit candidate consent under Article 6(1)(a).
            </p>
          </div>

          {/* Pillar 3: Human-in-the-Loop */}
          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-3 text-slate-900">
              <UserCheck className="w-5 h-5 text-[#DD1D21]" />
              <h3 className="text-base font-bold">Human-in-the-Loop Guarantee</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Shell does <strong>not</strong> use automated artificial intelligence algorithms or black-box CV parsers to reject candidates. Every application submitted through this portal is personally assessed by human recruiters and engineering practice leaders against job requirements.
            </p>
          </div>

          {/* Pillar 4: Retention */}
          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center gap-3 text-slate-900">
              <Clock className="w-5 h-5 text-[#DD1D21]" />
              <h3 className="text-base font-bold">6-Month Data Retention Policy</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Candidate files and PDF curricula vitae are securely retained for a maximum of <strong>6 months</strong> from the date of submission to accommodate future vacancy matching, after which they are irreversibly purged unless an active employment contract is established.
            </p>
          </div>
        </div>

        {/* Candidate Rights & Contact Banner */}
        <div className="bg-slate-100 p-6 rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h4 className="text-sm font-bold text-slate-900">
              Exercising Your Data Subject Rights
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
              Under UK GDPR, you have the right to request access, rectification, erasure, or restriction of your personal data at any stage. You may also lodge a complaint with the UK Information Commissioner’s Office (ICO).
            </p>
          </div>

          <a
            href="mailto:privacy-queries-UK@shell.com"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 px-4 py-2.5 rounded-lg text-xs font-semibold shadow-xs transition-colors shrink-0 whitespace-nowrap cursor-pointer"
          >
            <Mail className="w-4 h-4 text-[#DD1D21]" />
            <span>Contact UK DPO (privacy-queries-UK@shell.com)</span>
          </a>
        </div>
      </div>
    </section>
  );
};
