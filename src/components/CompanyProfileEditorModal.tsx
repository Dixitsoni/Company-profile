import React, { useState } from 'react';
import { X, Save, RotateCcw, Building2, Phone, Mail, Globe, Check, Sparkles } from 'lucide-react';
import { CompanyProfile } from '../types';
import { COMPANY_PRESETS } from '../data/companyPresets';

interface CompanyProfileEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: CompanyProfile;
  onSave: (updated: CompanyProfile) => void;
  onSelectPreset: (presetKey: string) => void;
}

export const CompanyProfileEditorModal: React.FC<CompanyProfileEditorModalProps> = ({
  isOpen,
  onClose,
  currentProfile,
  onSave,
  onSelectPreset
}) => {
  const [formData, setFormData] = useState<CompanyProfile>({ ...currentProfile });
  const [activeTab, setActiveTab] = useState<'basics' | 'contact' | 'mission' | 'presets'>('basics');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Synchronize when opening
  React.useEffect(() => {
    setFormData({ ...currentProfile });
  }, [currentProfile, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  const handleResetToDefault = () => {
    const defaultProfile = COMPANY_PRESETS['apex_solutions'];
    setFormData({ ...defaultProfile });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="bg-slate-900 rounded-2xl shadow-2xl max-w-3xl w-full border border-white/10 overflow-hidden flex flex-col max-h-[90vh] text-slate-100">
        {/* Header */}
        <div className="px-6 py-5 bg-slate-950 text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-400">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Company Profile & Branding Settings</h3>
              <p className="text-xs text-slate-400">Customize presentation content and contact coordinates</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition border border-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-white/10 bg-slate-950 px-6 pt-3 gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('basics')}
            className={`pb-3 px-3 font-semibold text-sm whitespace-nowrap transition-all border-b-2 cursor-pointer ${
              activeTab === 'basics' ? 'border-sky-400 text-sky-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Identity & Branding
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`pb-3 px-3 font-semibold text-sm whitespace-nowrap transition-all border-b-2 cursor-pointer ${
              activeTab === 'contact' ? 'border-sky-400 text-sky-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Domain & Channels
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('mission')}
            className={`pb-3 px-3 font-semibold text-sm whitespace-nowrap transition-all border-b-2 cursor-pointer ${
              activeTab === 'mission' ? 'border-sky-400 text-sky-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            About & Mission
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('presets')}
            className={`pb-3 px-3 font-semibold text-sm whitespace-nowrap transition-all border-b-2 cursor-pointer ${
              activeTab === 'presets' ? 'border-sky-400 text-sky-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Industry Templates
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1 text-slate-300 text-sm">
          {activeTab === 'basics' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Legal / Registered Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.legalName}
                    onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Industry / Sector
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Founded Year
                  </label>
                  <input
                    type="text"
                    value={formData.foundedYear}
                    onChange={(e) => setFormData({ ...formData, foundedYear: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Company Tagline
                </label>
                <input
                  type="text"
                  required
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Hero Headline
                </label>
                <input
                  type="text"
                  required
                  value={formData.heroHeadline}
                  onChange={(e) => setFormData({ ...formData, heroHeadline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Hero Subheadline
                </label>
                <textarea
                  rows={2}
                  value={formData.heroSubheadline}
                  onChange={(e) => setFormData({ ...formData, heroSubheadline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm resize-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Official Domain
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-sky-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={formData.domain}
                      onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Primary Contact Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-sky-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={formData.primaryEmail}
                      onChange={(e) => setFormData({ ...formData, primaryEmail: e.target.value })}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Inquiries / Sales Email
                  </label>
                  <input
                    type="email"
                    value={formData.inquiryEmail}
                    onChange={(e) => setFormData({ ...formData, inquiryEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Support Email
                  </label>
                  <input
                    type="email"
                    value={formData.supportEmail}
                    onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Main Telephone
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-sky-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Toll-Free / Support Hotline
                  </label>
                  <input
                    type="text"
                    value={formData.tollFreePhone}
                    onChange={(e) => setFormData({ ...formData, tollFreePhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Registration / Entity ID
                  </label>
                  <input
                    type="text"
                    value={formData.registrationNumber}
                    onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Tax / VAT Identification
                  </label>
                  <input
                    type="text"
                    value={formData.taxId}
                    onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm font-mono"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mission' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Company Executive Overview
                </label>
                <textarea
                  rows={3}
                  value={formData.overview}
                  onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Mission Statement
                </label>
                <textarea
                  rows={2}
                  value={formData.mission}
                  onChange={(e) => setFormData({ ...formData, mission: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Vision Statement
                </label>
                <textarea
                  rows={2}
                  value={formData.vision}
                  onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-white/10 focus:outline-hidden focus:ring-2 focus:ring-sky-400/30 focus:border-sky-400 text-white text-sm resize-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'presets' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Instantly switch the entire corporate presentation profile to any of these pre-structured industry packages:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(COMPANY_PRESETS).map(([key, preset]) => (
                  <div
                    key={key}
                    onClick={() => {
                      onSelectPreset(key);
                      setFormData({ ...preset });
                    }}
                    className={`p-4 rounded-xl border cursor-pointer transition text-left ${
                      formData.id === preset.id
                        ? 'border-sky-400 bg-sky-400/10 shadow-sm'
                        : 'border-white/10 hover:border-white/20 bg-slate-950'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white text-sm">{preset.name}</h4>
                      {formData.id === preset.id && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-sky-400 text-slate-950 px-2 py-0.5 rounded">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-sky-400/90 mt-1 font-medium">{preset.industry}</p>
                    <p className="text-[11px] text-slate-400 mt-2 line-clamp-2">{preset.heroHeadline}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Row */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={handleResetToDefault}
              className="text-xs text-slate-400 hover:text-white font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset to Factory Defaults
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-semibold text-slate-400 hover:text-white transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-sm font-bold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-xl shadow-lg shadow-sky-400/20 transition inline-flex items-center gap-2 cursor-pointer"
              >
                {savedSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-slate-950" />
                    <span>Saved!</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Apply & Save Profile</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
