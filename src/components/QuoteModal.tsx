import React, { useState } from 'react';
import { X, Calculator, CheckCircle2, ArrowRight, ShieldCheck, FileSpreadsheet } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CompanyProfile, ContactSubmission } from '../types';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  company: CompanyProfile;
  initialService?: string;
  onInquirySubmitted?: (submission: ContactSubmission) => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  company,
  initialService,
  onInquirySubmitted
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : [company.services[0]?.title || 'Cloud Infrastructure & Migration']
  );
  const [timelineSpeed, setTimelineSpeed] = useState<'standard' | 'accelerated' | 'phased'>('standard');
  const [supportTier, setSupportTier] = useState<'standard' | 'priority_sla'>('standard');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const toggleService = (title: string) => {
    if (selectedServices.includes(title)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== title));
      }
    } else {
      setSelectedServices([...selectedServices, title]);
    }
  };

  const calculateEstimate = () => {
    let base = selectedServices.length * 18000;
    if (timelineSpeed === 'accelerated') base *= 1.25;
    if (supportTier === 'priority_sla') base += 5000;
    return {
      min: Math.round(base * 0.85),
      max: Math.round(base * 1.15)
    };
  };

  const estimate = calculateEstimate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submission: ContactSubmission = {
      id: `PROP-${Math.floor(100000 + Math.random() * 900000)}`,
      fullName: formData.name,
      email: formData.email,
      phone: formData.phone,
      companyName: formData.company,
      serviceInterest: selectedServices.join(', '),
      projectBudget: `$${estimate.min.toLocaleString()} – $${estimate.max.toLocaleString()}`,
      timeline: timelineSpeed === 'accelerated' ? 'Urgent / Accelerated' : 'Standard Delivery',
      message: `[Proposal Scope Request]: Selected services: ${selectedServices.join(', ')}. Support tier: ${supportTier}. Notes: ${formData.notes || 'None'}`,
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Received'
    };

    setSubmitted(true);
    if (onInquirySubmitted) {
      onInquirySubmitted(submission);
    }
    try {
      confetti({ particleCount: 60, spread: 55, origin: { y: 0.65 } });
    } catch (e) {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full border border-white/10 overflow-hidden flex flex-col max-h-[90vh] text-slate-100">
        {/* Header */}
        <div className="px-6 py-5 bg-slate-950 text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Project Scope & Proposal Estimator</h3>
              <p className="text-xs text-slate-400">Instant preliminary scoping for {company.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition border border-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-300 text-xs sm:text-sm">
            {/* Step 1: Select services */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                1. Select Desired Practice Areas / Solutions:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {company.services.map((svc) => {
                  const isSelected = selectedServices.includes(svc.title);
                  return (
                    <div
                      key={svc.id}
                      onClick={() => toggleService(svc.title)}
                      className={`p-3 rounded-xl border cursor-pointer transition text-xs font-semibold flex items-center justify-between ${
                        isSelected
                          ? 'border-sky-400 bg-sky-400/10 text-sky-300 shadow-xs'
                          : 'border-white/10 hover:border-white/20 text-slate-300 bg-slate-950/60'
                      }`}
                    >
                      <span className="truncate pr-2">{svc.title}</span>
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${isSelected ? 'text-sky-400' : 'text-slate-600'}`} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Delivery Speed & SLA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  2. Delivery Cadence:
                </label>
                <div className="space-y-1.5">
                  {[
                    { id: 'standard', label: 'Standard Phased Rollout' },
                    { id: 'accelerated', label: 'Accelerated / Fast-Track (+25%)' }
                  ].map((cad) => (
                    <label
                      key={cad.id}
                      className="flex items-center gap-2 p-2.5 rounded-lg border border-white/10 bg-slate-950/60 hover:bg-white/5 cursor-pointer text-xs"
                    >
                      <input
                        type="radio"
                        name="timeline"
                        checked={timelineSpeed === cad.id}
                        onChange={() => setTimelineSpeed(cad.id as any)}
                        className="text-sky-400 focus:ring-sky-400"
                      />
                      <span className="font-medium text-slate-200">{cad.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  3. Ongoing Support Tier:
                </label>
                <div className="space-y-1.5">
                  {[
                    { id: 'standard', label: 'Standard Handover & 30-day Warranty' },
                    { id: 'priority_sla', label: '24/7 Managed Uptime SLA Support' }
                  ].map((tier) => (
                    <label
                      key={tier.id}
                      className="flex items-center gap-2 p-2.5 rounded-lg border border-white/10 bg-slate-950/60 hover:bg-white/5 cursor-pointer text-xs"
                    >
                      <input
                        type="radio"
                        name="supportTier"
                        checked={supportTier === tier.id}
                        onChange={() => setSupportTier(tier.id as any)}
                        className="text-sky-400 focus:ring-sky-400"
                      />
                      <span className="font-medium text-slate-200">{tier.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Estimated Budget Range preview */}
            <div className="p-4 bg-gradient-to-r from-sky-950/70 to-slate-950 border border-sky-400/30 rounded-xl flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">Estimated Project Bracket</div>
                <div className="text-xl font-extrabold text-white mt-0.5">
                  ${estimate.min.toLocaleString()} – ${estimate.max.toLocaleString()}
                </div>
              </div>
              <div className="text-right text-[11px] text-slate-400 max-w-[200px] leading-tight">
                Subject to discovery session and final Statement of Work.
              </div>
            </div>

            {/* Step 4: Contact details */}
            <div className="space-y-3 pt-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                4. Recipient Information for Formal PDF Proposal:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400"
                />
                <input
                  type="email"
                  required
                  placeholder="Business Email *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-white placeholder-slate-500 text-xs font-mono focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400"
                />
                <input
                  type="text"
                  required
                  placeholder="Company / Organization *"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="px-3 py-2 rounded-lg bg-slate-950 border border-white/10 text-white placeholder-slate-500 text-xs focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-sky-400 hover:bg-sky-300 text-slate-950 rounded-xl text-xs font-bold shadow-lg shadow-sky-400/20 inline-flex items-center gap-2 transition"
              >
                <span>Generate & Submit Proposal Request</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Proposal Request Dispatched</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              We have generated your preliminary scope estimate and dispatched an executive briefing packet to <strong className="text-white font-mono">{formData.email}</strong>.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-5 py-2 bg-sky-400 text-slate-950 rounded-xl text-xs font-bold hover:bg-sky-300 transition"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
