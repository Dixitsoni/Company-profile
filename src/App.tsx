import React, { useState, useEffect } from 'react';
import { CompanyProfile, ServiceItem, ContactSubmission } from './types';
import { COMPANY_PRESETS } from './data/companyPresets';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EmailSetupModal } from './components/EmailSetupModal';
import { CompanyProfileEditorModal } from './components/CompanyProfileEditorModal';
import { PresentationModal } from './components/PresentationModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { QuoteModal } from './components/QuoteModal';
import { InquiryInboxModal } from './components/InquiryInboxModal';
import { Mail, FileText, Sliders, Inbox, Sparkles, Building2, CheckCircle2 } from 'lucide-react';

export default function App() {
  // Load saved company profile or default to apex_solutions
  const [company, setCompany] = useState<CompanyProfile>(() => {
    try {
      const saved = localStorage.getItem('apex_company_profile');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to read saved company profile:', e);
    }
    return COMPANY_PRESETS['apex_solutions'];
  });

  // Inquiry inbox storage
  const [submissions, setSubmissions] = useState<ContactSubmission[]>(() => {
    try {
      const saved = localStorage.getItem('apex_inquiry_submissions');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to read saved inquiries:', e);
    }
    return [
      {
        id: 'INQ-492104',
        fullName: 'Marcus Vance',
        email: 'm.vance@horizonlogistics.com',
        phone: '+1 (555) 492-0192',
        companyName: 'Horizon Global Logistics Corp',
        serviceInterest: 'Cloud Infrastructure & Migration',
        projectBudget: '$50,000 – $150,000',
        timeline: 'Within 30 Days',
        message: 'Looking to modernize our legacy logistics dispatch database and migrate 40+ microservices to AWS with zero business disruption.',
        submittedAt: 'Today, 10:24 AM',
        status: 'Received'
      }
    ];
  });

  // Modal States
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [profileEditorOpen, setProfileEditorOpen] = useState(false);
  const [presentationOpen, setPresentationOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [inboxModalOpen, setInboxModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [preselectedQuoteService, setPreselectedQuoteService] = useState<string>('');

  // Persist company updates
  const handleSaveProfile = (updated: CompanyProfile) => {
    setCompany(updated);
    try {
      localStorage.setItem('apex_company_profile', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to persist company profile:', e);
    }
  };

  // Persist preset selection
  const handleSelectPreset = (presetKey: string) => {
    const preset = COMPANY_PRESETS[presetKey];
    if (preset) {
      setCompany(preset);
      try {
        localStorage.setItem('apex_company_profile', JSON.stringify(preset));
      } catch (e) {
        console.error('Failed to persist company profile:', e);
      }
    }
  };

  // New submission handler
  const handleNewSubmission = (sub: ContactSubmission) => {
    const updated = [sub, ...submissions];
    setSubmissions(updated);
    try {
      localStorage.setItem('apex_inquiry_submissions', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to persist submissions:', e);
    }
  };

  const handleClearSubmissions = () => {
    setSubmissions([]);
    try {
      localStorage.removeItem('apex_inquiry_submissions');
    } catch (e) {
      console.error('Failed to clear submissions:', e);
    }
  };

  // Smooth scroll handler
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const navHeight = 70;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleRequestQuote = (serviceTitle?: string) => {
    if (serviceTitle) {
      setPreselectedQuoteService(serviceTitle);
    }
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Header */}
      <Header
        company={company}
        onOpenEmailSetup={() => setEmailModalOpen(true)}
        onOpenProfileEditor={() => setProfileEditorOpen(true)}
        onOpenPresentation={() => setPresentationOpen(true)}
        onNavigateToSection={scrollToSection}
      />

      {/* Main Corporate Presentation Content */}
      <main className="flex-1">
        <Hero
          company={company}
          onExploreServices={() => scrollToSection('services')}
          onRequestQuote={() => setQuoteModalOpen(true)}
          onOpenEmailSetup={() => setEmailModalOpen(true)}
        />

        <AboutSection
          company={company}
          onRequestQuote={() => setQuoteModalOpen(true)}
        />

        <ServicesSection
          company={company}
          onSelectService={(svc) => setSelectedService(svc)}
          onRequestQuoteForService={(svcTitle) => handleRequestQuote(svcTitle)}
        />

        <WhyChooseUs
          company={company}
          onRequestQuote={() => setQuoteModalOpen(true)}
        />

        <ContactSection
          company={company}
          preselectedService={preselectedQuoteService}
          onInquirySubmitted={handleNewSubmission}
        />
      </main>

      {/* Corporate Footer */}
      <Footer
        company={company}
        onNavigateToSection={scrollToSection}
        onOpenEmailSetup={() => setEmailModalOpen(true)}
        onOpenPresentation={() => setPresentationOpen(true)}
      />

      {/* Floating Presentation & Admin Toolkit Dock */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-slate-900/95 backdrop-blur-md p-1.5 rounded-2xl shadow-2xl border border-white/10 text-white">
        <button
          onClick={() => setEmailModalOpen(true)}
          title="Company Email Setup Guide"
          className="p-2.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-sky-400 transition flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
        >
          <Mail className="w-4 h-4 text-sky-400" />
          <span className="hidden sm:inline">Email Setup</span>
        </button>

        <div className="w-[1px] h-4 bg-white/10 hidden sm:block" />

        <button
          onClick={() => setPresentationOpen(true)}
          title="Executive Presentation One-Pager"
          className="p-2.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white transition flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
        >
          <FileText className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline">Deck</span>
        </button>

        <div className="w-[1px] h-4 bg-white/10" />

        <button
          onClick={() => setInboxModalOpen(true)}
          title="Inquiry Inbox"
          className="p-2.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white transition relative flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
        >
          <Inbox className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">Inbox</span>
          {submissions.length > 0 && (
            <span className="w-4 h-4 rounded-full bg-sky-400 text-slate-950 text-[10px] font-extrabold flex items-center justify-center -ml-0.5">
              {submissions.length}
            </span>
          )}
        </button>

        <div className="w-[1px] h-4 bg-white/10" />

        <button
          onClick={() => setProfileEditorOpen(true)}
          title="Customize Company Profile"
          className="p-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 transition flex items-center gap-1.5 text-xs font-bold shadow-md shadow-sky-400/20 cursor-pointer"
        >
          <Sliders className="w-4 h-4" />
          <span className="hidden sm:inline">Customize</span>
        </button>
      </div>

      {/* Modals */}
      <EmailSetupModal
        isOpen={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
        company={company}
      />

      <CompanyProfileEditorModal
        isOpen={profileEditorOpen}
        onClose={() => setProfileEditorOpen(false)}
        currentProfile={company}
        onSave={handleSaveProfile}
        onSelectPreset={handleSelectPreset}
      />

      <PresentationModal
        isOpen={presentationOpen}
        onClose={() => setPresentationOpen(false)}
        company={company}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={(title) => handleRequestQuote(title)}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        company={company}
        initialService={preselectedQuoteService}
        onInquirySubmitted={handleNewSubmission}
      />

      <InquiryInboxModal
        isOpen={inboxModalOpen}
        onClose={() => setInboxModalOpen(false)}
        submissions={submissions}
        onClearSubmissions={handleClearSubmissions}
      />
    </div>
  );
}
