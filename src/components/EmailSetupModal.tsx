import React, { useState } from 'react';
import { Mail, Check, Copy, Shield, Server, CheckCircle2, AlertCircle, ExternalLink, X, ArrowRight } from 'lucide-react';
import { CompanyProfile } from '../types';

interface EmailSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  company: CompanyProfile;
}

export const EmailSetupModal: React.FC<EmailSetupModalProps> = ({ isOpen, onClose, company }) => {
  const [provider, setProvider] = useState<'google' | 'microsoft' | 'zoho'>('google');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dns' | 'recommended_boxes' | 'checklist'>('dns');

  if (!isOpen) return null;

  const domain = company.domain || 'yourcompany.com';

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getDnsRecords = () => {
    if (provider === 'google') {
      return [
        { type: 'MX', host: '@', value: '1 ASPMX.L.GOOGLE.COM', priority: '1', ttl: '3600' },
        { type: 'MX', host: '@', value: '5 ALT1.ASPMX.L.GOOGLE.COM', priority: '5', ttl: '3600' },
        { type: 'MX', host: '@', value: '5 ALT2.ASPMX.L.GOOGLE.COM', priority: '5', ttl: '3600' },
        { type: 'MX', host: '@', value: '10 ALT3.ASPMX.L.GOOGLE.COM', priority: '10', ttl: '3600' },
        { type: 'MX', host: '@', value: '10 ALT4.ASPMX.L.GOOGLE.COM', priority: '10', ttl: '3600' },
        { type: 'TXT', host: '@', value: 'v=spf1 include:_spf.google.com ~all', priority: '-', ttl: '3600' },
        { type: 'TXT', host: 'google._domainkey', value: `v=DKIM1; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAz... (Generated in Google Admin)`, priority: '-', ttl: '3600' },
        { type: 'TXT', host: '_dmarc', value: `v=DMARC1; p=quarantine; rua=mailto:dmarc@${domain}; pct=100; sp=quarantine`, priority: '-', ttl: '3600' }
      ];
    } else if (provider === 'microsoft') {
      const msDomainKey = domain.replace(/\./g, '-');
      return [
        { type: 'MX', host: '@', value: `${msDomainKey}.mail.protection.outlook.com`, priority: '0', ttl: '3600' },
        { type: 'CNAME', host: 'autodiscover', value: 'autodiscover.outlook.com', priority: '-', ttl: '3600' },
        { type: 'TXT', host: '@', value: 'v=spf1 include:spf.protection.outlook.com -all', priority: '-', ttl: '3600' },
        { type: 'TXT', host: '_dmarc', value: `v=DMARC1; p=quarantine; rua=mailto:admin@${domain}`, priority: '-', ttl: '3600' }
      ];
    } else {
      return [
        { type: 'MX', host: '@', value: '10 mx.zoho.com', priority: '10', ttl: '3600' },
        { type: 'MX', host: '@', value: '20 mx2.zoho.com', priority: '20', ttl: '3600' },
        { type: 'MX', host: '@', value: '50 mx3.zoho.com', priority: '50', ttl: '3600' },
        { type: 'TXT', host: '@', value: 'v=spf1 include:zoho.com ~all', priority: '-', ttl: '3600' },
        { type: 'TXT', host: '_dmarc', value: `v=DMARC1; p=quarantine; rua=mailto:postmaster@${domain}`, priority: '-', ttl: '3600' }
      ];
    }
  };

  const recommendedAddresses = [
    { email: `info@${domain}`, purpose: 'General company inquiries, public contact listing', type: 'Primary' },
    { email: `contact@${domain}`, purpose: 'Alternative general contact box and website forms', type: 'Alias / Inbound' },
    { email: `inquiries@${domain}`, purpose: 'Sales, new client proposals, and RFP requests', type: 'Sales & Growth' },
    { email: `support@${domain}`, purpose: 'Existing client support, service requests, ticketing', type: 'Operations' },
    { email: `billing@${domain}`, purpose: 'Invoices, accounting receipts, vendor payments', type: 'Finance' },
    { email: `careers@${domain}`, purpose: 'Job applications, resume intake, HR communications', type: 'HR' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full border border-white/10 overflow-hidden flex flex-col max-h-[90vh] text-slate-100">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-slate-950 text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-400">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Professional Company Email Setup</h3>
              <p className="text-xs text-slate-400">Domain configuration for @{domain}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition border border-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-white/10 bg-slate-950 px-6 pt-3 gap-2">
          <button
            onClick={() => setActiveTab('dns')}
            className={`pb-3 px-3 font-semibold text-sm transition-all border-b-2 cursor-pointer ${
              activeTab === 'dns'
                ? 'border-sky-400 text-sky-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            DNS & Mail Records
          </button>
          <button
            onClick={() => setActiveTab('recommended_boxes')}
            className={`pb-3 px-3 font-semibold text-sm transition-all border-b-2 cursor-pointer ${
              activeTab === 'recommended_boxes'
                ? 'border-sky-400 text-sky-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Corporate Mailboxes
          </button>
          <button
            onClick={() => setActiveTab('checklist')}
            className={`pb-3 px-3 font-semibold text-sm transition-all border-b-2 cursor-pointer ${
              activeTab === 'checklist'
                ? 'border-sky-400 text-sky-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            3-Step Launch Checklist
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-300 text-sm">
          {activeTab === 'dns' && (
            <div className="space-y-6">
              <div className="bg-sky-400/10 border border-sky-400/20 rounded-xl p-4 flex items-start gap-3">
                <Shield className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sky-300 text-sm">Domain Verification & Email Authentication</p>
                  <p className="text-xs text-slate-300 mt-1">
                    Add these DNS records in your domain registrar (GoDaddy, Namecheap, Cloudflare, Google Domains, etc.) to link your professional email for <strong className="font-mono text-sky-300">@{domain}</strong>.
                  </p>
                </div>
              </div>

              {/* Provider Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Select Email Suite Provider:
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'google', name: 'Google Workspace', desc: 'Gmail, Drive, Meet' },
                    { id: 'microsoft', name: 'Microsoft 365', desc: 'Outlook, Exchange, Teams' },
                    { id: 'zoho', name: 'Zoho Mail', desc: 'Corporate Email Suite' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setProvider(p.id as any)}
                      className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                        provider === p.id
                          ? 'border-sky-400 bg-sky-400/10 shadow-sm'
                          : 'border-white/10 hover:border-white/20 bg-slate-950'
                      }`}
                    >
                      <div className={`font-bold text-sm ${provider === p.id ? 'text-sky-300' : 'text-white'}`}>
                        {p.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">{p.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* DNS Table */}
              <div className="border border-white/10 rounded-xl overflow-hidden shadow-lg bg-slate-950">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900 text-slate-400 font-semibold border-b border-white/10">
                      <tr>
                        <th className="py-2.5 px-3">Type</th>
                        <th className="py-2.5 px-3">Host / Name</th>
                        <th className="py-2.5 px-3">Value / Destination</th>
                        <th className="py-2.5 px-3">Priority</th>
                        <th className="py-2.5 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 bg-slate-950">
                      {getDnsRecords().map((rec, i) => (
                        <tr key={i} className="hover:bg-white/5 font-mono">
                          <td className="py-2 px-3">
                            <span className="px-1.5 py-0.5 bg-white/10 text-sky-400 font-bold rounded">
                              {rec.type}
                            </span>
                          </td>
                          <td className="py-2 px-3 text-slate-400">{rec.host}</td>
                          <td className="py-2 px-3 text-slate-200 break-all max-w-[280px]">{rec.value}</td>
                          <td className="py-2 px-3 text-slate-400">{rec.priority}</td>
                          <td className="py-2 px-3 text-right">
                            <button
                              onClick={() => copyToClipboard(rec.value, `dns-${i}`)}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded text-[11px] font-sans font-medium transition cursor-pointer"
                            >
                              {copiedKey === `dns-${i}` ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-400" />
                                  <span className="text-emerald-400 font-semibold">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3 text-slate-400" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Security badges info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-950 rounded-lg border border-white/10">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> MX Routing
                  </div>
                  <p className="text-slate-400 mt-1">Directs incoming client emails directly to your company mailboxes.</p>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg border border-white/10">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> SPF & DKIM
                  </div>
                  <p className="text-slate-400 mt-1">Cryptographically verifies your emails to prevent spoofing and spam folder placement.</p>
                </div>
                <div className="p-3 bg-slate-950 rounded-lg border border-white/10">
                  <div className="font-bold text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> DMARC Policy
                  </div>
                  <p className="text-slate-400 mt-1">Protects your company domain from unauthorized email impersonation.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'recommended_boxes' && (
            <div className="space-y-4">
              <p className="text-slate-400 text-xs">
                Standard corporate organizational mailboxes recommended for your business presentation website:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {recommendedAddresses.map((box, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-white/10 bg-slate-950 hover:border-sky-400/40 transition">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-white text-sm">{box.email}</span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-sky-400/10 text-sky-400 border border-sky-400/20 rounded-full">
                        {box.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1.5">{box.purpose}</p>
                    <button
                      onClick={() => copyToClipboard(box.email, `email-${idx}`)}
                      className="mt-2.5 text-xs text-sky-400 hover:text-sky-300 font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === `email-${idx}` ? 'Copied to clipboard' : 'Copy address'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex gap-3 p-4 rounded-xl border border-white/10 bg-slate-950">
                  <div className="w-6 h-6 rounded-full bg-sky-400 text-slate-950 font-bold text-xs flex items-center justify-center shrink-0">1</div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Create Workspace Account</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Sign up at Google Workspace or Microsoft 365, specify <span className="font-mono font-semibold text-sky-300">{domain}</span> as your business domain, and create your administrator user.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 p-4 rounded-xl border border-white/10 bg-slate-950">
                  <div className="w-6 h-6 rounded-full bg-sky-400 text-slate-950 font-bold text-xs flex items-center justify-center shrink-0">2</div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Add MX & SPF Records</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Log into your DNS manager (where you purchased the domain or manage DNS) and copy the MX and TXT values shown in the DNS tab. DNS records usually propagate within 15–60 minutes.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 p-4 rounded-xl border border-white/10 bg-slate-950">
                  <div className="w-6 h-6 rounded-full bg-sky-400 text-slate-950 font-bold text-xs flex items-center justify-center shrink-0">3</div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Verify & Connect Contact Forms</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Send a test email from an external mailbox (like Gmail or Yahoo) to <span className="font-mono font-semibold text-sky-300">info@{domain}</span>. All inquiries from the contact form below will route directly to your team!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-950 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            Current Domain: <strong className="text-sky-300 font-mono">{domain}</strong>
          </span>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-950 bg-sky-400 rounded-lg hover:bg-sky-300 transition cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
