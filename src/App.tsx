import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  ExternalLink,
  Maximize2,
  Menu,
  X,
} from 'lucide-react';
import {
  CHAPTERS_DATA,
  COURSE_METADATA,
  COURSE_OUTCOMES,
  SELF_LEARNING_RUBRIC,
  SELF_LEARNING_TOPICS,
} from './data/theoryData';
import { LAB_EXPERIMENTS } from './data/labData';
import {
  LEVITIN_FIGURES_META,
  LevitinFigureMeta,
  LevitinFigureRenderer,
} from './components/LevitinFigures';
import { LabSimulator } from './components/LabSimulators';
import { ProfileExportModal, StudentProfile } from './components/ProfileExportModal';

type SectionTab = 'overview' | 'theory' | 'figures' | 'lab' | 'self-learning';

const DEFAULT_PROFILE: StudentProfile = {
  name: 'Computer Science Student',
  usn: '01FE25BCS208',
  email: '01fe25bcs208@kletech.ac.in',
  division: 'III Sem · CSE',
  instructor: 'School of Computer Science & Engineering',
  academicYear: '2026–2027',
};

export default function App() {
  const [activeTab, setActiveTab] = useState<SectionTab>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Theory navigation state
  const [unitFilter, setUnitFilter] = useState<'All' | 'Unit I' | 'Unit II' | 'Unit III'>('All');
  const [selectedChapterId, setSelectedChapterId] = useState<string>(CHAPTERS_DATA[0].id);
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({
    'ch1-q2': true,
    'ch2-q3': true,
    'ch3-q3': true,
    'ch4-q2': true,
    'ch5-q2': true,
    'ch6-q3': true,
  });

  // Levitin Figures state
  const [figureChapterFilter, setFigureChapterFilter] = useState<number | 'all'>('all');
  const [lightboxFigure, setLightboxFigure] = useState<LevitinFigureMeta | null>(null);

  // Lab navigation state
  const [labUnitFilter, setLabUnitFilter] = useState<'All' | 'Unit I' | 'Unit II' | 'Unit III'>('All');
  const [selectedLabId, setSelectedLabId] = useState<string>(LAB_EXPERIMENTS[0].id);
  const [codeLang, setCodeLang] = useState<'cpp' | 'python'>('cpp');
  const [copiedCode, setCopiedCode] = useState(false);

  // Student profile & export modal
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem('daa_portfolio_profile');
      return saved ? { ...DEFAULT_PROFILE, ...JSON.parse(saved) } : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  });

  const handleSaveProfile = (next: StudentProfile) => {
    setProfile(next);
    try {
      localStorage.setItem('daa_portfolio_profile', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxFigure(null);
        setProfileModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredChapters = useMemo(() => {
    if (unitFilter === 'All') return CHAPTERS_DATA;
    return CHAPTERS_DATA.filter((c) => c.unit === unitFilter);
  }, [unitFilter]);

  const activeChapter = useMemo(
    () => CHAPTERS_DATA.find((c) => c.id === selectedChapterId) ?? CHAPTERS_DATA[0],
    [selectedChapterId]
  );

  const filteredFigures = useMemo(() => {
    if (figureChapterFilter === 'all') return LEVITIN_FIGURES_META;
    return LEVITIN_FIGURES_META.filter((f) => f.chapterNum === figureChapterFilter);
  }, [figureChapterFilter]);

  const filteredLabs = useMemo(() => {
    if (labUnitFilter === 'All') return LAB_EXPERIMENTS;
    return LAB_EXPERIMENTS.filter((l) => l.unit === labUnitFilter);
  }, [labUnitFilter]);

  const activeLab = useMemo(
    () => LAB_EXPERIMENTS.find((l) => l.id === selectedLabId) ?? LAB_EXPERIMENTS[0],
    [selectedLabId]
  );

  const handleCopyCode = async () => {
    const code = codeLang === 'cpp' ? activeLab.cppCode : activeLab.pythonCode;
    await navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const navigateTo = (tab: SectionTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { id: SectionTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'theory', label: 'Theory' },
    { id: 'figures', label: 'Levitin Figures' },
    { id: 'lab', label: 'Lab Programs' },
    { id: 'self-learning', label: 'Self-Learning' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('overview');
            }}
            className="font-serif-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            26ECSC203 Portfolio
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id);
                  }}
                  className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#1E3A8A] border-[#1E3A8A] font-semibold'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Export &amp; Profile
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-md"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left px-3 py-2 text-sm font-medium rounded-md ${
                  activeTab === item.id ? 'bg-blue-50 text-[#1E3A8A]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setProfileModalOpen(true);
              }}
              className="w-full mt-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-lg"
            >
              Export &amp; Profile
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* ==================== OVERVIEW TAB ==================== */}
        {activeTab === 'overview' && (
          <div className="space-y-12">
            {/* Hero Split (2-column balanced, items-stretch) */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-xs font-medium text-slate-500">
                    {COURSE_METADATA.code} · {COURSE_METADATA.semester} ({profile.academicYear}) · {profile.division}
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] text-balance">
                    Design and Analysis of Algorithms Portfolio
                  </h1>
                  <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                    A complete theory and laboratory record built on Anany V. Levitin’s{' '}
                    <em>Introduction to the Design and Analysis of Algorithms</em> and the official{' '}
                    {COURSE_METADATA.code} curriculum—combining mathematical proofs, textbook figures,
                    and tested C++ / Python implementations.
                  </p>
                  <div className="text-xs text-slate-500 pt-1">
                    Student: <span className="font-medium text-slate-800">{profile.name}</span> · USN:{' '}
                    <span className="font-mono text-slate-800">{profile.usn}</span> ·{' '}
                    <span className="text-slate-700">{profile.email}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigateTo('theory')}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Theory Notes
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('lab')}
                    className="px-5 py-2.5 text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Lab Journal
                  </button>
                  <a
                    href={COURSE_METADATA.pdfPath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0"
                  >
                    Course Plan PDF <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      Levitin Figure 1.2 · Interactive Reference
                    </div>
                    <h2 className="text-base font-semibold text-slate-900">
                      Algorithm Design and Analysis Process
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxFigure(LEVITIN_FIGURES_META[0])}
                    aria-label="Expand Figure 1.2"
                    className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-md"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
                <LevitinFigureRenderer figureId="levitin-1-2" compact />
                <p className="text-[11px] text-slate-500 mt-3">
                  Click any stage in the diagram to inspect its role. Source: Anany V. Levitin, 3rd Ed., Ch. 1.2, p. 10.
                </p>
              </div>
            </section>

            {/* Full-Width 4-Column Metric Strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-slate-200 py-6">
              <button
                type="button"
                onClick={() => navigateTo('theory')}
                className="text-left group"
              >
                <div className="text-2xl font-bold text-slate-900 tabular-nums group-hover:text-[#1E3A8A] transition-colors">
                  6 Chapters
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  45 Teaching Hours · Units I, II &amp; III
                </div>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('lab')}
                className="text-left group"
              >
                <div className="text-2xl font-bold text-slate-900 tabular-nums group-hover:text-[#1E3A8A] transition-colors">
                  12 Programs
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  C++ &amp; Python Lab Journal + Traces
                </div>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('figures')}
                className="text-left group"
              >
                <div className="text-2xl font-bold text-slate-900 tabular-nums group-hover:text-[#1E3A8A] transition-colors">
                  12 Figures
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Verified from Levitin Textbook (3rd Ed.)
                </div>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('self-learning')}
                className="text-left group"
              >
                <div className="text-2xl font-bold text-slate-900 tabular-nums group-hover:text-[#1E3A8A] transition-colors">
                  7 Modules
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  15 Hours TW &amp; Self-Learning Portfolio
                </div>
              </button>
            </section>

            {/* Course Outcomes & Evaluation Scheme */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Course Outcomes (COs)</h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Mapped across ISA-I, ISA-II, Activity, TW &amp; SL, and End Semester Assessment.
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                      <tr>
                        <th className="py-3 px-4 font-semibold">CO</th>
                        <th className="py-3 px-4 font-semibold">Outcome Statement</th>
                        <th className="py-3 px-4 font-semibold text-right">Weight</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {COURSE_OUTCOMES.map((item) => (
                        <tr key={item.co} className="align-top">
                          <td className="py-3 px-4 font-mono text-xs font-semibold text-[#1E3A8A] whitespace-nowrap">
                            {item.co}
                          </td>
                          <td className="py-3 px-4 text-slate-700 text-xs sm:text-sm leading-relaxed">
                            {item.statement}
                            <div className="text-[11px] text-slate-400 mt-1">{item.poMapping}</div>
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-xs text-slate-600 tabular-nums">
                            {item.weightage}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Evaluation &amp; Texts</h2>
                  <p className="text-sm text-slate-600 mt-1">
                    L-T-P-S-O: {COURSE_METADATA.ltpso} · Credits: {COURSE_METADATA.credits} · Total: 100 Marks
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
                  <table className="w-full text-xs tabular-nums">
                    <thead className="text-slate-500 border-b border-slate-200">
                      <tr>
                        <th className="pb-2 text-left font-semibold">Component</th>
                        <th className="pb-2 text-right font-semibold">Max Marks</th>
                        <th className="pb-2 text-right font-semibold">Weightage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      <tr>
                        <td className="py-2">ISA-1 + ISA-2 (40 + 40)</td>
                        <td className="py-2 text-right font-mono">80</td>
                        <td className="py-2 text-right font-mono font-medium">40%</td>
                      </tr>
                      <tr>
                        <td className="py-2">Handwritten Activity (Units I–II)</td>
                        <td className="py-2 text-right font-mono">05</td>
                        <td className="py-2 text-right font-mono font-medium">5%</td>
                      </tr>
                      <tr>
                        <td className="py-2">TW &amp; Self-Learning (15 Hrs)</td>
                        <td className="py-2 text-right font-mono">05</td>
                        <td className="py-2 text-right font-mono font-medium">5%</td>
                      </tr>
                      <tr>
                        <td className="py-2">End Semester Assessment (ESA)</td>
                        <td className="py-2 text-right font-mono">100</td>
                        <td className="py-2 text-right font-mono font-medium">50%</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="pt-4 border-t border-slate-200 space-y-2">
                    <div className="text-xs font-semibold text-slate-900">Primary Textbooks</div>
                    <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                      {COURSE_METADATA.textbooks.map((tb, idx) => (
                        <li key={idx}>{tb}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== THEORY TAB ==================== */}
        {activeTab === 'theory' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Theory Compendium · 45 Teaching Hours
                </div>
                <h1 className="text-3xl font-bold text-slate-900 mt-1">
                  Units I–III: Chapters, Pseudocode &amp; Solved Questions
                </h1>
              </div>

              {/* Functional Unit Filter Tabs */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['All', 'Unit I', 'Unit II', 'Unit III'] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => {
                      setUnitFilter(u);
                      const first =
                        u === 'All'
                          ? CHAPTERS_DATA[0]
                          : CHAPTERS_DATA.find((c) => c.unit === u);
                      if (first) setSelectedChapterId(first.id);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      unitFilter === u
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Chapter Sidebar */}
              <aside className="lg:col-span-4 space-y-2">
                {filteredChapters.map((ch) => {
                  const active = ch.id === activeChapter.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSelectedChapterId(ch.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors ${
                        active
                          ? 'bg-white border-[#1E3A8A] shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-[11px] text-slate-500">
                        {ch.unit} · Chapter {ch.number} · {ch.hours} Hours · {ch.cos.join(', ')}
                      </div>
                      <div
                        className={`text-sm font-semibold mt-1 ${
                          active ? 'text-[#1E3A8A]' : 'text-slate-900'
                        }`}
                      >
                        {ch.title}
                      </div>
                    </button>
                  );
                })}
              </aside>

              {/* Selected Chapter Editorial Body */}
              <article className="lg:col-span-8 space-y-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                <div className="space-y-2 border-b border-slate-200 pb-6">
                  <div className="text-xs font-medium text-slate-500">
                    {activeChapter.unit}: {activeChapter.unitTitle} · {activeChapter.hours} Planned Hours ·{' '}
                    {activeChapter.cos.join(' / ')}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Chapter {activeChapter.number}: {activeChapter.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed pt-1">{activeChapter.summary}</p>
                </div>

                {/* Topic Learning Outcomes */}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">Topic Learning Outcomes</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {activeChapter.tlos.map((tlo, i) => (
                      <li key={i} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                        {tlo}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Levitin Pseudocode */}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">{activeChapter.pseudocodeTitle}</h3>
                  <pre className="p-4 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
                    {activeChapter.pseudocode}
                  </pre>
                </div>

                {/* Complexity Summary Table */}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Asymptotic Time &amp; Space Complexity Reference
                  </h3>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left text-xs tabular-nums">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Algorithm / Structure</th>
                          <th className="py-2.5 px-3 font-semibold">Best</th>
                          <th className="py-2.5 px-3 font-semibold">Average</th>
                          <th className="py-2.5 px-3 font-semibold">Worst</th>
                          <th className="py-2.5 px-3 font-semibold">Space</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                        {activeChapter.complexityTable.map((row) => (
                          <tr key={row.algorithm}>
                            <td className="py-2 px-3 font-sans font-medium text-slate-800">
                              {row.algorithm}
                            </td>
                            <td className="py-2 px-3 text-slate-700">{row.best}</td>
                            <td className="py-2 px-3 text-slate-700">{row.average}</td>
                            <td className="py-2 px-3 text-[#1E3A8A] font-semibold">{row.worst}</td>
                            <td className="py-2 px-3 text-slate-600">{row.space}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Embedded Levitin Textbook Figure */}
                <div className="space-y-3 pt-2 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-slate-900">
                      Levitin Textbook Figures for Chapter {activeChapter.number}
                    </h3>
                    <button
                      type="button"
                      onClick={() => navigateTo('figures')}
                      className="text-xs font-medium text-[#1E3A8A] hover:underline"
                    >
                      View all 12 figures
                    </button>
                  </div>
                  <div className="space-y-6">
                    {activeChapter.figureIds.map((fid) => {
                      const meta = LEVITIN_FIGURES_META.find((f) => f.id === fid);
                      if (!meta) return null;
                      return (
                        <div key={fid} className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-xs text-slate-500">
                                {meta.figNumber} · {meta.pageRef}
                              </div>
                              <div className="text-sm font-semibold text-slate-900">{meta.title}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setLightboxFigure(meta)}
                              aria-label={`Inspect ${meta.figNumber}`}
                              className="p-1.5 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-md"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <LevitinFigureRenderer figureId={fid} />
                          <p className="text-xs text-slate-600">{meta.keyTakeaway}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Course Plan Lesson Schedule */}
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Official Class-by-Class Schedule ({activeChapter.hours} Hours)
                  </h3>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left text-xs tabular-nums">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                        <tr>
                          <th className="py-2 px-3 w-20 font-semibold">Class</th>
                          <th className="py-2 px-3 font-semibold">Portion Covered</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {activeChapter.schedule.map((s) => (
                          <tr key={s.classNo}>
                            <td className="py-2 px-3 font-mono text-slate-500">#{s.classNo}</td>
                            <td className="py-2 px-3 text-slate-800">{s.topic}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Solved Course Plan Review Questions */}
                <div className="space-y-3 pt-2 border-t border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Solved Course Plan Review Questions (ISA / ESA Prep)
                  </h3>
                  <div className="space-y-3">
                    {activeChapter.solvedQuestions.map((q) => {
                      const isOpen = !!openSolutions[q.id];
                      return (
                        <div key={q.id} className="border border-slate-200 rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                            }
                            className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100/70 transition-colors flex items-start justify-between gap-4"
                          >
                            <div className="space-y-1">
                              <div className="text-[11px] font-medium text-slate-500">
                                {q.tlo} · Bloom Level {q.bl}
                              </div>
                              <div className="text-sm font-medium text-slate-900">{q.question}</div>
                            </div>
                            {isOpen ? (
                              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                            ) : (
                              <ChevronRight className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="p-4 bg-white border-t border-slate-200 text-xs sm:text-sm text-slate-700 whitespace-pre-line font-mono leading-relaxed">
                              {q.solution}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            </div>
          </div>
        )}

        {/* ==================== LEVITIN FIGURES TAB ==================== */}
        {activeTab === 'figures' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Primary Textbook: Anany V. Levitin (3rd Edition)
                </div>
                <h1 className="text-3xl font-bold text-slate-900 mt-1">
                  Interactive Textbook Figures &amp; Visual Proofs
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['all', 1, 2, 3, 4, 5, 6] as const).map((ch) => (
                  <button
                    key={String(ch)}
                    type="button"
                    onClick={() => setFigureChapterFilter(ch)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      figureChapterFilter === ch
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {ch === 'all' ? 'All Chapters' : `Ch ${ch}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredFigures.map((fig) => (
                <div
                  key={fig.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs text-slate-500">
                        {fig.figNumber} · {fig.pageRef}
                      </div>
                      <h2 className="text-lg font-bold text-slate-900 mt-0.5">{fig.title}</h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxFigure(fig)}
                      aria-label={`Inspect ${fig.figNumber}`}
                      className="p-2 text-slate-500 hover:text-[#1E3A8A] border border-slate-200 rounded-lg hover:bg-slate-50 shrink-0"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  <LevitinFigureRenderer figureId={fig.id} />

                  <div className="pt-2 border-t border-slate-100 space-y-1">
                    <p className="text-xs text-slate-600">{fig.caption}</p>
                    <p className="text-xs font-medium text-slate-800">{fig.keyTakeaway}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== LAB PROGRAMS TAB ==================== */}
        {activeTab === 'lab' && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Laboratory Journal · C++17 &amp; Python 3
                </div>
                <h1 className="text-3xl font-bold text-slate-900 mt-1">
                  DAA Lab Implementations, Traces &amp; Empirical Benchmarks
                </h1>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['All', 'Unit I', 'Unit II', 'Unit III'] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => {
                      setLabUnitFilter(u);
                      const first =
                        u === 'All'
                          ? LAB_EXPERIMENTS[0]
                          : LAB_EXPERIMENTS.find((l) => l.unit === u);
                      if (first) setSelectedLabId(first.id);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      labUnitFilter === u
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Experiment Selector List */}
              <aside className="lg:col-span-4 space-y-2 max-h-[75vh] overflow-y-auto pr-1">
                {filteredLabs.map((lab) => {
                  const active = lab.id === activeLab.id;
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => setSelectedLabId(lab.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-colors ${
                        active
                          ? 'bg-white border-[#1E3A8A] shadow-xs'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-[11px] font-mono text-slate-500">
                        {lab.expNo} · {lab.unit} · {lab.co}
                      </div>
                      <div
                        className={`text-sm font-semibold mt-0.5 ${
                          active ? 'text-[#1E3A8A]' : 'text-slate-900'
                        }`}
                      >
                        {lab.title}
                      </div>
                    </button>
                  );
                })}
              </aside>

              {/* Active Lab Record */}
              <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
                <div className="space-y-2 border-b border-slate-200 pb-5">
                  <div className="text-xs font-medium text-slate-500">
                    {activeLab.expNo} · {activeLab.chapterRef} · {activeLab.paradigm} · {activeLab.co}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">{activeLab.title}</h2>
                  <p className="text-sm text-slate-600">{activeLab.aim}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 pt-2 text-xs font-mono text-slate-700">
                    <span>Time: {activeLab.timeComplexity}</span>
                    <span>Space: {activeLab.spaceComplexity}</span>
                  </div>
                </div>

                {/* Live Interactive Simulator (if available for this lab) */}
                {activeLab.simulatorType && <LabSimulator type={activeLab.simulatorType} />}

                {/* Source Code Tabs + Copy */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setCodeLang('cpp')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                          codeLang === 'cpp' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                        }`}
                      >
                        C++17
                      </button>
                      <button
                        type="button"
                        onClick={() => setCodeLang('python')}
                        className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                          codeLang === 'python' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                        }`}
                      >
                        Python 3
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Code
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-4 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed">
                    {codeLang === 'cpp' ? activeLab.cppCode : activeLab.pythonCode}
                  </pre>
                </div>

                {/* Sample I/O */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-1.5">Test Input</div>
                    <pre className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-wrap">
                      {activeLab.sampleInput}
                    </pre>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-700 mb-1.5">Verified Output</div>
                    <pre className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-wrap">
                      {activeLab.sampleOutput}
                    </pre>
                  </div>
                </div>

                {/* Empirical Observation Table */}
                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Empirical Growth Observation Table
                  </h3>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left text-xs tabular-nums">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
                        <tr>
                          <th className="py-2 px-3 font-semibold">Input Size (n)</th>
                          <th className="py-2 px-3 font-semibold">Basic Operations</th>
                          <th className="py-2 px-3 font-semibold">Measured Time</th>
                          <th className="py-2 px-3 font-semibold">Theoretical Match</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                        {activeLab.observations.map((obs) => (
                          <tr key={obs.n}>
                            <td className="py-2 px-3 font-semibold text-slate-900">{obs.n}</td>
                            <td className="py-2 px-3 text-slate-700">{obs.opsCount}</td>
                            <td className="py-2 px-3 text-slate-700">{obs.execTimeMs}</td>
                            <td className="py-2 px-3 text-[#1E3A8A]">{obs.theoreticalRatio}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ==================== SELF-LEARNING & GOOGLE SITES TAB ==================== */}
        {activeTab === 'self-learning' && (
          <div className="space-y-10">
            <div className="border-b border-slate-200 pb-6">
              <div className="text-xs font-medium text-slate-500">
                TW &amp; SL Component · 15 Self-Learning Hours · Weightage: 05 Marks
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mt-1">
                Self-Learning Modules &amp; Evaluation Rubric
              </h1>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl">
                Independent study topics prescribed in the {COURSE_METADATA.code} Course Plan, complete
                with mathematical formulations, traced examples, and complexity comparisons.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SELF_LEARNING_TOPICS.map((topic) => (
                <article
                  key={topic.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="text-xs text-slate-500">
                      {topic.chapterRef} · {topic.hoursEst}
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">{topic.title}</h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{topic.overview}</p>
                    <pre className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
                      {topic.keyFormulaOrSteps}
                    </pre>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
                    <div>
                      <span className="font-semibold text-slate-900">Worked Example: </span>
                      <span className="text-slate-600 whitespace-pre-line">{topic.workedExample}</span>
                    </div>
                    <div className="text-[#1E3A8A] font-medium">{topic.complexityNote}</div>
                  </div>
                </article>
              ))}
            </div>

            {/* Official Self-Learning Rubric */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">
                Course Plan Self-Learning Assessment Rubric
              </h2>
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Parameter</th>
                      <th className="py-3 px-4 font-semibold">Excellent (10–8)</th>
                      <th className="py-3 px-4 font-semibold">Good (7–5)</th>
                      <th className="py-3 px-4 font-semibold">Satisfactory (4–2)</th>
                      <th className="py-3 px-4 font-semibold">CO / BL</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 align-top">
                    {SELF_LEARNING_RUBRIC.map((row) => (
                      <tr key={row.param}>
                        <td className="py-3 px-4 font-semibold text-slate-900">{row.param}</td>
                        <td className="py-3 px-4">{row.excellent}</td>
                        <td className="py-3 px-4">{row.good}</td>
                        <td className="py-3 px-4">{row.satisfactory}</td>
                        <td className="py-3 px-4 font-mono whitespace-nowrap">
                          {row.co} · {row.bl}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Quiet Academic Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 px-4 sm:px-6 mt-12">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            {profile.name} ({profile.usn}) · {COURSE_METADATA.code} Design and Analysis of Algorithms
          </div>
          <div>
            Primary Reference: Anany V. Levitin, <em>Introduction to the Design and Analysis of Algorithms</em> (3rd Ed.)
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Levitin Figures */}
      {lightboxFigure && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxFigure.title}
        >
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs text-slate-500">
                  {lightboxFigure.figNumber} · {lightboxFigure.pageRef}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{lightboxFigure.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxFigure(null)}
                aria-label="Close lightbox"
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <LevitinFigureRenderer figureId={lightboxFigure.id} />
            <div className="pt-2 border-t border-slate-200 text-sm text-slate-700 space-y-1">
              <p>{lightboxFigure.caption}</p>
              <p className="font-medium text-[#1E3A8A]">{lightboxFigure.keyTakeaway}</p>
            </div>
          </div>
        </div>
      )}

      {/* Student Profile & Google Sites / PDF Export Modal */}
      <ProfileExportModal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        profile={profile}
        onSaveProfile={handleSaveProfile}
      />
    </div>
  );
}
