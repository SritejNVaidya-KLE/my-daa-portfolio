import React, { useMemo, useState } from 'react';

export const LabSimulator: React.FC<{ type?: 'sorting' | 'string' | 'hashing' | 'knapsack' | 'nqueens' }> = ({
  type,
}) => {
  if (!type) return null;

  switch (type) {
    case 'sorting':
      return <SortingTracer />;
    case 'string':
      return <StringMatchTracer />;
    case 'hashing':
      return <LinearProbingTracer />;
    case 'knapsack':
      return <KnapsackTracer />;
    case 'nqueens':
      return <NQueensTracer />;
    default:
      return null;
  }
};

const SortingTracer: React.FC = () => {
  const [input, setInput] = useState('42, 18, 35, 10, 27, 15');
  const [algo, setAlgo] = useState<'selection' | 'bubble'>('selection');

  const result = useMemo(() => {
    const nums = input
      .split(',')
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n))
      .slice(0, 10);

    const a = [...nums];
    const passes: { pass: number; array: number[]; cmps: number; swaps: number }[] = [];
    let totalCmps = 0;
    let totalSwaps = 0;

    if (algo === 'selection') {
      for (let i = 0; i < a.length - 1; i++) {
        let minIdx = i;
        let passCmps = 0;
        let passSwaps = 0;
        for (let j = i + 1; j < a.length; j++) {
          passCmps++;
          if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
          [a[i], a[minIdx]] = [a[minIdx], a[i]];
          passSwaps = 1;
        }
        totalCmps += passCmps;
        totalSwaps += passSwaps;
        passes.push({ pass: i + 1, array: [...a], cmps: passCmps, swaps: passSwaps });
      }
    } else {
      for (let i = 0; i < a.length - 1; i++) {
        let passCmps = 0;
        let passSwaps = 0;
        for (let j = 0; j < a.length - 1 - i; j++) {
          passCmps++;
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            passSwaps++;
          }
        }
        totalCmps += passCmps;
        totalSwaps += passSwaps;
        passes.push({ pass: i + 1, array: [...a], cmps: passCmps, swaps: passSwaps });
        if (passSwaps === 0) break;
      }
    }
    return { passes, totalCmps, totalSwaps };
  }, [input, algo]);

  return (
    <div className="border border-slate-200 rounded-lg bg-slate-50/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-semibold text-slate-900">Interactive Pass-by-Pass Tracer</div>
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-md">
          <button
            type="button"
            onClick={() => setAlgo('selection')}
            className={`px-2.5 py-1 text-xs font-medium rounded ${
              algo === 'selection' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Selection Sort
          </button>
          <button
            type="button"
            onClick={() => setAlgo('bubble')}
            className={`px-2.5 py-1 text-xs font-medium rounded ${
              algo === 'bubble' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Bubble Sort
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="text-xs text-slate-600 flex-1 min-w-[220px]">
          Input Array (max 10 integers):
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="mt-1 w-full px-3 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </label>
        <div className="text-xs font-mono text-slate-700 pt-4 tabular-nums">
          Total Comparisons: <strong>{result.totalCmps}</strong> · Swaps: <strong>{result.totalSwaps}</strong>
        </div>
      </div>

      <div className="overflow-x-auto bg-white border border-slate-200 rounded-md">
        <table className="w-full text-left text-xs font-mono tabular-nums">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="py-2 px-3">Pass</th>
              <th className="py-2 px-3">Array State</th>
              <th className="py-2 px-3 text-right">Cmps</th>
              <th className="py-2 px-3 text-right">Swaps</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {result.passes.map((p) => (
              <tr key={p.pass}>
                <td className="py-1.5 px-3 text-slate-500">{p.pass}</td>
                <td className="py-1.5 px-3 text-slate-900">[{p.array.join(', ')}]</td>
                <td className="py-1.5 px-3 text-right text-slate-700">{p.cmps}</td>
                <td className="py-1.5 px-3 text-right text-slate-700">{p.swaps}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StringMatchTracer: React.FC = () => {
  const [text, setText] = useState('BIGDATAANALYSISDATA');
  const [pat, setPat] = useState('DATA');

  const trace = useMemo(() => {
    const matches: number[] = [];
    let totalCmps = 0;
    const attempts: { shift: number; cmps: number; matched: boolean }[] = [];
    if (!pat || pat.length > text.length) return { matches, totalCmps, attempts };

    for (let i = 0; i <= text.length - pat.length; i++) {
      let j = 0;
      let c = 0;
      while (j < pat.length) {
        c++;
        totalCmps++;
        if (text[i + j] !== pat[j]) break;
        j++;
      }
      const isMatch = j === pat.length;
      if (isMatch) matches.push(i);
      attempts.push({ shift: i, cmps: c, matched: isMatch });
    }
    return { matches, totalCmps, attempts };
  }, [text, pat]);

  return (
    <div className="border border-slate-200 rounded-lg bg-slate-50/70 p-4 space-y-3">
      <div className="text-xs font-semibold text-slate-900">Interactive String Matching Analyzer</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="text-xs text-slate-600">
          Text T:
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value.toUpperCase())}
            className="mt-1 w-full px-3 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </label>
        <label className="text-xs text-slate-600">
          Pattern P:
          <input
            type="text"
            value={pat}
            onChange={(e) => setPat(e.target.value.toUpperCase())}
            className="mt-1 w-full px-3 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </label>
      </div>
      <div className="text-xs font-mono text-slate-700 bg-white border border-slate-200 rounded-md p-3 tabular-nums">
        Matches at indices: <strong>{trace.matches.length ? trace.matches.join(', ') : 'None'}</strong> · Total Character Comparisons: <strong>{trace.totalCmps}</strong> · Alignments checked: {trace.attempts.length}
      </div>
    </div>
  );
};

const LinearProbingTracer: React.FC = () => {
  const [keysStr, setKeysStr] = useState('12, 18, 13, 2, 3, 23, 5, 15');
  const size = 10;

  const { slots, log } = useMemo(() => {
    const table: (number | null)[] = Array(size).fill(null);
    const items = keysStr
      .split(',')
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !Number.isNaN(n))
      .slice(0, size);
    const entries: { key: number; hash: number; slot: number; probes: number }[] = [];

    for (const k of items) {
      const h = ((k % size) + size) % size;
      let idx = h;
      let probes = 1;
      while (table[idx] !== null && probes <= size) {
        idx = (idx + 1) % size;
        probes++;
      }
      if (table[idx] === null) {
        table[idx] = k;
        entries.push({ key: k, hash: h, slot: idx, probes });
      }
    }
    return { slots: table, log: entries };
  }, [keysStr]);

  return (
    <div className="border border-slate-200 rounded-lg bg-slate-50/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-semibold text-slate-900">
          Interactive Hash Table (m = 10, h(k) = k mod 10, Linear Probing)
        </div>
      </div>
      <input
        type="text"
        value={keysStr}
        onChange={(e) => setKeysStr(e.target.value)}
        aria-label="Keys to hash"
        className="w-full px-3 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 font-mono text-xs tabular-nums">
        {slots.map((val, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded p-2 text-center">
            <div className="text-[10px] text-slate-400">[{idx}]</div>
            <div className={`font-semibold mt-0.5 ${val === null ? 'text-slate-300' : 'text-[#1E3A8A]'}`}>
              {val === null ? '—' : val}
            </div>
          </div>
        ))}
      </div>
      <div className="text-[11px] font-mono text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
        {log.map((e, i) => (
          <span key={i}>
            {e.key}→slot {e.slot} ({e.probes}p)
          </span>
        ))}
      </div>
    </div>
  );
};

const KnapsackTracer: React.FC = () => {
  const [capacity, setCapacity] = useState(5);
  const weights = [2, 3, 4, 5];
  const profits = [3, 4, 5, 8];

  const dp = useMemo(() => {
    const n = weights.length;
    const table: number[][] = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));
    for (let i = 1; i <= n; i++) {
      for (let w = 1; w <= capacity; w++) {
        if (weights[i - 1] <= w) {
          table[i][w] = Math.max(table[i - 1][w], profits[i - 1] + table[i - 1][w - weights[i - 1]]);
        } else {
          table[i][w] = table[i - 1][w];
        }
      }
    }
    return table;
  }, [capacity]);

  return (
    <div className="border border-slate-200 rounded-lg bg-slate-50/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-semibold text-slate-900">
          0/1 Knapsack DP Table Builder (Weights: 2,3,4,5 · Profits: 3,4,5,8)
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-700 tabular-nums">
          Capacity W = <strong>{capacity}</strong>
          <input
            type="range"
            min={3}
            max={9}
            value={capacity}
            onChange={(e) => setCapacity(Number(e.target.value))}
            className="accent-[#1E3A8A]"
          />
        </label>
      </div>
      <div className="overflow-x-auto bg-white border border-slate-200 rounded-md">
        <table className="w-full text-center text-xs font-mono tabular-nums">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-2 text-left">Item (w, v)</th>
              {Array.from({ length: capacity + 1 }, (_, w) => (
                <th key={w} className="p-2">
                  w={w}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {dp.map((row, i) => (
              <tr key={i}>
                <td className="p-2 text-left text-slate-600">
                  {i === 0 ? '0 (∅)' : `Item ${i} (${weights[i - 1]}, ${profits[i - 1]})`}
                </td>
                {row.map((val, w) => (
                  <td
                    key={w}
                    className={`p-2 ${
                      i === dp.length - 1 && w === capacity
                        ? 'bg-blue-50 text-[#1E3A8A] font-bold'
                        : 'text-slate-800'
                    }`}
                  >
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const NQueensTracer: React.FC = () => {
  const [n, setN] = useState(4);
  const [solIdx, setSolIdx] = useState(0);

  const solutions = useMemo(() => {
    const res: number[][] = [];
    const col = Array(n).fill(0);
    const safe = (r: number, c: number) => {
      for (let i = 0; i < r; i++) {
        if (col[i] === c || Math.abs(col[i] - c) === r - i) return false;
      }
      return true;
    };
    const backtrack = (r: number) => {
      if (r === n) {
        res.push([...col]);
        return;
      }
      for (let c = 0; c < n; c++) {
        if (safe(r, c)) {
          col[r] = c;
          backtrack(r + 1);
        }
      }
    };
    backtrack(0);
    return res;
  }, [n]);

  const currentSol = solutions[solIdx] ?? solutions[0] ?? [];

  return (
    <div className="border border-slate-200 rounded-lg bg-slate-50/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-semibold text-slate-900">
          Interactive N-Queens Backtracking Explorer ({solutions.length} valid solutions)
        </div>
        <div className="flex items-center gap-2">
          {[4, 5, 6].map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                setN(size);
                setSolIdx(0);
              }}
              className={`px-2.5 py-1 text-xs font-mono rounded border ${
                n === size
                  ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                  : 'bg-white text-slate-700 border-slate-300'
              }`}
            >
              N={size}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <div
          className="grid border border-slate-300 bg-white"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: n }).flatMap((_, r) =>
            Array.from({ length: n }).map((__, c) => {
              const hasQueen = currentSol[r] === c;
              return (
                <div
                  key={`${r}-${c}`}
                  className={`w-8 h-8 flex items-center justify-center font-mono text-xs font-bold ${
                    (r + c) % 2 === 0 ? 'bg-slate-50' : 'bg-slate-200'
                  } ${hasQueen ? 'text-[#1E3A8A]' : 'text-transparent'}`}
                >
                  {hasQueen ? 'Q' : '.'}
                </div>
              );
            })
          )}
        </div>
        <div className="space-y-2 text-xs">
          <div className="font-mono text-slate-700">
            Solution #{solIdx + 1}: ⟨{currentSol.map((c) => c + 1).join(', ')}⟩
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSolIdx((s) => (s - 1 + solutions.length) % solutions.length)}
              className="px-2.5 py-1 border border-slate-300 rounded bg-white text-slate-700 hover:bg-slate-50"
            >
              Prev Solution
            </button>
            <button
              type="button"
              onClick={() => setSolIdx((s) => (s + 1) % solutions.length)}
              className="px-2.5 py-1 border border-slate-300 rounded bg-white text-slate-700 hover:bg-slate-50"
            >
              Next Solution
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
