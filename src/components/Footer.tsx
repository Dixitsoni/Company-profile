import React, { useState } from 'react';
import { Building2, Mail, Phone, MapPin, Globe, ShieldCheck, ArrowUp, ChevronRight, X } from 'lucide-react';
import { CompanyProfile } from '../types';

interface FooterProps {
  company: CompanyProfile;
  onNavigateToSection: (sectionId: string) => void;
  onOpenEmailSetup: () => void;
  onOpenPresentation: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  company,
  onNavigateToSection,
  onOpenEmailSetup,
  onOpenPresentation
}) => {
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#020617] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Overview (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-slate-950 shadow-md shadow-sky-500/20">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-sky-400 to-indigo-300 bg-clip-text text-transparent">
                {company.name}
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {company.tagline}. Delivering reliable enterprise solutions with transparent execution and strict security governance.
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-1 font-mono">
              <p>Legal Entity: <span className="text-slate-200">{company.legalName}</span></p>
              <p>Registration: <span className="text-slate-200">{company.registrationNumber}</span></p>
              <p>Tax ID: <span className="text-slate-200">{company.taxId}</span></p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => onNavigateToSection('overview')}
                  className="hover:text-sky-400 transition"
                >
                  Company Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('about')}
                  className="hover:text-sky-400 transition"
                >
                  About & Leadership
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('services')}
                  className="hover:text-sky-400 transition"
                >
                  Services & Capabilities
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('why-us')}
                  className="hover:text-sky-400 transition"
                >
                  Track Record & Case Studies
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateToSection('contact')}
                  className="hover:text-sky-400 transition"
                >
                  Direct Contact & Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Tools & Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Corporate Tools</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={onOpenEmailSetup}
                  className="hover:text-sky-400 transition flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-sky-400" />
                  <span>Company Email Setup</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPresentation}
                  className="hover:text-indigo-400 transition flex items-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Presentation Deck (PDF)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveLegalModal('privacy')}
                  className="hover:text-slate-200 transition"
                >
                  Privacy & Data Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveLegalModal('terms')}
                  className="hover:text-slate-200 transition"
                >
                  Terms of Service & SLA
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Communication Channels */}
          <div className="space-y-3 text-xs text-slate-400">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Direct Inquiries</h4>
            <p className="font-mono text-slate-300">{company.primaryEmail}</p>
            <p className="font-mono text-slate-300">{company.inquiryEmail}</p>
            <p className="font-mono text-slate-300">{company.phone}</p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-400/10 border border-sky-400/20 text-sky-400 text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified Domain Active
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <button
              onClick={() => setActiveLegalModal('privacy')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveLegalModal('terms')}
              className="hover:text-slate-300 transition cursor-pointer"
            >
              Terms of Engagement
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white transition cursor-pointer"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Legal Dialog Modal */}
      {activeLegalModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 text-slate-200 rounded-2xl max-w-lg w-full p-6 border border-white/10 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 className="font-bold text-base text-white">
                {activeLegalModal === 'privacy' ? 'Privacy & Data Governance Policy' : 'Terms of Engagement & Corporate SLA'}
              </h3>
              <button
                onClick={() => setActiveLegalModal(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-slate-400 space-y-2 max-h-60 overflow-y-auto pr-2 leading-relaxed">
              <p>
                {company.legalName} is committed to safeguarding client data integrity, maintaining strict zero-knowledge transmission safeguards, and adhering to applicable corporate privacy frameworks including GDPR, CCPA, and ISO 27001 data protection protocols.
              </p>
              <p>
                All inquiries and project specifications submitted via this domain are kept strictly confidential under our standard institutional non-disclosure provisions.
              </p>
            </div>
            <div className="pt-3 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setActiveLegalModal(null)}
                className="px-4 py-2 bg-sky-400 text-slate-950 rounded-lg text-xs font-bold hover:bg-sky-300 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
