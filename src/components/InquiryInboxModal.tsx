import React, { useState } from 'react';
import { X, Inbox, Download, Mail, Phone, Clock, Building2, CheckCircle2, Search, Trash2 } from 'lucide-react';
import { ContactSubmission } from '../types';

interface InquiryInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  submissions: ContactSubmission[];
  onClearSubmissions: () => void;
}

export const InquiryInboxModal: React.FC<InquiryInboxModalProps> = ({
  isOpen,
  onClose,
  submissions,
  onClearSubmissions
}) => {
  const [selectedSub, setSelectedSub] = useState<ContactSubmission | null>(
    submissions.length > 0 ? submissions[0] : null
  );

  if (!isOpen) return null;

  const exportCSV = () => {
    if (submissions.length === 0) return;
    const headers = ['ID', 'Full Name', 'Email', 'Phone', 'Company', 'Service', 'Budget', 'Timeline', 'Submitted At', 'Message'];
    const rows = submissions.map((s) => [
      s.id,
      `"${s.fullName}"`,
      s.email,
      s.phone || '',
      `"${s.companyName}"`,
      `"${s.serviceInterest}"`,
      `"${s.projectBudget}"`,
      `"${s.timeline}"`,
      `"${s.submittedAt}"`,
      `"${s.message.replace(/"/g, '""')}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `company_inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full border border-white/10 overflow-hidden flex flex-col max-h-[90vh] text-slate-100">
        {/* Header */}
        <div className="px-6 py-5 bg-slate-950 text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/25 flex items-center justify-center text-sky-400">
              <Inbox className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Inquiry & Proposal Inbox</h3>
              <p className="text-xs text-slate-400">
                {submissions.length} total lead{submissions.length === 1 ? '' : 's'} received
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {submissions.length > 0 && (
              <button
                onClick={exportCSV}
                className="px-3 py-1.5 bg-sky-400 hover:bg-sky-300 text-slate-950 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition border border-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {submissions.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <div className="w-12 h-12 bg-white/5 border border-white/10 text-slate-400 rounded-full flex items-center justify-center mx-auto">
              <Inbox className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-white text-base">No Inquiries Received Yet</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              When prospective clients submit inquiries via the website contact form or RFP proposal estimator, they will appear here in real-time.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/10">
            {/* List (5 cols) */}
            <div className="md:col-span-5 overflow-y-auto max-h-[60vh] divide-y divide-white/5">
              {submissions.map((sub) => (
                <div
                  key={sub.id}
                  onClick={() => setSelectedSub(sub)}
                  className={`p-4 cursor-pointer transition text-left text-xs ${
                    selectedSub?.id === sub.id
                      ? 'bg-sky-400/10 border-l-4 border-sky-400 text-white'
                      : 'hover:bg-white/5 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white truncate">{sub.fullName}</span>
                    <span className="font-mono text-[10px] text-slate-400">{sub.submittedAt}</span>
                  </div>
                  <div className="text-slate-400 font-medium truncate">{sub.companyName}</div>
                  <div className="text-sky-400 font-semibold text-[11px] mt-1 truncate">
                    {sub.serviceInterest}
                  </div>
                </div>
              ))}
            </div>

            {/* Detail (7 cols) */}
            <div className="md:col-span-7 p-6 overflow-y-auto max-h-[60vh] space-y-4 text-xs">
              {selectedSub ? (
                <>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div>
                      <span className="font-mono text-[10px] text-sky-400 bg-sky-400/10 border border-sky-400/20 px-2 py-0.5 rounded font-bold">
                        {selectedSub.id}
                      </span>
                      <h4 className="text-base font-bold text-white mt-1">{selectedSub.fullName}</h4>
                      <p className="text-slate-400 font-medium">{selectedSub.companyName}</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20">
                      {selectedSub.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3.5 rounded-xl border border-white/10">
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">Business Email</span>
                      <a href={`mailto:${selectedSub.email}`} className="text-sky-300 font-mono font-medium hover:underline">
                        {selectedSub.email}
                      </a>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">Telephone</span>
                      <span className="text-white font-medium">{selectedSub.phone || 'Not provided'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">Practice Interest</span>
                      <span className="text-white font-medium">{selectedSub.serviceInterest}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">Budget / Timeline</span>
                      <span className="text-white font-medium">{selectedSub.projectBudget} &bull; {selectedSub.timeline}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-bold mb-1.5">Project Scope / Requirements</span>
                    <div className="p-3.5 bg-slate-950 border border-white/10 rounded-xl text-slate-300 leading-relaxed whitespace-pre-wrap">
                      {selectedSub.message}
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-slate-400 text-center py-8">Select an inquiry to review full scope details.</div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-950 border-t border-white/10 flex items-center justify-between text-xs">
          {submissions.length > 0 && (
            <button
              onClick={onClearSubmissions}
              className="text-red-400 hover:text-red-300 font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Inbox</span>
            </button>
          )}
          <div className="ml-auto">
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-sky-400 text-slate-950 rounded-lg font-bold hover:bg-sky-300 transition cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
