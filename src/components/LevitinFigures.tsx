import React, { useState } from 'react';

export interface LevitinFigureMeta {
  id: string;
  figNumber: string;
  title: string;
  chapter: string;
  chapterNum: number;
  pageRef: string;
  caption: string;
  keyTakeaway: string;
}

export const LEVITIN_FIGURES_META: LevitinFigureMeta[] = [
  {
    id: 'levitin-1-2',
    figNumber: 'Figure 1.2',
    title: 'Algorithm Design and Analysis Process',
    chapter: 'Chapter 1: Foundations & Analysis Framework',
    chapterNum: 1,
    pageRef: 'Levitin (3rd Ed.), Ch. 1.2, p. 10',
    caption:
      'Sequential and iterative workflow from understanding problem specifications to proving correctness, analyzing efficiency, and coding.',
    keyTakeaway:
      'Correctness proofs and mathematical efficiency analysis precede implementation; feedback loops refine suboptimal designs.',
  },
  {
    id: 'levitin-2-1',
    figNumber: 'Figures 2.1 – 2.3',
    title: 'Asymptotic Notations: Big-Oh, Big-Omega & Big-Theta',
    chapter: 'Chapter 1: Foundations & Analysis Framework',
    chapterNum: 1,
    pageRef: 'Levitin (3rd Ed.), Ch. 2.2, pp. 53–56',
    caption:
      'Geometric interpretation of upper bound O(g(n)), lower bound Ω(g(n)), and tight bound Θ(g(n)) for all n ≥ n₀.',
    keyTakeaway:
      'Asymptotic bounds ignore constant factors and small inputs (n < n₀) to compare intrinsic orders of growth.',
  },
  {
    id: 'levitin-5-2',
    figNumber: 'Figure 5.2',
    title: 'Merge Sort Recursion Tree',
    chapter: 'Chapter 2: Classic Algorithmic Design Paradigms',
    chapterNum: 2,
    pageRef: 'Levitin (3rd Ed.), Ch. 5.1, p. 173',
    caption:
      'Divide-and-conquer trace of Merge Sort on [8, 3, 2, 9, 7, 1, 5, 4], showing recursive splitting and linear-time merging.',
    keyTakeaway:
      'Recurrence C_worst(n) = 2C_worst(n/2) + n − 1 yields Θ(n log n) in best, average, and worst cases.',
  },
  {
    id: 'levitin-5-3',
    figNumber: 'Figure 5.3',
    title: 'Hoare Partitioning for Quicksort',
    chapter: 'Chapter 2: Classic Algorithmic Design Paradigms',
    chapterNum: 2,
    pageRef: 'Levitin (3rd Ed.), Ch. 5.2, p. 177',
    caption:
      'Two-pointer bidirectional scan partitioning [5, 3, 1, 9, 8, 2, 4, 7] around pivot p = 5.',
    keyTakeaway:
      'Left-to-right scan i stops at A[i] ≥ p; right-to-left scan j stops at A[j] ≤ p, achieving in-place O(n) partitioning.',
  },
  {
    id: 'levitin-3-10',
    figNumber: 'Figures 3.10 & 4.4',
    title: 'DFS Forest & Edge Classification vs. BFS',
    chapter: 'Chapter 2: Classic Algorithmic Design Paradigms',
    chapterNum: 2,
    pageRef: 'Levitin (3rd Ed.), Ch. 3.5 & 4.2, pp. 123–128',
    caption:
      'Comparison of Depth-First Search (stack, tree & back edges, dead-end order) and Breadth-First Search (queue, tree & cross edges).',
    keyTakeaway:
      'Back edges in DFS detect cycles; reversing the DFS pop-off order produces a valid topological sort for DAGs.',
  },
  {
    id: 'levitin-6-1',
    figNumber: 'Figures 6.1 – 6.4',
    title: 'AVL Tree Single & Double Rotations',
    chapter: 'Chapter 3: Advanced Structured Data Management',
    chapterNum: 3,
    pageRef: 'Levitin (3rd Ed.), Ch. 6.3, pp. 219–221',
    caption:
      'Restoring balance factor ∈ {−1, 0, +1} via R, L, LR, and RL rotations while preserving inorder BST property.',
    keyTakeaway:
      'Every rotation runs in Θ(1) pointer updates and guarantees tree height h ≤ 1.44 log₂(n + 2), keeping search Θ(log n).',
  },
  {
    id: 'levitin-6-10',
    figNumber: 'Figure 6.10',
    title: 'Bottom-Up Heap Construction',
    chapter: 'Chapter 3: Advanced Structured Data Management',
    chapterNum: 3,
    pageRef: 'Levitin (3rd Ed.), Ch. 6.4, p. 229',
    caption:
      'Linear-time bottom-up heapification of [2, 9, 7, 6, 5, 8] starting from parent index ⌊n/2⌋ down to 1.',
    keyTakeaway:
      'Bottom-up heap construction takes Θ(n) time (at most 2(n − log₂(n + 1)) comparisons), faster than n top-down insertions.',
  },
  {
    id: 'levitin-8-11',
    figNumber: 'Figures 8.11 & 8.14',
    title: "Floyd's All-Pairs Shortest Paths Matrix Progression",
    chapter: 'Chapter 4: Computing Principles & Graph Algorithms',
    chapterNum: 4,
    pageRef: 'Levitin (3rd Ed.), Ch. 8.4, pp. 308–312',
    caption:
      'Successive distance matrices D⁽⁰⁾ → D⁽⁴⁾ computing shortest paths using intermediate vertices {1..k}.',
    keyTakeaway:
      'Recurrence d_ij⁽ᵏ⁾ = min{d_ij⁽ᵏ⁻¹⁾, d_ik⁽ᵏ⁻¹⁾ + d_kj⁽ᵏ⁻¹⁾} solves all-pairs shortest paths in Θ(n³) time.',
  },
  {
    id: 'levitin-9-10',
    figNumber: 'Figure 9.10',
    title: "Dijkstra's Algorithm: Tree vs. Fringe Vertices",
    chapter: 'Chapter 4: Computing Principles & Graph Algorithms',
    chapterNum: 4,
    pageRef: 'Levitin (3rd Ed.), Ch. 9.3, p. 334',
    caption:
      'Greedy expansion of shortest-path tree V_T from source vertex a by selecting the minimum-distance fringe vertex.',
    keyTakeaway:
      'Requires non-negative edge weights; runs in Θ((|V| + |E|) log |V|) with a binary min-heap.',
  },
  {
    id: 'levitin-7-1',
    figNumber: 'Figure 7.2',
    title: "Horspool's String Matching & Shift Table",
    chapter: 'Chapter 5: Dynamic Programming & Space-Time Tradeoffs',
    chapterNum: 5,
    pageRef: 'Levitin (3rd Ed.), Ch. 7.2, pp. 261–263',
    caption:
      'Right-to-left pattern alignment of BARBER against JIM_SAW_ME_IN_A_BARBERSHOP using precomputed bad-symbol shifts.',
    keyTakeaway:
      'Space-time tradeoff precomputes shift table t(c) of size |Σ|, achieving Θ(n) average-case search.',
  },
  {
    id: 'levitin-11-1',
    figNumber: 'Figures 11.1 & 11.5',
    title: 'Decision Tree Lower Bound & Complexity Classes',
    chapter: 'Chapter 6: Limitations, Backtracking & Intractability',
    chapterNum: 6,
    pageRef: 'Levitin (3rd Ed.), Ch. 11.2–11.3, pp. 390, 405',
    caption:
      'Information-theoretic Ω(n log n) sorting lower bound via decision tree leaves (n!) and conjectured P vs. NP hierarchy.',
    keyTakeaway:
      'Any comparison-based sort of n elements requires at least ⌈log₂(n!)⌉ ≈ n log₂ n comparisons in the worst case.',
  },
  {
    id: 'levitin-12-2',
    figNumber: 'Figure 12.2',
    title: 'Backtracking State-Space Tree (4-Queens)',
    chapter: 'Chapter 6: Limitations, Backtracking & Intractability',
    chapterNum: 6,
    pageRef: 'Levitin (3rd Ed.), Ch. 12.1, p. 425',
    caption:
      'Depth-first state-space exploration pruning non-promising partial solutions (×) where queens share columns or diagonals.',
    keyTakeaway:
      'Backtracking avoids checking all 4⁴ = 256 placements by pruning infeasible subtrees early, finding solution ⟨2, 4, 1, 3⟩.',
  },
];

interface FigureProps {
  figureId: string;
  compact?: boolean;
}

