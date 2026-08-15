import React, { useState, useEffect } from 'react';
import { Building2, Menu, X, Mail, Sparkles, Sliders, ChevronDown, FileText } from 'lucide-react';
import { CompanyProfile } from '../types';

interface HeaderProps {
  company: CompanyProfile;
  onOpenEmailSetup: () => void;
  onOpenProfileEditor: () => void;
  onOpenPresentation: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  company,
  onOpenEmailSetup,
  onOpenProfileEditor,
  onOpenPresentation,
  onNavigateToSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Overview', target: 'overview' },
    { label: 'About', target: 'about' },
    { label: 'Services', target: 'services' },
    { label: 'Why Us', target: 'why-us' },
    { label: 'Contact', target: 'contact' }
  ];

  const handleNavClick = (target: string) => {
    onNavigateToSection(target);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/90 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-slate-950/80 py-3.5'
          : 'bg-slate-900/75 backdrop-blur-md border-b border-white/10 py-4.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Title (Single line) */}
        <div
          onClick={() => handleNavClick('overview')}
          className="flex items-center gap-2.5 cursor-pointer select-none group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-slate-950 shadow-md shadow-sky-500/20 group-hover:scale-105 transition">
            <Building2 className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-sky-400 via-indigo-300 to-white bg-clip-text text-transparent whitespace-nowrap">
            {company.name}
          </span>
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <button
              key={item.target}
              onClick={() => handleNavClick(item.target)}
              className="text-sm font-medium text-slate-400 hover:text-white hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.5)] whitespace-nowrap transition cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenEmailSetup}
            title="Setup professional domain email (@domain.com)"
            className="px-3.5 py-2 text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-sky-400/40 rounded-xl transition inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-sky-400" />
            <span>Email Setup</span>
          </button>

          <button
            onClick={onOpenPresentation}
            title="View one-pager executive presentation"
            className="px-3.5 py-2 text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-indigo-400/40 rounded-xl transition inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            <span>Executive Deck</span>
          </button>

          <button
            onClick={onOpenProfileEditor}
            title="Edit company profile, name, contact info"
            className="p-2 text-slate-400 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl transition"
          >
            <Sliders className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className="px-4.5 py-2 text-xs font-bold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-xl shadow-lg shadow-sky-400/25 transition whitespace-nowrap"
          >
            Request Proposal
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => handleNavClick('contact')}
            className="px-3 py-1.5 text-xs font-bold text-slate-950 bg-sky-400 rounded-lg whitespace-nowrap"
          >
            Inquire
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 rounded-lg hover:bg-white/10 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-white/10 px-4 pt-3 pb-6 space-y-3">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleNavClick(item.target)}
                className="text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-sky-400 transition"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEmailSetup();
              }}
              className="px-3 py-2 text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-sky-400" />
              <span>Email Setup</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPresentation();
              }}
              className="px-3 py-2 text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-400" />
              <span>Presentation</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProfileEditor();
              }}
              className="col-span-2 px-3 py-2 text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center gap-1.5"
            >
              <Sliders className="w-3.5 h-3.5 text-slate-300" />
              <span>Customize Company Profile</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
