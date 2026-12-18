import React, { useState } from 'react';
import { Check, Copy, Download, Printer, X } from 'lucide-react';
import { CHAPTERS_DATA, SELF_LEARNING_TOPICS } from '../data/theoryData';
import { LAB_EXPERIMENTS } from '../data/labData';

export interface StudentProfile {
  name: string;
  usn: string;
  email: string;
  division: string;
  instructor: string;
  academicYear: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onSaveProfile: (p: StudentProfile) => void;
}

export const ProfileExportModal: React.FC<Props> = ({ open, onClose, profile, onSaveProfile }) => {
  const [form, setForm] = useState<StudentProfile>(profile);
  const [copiedSites, setCopiedSites] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  if (!open) return null;

  const googleSitesSummary = `# Design and Analysis of Algorithms (26ECSC203) — Academic Portfolio
Student: ${form.name} | USN: ${form.usn} | Division: ${form.division}
Email: ${form.email} | Academic Year: ${form.academicYear} | Faculty: ${form.instructor}

## Google Sites Navigation Pages
1. Home (Course Outcomes CO1–CO4, Assessment Scheme, Levitin Fig. 1.2)
2. Theory Notes (Unit I: Ch 1–2 | Unit II: Ch 3–4 | Unit III: Ch 5–6)
${CHAPTERS_DATA.map((c) => `   - Chapter ${c.number}: ${c.title} (${c.hours} hrs, ${c.cos.join('/')})`).join('\n')}
3. Levitin Textbook Figures (12 Verified Reference Diagrams from Anany Levitin 3rd Ed.)
4. Lab Journal (12 Complete Experiments in C++ & Python with Empirical Traces)
${LAB_EXPERIMENTS.map((l) => `   - ${l.expNo}: ${l.title} (${l.timeComplexity})`).join('\n')}
5. TW & Self-Learning (15 Hours — 7 Mandatory Topics)
${SELF_LEARNING_TOPICS.map((s) => `   - ${s.title}`).join('\n')}`;

  const handleCopySites = async () => {
    await navigator.clipboard.writeText(googleSitesSummary);
    setCopiedSites(true);
    setTimeout(() => setCopiedSites(false), 2000);
  };

  const handleCopyFullHtml = async () => {
    const res = await fetch('/daa-portfolio-standalone.html');
    const html = await res.text();
    await navigator.clipboard.writeText(html);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Student Profile and Export Options"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Student Profile &amp; Portfolio Export</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="text-xs font-medium text-slate-700">
              Student Full Name
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
            <label className="text-xs font-medium text-slate-700">
              University Seat Number (USN)
              <input
                type="text"
                value={form.usn}
                onChange={(e) => setForm({ ...form, usn: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
            <label className="text-xs font-medium text-slate-700">
              University Email
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
            <label className="text-xs font-medium text-slate-700">
              Division / Roll Batch
              <input
                type="text"
                value={form.division}
                onChange={(e) => setForm({ ...form, division: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
            <label className="text-xs font-medium text-slate-700">
              Course Instructor
              <input
                type="text"
                value={form.instructor}
                onChange={(e) => setForm({ ...form, instructor: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
            <label className="text-xs font-medium text-slate-700">
              Academic Year
              <input
                type="text"
                value={form.academicYear}
                onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / PDF
              </button>
              <a
                href="/daa-portfolio-standalone.html"
                download="26ECSC203-DAA-Portfolio.html"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                <Download className="w-3.5 h-3.5" />
                Download HTML
              </a>
              <button
                type="button"
                onClick={handleCopyFullHtml}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                {copiedHtml ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedHtml ? 'Copied HTML' : 'Copy Single HTML'}
              </button>
              <button
                type="button"
                onClick={handleCopySites}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
              >
                {copiedSites ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedSites ? 'Copied Outline' : 'Sites Outline'}
              </button>
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium bg-[#1E3A8A] text-white rounded-lg hover:bg-blue-900"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