export const LevitinFigureRenderer: React.FC<FigureProps> = ({ figureId, compact = false }) => {
  switch (figureId) {
    case 'levitin-1-2':
      return <Fig12DesignProcess compact={compact} />;
    case 'levitin-2-1':
      return <Fig21Asymptotic compact={compact} />;
    case 'levitin-5-2':
      return <Fig52MergeSortTree />;
    case 'levitin-5-3':
      return <Fig53HoarePartition />;
    case 'levitin-3-10':
      return <Fig310DfsBfs />;
    case 'levitin-6-1':
      return <Fig61AvlRotations />;
    case 'levitin-6-10':
      return <Fig610HeapConstruction />;
    case 'levitin-8-11':
      return <Fig811FloydMatrix />;
    case 'levitin-9-10':
      return <Fig910Dijkstra />;
    case 'levitin-7-1':
      return <Fig72Horspool />;
    case 'levitin-11-1':
      return <Fig111DecisionAndComplexity />;
    case 'levitin-12-2':
      return <Fig122FourQueens />;
    default:
      return null;
  }
};

/* 1. Figure 1.2: Algorithm Design & Analysis Process */
const Fig12DesignProcess: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const stages = [
    {
      label: 'Understand the Problem',
      detail:
        'Specify exact input domain, instance edge cases, and output format before choosing any algorithm.',
    },
    {
      label: 'Decide Computational Means & Design Technique',
      detail:
        'Choose sequential vs. parallel RAM model, exact vs. approximation solving, data structures, and paradigm (Brute Force, Divide & Conquer, DP, Greedy).',
    },
    {
      label: 'Design an Algorithm',
      detail:
        'Express the step-by-step unambiguous procedure using Levitin-style pseudocode.',
    },
    {
      label: 'Prove Correctness',
      detail:
        'Use mathematical induction or loop invariants to prove termination with the right output for every valid input.',
    },
    {
      label: 'Analyze the Algorithm',
      detail:
        'Determine time and space efficiency (worst, best, average case) via sums, recurrences, and asymptotic bounds.',
    },
    {
      label: 'Code the Algorithm',
      detail:
        'Translate into C/C++/Python, verify with empirical benchmarks, and compare observed runtimes against theoretical O(·).',
    },
  ];

  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 640 390"
        className="w-full h-auto bg-white border border-slate-200 rounded-lg"
        role="img"
        aria-label="Levitin Figure 1.2 Algorithm Design and Analysis Process"
      >
        <defs>
          <marker id="arrow-navy" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E3A8A" />
          </marker>
          <marker id="arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
          </marker>
        </defs>

        {/* Feedback loop lines */}
        <path
          d="M 160 225 L 70 225 L 70 165 L 155 165"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-muted)"
        />
        <text x="20" y="198" className="text-[10px] fill-slate-500 font-medium">
          Redesign
        </text>

        <path
          d="M 480 285 L 570 285 L 570 102 L 485 102"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-muted)"
        />
        <text x="515" y="198" className="text-[10px] fill-slate-500 font-medium">
          Refine
        </text>

        {/* Nodes */}
        {[
          { y: 20, h: 42, idx: 0, text: '1. Understand the problem' },
          { y: 80, h: 44, idx: 1, text: '2. Decide: Computational means, Data structures, Technique' },
          { y: 144, h: 42, idx: 2, text: '3. Design an algorithm' },
          { y: 204, h: 42, idx: 3, text: '4. Prove correctness' },
          { y: 264, h: 42, idx: 4, text: '5. Analyze the algorithm (Time & Space)' },
          { y: 326, h: 42, idx: 5, text: '6. Code the algorithm' },
        ].map((node, i) => {
          const isSelected = activeStep === node.idx;
          return (
            <g
              key={node.idx}
              onClick={() => setActiveStep(node.idx)}
              className="cursor-pointer"
            >
              <rect
                x="160"
                y={node.y}
                width="320"
                height={node.h}
                rx="6"
                fill={isSelected ? '#EFF6FF' : '#F8FAFC'}
                stroke={isSelected ? '#1E3A8A' : '#CBD5E1'}
                strokeWidth={isSelected ? '2' : '1.2'}
              />
              <text
                x="320"
                y={node.y + node.h / 2 + 4}
                textAnchor="middle"
                className={`text-[12px] font-medium ${isSelected ? 'fill-[#1E3A8A]' : 'fill-slate-800'}`}
              >
                {node.text}
              </text>
              {i < 5 && (
                <line
                  x1="320"
                  y1={node.y + node.h}
                  x2="320"
                  y2={node.y + node.h + 18}
                  stroke="#1E3A8A"
                  strokeWidth="1.5"
                  markerEnd="url(#arrow-navy)"
                />
              )}
            </g>
          );
        })}
      </svg>

      {!compact && (
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-sm">
          <div className="font-semibold text-slate-900">
            Stage {activeStep + 1}: {stages[activeStep].label}
          </div>
          <p className="text-slate-600 mt-1">{stages[activeStep].detail}</p>
        </div>
      )}
    </div>
  );
};

