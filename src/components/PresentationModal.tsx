import React, { useRef } from 'react';
import { X, Printer, Download, Building2, CheckCircle2, ShieldCheck, Mail, Phone, Globe, Award, Sparkles } from 'lucide-react';
import { CompanyProfile } from '../types';
import { DynamicIcon } from './DynamicIcon';

interface PresentationModalProps {
  isOpen: boolean;
  onClose: () => void;
  company: CompanyProfile;
}

export const PresentationModal: React.FC<PresentationModalProps> = ({ isOpen, onClose, company }) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 print:p-0 print:bg-white print:fixed print:inset-0">
      <div className="bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full border border-white/10 overflow-hidden flex flex-col max-h-[90vh] print:max-h-none print:shadow-none print:border-none print:rounded-none print:bg-white print:text-slate-900 text-slate-100">
        {/* Top Control Bar (Hidden when printing) */}
        <div className="px-6 py-4 bg-slate-950 text-white flex items-center justify-between print:hidden border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-400">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Executive Company Presentation Deck</h3>
              <p className="text-[11px] text-slate-400">One-Page Printable Corporate Profile</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-sky-400 hover:bg-sky-300 text-slate-950 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition shadow-sm cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition border border-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Presentation Sheet Document */}
        <div ref={printRef} className="p-8 sm:p-10 overflow-y-auto space-y-8 print:p-6 print:overflow-visible flex-1 print:text-slate-900">
          {/* Header Banner */}
          <div className="border-b border-white/10 print:border-slate-300 pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-3 h-3 rounded-sm bg-sky-400"></span>
                <span className="text-xs font-bold uppercase tracking-widest text-sky-400 print:text-sky-700 font-mono">
                  Corporate Profile & Capabilities
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-white print:text-slate-900 tracking-tight">{company.name}</h1>
              <p className="text-slate-400 print:text-slate-600 font-medium text-sm mt-1">{company.legalName} &bull; Est. {company.foundedYear}</p>
            </div>
            <div className="text-left sm:text-right text-xs text-slate-400 print:text-slate-700 space-y-1 font-mono">
              <div className="flex sm:justify-end items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-sky-400 print:text-slate-500" />
                <span>{company.domain}</span>
              </div>
              <div className="flex sm:justify-end items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-sky-400 print:text-slate-500" />
                <span>{company.primaryEmail}</span>
              </div>
              <div className="flex sm:justify-end items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-sky-400 print:text-slate-500" />
                <span>{company.phone}</span>
              </div>
            </div>
          </div>

          {/* Value Proposition */}
          <div className="bg-slate-950/80 print:bg-slate-50 rounded-xl p-5 border border-white/10 print:border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-slate-500 mb-1.5">Executive Summary</h3>
            <p className="text-slate-200 print:text-slate-800 text-sm leading-relaxed">{company.overview}</p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-white/10 print:border-slate-200 bg-slate-950/40 print:bg-white">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 print:text-sky-700 mb-1">Our Mission</h4>
              <p className="text-xs text-slate-300 print:text-slate-700 leading-relaxed">{company.mission}</p>
            </div>
            <div className="p-4 rounded-xl border border-white/10 print:border-slate-200 bg-slate-950/40 print:bg-white">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 print:text-sky-700 mb-1">Our Vision</h4>
              <p className="text-xs text-slate-300 print:text-slate-700 leading-relaxed">{company.vision}</p>
            </div>
          </div>

          {/* Key Metrics */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-slate-500 mb-3">Enterprise Track Record</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {company.stats.map((stat, i) => (
                <div key={i} className="p-3 bg-slate-950/80 print:bg-slate-50 rounded-lg border border-white/10 print:border-slate-200 text-center">
                  <div className="text-xl font-extrabold text-sky-400 print:text-sky-700">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-300 print:text-slate-800 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-slate-500 mb-3">Core Practice Areas & Solutions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {company.services.slice(0, 4).map((svc) => (
                <div key={svc.id} className="p-3.5 rounded-lg border border-white/10 print:border-slate-200 bg-slate-950/60 print:bg-white">
                  <h4 className="font-bold text-white print:text-slate-900 text-xs mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 print:text-sky-700 shrink-0" />
                    {svc.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 print:text-slate-600 line-clamp-2">{svc.shortDescription}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership and Governance */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-slate-500 mb-2">Executive Leadership</h3>
              <div className="space-y-2">
                {company.team.slice(0, 3).map((member) => (
                  <div key={member.id} className="text-xs">
                    <span className="font-bold text-white print:text-slate-900">{member.name}</span>
                    <span className="text-slate-400 print:text-slate-500"> &bull; {member.role}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-slate-500 mb-2">Certifications & Compliance</h3>
              <div className="space-y-1.5">
                {company.certifications.slice(0, 4).map((cert, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs text-slate-300 print:text-slate-700">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 print:text-emerald-700 shrink-0" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer note */}
          <div className="pt-6 border-t border-white/10 print:border-slate-300 flex items-center justify-between text-[11px] text-slate-500">
            <span>Official Corporate Presentation &bull; {company.name}</span>
            <span>Registration: {company.registrationNumber}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
