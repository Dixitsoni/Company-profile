import React, { useState } from 'react';
import { Target, Compass, ShieldCheck, Mail, Linkedin, Award, Users, CheckCircle2, ChevronRight } from 'lucide-react';
import { CompanyProfile, TeamMember } from '../types';
import { DynamicIcon } from './DynamicIcon';

interface AboutSectionProps {
  company: CompanyProfile;
  onRequestQuote: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ company, onRequestQuote }) => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#0B1120] border-b border-white/10 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-400/10 border border-sky-400/25 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
            Company Profile & Leadership
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Built on Integrity, Engineered for Reliability
          </h2>
          <p className="text-slate-400 text-base mt-3 leading-relaxed">
            {company.overview}
          </p>
        </div>

        {/* Mission & Vision Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10 shadow-xl relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-sky-400/10 border border-sky-400/20 text-sky-400 flex items-center justify-center mb-5">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Our Mission</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{company.mission}</p>
          </div>

          <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10 shadow-xl relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-indigo-400/10 border border-indigo-400/20 text-indigo-400 flex items-center justify-center mb-5">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Our Vision</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{company.vision}</p>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl font-bold text-white">Our Guiding Values</h3>
            <p className="text-slate-400 text-sm mt-1">The non-negotiable principles guiding every client engagement.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {company.values.map((val, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-slate-900/80 border border-white/10 hover:border-sky-400/40 transition-all duration-300 shadow-lg flex flex-col group"
              >
                <div className="w-10 h-10 rounded-lg bg-sky-400/10 border border-sky-400/20 text-sky-400 flex items-center justify-center mb-4 group-hover:scale-105 transition">
                  <DynamicIcon name={val.iconName} className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-white text-base mb-2">{val.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed flex-1">{val.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones / Track Record Timeline */}
        <div className="p-8 rounded-2xl bg-slate-900/80 border border-white/10 shadow-xl">
          <div className="max-w-2xl mb-8">
            <h3 className="text-2xl font-bold text-white">Corporate Milestones</h3>
            <p className="text-slate-400 text-sm mt-1">A timeline of steady, disciplined growth and capability expansion.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {company.milestones.map((m, idx) => (
              <div key={idx} className="relative pl-6 md:pl-0 md:pt-6 border-l-2 md:border-l-0 md:border-t-2 border-sky-500/30">
                <div className="absolute -left-[9px] top-0 md:left-0 md:-top-[9px] w-4 h-4 rounded-full bg-slate-950 border-4 border-sky-400 shadow-xs shadow-sky-400" />
                <span className="font-mono text-xs font-extrabold text-sky-400 uppercase tracking-wider">{m.year}</span>
                <h4 className="font-bold text-white text-sm mt-1">{m.title}</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Leadership Team */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h3 className="text-2xl font-bold text-white">Executive Leadership</h3>
              <p className="text-slate-400 text-sm mt-1">Seasoned leaders committed to transparent execution and client success.</p>
            </div>
            <button
              onClick={onRequestQuote}
              className="text-xs font-bold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 transition"
            >
              <span>Schedule leadership consultation</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {company.team.map((member) => (
              <div
                key={member.id}
                className="bg-slate-900 rounded-2xl border border-white/10 overflow-hidden shadow-xl flex flex-col group hover:border-sky-400/30 transition-all duration-300"
              >
                <div className="aspect-4/3 overflow-hidden bg-slate-800 relative">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-300 opacity-90 group-hover:opacity-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-sky-300 bg-slate-950/80 border border-sky-400/20 backdrop-blur-xs px-2.5 py-0.5 rounded">
                    {member.specialty}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h4 className="font-bold text-white text-base">{member.name}</h4>
                  <p className="text-xs font-semibold text-sky-400 mt-0.5">{member.role}</p>
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed line-clamp-3 flex-1">{member.bio}</p>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    {member.email && (
                      <span className="text-slate-400 font-mono text-[11px] truncate max-w-[170px]" title={member.email}>
                        {member.email}
                      </span>
                    )}
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-sky-400 transition p-1"
                        aria-label={`${member.name} LinkedIn Profile`}
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Compliance Footer Banner */}
        <div className="p-6 rounded-xl bg-slate-950/90 border border-white/10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-sky-400 shrink-0" />
            <div>
              <h4 className="font-bold text-sm text-white">Compliance & Certified Standards</h4>
              <p className="text-xs text-slate-400">Strict alignment with global industry benchmarks and regulatory standards.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center md:justify-end">
            {company.certifications.map((cert, i) => (
              <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-slate-300 rounded-lg text-xs font-medium">
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
