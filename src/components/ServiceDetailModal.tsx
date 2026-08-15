import React from 'react';
import { X, CheckCircle2, Clock, Target, ArrowRight, ShieldCheck, FileCheck } from 'lucide-react';
import { ServiceItem } from '../types';
import { DynamicIcon } from './DynamicIcon';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose, onRequestQuote }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full border border-white/10 overflow-hidden flex flex-col max-h-[90vh] text-slate-100">
        {/* Header */}
        <div className="p-6 bg-slate-950 text-white flex items-start justify-between relative border-b border-white/10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-400 shrink-0">
              <DynamicIcon name={service.iconName} className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 bg-sky-400/10 px-2.5 py-1 rounded-full border border-sky-400/20 inline-block mb-1.5">
                {service.category}
              </span>
              <h3 className="font-bold text-xl text-white leading-snug">{service.title}</h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition shrink-0 ml-2 border border-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-300 text-sm">
          {/* Overview text */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Service Overview</h4>
            <p className="text-slate-300 leading-relaxed text-sm">{service.fullDescription}</p>
          </div>

          {/* Key Capabilities */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Core Capabilities & Scope</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-2.5 p-2.5 bg-slate-950/80 rounded-lg border border-white/10">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-200 font-medium leading-tight">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Guaranteed Deliverables</h4>
            <ul className="space-y-2">
              {service.deliverables.map((deliv, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                  <FileCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{deliv}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Timeline & Ideal For */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 bg-slate-950/80 rounded-xl border border-white/10">
              <div className="flex items-center gap-2 text-white font-semibold text-xs mb-1">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>Estimated Engagement Timeline</span>
              </div>
              <p className="text-xs text-slate-400">{service.estimatedTimeline}</p>
            </div>

            <div className="p-3.5 bg-slate-950/80 rounded-xl border border-white/10">
              <div className="flex items-center gap-2 text-white font-semibold text-xs mb-1">
                <Target className="w-4 h-4 text-sky-400" />
                <span>Ideal Target Profile</span>
              </div>
              <p className="text-xs text-slate-400">{service.idealFor}</p>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="px-6 py-4 bg-slate-950 border-t border-white/10 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white transition cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => {
              onRequestQuote(service.title);
              onClose();
            }}
            className="px-5 py-2.5 bg-sky-400 hover:bg-sky-300 text-slate-950 rounded-xl text-sm font-bold inline-flex items-center gap-2 shadow-lg shadow-sky-400/20 transition cursor-pointer"
          >
            <span>Inquire About This Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
