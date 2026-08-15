import React from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, Mail, Sparkles, Building, Award, Clock } from 'lucide-react';
import { CompanyProfile } from '../types';

interface HeroProps {
  company: CompanyProfile;
  onExploreServices: () => void;
  onRequestQuote: () => void;
  onOpenEmailSetup: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  company,
  onExploreServices,
  onRequestQuote,
  onOpenEmailSetup
}) => {
  return (
    <section id="overview" className="relative pt-32 pb-20 lg:pt-36 lg:pb-28 bg-[#0F172A] border-b border-white/10 overflow-hidden text-slate-100">
      {/* Background Sleek Tech Grid & Radial Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-sky-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Industry Sleek Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/25 text-sky-400 mb-6 shadow-xs backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
            <span className="text-xs font-bold tracking-wider uppercase">
              {company.industry} &bull; Est. {company.foundedYear}
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
            {company.heroHeadline}
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-8 max-w-2xl mx-auto">
            {company.heroSubheadline}
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
            <button
              onClick={onRequestQuote}
              className="w-full sm:w-auto px-6 py-3.5 bg-sky-400 hover:bg-sky-300 text-slate-950 rounded-xl font-bold text-sm shadow-lg shadow-sky-400/20 hover:shadow-sky-400/30 transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Request Corporate Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreServices}
              className="w-full sm:w-auto px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 rounded-xl font-semibold text-sm transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Explore Capabilities</span>
            </button>
          </div>

          {/* Trust bullet features */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-400 font-medium">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Verified Entity ({company.registrationNumber})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>Guaranteed Response SLA</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Direct Executive Oversight</span>
            </div>
          </div>
        </div>

        {/* Corporate Key Stats Grid */}
        <div className="mt-16 pt-12 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {company.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-gradient-to-b from-slate-800/60 to-slate-900/80 border border-white/10 hover:border-sky-400/40 transition-all duration-300 text-left shadow-lg"
            >
              <div className="text-2xl sm:text-3xl font-black tracking-tight text-sky-400">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-white mt-1">
                {stat.label}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>

        {/* Verified Domain & Email Callout Strip */}
        <div className="mt-10 p-4 rounded-xl bg-slate-950/80 border border-white/10 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-9 h-9 rounded-lg bg-sky-400/10 border border-sky-400/30 flex items-center justify-center text-sky-400 shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Domain & Professional Email Configured</p>
              <p className="text-[11px] text-slate-400">
                Direct client communications authenticated at <span className="font-mono text-sky-300">{company.primaryEmail}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onOpenEmailSetup}
            className="text-xs font-bold text-sky-300 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-lg border border-white/10 transition inline-flex items-center gap-1 shrink-0"
          >
            <span>View DNS & Mail Guides</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
