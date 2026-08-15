import React, { useState } from 'react';
import { Star, ShieldCheck, Zap, Users2, Clock, CheckCircle2, ArrowRight, Quote, BarChart, ChevronLeft, ChevronRight } from 'lucide-react';
import { CompanyProfile } from '../types';

interface WhyChooseUsProps {
  company: CompanyProfile;
  onRequestQuote: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ company, onRequestQuote }) => {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const reasons = [
    {
      title: 'Dedicated Direct Leadership Oversight',
      description: 'Unlike agency models where accounts are handed off to juniors, our senior partners actively manage your architecture and deliverables.',
      icon: Users2
    },
    {
      title: 'Guaranteed 99.95% Infrastructure SLA',
      description: 'We back our deployments with ironclad service-level agreements and round-the-clock proactive automated monitoring.',
      icon: Zap
    },
    {
      title: 'Rigorous Compliance & Security First',
      description: 'Zero-trust architecture, SOC 2 alignment, encrypted backups, and comprehensive disaster recovery plans baked into every system.',
      icon: ShieldCheck
    },
    {
      title: 'Transparent Pricing & Predictable Timelines',
      description: 'Fixed-milestone roadmaps without scope creep or surprise invoices. Complete source code and asset ownership upon completion.',
      icon: Clock
    }
  ];

  const currentTestimonial = company.testimonials[activeTestimonialIdx] || company.testimonials[0];

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-[#0B1120] border-b border-white/10 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Why Choose Us Grid */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-400/10 border border-sky-400/25 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
              Why Choose Our Firm
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              A Partnership Built on Predictable Results
            </h2>
            <p className="text-slate-400 text-base mt-2">
              How we consistently de-risk complex initiatives for enterprise stakeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((reason, idx) => {
              const IconComp = reason.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-900/90 border border-white/10 hover:border-sky-400/40 transition-all duration-300 shadow-xl flex flex-col group"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/20 text-sky-400 flex items-center justify-center mb-4 group-hover:bg-sky-400 group-hover:text-slate-950 transition">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base mb-2">{reason.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed flex-1">{reason.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Case Studies Spotlight */}
        {company.caseStudies && company.caseStudies.length > 0 && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h3 className="text-2xl font-bold text-white">Featured Case Studies</h3>
                <p className="text-slate-400 text-sm mt-1">Demonstrated business impact across demanding sectors.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {company.caseStudies.map((cs) => (
                <div
                  key={cs.id}
                  className="p-8 rounded-2xl bg-slate-900/90 border border-white/10 shadow-xl flex flex-col justify-between hover:border-sky-400/30 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 bg-sky-400/10 border border-sky-400/20 px-2.5 py-1 rounded-full">
                        {cs.industry}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">{cs.client}</span>
                    </div>

                    <h4 className="text-lg font-bold text-white mb-3">{cs.title}</h4>

                    <div className="space-y-2.5 text-xs text-slate-300 mb-6">
                      <p><strong className="text-white">Challenge:</strong> {cs.challenge}</p>
                      <p><strong className="text-white">Solution:</strong> {cs.solution}</p>
                      <p><strong className="text-white">Result:</strong> {cs.result}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
                    {cs.metrics.map((m, i) => (
                      <div key={i} className="p-2.5 bg-slate-950/60 border border-white/5 rounded-lg">
                        <div className="text-base font-extrabold text-sky-400">{m.value}</div>
                        <div className="text-[10px] text-slate-400 font-medium">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Client Testimonial Carousel */}
        {company.testimonials && company.testimonials.length > 0 && (
          <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-white/10 text-white relative overflow-hidden shadow-2xl">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="flex justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <blockquote className="text-lg sm:text-xl font-medium text-slate-100 italic leading-relaxed">
                "{currentTestimonial.quote}"
              </blockquote>

              <div className="flex items-center justify-center gap-3">
                <img
                  src={currentTestimonial.avatarUrl}
                  alt={currentTestimonial.author}
                  className="w-11 h-11 rounded-full object-cover border-2 border-sky-400"
                />
                <div className="text-left">
                  <div className="font-bold text-sm text-white">{currentTestimonial.author}</div>
                  <div className="text-xs text-slate-400">{currentTestimonial.role} &bull; {currentTestimonial.company}</div>
                </div>
              </div>

              {/* Navigation dots & arrows */}
              {company.testimonials.length > 1 && (
                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setActiveTestimonialIdx((prev) => (prev > 0 ? prev - 1 : company.testimonials.length - 1))}
                    className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition border border-white/10"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex gap-1.5">
                    {company.testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveTestimonialIdx(i)}
                        className={`h-2 rounded-full transition-all ${
                          activeTestimonialIdx === i ? 'w-6 bg-sky-400' : 'w-2 bg-slate-700'
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveTestimonialIdx((prev) => (prev < company.testimonials.length - 1 ? prev + 1 : 0))}
                    className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition border border-white/10"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