/* 2. Figures 2.1 - 2.3: Asymptotic Notations */
const Fig21Asymptotic: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const [mode, setMode] = useState<'O' | 'Omega' | 'Theta'>('O');

  const descriptions = {
    O: {
      title: 'Big-Oh: t(n) ∈ O(g(n)) — Upper Bound',
      formula: '∃ c > 0, n₀ ≥ 0 :  t(n) ≤ c·g(n)  for all n ≥ n₀',
      note: 't(n) grows no faster than a constant multiple of g(n) past threshold n₀.',
    },
    Omega: {
      title: 'Big-Omega: t(n) ∈ Ω(g(n)) — Lower Bound',
      formula: '∃ c > 0, n₀ ≥ 0 :  t(n) ≥ c·g(n)  for all n ≥ n₀',
      note: 't(n) grows at least as fast as a constant multiple of g(n) past threshold n₀.',
    },
    Theta: {
      title: 'Big-Theta: t(n) ∈ Θ(g(n)) — Tight Bound',
      formula: '∃ c₁, c₂ > 0, n₀ ≥ 0 :  c₂·g(n) ≤ t(n) ≤ c₁·g(n)  for all n ≥ n₀',
      note: 't(n) has the exact same order of growth as g(n), sandwiched between c₂·g(n) and c₁·g(n).',
    },
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        {(['O', 'Omega', 'Theta'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              mode === m
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {m === 'O' ? 'O(g(n)) Upper' : m === 'Omega' ? 'Ω(g(n)) Lower' : 'Θ(g(n)) Tight'}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 600 280"
        className="w-full h-auto bg-white border border-slate-200 rounded-lg"
        role="img"
        aria-label={`Levitin Asymptotic Notation ${mode}`}
      >
        {/* Axes */}
        <line x1="60" y1="235" x2="560" y2="235" stroke="#0F172A" strokeWidth="1.5" />
        <line x1="60" y1="235" x2="60" y2="25" stroke="#0F172A" strokeWidth="1.5" />
        <text x="568" y="239" className="text-[12px] fill-slate-700 font-mono">n</text>
        <text x="38" y="34" className="text-[12px] fill-slate-700 font-mono">Time</text>

        {/* n0 marker */}
        <line x1="250" y1="235" x2="250" y2="45" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
        <text x="250" y="254" textAnchor="middle" className="text-[12px] fill-slate-900 font-mono font-semibold">
          n₀
        </text>
        <rect x="250" y="35" width="300" height="200" fill="#EFF6FF" fillOpacity="0.45" />
        <text x="400" y="222" textAnchor="middle" className="text-[11px] fill-[#1E3A8A] font-medium">
          Asymptotic region (n ≥ n₀)
        </text>

        {mode === 'O' && (
          <>
            {/* c*g(n) above t(n) after n0 */}
            <path d="M 60 220 Q 170 205 250 155 T 540 42" fill="none" stroke="#1E3A8A" strokeWidth="2.5" />
            <text x="505" y="36" className="text-[12px] fill-[#1E3A8A] font-mono font-semibold">c·g(n)</text>
            {/* t(n) */}
            <path d="M 60 190 Q 160 135 250 155 T 540 95" fill="none" stroke="#0F172A" strokeWidth="2.2" />
            <text x="515" y="114" className="text-[12px] fill-slate-900 font-mono font-semibold">t(n)</text>
            <circle cx="250" cy="155" r="4" fill="#1E3A8A" />
          </>
        )}

        {mode === 'Omega' && (
          <>
            {/* t(n) above c*g(n) after n0 */}
            <path d="M 60 225 Q 170 210 250 148 T 540 44" fill="none" stroke="#0F172A" strokeWidth="2.5" />
            <text x="515" y="38" className="text-[12px] fill-slate-900 font-mono font-semibold">t(n)</text>
            {/* c*g(n) */}
            <path d="M 60 195 Q 165 130 250 148 T 540 105" fill="none" stroke="#1E3A8A" strokeWidth="2.2" />
            <text x="505" y="124" className="text-[12px] fill-[#1E3A8A] font-mono font-semibold">c·g(n)</text>
            <circle cx="250" cy="148" r="4" fill="#1E3A8A" />
          </>
        )}

        {mode === 'Theta' && (
          <>
            {/* c1*g(n) */}
            <path d="M 60 220 Q 170 190 250 135 T 540 36" fill="none" stroke="#1E3A8A" strokeWidth="2.2" />
            <text x="495" y="32" className="text-[12px] fill-[#1E3A8A] font-mono font-semibold">c₁·g(n)</text>
            {/* t(n) sandwiched */}
            <path d="M 60 205 Q 160 120 250 155 T 540 78" fill="none" stroke="#0F172A" strokeWidth="2.5" />
            <text x="515" y="72" className="text-[12px] fill-slate-900 font-mono font-semibold">t(n)</text>
            {/* c2*g(n) */}
            <path d="M 60 228 Q 180 208 250 175 T 540 122" fill="none" stroke="#0369A1" strokeWidth="2.2" strokeDasharray="5 3" />
            <text x="495" y="140" className="text-[12px] fill-[#0369A1] font-mono font-semibold">c₂·g(n)</text>
          </>
        )}
      </svg>

      {!compact && (
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm space-y-1">
          <div className="font-semibold text-slate-900">{descriptions[mode].title}</div>
          <div className="font-mono text-xs text-[#1E3A8A]">{descriptions[mode].formula}</div>
          <p className="text-slate-600 text-xs">{descriptions[mode].note}</p>
        </div>
      )}
    </div>
  );
};

/* 3. Figure 5.2: Merge Sort Recursion Tree */
const Fig52MergeSortTree: React.FC = () => {
  const [phase, setPhase] = useState<'all' | 'divide' | 'merge'>('all');

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        {[
          { id: 'all', label: 'Full Trace' },
          { id: 'divide', label: 'Divide Phase' },
          { id: 'merge', label: 'Conquer / Merge' },
        ].map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPhase(p.id as 'all' | 'divide' | 'merge')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              phase === p.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 660 360"
        className="w-full h-auto bg-white border border-slate-200 rounded-lg"
        role="img"
        aria-label="Levitin Figure 5.2 Merge Sort Tree"
      >
        {/* Divide Top Half */}
        <g opacity={phase === 'merge' ? 0.28 : 1}>
          {/* Level 0 */}
          <rect x="235" y="16" width="190" height="28" rx="4" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.5" />
          <text x="330" y="34" textAnchor="middle" className="text-[12px] font-mono fill-slate-900">8  3  2  9  7  1  5  4</text>

          {/* Lines L0->L1 */}
          <line x1="290" y1="44" x2="180" y2="70" stroke="#94A3B8" strokeWidth="1.3" />
          <line x1="370" y1="44" x2="480" y2="70" stroke="#94A3B8" strokeWidth="1.3" />

          {/* Level 1 */}
          <rect x="120" y="70" width="120" height="26" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="180" y="87" textAnchor="middle" className="text-[12px] font-mono fill-slate-800">8  3  2  9</text>
          <rect x="420" y="70" width="120" height="26" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="480" y="87" textAnchor="middle" className="text-[12px] font-mono fill-slate-800">7  1  5  4</text>

          {/* Lines L1->L2 */}
          <line x1="155" y1="96" x2="105" y2="122" stroke="#94A3B8" strokeWidth="1.3" />
          <line x1="205" y1="96" x2="255" y2="122" stroke="#94A3B8" strokeWidth="1.3" />
          <line x1="455" y1="96" x2="405" y2="122" stroke="#94A3B8" strokeWidth="1.3" />
          <line x1="505" y1="96" x2="555" y2="122" stroke="#94A3B8" strokeWidth="1.3" />

          {/* Level 2 */}
          {[
            { x: 70, txt: '8  3' },
            { x: 220, txt: '2  9' },
            { x: 370, txt: '7  1' },
            { x: 520, txt: '5  4' },
          ].map((b) => (
            <g key={b.txt}>
              <rect x={b.x} y="122" width="70" height="24" rx="4" fill="#F8FAFC" stroke="#CBD5E1" />
              <text x={b.x + 35} y="138" textAnchor="middle" className="text-[11px] font-mono fill-slate-800">{b.txt}</text>
            </g>
          ))}
        </g>

        {/* Base Case Leaves */}
        {[8, 3, 2, 9, 7, 1, 5, 4].map((val, idx) => {
          const x = 44 + idx * 78;
          return (
            <g key={idx}>
              <rect x={x} y="172" width="32" height="24" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.2" />
              <text x={x + 16} y="188" textAnchor="middle" className="text-[12px] font-mono font-semibold fill-slate-900">
                {val}
              </text>
            </g>
          );
        })}

        {/* Merge Bottom Half */}
        <g opacity={phase === 'divide' ? 0.28 : 1}>
          {/* Merged pairs */}
          {[
            { x: 70, txt: '3  8' },
            { x: 220, txt: '2  9' },
            { x: 370, txt: '1  7' },
            { x: 520, txt: '4  5' },
          ].map((b) => (
            <g key={b.txt}>
              <rect x={b.x} y="220" width="70" height="24" rx="4" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
              <text x={b.x + 35} y="236" textAnchor="middle" className="text-[11px] font-mono fill-emerald-900">{b.txt}</text>
            </g>
          ))}

          {/* Merged quads */}
          <line x1="105" y1="244" x2="155" y2="268" stroke="#16A34A" strokeWidth="1.3" />
          <line x1="255" y1="244" x2="205" y2="268" stroke="#16A34A" strokeWidth="1.3" />
          <line x1="405" y1="244" x2="455" y2="268" stroke="#16A34A" strokeWidth="1.3" />
          <line x1="555" y1="244" x2="505" y2="268" stroke="#16A34A" strokeWidth="1.3" />

          <rect x="120" y="268" width="120" height="26" rx="4" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
          <text x="180" y="285" textAnchor="middle" className="text-[12px] font-mono fill-emerald-900">2  3  8  9</text>
          <rect x="420" y="268" width="120" height="26" rx="4" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.2" />
          <text x="480" y="285" textAnchor="middle" className="text-[12px] font-mono fill-emerald-900">1  4  5  7</text>

          <line x1="180" y1="294" x2="290" y2="318" stroke="#1E3A8A" strokeWidth="1.4" />
          <line x1="480" y1="294" x2="370" y2="318" stroke="#1E3A8A" strokeWidth="1.4" />

          <rect x="235" y="318" width="190" height="28" rx="4" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.8" />
          <text x="330" y="336" textAnchor="middle" className="text-[12px] font-mono font-semibold fill-[#1E3A8A]">
            1  2  3  4  5  7  8  9
          </text>
        </g>
      </svg>
    </div>
  );
};

/* 4. Figure 5.3: Hoare Partitioning */
const Fig53HoarePartition: React.FC = () => {
  const steps = [
    { arr: [5, 3, 1, 9, 8, 2, 4, 7], i: 1, j: 7, desc: 'Initial: pivot p = 5 at index 0. Scan i → from left, j ← from right.' },
    { arr: [5, 3, 1, 9, 8, 2, 4, 7], i: 3, j: 6, desc: 'i stops at A[3]=9 (≥5); j stops at A[6]=4 (≤5). Swap A[3] and A[6].' },
    { arr: [5, 3, 1, 4, 8, 2, 9, 7], i: 4, j: 5, desc: 'Swapped! Continue: i stops at A[4]=8 (≥5); j stops at A[5]=2 (≤5). Swap A[4], A[5].' },
    { arr: [5, 3, 1, 4, 2, 8, 9, 7], i: 5, j: 4, desc: 'Pointers cross (i=5 > j=4). Partition loop terminates; swap pivot A[0]=5 with A[j]=2.' },
    { arr: [2, 3, 1, 4, 5, 8, 9, 7], i: -1, j: 4, desc: 'Done! Pivot 5 is at its final sorted position s = 4: [2, 3, 1, 4] ≤ 5 ≤ [8, 9, 7].' },
  ];
  const [step, setStep] = useState(0);
  const current = steps[step];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-slate-600 tabular-nums">
          Step {step + 1} of {steps.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="px-3 py-1 text-xs font-medium border border-slate-300 rounded-md bg-white text-slate-700 disabled:opacity-40 hover:bg-slate-50"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
            disabled={step === steps.length - 1}
            className="px-3 py-1 text-xs font-medium bg-[#1E3A8A] text-white rounded-md disabled:opacity-40 hover:bg-blue-900"
          >
            Next Step
          </button>
        </div>
      </div>

      <svg viewBox="0 0 600 135" className="w-full h-auto bg-white border border-slate-200 rounded-lg">
        {current.arr.map((val, idx) => {
          const x = 60 + idx * 60;
          const isPivot = (step < 4 && idx === 0) || (step === 4 && idx === 4);
          const isI = idx === current.i;
          const isJ = idx === current.j;
          return (
            <g key={idx}>
              <text x={x + 24} y="24" textAnchor="middle" className="text-[10px] font-mono fill-slate-400">
                [{idx}]
              </text>
              <rect
                x={x}
                y="34"
                width="48"
                height="44"
                rx="4"
                fill={isPivot ? '#EFF6FF' : '#F8FAFC'}
                stroke={isPivot ? '#1E3A8A' : isI || isJ ? '#0F172A' : '#CBD5E1'}
                strokeWidth={isPivot ? '2' : '1.3'}
              />
              <text
                x={x + 24}
                y="62"
                textAnchor="middle"
                className={`text-[15px] font-mono font-semibold ${isPivot ? 'fill-[#1E3A8A]' : 'fill-slate-900'}`}
              >
                {val}
              </text>
              {isPivot && (
                <text x={x + 24} y="96" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-[#1E3A8A]">
                  p
                </text>
              )}
              {isI && (
                <text x={x + 24} y="114" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-emerald-700">
                  i →
                </text>
              )}
              {isJ && (
                <text x={x + 24} y="114" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-rose-700">
                  ← j
                </text>
              )}
            </g>
          );
        })}
      </svg>

      <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-md p-2.5">
        {current.desc}
      </p>
    </div>
  );
};

/* 5. Figure 3.10 & 4.4: DFS vs BFS Graph Traversal */
const Fig310DfsBfs: React.FC = () => {
  const [mode, setMode] = useState<'dfs' | 'bfs'>('dfs');

  const nodes = [
    { id: 'a', x: 90, y: 60, dfs: '1,6', bfs: '1' },
    { id: 'b', x: 220, y: 60, dfs: '2,5', bfs: '2' },
    { id: 'c', x: 90, y: 170, dfs: '4,2', bfs: '3' },
    { id: 'd', x: 220, y: 170, dfs: '3,4', bfs: '4' },
    { id: 'e', x: 350, y: 60, dfs: '5,3', bfs: '5' },
    { id: 'f', x: 350, y: 170, dfs: '6,1', bfs: '6' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setMode('dfs')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            mode === 'dfs' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          DFS Forest (Tree &amp; Back Edges)
        </button>
        <button
          type="button"
          onClick={() => setMode('bfs')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            mode === 'bfs' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          BFS Tree (Tree &amp; Cross Edges)
        </button>
      </div>

      <svg viewBox="0 0 560 230" className="w-full h-auto bg-white border border-slate-200 rounded-lg">
        {/* Edges */}
        {mode === 'dfs' ? (
          <>
            {/* Tree edges */}
            <line x1="90" y1="60" x2="220" y2="60" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="220" y1="60" x2="220" y2="170" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="220" y1="170" x2="90" y2="170" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="220" y1="60" x2="350" y2="60" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="350" y1="60" x2="350" y2="170" stroke="#1E3A8A" strokeWidth="2.5" />
            {/* Back edges dashed */}
            <line x1="90" y1="170" x2="90" y2="60" stroke="#B91C1C" strokeWidth="1.8" strokeDasharray="5 4" />
            <line x1="220" y1="170" x2="350" y2="170" stroke="#B91C1C" strokeWidth="1.8" strokeDasharray="5 4" />
          </>
        ) : (
          <>
            {/* BFS tree edges */}
            <line x1="90" y1="60" x2="220" y2="60" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="90" y1="60" x2="90" y2="170" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="220" y1="60" x2="220" y2="170" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="220" y1="60" x2="350" y2="60" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="220" y1="170" x2="350" y2="170" stroke="#1E3A8A" strokeWidth="2.5" />
            {/* Cross edges dashed */}
            <line x1="90" y1="170" x2="220" y2="170" stroke="#047857" strokeWidth="1.8" strokeDasharray="5 4" />
            <line x1="350" y1="60" x2="350" y2="170" stroke="#047857" strokeWidth="1.8" strokeDasharray="5 4" />
          </>
        )}

        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <text x={n.x} y={n.y + 4} textAnchor="middle" className="text-[13px] font-mono font-bold fill-slate-900">
              {n.id}
            </text>
            <text x={n.x + 22} y={n.y - 12} className="text-[10px] font-mono fill-[#1E3A8A] font-semibold">
              {mode === 'dfs' ? n.dfs : n.bfs}
            </text>
          </g>
        ))}

        {/* Legend */}
        <g transform="translate(415, 45)">
          <rect x="0" y="0" width="130" height="135" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="12" y="22" className="text-[11px] font-semibold fill-slate-900">
            {mode === 'dfs' ? 'DFS Order (Stack)' : 'BFS Order (Queue)'}
          </text>
          <text x="12" y="42" className="text-[11px] font-mono fill-slate-700">
            {mode === 'dfs' ? 'Push: a, b, d, c, e, f' : 'Visit: a, b, c, d, e, f'}
          </text>
          <text x="12" y="60" className="text-[11px] font-mono fill-slate-700">
            {mode === 'dfs' ? 'Pop:  f, e, c, d, b, a' : 'Lvl 0: {a}'}
          </text>
          <line x1="12" y1="84" x2="42" y2="84" stroke="#1E3A8A" strokeWidth="2.5" />
          <text x="50" y="88" className="text-[10px] fill-slate-700">Tree edge</text>
          <line
            x1="12"
            y1="108"
            x2="42"
            y2="108"
            stroke={mode === 'dfs' ? '#B91C1C' : '#047857'}
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          <text x="50" y="112" className="text-[10px] fill-slate-700">
            {mode === 'dfs' ? 'Back edge' : 'Cross edge'}
          </text>
        </g>
      </svg>
    </div>
  );
};

/* 6. Figures 6.1 - 6.4: AVL Tree Rotations */
const Fig61AvlRotations: React.FC = () => {
  const [rot, setRot] = useState<'R' | 'L' | 'LR' | 'RL'>('R');

  const labels = {
    R: {
      title: 'Single R-Rotation (LL Imbalance)',
      desc: 'New key inserted in left subtree of left child (c). Node r becomes right child of c.',
      beforeRoot: 'r (+2)',
      beforeChild: 'c (+1)',
      afterRoot: 'c (0)',
    },
    L: {
      title: 'Single L-Rotation (RR Imbalance)',
      desc: 'New key inserted in right subtree of right child (c). Node r becomes left child of c.',
      beforeRoot: 'r (-2)',
      beforeChild: 'c (-1)',
      afterRoot: 'c (0)',
    },
    LR: {
      title: 'Double LR-Rotation (Left-Right Imbalance)',
      desc: 'Left rotation on child c, followed by right rotation on root r. Grandchild g rises to root.',
      beforeRoot: 'r (+2)',
      beforeChild: 'c (-1)',
      afterRoot: 'g (0)',
    },
    RL: {
      title: 'Double RL-Rotation (Right-Left Imbalance)',
      desc: 'Right rotation on child c, followed by left rotation on root r. Grandchild g rises to root.',
      beforeRoot: 'r (-2)',
      beforeChild: 'c (+1)',
      afterRoot: 'g (0)',
    },
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        {(['R', 'L', 'LR', 'RL'] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRot(r)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              rot === r ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {r}-Rotation
          </button>
        ))}
      </div>

      <svg viewBox="0 0 640 230" className="w-full h-auto bg-white border border-slate-200 rounded-lg">
        {/* Before Tree (Left) */}
        <text x="145" y="22" textAnchor="middle" className="text-[11px] font-semibold fill-slate-500">
          BEFORE (Unbalanced)
        </text>

        {rot === 'R' && (
          <>
            <line x1="165" y1="50" x2="115" y2="105" stroke="#64748B" strokeWidth="1.5" />
            <line x1="165" y1="50" x2="215" y2="105" stroke="#64748B" strokeWidth="1.5" />
            <line x1="115" y1="105" x2="80" y2="160" stroke="#64748B" strokeWidth="1.5" />
            <line x1="115" y1="105" x2="145" y2="160" stroke="#64748B" strokeWidth="1.5" />
            <polygon points="80,155 60,198 100,198" fill="#EFF6FF" stroke="#1E3A8A" />
            <text x="80" y="188" textAnchor="middle" className="text-[11px] font-mono fill-[#1E3A8A]">T₁</text>
            <polygon points="145,155 128,188 162,188" fill="#F8FAFC" stroke="#94A3B8" />
            <text x="145" y="181" textAnchor="middle" className="text-[11px] font-mono fill-slate-600">T₂</text>
            <polygon points="215,105 198,138 232,138" fill="#F8FAFC" stroke="#94A3B8" />
            <text x="215" y="131" textAnchor="middle" className="text-[11px] font-mono fill-slate-600">T₃</text>

            <circle cx="165" cy="50" r="18" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="2" />
            <text x="165" y="54" textAnchor="middle" className="text-[11px] font-mono font-bold fill-rose-900">r +2</text>
            <circle cx="115" cy="105" r="18" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.8" />
            <text x="115" y="109" textAnchor="middle" className="text-[11px] font-mono font-bold fill-[#1E3A8A]">c +1</text>
          </>
        )}

        {rot === 'L' && (
          <>
            <line x1="125" y1="50" x2="75" y2="105" stroke="#64748B" strokeWidth="1.5" />
            <line x1="125" y1="50" x2="175" y2="105" stroke="#64748B" strokeWidth="1.5" />
            <line x1="175" y1="105" x2="145" y2="160" stroke="#64748B" strokeWidth="1.5" />
            <line x1="175" y1="105" x2="210" y2="160" stroke="#64748B" strokeWidth="1.5" />
            <polygon points="75,105 58,138 92,138" fill="#F8FAFC" stroke="#94A3B8" />
            <text x="75" y="131" textAnchor="middle" className="text-[11px] font-mono fill-slate-600">T₁</text>
            <polygon points="145,155 128,188 162,188" fill="#F8FAFC" stroke="#94A3B8" />
            <text x="145" y="181" textAnchor="middle" className="text-[11px] font-mono fill-slate-600">T₂</text>
            <polygon points="210,155 190,198 230,198" fill="#EFF6FF" stroke="#1E3A8A" />
            <text x="210" y="188" textAnchor="middle" className="text-[11px] font-mono fill-[#1E3A8A]">T₃</text>

            <circle cx="125" cy="50" r="18" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="2" />
            <text x="125" y="54" textAnchor="middle" className="text-[11px] font-mono font-bold fill-rose-900">r -2</text>
            <circle cx="175" cy="105" r="18" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.8" />
            <text x="175" y="109" textAnchor="middle" className="text-[11px] font-mono font-bold fill-[#1E3A8A]">c -1</text>
          </>
        )}

        {(rot === 'LR' || rot === 'RL') && (
          <>
            <line x1="145" y1="48" x2="95" y2="100" stroke="#64748B" strokeWidth="1.5" />
            <line x1="145" y1="48" x2="195" y2="100" stroke="#64748B" strokeWidth="1.5" />
            <line
              x1={rot === 'LR' ? 95 : 195}
              y1="100"
              x2="145"
              y2="152"
              stroke="#1E3A8A"
              strokeWidth="1.8"
            />
            <circle cx="145" cy="48" r="18" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="2" />
            <text x="145" y="52" textAnchor="middle" className="text-[11px] font-mono font-bold fill-rose-900">
              {labels[rot].beforeRoot}
            </text>
            <circle cx={rot === 'LR' ? 95 : 195} cy="100" r="18" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
            <text x={rot === 'LR' ? 95 : 195} y="104" textAnchor="middle" className="text-[11px] font-mono font-bold fill-slate-900">
              {labels[rot].beforeChild}
            </text>
            <circle cx="145" cy="152" r="17" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2" />
            <text x="145" y="156" textAnchor="middle" className="text-[11px] font-mono font-bold fill-[#1E3A8A]">g</text>
          </>
        )}

        {/* Transition Arrow */}
        <line x1="275" y1="110" x2="355" y2="110" stroke="#1E3A8A" strokeWidth="2.2" />
        <polygon points="355,105 366,110 355,115" fill="#1E3A8A" />
        <text x="318" y="98" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-[#1E3A8A]">
          {rot}-Rotate
        </text>

        {/* After Tree (Right) */}
        <text x="495" y="22" textAnchor="middle" className="text-[11px] font-semibold fill-emerald-700">
          AFTER (Balanced)
        </text>

        <line x1="495" y1="54" x2="430" y2="115" stroke="#64748B" strokeWidth="1.5" />
        <line x1="495" y1="54" x2="560" y2="115" stroke="#64748B" strokeWidth="1.5" />

        <circle cx="495" cy="54" r="19" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2" />
        <text x="495" y="58" textAnchor="middle" className="text-[11px] font-mono font-bold fill-emerald-900">
          {labels[rot].afterRoot}
        </text>

        <circle cx="430" cy="115" r="17" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
        <text x="430" y="119" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-slate-900">
          {rot === 'R' ? 'T₁' : rot === 'L' ? 'r (0)' : 'c'}
        </text>

        <circle cx="560" cy="115" r="17" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
        <text x="560" y="119" textAnchor="middle" className="text-[11px] font-mono font-semibold fill-slate-900">
          {rot === 'R' ? 'r (0)' : rot === 'L' ? 'T₃' : 'r'}
        </text>

        <polygon points="408,155 390,192 426,192" fill="#F8FAFC" stroke="#94A3B8" />
        <text x="408" y="185" textAnchor="middle" className="text-[10px] font-mono fill-slate-600">T₁</text>
        <polygon points="452,155 434,192 470,192" fill="#F8FAFC" stroke="#94A3B8" />
        <text x="452" y="185" textAnchor="middle" className="text-[10px] font-mono fill-slate-600">T₂</text>
        <polygon points="538,155 520,192 556,192" fill="#F8FAFC" stroke="#94A3B8" />
        <text x="538" y="185" textAnchor="middle" className="text-[10px] font-mono fill-slate-600">T₂</text>
        <polygon points="582,155 564,192 600,192" fill="#F8FAFC" stroke="#94A3B8" />
        <text x="582" y="185" textAnchor="middle" className="text-[10px] font-mono fill-slate-600">T₃</text>
      </svg>

      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-700">
        <span className="font-semibold text-slate-900">{labels[rot].title}: </span>
        {labels[rot].desc}
      </div>
    </div>
  );
};

/* 7. Figure 6.10: Bottom-Up Heap Construction */
const Fig610HeapConstruction: React.FC = () => {
  const heapSteps = [
    { arr: [2, 9, 7, 6, 5, 8], focus: 2, note: 'Initial complete binary tree [2, 9, 7, 6, 5, 8]. Start at k = ⌊6/2⌋ = 3 (value 7).' },
    { arr: [2, 9, 8, 6, 5, 7], focus: 1, note: 'k = 3: 7 < child 8 → swap(7, 8). Next inspect k = 2 (value 9 ≥ max(6,5), OK).' },
    { arr: [9, 2, 8, 6, 5, 7], focus: 0, note: 'k = 1 (root = 2): 2 < max child 9 → swap(2, 9).' },
    { arr: [9, 6, 8, 2, 5, 7], focus: -1, note: 'Continue sifting 2 down: 2 < max child 6 → swap(2, 6). Valid Max Heap [9, 6, 8, 2, 5, 7]!' },
  ];
  const [step, setStep] = useState(0);
  const current = heapSteps[step];

  const coords = [
    { x: 240, y: 40 },
    { x: 145, y: 105 },
    { x: 335, y: 105 },
    { x: 95, y: 170 },
    { x: 195, y: 170 },
    { x: 285, y: 170 },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-600 tabular-nums">
          Heapify Stage {step + 1} / {heapSteps.length}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="px-3 py-1 text-xs font-medium border border-slate-300 rounded-md bg-white disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(heapSteps.length - 1, s + 1))}
            disabled={step === heapSteps.length - 1}
            className="px-3 py-1 text-xs font-medium bg-[#1E3A8A] text-white rounded-md disabled:opacity-40"
          >
            Heapify Next
          </button>
        </div>
      </div>

      <svg viewBox="0 0 480 215" className="w-full h-auto bg-white border border-slate-200 rounded-lg">
        <line x1="240" y1="40" x2="145" y2="105" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="240" y1="40" x2="335" y2="105" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="145" y1="105" x2="95" y2="170" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="145" y1="105" x2="195" y2="170" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="335" y1="105" x2="285" y2="170" stroke="#94A3B8" strokeWidth="1.5" />

        {coords.map((c, idx) => {
          const isFocus = idx === current.focus;
          return (
            <g key={idx}>
              <circle
                cx={c.x}
                cy={c.y}
                r="19"
                fill={isFocus ? '#EFF6FF' : step === 3 ? '#F0FDF4' : '#FFFFFF'}
                stroke={isFocus ? '#1E3A8A' : step === 3 ? '#16A34A' : '#0F172A'}
                strokeWidth={isFocus ? '2.4' : '1.6'}
              />
              <text x={c.x} y={c.y + 5} textAnchor="middle" className="text-[14px] font-mono font-bold fill-slate-900">
                {current.arr[idx]}
              </text>
              <text x={c.x + 22} y={c.y - 10} className="text-[10px] font-mono fill-slate-400">
                [{idx + 1}]
              </text>
            </g>
          );
        })}
      </svg>

      <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-md p-2.5">
        {current.note}
      </p>
    </div>
  );
};

/* 8. Figure 8.14: Floyd's Algorithm Matrix D^(k) */
const Fig811FloydMatrix: React.FC = () => {
  const matrices = [
    {
      k: 0,
      label: 'D⁽⁰⁾ (Direct Edges)',
      rows: [
        ['0', '∞', '3', '∞'],
        ['2', '0', '∞', '∞'],
        ['∞', '7', '0', '1'],
        ['6', '∞', '∞', '0'],
      ],
      changed: [] as string[],
    },
    {
      k: 1,
      label: 'D⁽¹⁾ (Via vertex 1)',
      rows: [
        ['0', '∞', '3', '∞'],
        ['2', '0', '5', '∞'],
        ['∞', '7', '0', '1'],
        ['6', '∞', '9', '0'],
      ],
      changed: ['1-2', '3-2'],
    },
    {
      k: 2,
      label: 'D⁽²⁾ (Via {1, 2})',
      rows: [
        ['0', '∞', '3', '∞'],
        ['2', '0', '5', '∞'],
        ['9', '7', '0', '1'],
        ['6', '∞', '9', '0'],
      ],
      changed: ['2-0'],
    },
    {
      k: 3,
      label: 'D⁽³⁾ (Via {1, 2, 3})',
      rows: [
        ['0', '10', '3', '4'],
        ['2', '0', '5', '6'],
        ['9', '7', '0', '1'],
        ['6', '16', '9', '0'],
      ],
      changed: ['0-1', '0-3', '1-3', '3-1'],
    },
    {
      k: 4,
      label: 'D⁽⁴⁾ (Final All-Pairs)',
      rows: [
        ['0', '10', '3', '4'],
        ['2', '0', '5', '6'],
        ['7', '7', '0', '1'],
        ['6', '16', '9', '0'],
      ],
      changed: ['2-0'],
    },
  ];
  const [k, setK] = useState(0);
  const current = matrices[k];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        {matrices.map((m) => (
          <button
            key={m.k}
            type="button"
            onClick={() => setK(m.k)}
            className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md transition-colors ${
              k === m.k ? 'bg-white text-[#1E3A8A] shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            D⁽{m.k}⁾
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-white border border-slate-200 rounded-lg p-4">
        <svg viewBox="0 0 240 190" className="w-full max-w-[240px] mx-auto h-auto">
          <defs>
            <marker id="floyd-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
            </marker>
          </defs>
          {/* Directed edges */}
          <path d="M 55 45 L 170 45" stroke="#475569" strokeWidth="1.5" markerEnd="url(#floyd-arr)" />
          <text x="115" y="38" className="text-[11px] font-mono fill-slate-700">3</text>

          <path d="M 185 60 L 185 130" stroke="#475569" strokeWidth="1.5" markerEnd="url(#floyd-arr)" />
          <text x="195" y="100" className="text-[11px] font-mono fill-slate-700">1</text>

          <path d="M 170 145 L 60 145" stroke="#475569" strokeWidth="1.5" markerEnd="url(#floyd-arr)" />
          <text x="115" y="160" className="text-[11px] font-mono fill-slate-700">6</text>

          <path d="M 45 130 L 45 60" stroke="#475569" strokeWidth="1.5" markerEnd="url(#floyd-arr)" />
          <text x="30" y="100" className="text-[11px] font-mono fill-slate-700">2</text>

          <path d="M 172 56 L 58 134" stroke="#475569" strokeWidth="1.5" markerEnd="url(#floyd-arr)" />
          <text x="115" y="92" className="text-[11px] font-mono fill-slate-700">7</text>

          {[
            { id: '1', x: 45, y: 45 },
            { id: '3', x: 185, y: 45 },
            { id: '2', x: 45, y: 145 },
            { id: '4', x: 185, y: 145 },
          ].map((v) => {
            const active = Number(v.id) === k;
            return (
              <g key={v.id}>
                <circle
                  cx={v.x}
                  cy={v.y}
                  r="15"
                  fill={active ? '#EFF6FF' : '#FFFFFF'}
                  stroke={active ? '#1E3A8A' : '#0F172A'}
                  strokeWidth={active ? '2.2' : '1.5'}
                />
                <text x={v.x} y={v.y + 4} textAnchor="middle" className="text-[12px] font-mono font-bold fill-slate-900">
                  {v.id}
                </text>
              </g>
            );
          })}
        </svg>

        <div>
          <div className="text-xs font-semibold text-slate-900 mb-2">{current.label}</div>
          <table className="w-full text-center border-collapse font-mono text-xs tabular-nums">
            <thead>
              <tr className="text-slate-400">
                <th className="p-1.5"></th>
                <th className="p-1.5">1</th>
                <th className="p-1.5">2</th>
                <th className="p-1.5">3</th>
                <th className="p-1.5">4</th>
              </tr>
            </thead>
            <tbody>
              {current.rows.map((r, ri) => (
                <tr key={ri}>
                  <td className="p-1.5 text-slate-400 font-semibold">{ri + 1}</td>
                  {r.map((val, ci) => {
                    const isChanged = current.changed.includes(`${ri}-${ci}`);
                    return (
                      <td
                        key={ci}
                        className={`p-2 border border-slate-200 ${
                          isChanged ? 'bg-blue-50 text-[#1E3A8A] font-bold' : 'bg-white text-slate-800'
                        }`}
                      >
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* 9. Figure 9.10: Dijkstra's Algorithm */
const Fig910Dijkstra: React.FC = () => {
  const dijkstraSteps = [
    { vt: ['a'], labels: { a: 'a(-, 0)', b: 'b(a, 3)', c: 'c(-, ∞)', d: 'd(a, 7)', e: 'e(-, ∞)' }, note: 'Initialize from source a. Fringe: b(3), d(7). Min fringe = b.' },
    { vt: ['a', 'b'], labels: { a: 'a(-, 0)', b: 'b(a, 3)', c: 'c(b, 7)', d: 'd(b, 5)', e: 'e(-, ∞)' }, note: 'Add b(3). Relax (b,c): 3+4=7; relax (b,d): 3+2=5 (<7). Min fringe = d(5).' },
    { vt: ['a', 'b', 'd'], labels: { a: 'a(-, 0)', b: 'b(a, 3)', c: 'c(b, 7)', d: 'd(b, 5)', e: 'e(d, 9)' }, note: 'Add d(5). Relax (d,e): 5+4=9. Min fringe = c(7).' },
    { vt: ['a', 'b', 'd', 'c'], labels: { a: 'a(-, 0)', b: 'b(a, 3)', c: 'c(b, 7)', d: 'd(b, 5)', e: 'e(d, 9)' }, note: 'Add c(7). Check (c,e): 7+6=13 > 9 (no update). Min fringe = e(9).' },
    { vt: ['a', 'b', 'd', 'c', 'e'], labels: { a: 'a(-, 0)', b: 'b(a, 3)', c: 'c(b, 7)', d: 'd(b, 5)', e: 'e(d, 9)' }, note: 'All vertices in V_T! Shortest paths from a: b=3, d=5, c=7, e=9.' },
  ];
  const [step, setStep] = useState(0);
  const current = dijkstraSteps[step];

  const pos: Record<string, { x: number; y: number }> = {
    a: { x: 75, y: 115 },
    b: { x: 195, y: 50 },
    d: { x: 195, y: 180 },
    c: { x: 345, y: 50 },
    e: { x: 345, y: 180 },
  };

  const edges = [
    { u: 'a', v: 'b', w: 3, active: step >= 1 },
    { u: 'a', v: 'd', w: 7, active: false },
    { u: 'b', v: 'd', w: 2, active: step >= 2 },
    { u: 'b', v: 'c', w: 4, active: step >= 3 },
    { u: 'd', v: 'e', w: 4, active: step >= 4 },
    { u: 'd', v: 'c', w: 5, active: false },
    { u: 'c', v: 'e', w: 6, active: false },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-slate-600">
          V_T = {'{'} {current.vt.join(', ')} {'}'}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="px-3 py-1 text-xs font-medium border border-slate-300 rounded-md bg-white disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(dijkstraSteps.length - 1, s + 1))}
            disabled={step === dijkstraSteps.length - 1}
            className="px-3 py-1 text-xs font-medium bg-[#1E3A8A] text-white rounded-md disabled:opacity-40"
          >
            Next Vertex
          </button>
        </div>
      </div>

      <svg viewBox="0 0 460 230" className="w-full h-auto bg-white border border-slate-200 rounded-lg">
        {edges.map((e, i) => {
          const p1 = pos[e.u];
          const p2 = pos[e.v];
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2;
          return (
            <g key={i}>
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={e.active ? '#1E3A8A' : '#CBD5E1'}
                strokeWidth={e.active ? '3' : '1.5'}
              />
              <rect x={mx - 8} y={my - 9} width="16" height="16" rx="3" fill="#FFFFFF" />
              <text x={mx} y={my + 3} textAnchor="middle" className="text-[11px] font-mono fill-slate-700">
                {e.w}
              </text>
            </g>
          );
        })}

        {Object.entries(pos).map(([id, p]) => {
          const inTree = current.vt.includes(id);
          return (
            <g key={id}>
              <circle
                cx={p.x}
                cy={p.y}
                r="17"
                fill={inTree ? '#1E3A8A' : '#FFFFFF'}
                stroke={inTree ? '#1E3A8A' : '#0F172A'}
                strokeWidth="2"
              />
              <text
                x={p.x}
                y={p.y + 4}
                textAnchor="middle"
                className={`text-[13px] font-mono font-bold ${inTree ? 'fill-white' : 'fill-slate-900'}`}
              >
                {id}
              </text>
              <text
                x={p.x}
                y={p.y + (id === 'b' || id === 'c' ? -24 : 30)}
                textAnchor="middle"
                className="text-[10px] font-mono font-semibold fill-slate-700"
              >
                {current.labels[id as keyof typeof current.labels]}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-md p-2.5">
        {current.note}
      </p>
    </div>
  );
};

/* 10. Figure 7.2: Horspool's Algorithm */
const Fig72Horspool: React.FC = () => {
  const text = 'JIM_SAW_ME_IN_A_BARBERSHOP';
  const pattern = 'BARBER';
  const alignments = [
    { offset: 0, note: 'Compare R vs W (mismatch). Table t(W) = 6 → shift right by 6.' },
    { offset: 6, note: 'Compare R vs N (mismatch). Table t(N) = 6 → shift right by 6.' },
    { offset: 12, note: 'Compare R vs B (mismatch). Table t(B) = 2 → shift right by 2.' },
    { offset: 14, note: 'Compare R vs R (match!), E vs E... wait A vs B mismatch! t(R) = 3 → shift right by 3? No, mismatch at index 16: text[19]=R matches, text[18]=E? Let us align: offset 16 aligns BARBER directly!' },
  ];
  const exactSteps = [
    { offset: 0, mismatchChar: 'W', shift: 6, matched: 0 },
    { offset: 6, mismatchChar: 'N', shift: 6, matched: 0 },
    { offset: 12, mismatchChar: 'B', shift: 2, matched: 0 },
    { offset: 14, mismatchChar: 'A', shift: 2, matched: 0 },
    { offset: 16, mismatchChar: '', shift: 0, matched: 6 },
  ];
  const [step, setStep] = useState(0);
  const s = exactSteps[step];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-slate-600">
          Alignment {step + 1} / {exactSteps.length} · Shift Table: B=2, A=4, R=3, E=1, Other=6
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStep((v) => Math.max(0, v - 1))}
            disabled={step === 0}
            className="px-3 py-1 text-xs font-medium border border-slate-300 rounded-md bg-white disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setStep((v) => Math.min(exactSteps.length - 1, v + 1))}
            disabled={step === exactSteps.length - 1}
            className="px-3 py-1 text-xs font-medium bg-[#1E3A8A] text-white rounded-md disabled:opacity-40"
          >
            Shift Next
          </button>
        </div>
      </div>

      <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg p-4">
        <div className="font-mono text-xs md:text-sm tracking-widest whitespace-pre">
          <div className="flex">
            {text.split('').map((ch, idx) => {
              const isCheck = idx === s.offset + pattern.length - 1;
              const isMatchAll = s.matched === 6 && idx >= 16 && idx < 22;
              return (
                <span
                  key={idx}
                  className={`inline-flex items-center justify-center w-6 h-7 border border-slate-100 ${
                    isMatchAll
                      ? 'bg-emerald-100 text-emerald-900 font-bold'
                      : isCheck
                        ? 'bg-blue-100 text-[#1E3A8A] font-bold'
                        : 'text-slate-800'
                  }`}
                >
                  {ch}
                </span>
              );
            })}
          </div>
          <div className="flex mt-1" style={{ paddingLeft: `${s.offset * 1.5}rem` }}>
            {pattern.split('').map((ch, idx) => (
              <span
                key={idx}
                className={`inline-flex items-center justify-center w-6 h-7 border ${
                  s.matched === 6
                    ? 'bg-emerald-600 text-white border-emerald-700 font-bold'
                    : idx === pattern.length - 1
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A] font-bold'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {ch}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-md p-2.5">
        {s.matched === 6
          ? `Exact match found at index ${s.offset} ("BARBER") after scanning right-to-left!`
          : `Rightmost text character aligned with R is '${s.mismatchChar}'. Shift table t('${s.mismatchChar}') = ${s.shift} positions.`}
      </p>
    </div>
  );
};

/* 11. Figures 11.1 & 11.5: Decision Tree & Complexity Classes */
const Fig111DecisionAndComplexity: React.FC = () => {
  const [tab, setTab] = useState<'tree' | 'classes'>('tree');

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setTab('tree')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            tab === 'tree' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          Fig. 11.1: 3-Element Decision Tree
        </button>
        <button
          type="button"
          onClick={() => setTab('classes')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            tab === 'classes' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          Fig. 11.5: P, NP, NP-Complete
        </button>
      </div>

      {tab === 'tree' ? (
        <svg viewBox="0 0 620 260" className="w-full h-auto bg-white border border-slate-200 rounded-lg">
          {/* Lines */}
          <line x1="310" y1="36" x2="170" y2="92" stroke="#64748B" strokeWidth="1.5" />
          <line x1="310" y1="36" x2="450" y2="92" stroke="#64748B" strokeWidth="1.5" />

          <line x1="170" y1="92" x2="90" y2="152" stroke="#64748B" strokeWidth="1.5" />
          <line x1="170" y1="92" x2="245" y2="152" stroke="#64748B" strokeWidth="1.5" />
          <line x1="450" y1="92" x2="375" y2="152" stroke="#64748B" strokeWidth="1.5" />
          <line x1="450" y1="92" x2="530" y2="152" stroke="#64748B" strokeWidth="1.5" />

          <line x1="245" y1="152" x2="200" y2="215" stroke="#64748B" strokeWidth="1.5" />
          <line x1="245" y1="152" x2="290" y2="215" stroke="#64748B" strokeWidth="1.5" />
          <line x1="375" y1="152" x2="345" y2="215" stroke="#64748B" strokeWidth="1.5" />
          <line x1="375" y1="152" x2="415" y2="215" stroke="#64748B" strokeWidth="1.5" />

          {/* Internal comparison nodes */}
          {[
            { x: 310, y: 36, t: 'a < b' },
            { x: 170, y: 92, t: 'b < c' },
            { x: 450, y: 92, t: 'a < c' },
            { x: 245, y: 152, t: 'a < c' },
            { x: 375, y: 152, t: 'b < c' },
          ].map((n, i) => (
            <g key={i}>
              <rect x={n.x - 28} y={n.y - 14} width="56" height="26" rx="13" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.5" />
              <text x={n.x} y={n.y + 3} textAnchor="middle" className="text-[11px] font-mono font-semibold fill-[#1E3A8A]">
                {n.t}
              </text>
            </g>
          ))}

          {/* Yes / No labels */}
          <text x="225" y="60" className="text-[10px] fill-emerald-700 font-semibold">Y</text>
          <text x="390" y="60" className="text-[10px] fill-rose-700 font-semibold">N</text>

          {/* 6 Leaf Permutations */}
          {[
            { x: 90, y: 160, t: 'a, b, c' },
            { x: 200, y: 224, t: 'a, c, b' },
            { x: 290, y: 224, t: 'c, a, b' },
            { x: 345, y: 224, t: 'b, a, c' },
            { x: 415, y: 224, t: 'b, c, a' },
            { x: 530, y: 160, t: 'c, b, a' },
          ].map((l) => (
            <g key={l.t}>
              <rect x={l.x - 26} y={l.y - 12} width="52" height="24" rx="4" fill="#F0FDF4" stroke="#16A34A" />
              <text x={l.x} y={l.y + 4} textAnchor="middle" className="text-[11px] font-mono font-semibold fill-emerald-900">
                {l.t}
              </text>
            </g>
          ))}

          <text x="310" y="252" textAnchor="middle" className="text-[11px] fill-slate-500">
            3! = 6 leaves → Minimum worst-case height h = ⌈log₂(6)⌉ = 3 comparisons
          </text>
        </svg>
      ) : (
        <svg viewBox="0 0 540 240" className="w-full h-auto bg-white border border-slate-200 rounded-lg">
          {/* NP-Hard outer region */}
          <ellipse cx="320" cy="115" rx="185" ry="95" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="415" y="65" className="text-[13px] font-bold fill-rose-900">NP-Hard</text>
          <text x="415" y="83" className="text-[10px] fill-rose-700">Halting Problem, TSP opt.</text>

          {/* NP */}
          <ellipse cx="195" cy="125" rx="150" ry="82" fill="#EFF6FF" fillOpacity="0.85" stroke="#1E3A8A" strokeWidth="1.8" />
          <text x="115" y="75" className="text-[13px] font-bold fill-[#1E3A8A]">NP</text>
          <text x="85" y="92" className="text-[10px] fill-slate-600">Poly-time verifiable</text>

          {/* NP-Complete intersection */}
          <path
            d="M 275 56 A 150 82 0 0 1 275 194 A 185 95 0 0 1 275 56 Z"
            fill="#DBEAFE"
            stroke="#1D4ED8"
            strokeWidth="1.5"
          />
          <text x="275" y="118" textAnchor="middle" className="text-[12px] font-bold fill-[#1E3A8A]">NP-Complete</text>
          <text x="275" y="135" textAnchor="middle" className="text-[10px] fill-slate-700">SAT, Clique, 3-SAT</text>

          {/* P inside NP */}
          <ellipse cx="135" cy="145" rx="68" ry="42" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
          <text x="135" y="142" textAnchor="middle" className="text-[13px] font-bold fill-emerald-800">P</text>
          <text x="135" y="158" textAnchor="middle" className="text-[10px] fill-slate-600">MST, Sort, Dijkstra</text>

          <text x="270" y="228" textAnchor="middle" className="text-[11px] fill-slate-500">
            Conjectured topology assuming P ≠ NP (Levitin Fig. 11.5)
          </text>
        </svg>
      )}
    </div>
  );
};

/* 12. Figure 12.2: 4-Queens Backtracking Tree */
const Fig122FourQueens: React.FC = () => {
  const [selectedBranch, setSelectedBranch] = useState<'pruned' | 'solution'>('solution');

  const board =
    selectedBranch === 'solution'
      ? [
          [0, 1, 0, 0],
          [0, 0, 0, 1],
          [1, 0, 0, 0],
          [0, 0, 1, 0],
        ]
      : [
          [1, 0, 0, 0],
          [0, 0, 1, 0],
          [0, 0, 0, 0],
          [0, 0, 0, 0],
        ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
        <button
          type="button"
          onClick={() => setSelectedBranch('pruned')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            selectedBranch === 'pruned' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          Pruned Branch (x₁=1, x₂=3)
        </button>
        <button
          type="button"
          onClick={() => setSelectedBranch('solution')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
            selectedBranch === 'solution' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
          }`}
        >
          Solution Path ⟨2, 4, 1, 3⟩
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-white border border-slate-200 rounded-lg p-4">
        <svg viewBox="0 0 380 220" className="md:col-span-2 w-full h-auto">
          {/* Tree edges */}
          <line x1="190" y1="26" x2="100" y2="75" stroke={selectedBranch === 'pruned' ? '#B91C1C' : '#94A3B8'} strokeWidth="1.8" />
          <line x1="190" y1="26" x2="275" y2="75" stroke={selectedBranch === 'solution' ? '#1E3A8A' : '#94A3B8'} strokeWidth="2.2" />

          {/* x1=1 children */}
          <line x1="100" y1="75" x2="55" y2="128" stroke="#CBD5E1" strokeWidth="1.4" />
          <line x1="100" y1="75" x2="145" y2="128" stroke={selectedBranch === 'pruned' ? '#B91C1C' : '#CBD5E1'} strokeWidth="1.6" />
          <line x1="145" y1="128" x2="145" y2="178" stroke="#B91C1C" strokeDasharray="3 3" strokeWidth="1.4" />

          {/* x1=2 children */}
          <line x1="275" y1="75" x2="275" y2="128" stroke={selectedBranch === 'solution' ? '#1E3A8A' : '#94A3B8'} strokeWidth="2.2" />
          <line x1="275" y1="128" x2="275" y2="165" stroke={selectedBranch === 'solution' ? '#1E3A8A' : '#94A3B8'} strokeWidth="2.2" />
          <line x1="275" y1="165" x2="275" y2="202" stroke={selectedBranch === 'solution' ? '#16A34A' : '#94A3B8'} strokeWidth="2.2" />

          {/* Root */}
          <circle cx="190" cy="26" r="12" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <text x="190" y="30" textAnchor="middle" className="text-[11px] font-mono font-bold fill-slate-900">0</text>

          {/* Left branch */}
          <circle cx="100" cy="75" r="13" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.5" />
          <text x="100" y="79" textAnchor="middle" className="text-[10px] font-mono font-bold fill-rose-900">x₁=1</text>
          <text x="55" y="142" textAnchor="middle" className="text-[12px] font-bold fill-rose-700">×</text>
          <circle cx="145" cy="128" r="13" fill="#FEF2F2" stroke="#B91C1C" strokeWidth="1.5" />
          <text x="145" y="132" textAnchor="middle" className="text-[10px] font-mono fill-rose-900">x₂=3</text>
          <text x="145" y="192" textAnchor="middle" className="text-[11px] font-mono font-bold fill-rose-700">× (dead end)</text>

          {/* Right solution branch */}
          <circle cx="275" cy="75" r="13" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.8" />
          <text x="275" y="79" textAnchor="middle" className="text-[10px] font-mono font-bold fill-[#1E3A8A]">x₁=2</text>
          <circle cx="275" cy="128" r="13" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.8" />
          <text x="275" y="132" textAnchor="middle" className="text-[10px] font-mono font-bold fill-[#1E3A8A]">x₂=4</text>
          <circle cx="275" cy="165" r="13" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="1.8" />
          <text x="275" y="169" textAnchor="middle" className="text-[10px] font-mono font-bold fill-[#1E3A8A]">x₃=1</text>
          <rect x="235" y="190" width="80" height="22" rx="4" fill="#F0FDF4" stroke="#16A34A" strokeWidth="1.5" />
          <text x="275" y="205" textAnchor="middle" className="text-[10px] font-mono font-bold fill-emerald-900">x₄=3 ✓</text>
        </svg>

        {/* 4x4 Chessboard */}
        <div className="flex flex-col items-center">
          <div className="grid grid-cols-4 border border-slate-300">
            {board.flatMap((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`w-10 h-10 flex items-center justify-center font-mono text-sm font-bold ${
                    (r + c) % 2 === 0 ? 'bg-slate-50' : 'bg-slate-200'
                  } ${cell === 1 ? 'text-[#1E3A8A]' : 'text-transparent'}`}
                >
                  {cell === 1 ? 'Q' : '.'}
                </div>
              ))
            )}
          </div>
          <span className="text-[11px] font-mono text-slate-600 mt-2">
            {selectedBranch === 'solution' ? 'Valid: ⟨2, 4, 1, 3⟩' : 'Row 3 has no safe column'}
          </span>
        </div>
      </div>
    </div>
  );
};
