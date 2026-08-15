import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, ShieldAlert, Sparkles, Building, ChevronDown, HelpCircle, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CompanyProfile, OfficeLocation, ContactSubmission } from '../types';

interface ContactSectionProps {
  company: CompanyProfile;
  preselectedService?: string;
  onInquirySubmitted?: (submission: ContactSubmission) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  company,
  preselectedService,
  onInquirySubmitted
}) => {
  const [selectedOffice, setSelectedOffice] = useState<OfficeLocation>(company.offices[0] || {
    id: 'hq',
    city: 'New York',
    country: 'United States',
    label: 'Global Headquarters',
    address: '450 Lexington Avenue, Suite 2400, New York, NY 10017',
    phone: company.phone,
    email: company.primaryEmail,
    hours: 'Mon – Fri: 08:30 AM – 06:00 PM EST',
    isHQ: true,
    coordinates: { lat: 40.7527, lng: -73.9772 }
  });

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    serviceInterest: preselectedService || (company.services[0]?.title || 'Cloud Infrastructure & Migration'),
    projectBudget: '$15,000 – $50,000',
    timeline: 'Within 30 Days',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactSubmission | null>(null);

  // Sync if preselectedService updates
  React.useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, serviceInterest: preselectedService }));
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newSubmission: ContactSubmission = {
        id: `INQ-${Math.floor(100000 + Math.random() * 900000)}`,
        ...formData,
        submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Received'
      };

      setSubmittedData(newSubmission);
      setIsSubmitting(false);
      if (onInquirySubmitted) {
        onInquirySubmitted(newSubmission);
      }

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (err) {
        // graceful fallback
      }
    }, 700);
  };

  const handleResetForm = () => {
    setSubmittedData(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      serviceInterest: company.services[0]?.title || '',
      projectBudget: '$15,000 – $50,000',
      timeline: 'Within 30 Days',
      message: ''
    });
  };

  const faqs = [
    {
      q: 'How quickly will our company receive a response to an inquiry?',
      a: `Our standard corporate SLA guarantees a written response and preliminary scope assessment from a senior partner within 1 business day (often within 4 business hours).`
    },
    {
      q: 'Do you provide formal non-disclosure agreements (NDAs) before discussion?',
      a: 'Yes, we execute bilateral mutual NDAs prior to reviewing proprietary technical architectures, financial ledgers, or confidential product specifications.'
    },
    {
      q: 'Can we schedule a live discovery video conference with the practice leads?',
      a: 'Absolutely. Upon receiving your initial inquiry, our scheduling coordinator will send a direct calendar link to arrange a 30-minute discovery session with the relevant practice lead.'
    },
    {
      q: 'Do you support international clients and multi-timezone teams?',
      a: `Yes, we maintain offices and delivery centers across North America and Europe, supporting clients across all major timezones with flexible operational hours.`
    }
  ];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#0F172A] border-b border-white/10 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Title */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-400/10 border border-sky-400/25 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
            Direct Corporate Contact
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Initiate a Consultation or Project Scope
          </h2>
          <p className="text-slate-400 text-base mt-2">
            Connect directly with our client solutions team to evaluate your initiative, request a formal quotation, or schedule an executive consultation.
          </p>
        </div>

        {/* Two Column Grid: Contact Info & Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Office Details & Direct Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Office Locations Switcher */}
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-white/10 shadow-xl">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Corporate Office Locations
              </h3>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {company.offices.map((office) => (
                  <button
                    key={office.id}
                    onClick={() => setSelectedOffice(office)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      selectedOffice.id === office.id
                        ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/20'
                        : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {office.city} {office.isHQ && '(HQ)'}
                  </button>
                ))}
              </div>

              {/* Selected Office Details */}
              <div className="space-y-4 bg-slate-950/80 p-4.5 rounded-xl border border-white/10 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">{selectedOffice.label}</span>
                    <span className="text-slate-400 leading-relaxed block mt-0.5">{selectedOffice.address}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                  <div>
                    <span className="text-slate-400 block">Direct Line:</span>
                    <a href={`tel:${selectedOffice.phone}`} className="font-bold text-white hover:text-sky-400 transition">
                      {selectedOffice.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                  <div>
                    <span className="text-slate-400 block">Office Email:</span>
                    <a href={`mailto:${selectedOffice.email}`} className="font-bold text-sky-300 hover:text-sky-200 font-mono transition">
                      {selectedOffice.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                  <div>
                    <span className="text-slate-400 block">Business Hours:</span>
                    <span className="font-medium text-slate-300">{selectedOffice.hours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-white/10 bg-slate-900/90 shadow-lg">
                <div className="w-8 h-8 rounded-lg bg-sky-400/10 border border-sky-400/20 text-sky-400 flex items-center justify-center mb-2">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-white">New Inquiries</div>
                <div className="text-[11px] text-slate-400 font-mono mt-0.5 truncate">{company.inquiryEmail}</div>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-slate-900/90 shadow-lg">
                <div className="w-8 h-8 rounded-lg bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 flex items-center justify-center mb-2">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold text-white">Toll-Free Hotline</div>
                <div className="text-[11px] text-slate-400 font-mono mt-0.5 truncate">{company.tollFreePhone}</div>
              </div>
            </div>

            {/* Legal Entity Registration summary */}
            <div className="p-4 rounded-xl bg-slate-950 border border-white/10 text-slate-400 text-xs space-y-1 font-mono shadow-lg">
              <div className="text-slate-300 font-sans font-semibold uppercase text-[10px] tracking-wider">
                Corporate Credentials
              </div>
              <div>Entity: <span className="text-white">{company.legalName}</span></div>
              <div>Reg No: <span className="text-white">{company.registrationNumber}</span></div>
              <div>Domain: <span className="text-sky-300">{company.domain}</span></div>
            </div>
          </div>

          {/* Right Column: Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-gradient-to-b from-slate-900 to-slate-950 rounded-2xl border border-white/10 p-6 sm:p-8 shadow-2xl">
            {!submittedData ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-slate-300 text-xs sm:text-sm">
                <div>
                  <h3 className="text-xl font-bold text-white">Project & Scope Inquiry</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Fill out the form below to receive a scoped quotation and availability timeline.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Katherine Miller"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-xs sm:text-sm placeholder-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Work / Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="k.miller@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-xs sm:text-sm font-mono placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Organization / Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Acme Enterprises Ltd."
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-xs sm:text-sm placeholder-slate-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-xs sm:text-sm placeholder-slate-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Primary Service *
                    </label>
                    <select
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-xs"
                    >
                      {company.services.map((s) => (
                        <option key={s.id} value={s.title} className="bg-slate-900 text-white">
                          {s.title}
                        </option>
                      ))}
                      <option value="General Corporate Consultation" className="bg-slate-900 text-white">General Corporate Consultation</option>
                    </select>
                  </div>

                  <div className="sm:col-span-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Budget Target
                    </label>
                    <select
                      value={formData.projectBudget}
                      onChange={(e) => setFormData({ ...formData, projectBudget: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-xs"
                    >
                      <option value="Under $15,000" className="bg-slate-900 text-white">Under $15,000</option>
                      <option value="$15,000 – $50,000" className="bg-slate-900 text-white">$15,000 – $50,000</option>
                      <option value="$50,000 – $150,000" className="bg-slate-900 text-white">$50,000 – $150,000</option>
                      <option value="$150,000+" className="bg-slate-900 text-white">$150,000+</option>
                      <option value="Undetermined / Retainer" className="bg-slate-900 text-white">Undetermined / Retainer</option>
                    </select>
                  </div>

                  <div className="sm:col-span-1">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Desired Timeline
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-xs"
                    >
                      <option value="Immediate / Emergency" className="bg-slate-900 text-white">Immediate / Emergency</option>
                      <option value="Within 30 Days" className="bg-slate-900 text-white">Within 30 Days</option>
                      <option value="1 to 3 Months" className="bg-slate-900 text-white">1 to 3 Months</option>
                      <option value="Planning / RFP Stage" className="bg-slate-900 text-white">Planning / RFP Stage</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                    Project Scope & Objectives *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Briefly describe your objectives, key challenges, or deliverables required..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-xs sm:text-sm resize-none placeholder-slate-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-sky-400 hover:bg-sky-300 disabled:bg-slate-700 text-slate-950 rounded-xl font-bold text-sm shadow-lg shadow-sky-400/20 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Transmitting Inquiry...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Corporate Inquiry</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-slate-500 text-center">
                  Protected by strict confidentiality protocols. We never share or sell contact information.
                </p>
              </form>
            ) : (
              /* Success Confirmation Box */
              <div className="py-8 px-4 text-center space-y-5">
                <div className="w-14 h-14 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-white">Inquiry Received Successfully</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                    Thank you, <strong className="text-white">{submittedData.fullName}</strong>. Your project inquiry has been assigned to our practice directors.
                  </p>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-white/10 max-w-md mx-auto text-left text-xs space-y-2">
                  <div className="flex justify-between border-b border-white/10 pb-1.5">
                    <span className="text-slate-400">Reference Number:</span>
                    <span className="font-mono font-bold text-sky-400">{submittedData.id}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-1.5">
                    <span className="text-slate-400">Company:</span>
                    <span className="font-semibold text-white">{submittedData.companyName}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-1.5">
                    <span className="text-slate-400">Service Interest:</span>
                    <span className="font-semibold text-white">{submittedData.serviceInterest}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Routing Mailbox:</span>
                    <span className="font-mono text-sky-300">{company.inquiryEmail}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs rounded-xl transition border border-white/10"
                >
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>

        {/* FAQs */}
        <div className="pt-10 border-t border-white/10">
          <div className="max-w-2xl mb-8">
            <h3 className="text-2xl font-bold text-white">Frequently Asked Questions</h3>
            <p className="text-slate-400 text-sm mt-1">General inquiries regarding engagement models and execution.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-white/10 bg-slate-900/80 hover:border-sky-400/30 transition-all duration-300 shadow-lg"
              >
                <h4 className="font-bold text-white text-sm mb-2">{faq.q}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
