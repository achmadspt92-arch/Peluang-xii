import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Dices, RotateCcw, CircleDot, Layers, ArrowRight } from 'lucide-react';
import { Fraction } from '../MathFraction';
import { SectionId } from '../../types/learning';
import { ProbabilityStage3D } from '../three/ProbabilityStage3D';

interface SimulasiSectionProps {
  onNavigate: (id: SectionId) => void;
}

type LabMode = 'sample-space' | 'urn' | 'venn';
type ExperimentType = '2-coins' | '3-coins' | '1-die' | '2-dice';

interface ExperimentResult {
  label: string;
  matched: boolean;
}

export const SimulasiSection: React.FC<SimulasiSectionProps> = ({ onNavigate }) => {
  const [labMode, setLabMode] = useState<LabMode>('sample-space');

  // --- LAB 1: Sample Space & Law of Large Numbers ---
  const [expType, setExpType] = useState<ExperimentType>('2-dice');
  const [targetFilter, setTargetFilter] = useState<string>('sum-7');
  const [trials, setTrials] = useState<ExperimentResult[]>([]);
  const [rollTick, setRollTick] = useState(0);

  const handleChangeExp = (nextExp: ExperimentType) => {
    setExpType(nextExp);
    setTrials([]);
    setRollTick(0);
    if (nextExp === '2-coins') setTargetFilter('min-1-g');
    else if (nextExp === '3-coins') setTargetFilter('min-2-g');
    else if (nextExp === '1-die') setTargetFilter('prime');
    else setTargetFilter('sum-7');
  };

  const sampleSpaceData = useMemo(() => {
    if (expType === '2-coins') {
      const items = ['AA', 'AG', 'GA', 'GG'];
      const isMatch = (s: string) =>
        targetFilter === 'min-1-g' ? s.includes('G') : s === 'GG';
      return {
        items,
        isMatch,
        filters: [
          { id: 'min-1-g', label: 'Minimal 1 Gambar (G)' },
          { id: 'both-g', label: 'Keduanya Gambar (GG)' },
        ],
      };
    }
    if (expType === '3-coins') {
      const items = ['AAA', 'AAG', 'AGA', 'GAA', 'AGG', 'GAG', 'GGA', 'GGG'];
      const isMatch = (s: string) => {
        const gCount = s.split('').filter((c) => c === 'G').length;
        return targetFilter === 'min-2-g' ? gCount >= 2 : gCount === 3;
      };
      return {
        items,
        isMatch,
        filters: [
          { id: 'min-2-g', label: 'Minimal 2 Gambar' },
          { id: 'all-g', label: 'Ketiganya Gambar (GGG)' },
        ],
      };
    }
    if (expType === '1-die') {
      const items = ['1', '2', '3', '4', '5', '6'];
      const isMatch = (s: string) => {
        const n = Number(s);
        if (targetFilter === 'prime') return [2, 3, 5].includes(n);
        if (targetFilter === 'even') return n % 2 === 0;
        return n >= 5;
      };
      return {
        items,
        isMatch,
        filters: [
          { id: 'prime', label: 'Bilangan Prima {2,3,5}' },
          { id: 'even', label: 'Bilangan Genap {2,4,6}' },
          { id: 'gte-5', label: 'Mata Dadu ≥ 5' },
        ],
      };
    }
    // 2-dice
    const items: string[] = [];
    for (let d1 = 1; d1 <= 6; d1++) {
      for (let d2 = 1; d2 <= 6; d2++) {
        items.push(`(${d1},${d2})`);
      }
    }
    const isMatch = (s: string) => {
      const [a, b] = s.replace(/[()]/g, '').split(',').map(Number);
      if (targetFilter === 'sum-7') return a + b === 7;
      if (targetFilter === 'double') return a === b;
      return a + b >= 10;
    };
    return {
      items,
      isMatch,
      filters: [
        { id: 'sum-7', label: 'Jumlah = 7' },
        { id: 'double', label: 'Mata Dadu Kembar' },
        { id: 'sum-gte-10', label: 'Jumlah ≥ 10' },
      ],
    };
  }, [expType, targetFilter]);

  const matchedCountInS = sampleSpaceData.items.filter(sampleSpaceData.isMatch).length;
  const totalS = sampleSpaceData.items.length;
  const theoreticalProb = matchedCountInS / totalS;

  const runTrials = (count: number) => {
    const newBatch: ExperimentResult[] = [];
    for (let i = 0; i < count; i++) {
      const pick =
        sampleSpaceData.items[Math.floor(Math.random() * sampleSpaceData.items.length)];
      newBatch.push({
        label: pick,
        matched: sampleSpaceData.isMatch(pick),
      });
    }
    setTrials((prev) => [...newBatch, ...prev].slice(0, 500));
    setRollTick((t) => t + 1);
  };

  const totalTrials = trials.length;
  const empiricalMatches = trials.filter((t) => t.matched).length;
  const empiricalFreq = totalTrials > 0 ? empiricalMatches / totalTrials : 0;

  // --- LAB 2: Ball Extraction With / Without Replacement ---
  const [redBalls, setRedBalls] = useState(4);
  const [blueBalls, setBlueBalls] = useState(3);
  const [greenBalls, setGreenBalls] = useState(3);
  const [withReplacement, setWithReplacement] = useState(false);
  const [drawResult, setDrawResult] = useState<{ first: string; second: string } | null>(null);
  const [drawTick, setDrawTick] = useState(0);

  const totalBalls = redBalls + blueBalls + greenBalls;
  const drawTwoBalls = () => {
    const bag: string[] = [
      ...Array(redBalls).fill('Merah'),
      ...Array(blueBalls).fill('Biru'),
      ...Array(greenBalls).fill('Hijau'),
    ];
    if (bag.length < 2) return;
    const idx1 = Math.floor(Math.random() * bag.length);
    const first = bag[idx1];
    if (!withReplacement) {
      bag.splice(idx1, 1);
    }
    const idx2 = Math.floor(Math.random() * bag.length);
    const second = bag[idx2];
    setDrawResult({ first, second });
    setDrawTick((t) => t + 1);
  };

  const probBothRed = useMemo(() => {
    if (totalBalls < 2 || redBalls === 0) return 0;
    if (withReplacement) {
      return (redBalls / totalBalls) * (redBalls / totalBalls);
    }
    if (redBalls < 2) return 0;
    return (redBalls / totalBalls) * ((redBalls - 1) / (totalBalls - 1));
  }, [redBalls, totalBalls, withReplacement]);

  // --- LAB 3: Venn Diagram Interactive ---
  const [vennA, setVennA] = useState(8);
  const [vennB, setVennB] = useState(7);
  const [vennIntersection, setVennIntersection] = useState(3);
  const [mutuallyExclusive, setMutuallyExclusive] = useState(false);
  const vennTotal = 20;
  const effectiveIntersection = mutuallyExclusive
    ? 0
    : Math.min(vennIntersection, vennA, vennB);
  const vennUnion = Math.min(vennTotal, vennA + vennB - effectiveIntersection);

  return (
    <section className="space-y-6">
      {/* Header & Lab Mode Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-amber-700">
              04. Pendalaman Materi · Laboratorium Simulasi Peluang
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
              Eksperimen Interaktif Ruang Sampel &amp; Kejadian
            </h2>
          </div>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('latihan')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Uji Pemahaman di Latihan Soal</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </motion.button>
        </div>

        {/* Colorful Simulation Mode Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setLabMode('sample-space')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-white transition-shadow cursor-pointer ${
              labMode === 'sample-space'
                ? 'bg-amber-600 ring-2 ring-amber-300 ring-offset-2 shadow-md'
                : 'bg-amber-500/85 hover:bg-amber-600'
            }`}
          >
            <Dices className="w-4 h-4 shrink-0" />
            <span>Lab 1: Ruang Sampel &amp; Frekuensi</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setLabMode('urn')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-white transition-shadow cursor-pointer ${
              labMode === 'urn'
                ? 'bg-violet-600 ring-2 ring-violet-300 ring-offset-2 shadow-md'
                : 'bg-violet-500/85 hover:bg-violet-600'
            }`}
          >
            <CircleDot className="w-4 h-4 shrink-0" />
            <span>Lab 2: Kotak Bola (Bebas vs Bersyarat)</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => setLabMode('venn')}
            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-white transition-shadow cursor-pointer ${
              labMode === 'venn'
                ? 'bg-sky-600 ring-2 ring-sky-300 ring-offset-2 shadow-md'
                : 'bg-sky-500/85 hover:bg-sky-600'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span>Lab 3: Diagram Venn Kejadian Majemuk</span>
          </motion.button>
        </div>
      </div>

      {/* Shared Interactive 3D Stage */}
      <ProbabilityStage3D
        labMode={labMode}
        expType={expType}
        lastOutcome={trials[0]?.label ?? null}
        lastMatched={trials[0]?.matched ?? false}
        rollTick={rollTick}
        redBalls={redBalls}
        blueBalls={blueBalls}
        greenBalls={greenBalls}
        withReplacement={withReplacement}
        drawResult={drawResult}
        drawTick={drawTick}
        vennA={vennA}
        vennB={vennB}
        effectiveIntersection={effectiveIntersection}
        vennTotal={vennTotal}
        mutuallyExclusive={mutuallyExclusive}
      />

      {/* LAB 1 */}
      {labMode === 'sample-space' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage: Interactive Sample Space Matrix */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  Visualisasi Matriks Ruang Sampel S
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Titik sampel berwarna hijau adalah anggota kejadian target A.
                </p>
              </div>
              <div className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                n(A) = {matchedCountInS} · n(S) = {totalS}
              </div>
            </div>

            <div
              className={`grid gap-2 ${
                expType === '2-dice'
                  ? 'grid-cols-6'
                  : expType === '1-die'
                    ? 'grid-cols-6'
                    : 'grid-cols-4'
              }`}
            >
              {sampleSpaceData.items.map((item) => {
                const matched = sampleSpaceData.isMatch(item);
                const lastDrawn = trials[0]?.label === item;
                return (
                  <div
                    key={item}
                    className={`py-2.5 px-1.5 rounded-xl text-center font-mono text-xs sm:text-sm font-bold border transition-transform ${
                      matched
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    } ${lastDrawn ? 'ring-2 ring-amber-400 scale-105' : ''}`}
                  >
                    {item}
                  </div>
                );
              })}
            </div>

            {/* Comparison Bar: Theoretical vs Empirical */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-800">
                  Perbandingan Peluang Teoretis vs Frekuensi Relatif
                </span>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  Total Percobaan N = {totalTrials}
                </span>
              </div>

              <div className="space-y-2.5">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1 tabular-nums">
                    <span className="inline-flex items-center">
                      Peluang Teoretis P(A) = <Fraction num={matchedCountInS} den={totalS} />
                    </span>
                    <span className="font-mono font-bold">
                      {(theoreticalProb * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                      style={{ width: `${theoreticalProb * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1 tabular-nums">
                    <span className="inline-flex items-center">
                      Frekuensi Relatif = <Fraction num={empiricalMatches} den={totalTrials || 0} />
                    </span>
                    <span className="font-mono font-bold">
                      {(empiricalFreq * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all duration-300"
                      style={{ width: `${empiricalFreq * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Control Deck */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 block">
                1. Pilih Jenis Percobaan Acak
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: '2-coins', label: '2 Uang Logam' },
                  { id: '3-coins', label: '3 Uang Logam' },
                  { id: '1-die', label: '1 Dadu' },
                  { id: '2-dice', label: '2 Dadu' },
                ].map((opt) => (
                  <motion.button
                    key={opt.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleChangeExp(opt.id as ExperimentType)}
                    className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer ${
                      expType === opt.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    {opt.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-900 block">
                2. Pilih Kejadian Target (A)
              </label>
              <div className="flex flex-col gap-2">
                {sampleSpaceData.filters.map((f) => (
                  <motion.button
                    key={f.id}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setTargetFilter(f.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold cursor-pointer ${
                      targetFilter === f.id
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    {f.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200">
              <label className="text-sm font-bold text-slate-900 block">
                3. Jalankan Simulasi Percobaan
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.93 }}
                  onClick={() => runTrials(1)}
                  className="px-3 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
                >
                  Lempar 1×
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.93 }}
                  onClick={() => runTrials(10)}
                  className="px-3 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold cursor-pointer"
                >
                  Lempar 10×
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.93 }}
                  onClick={() => runTrials(100)}
                  className="px-3 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                >
                  Lempar 100×
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.93 }}
                  onClick={() => {
                    setTrials([]);
                    setRollTick(0);
                  }}
                  className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  <span>Reset</span>
                </motion.button>
              </div>
            </div>

            {trials.length > 0 && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <p className="text-xs font-bold text-slate-700">
                  8 Hasil Lemparan Terakhir:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {trials.slice(0, 8).map((t, i) => (
                    <span
                      key={i}
                      className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold ${
                        t.matched
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {t.label}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* LAB 2: Ball Extraction */}
      {labMode === 'urn' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-slate-950">
                Simulasi Kotak Bola Acak (Total: {totalBalls} Bola)
              </h3>
              <span className="text-xs font-semibold text-violet-700">
                {withReplacement ? 'Mode: Kejadian Saling Bebas' : 'Mode: Peluang Bersyarat'}
              </span>
            </div>

            {/* Summary Inventory Strip (mirrors 3D glass box above) */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-center">
                <p className="text-xs font-semibold text-rose-700">Bola Merah (M)</p>
                <p className="text-2xl font-extrabold font-mono text-rose-900 tabular-nums">
                  {redBalls}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-center">
                <p className="text-xs font-semibold text-sky-700">Bola Biru (B)</p>
                <p className="text-2xl font-extrabold font-mono text-sky-900 tabular-nums">
                  {blueBalls}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                <p className="text-xs font-semibold text-emerald-700">Bola Hijau (H)</p>
                <p className="text-2xl font-extrabold font-mono text-emerald-900 tabular-nums">
                  {greenBalls}
                </p>
              </div>
            </div>

            {/* Live Calculation Breakdown */}
            <div className="p-5 rounded-xl bg-violet-50 border border-violet-200 space-y-2">
              <p className="text-sm font-bold text-violet-950">
                Analisis Teoretis: Peluang Terambil 2 Bola Merah Berturut-Turut
              </p>
              <div className="font-mono text-sm text-violet-900 tabular-nums flex flex-wrap items-center gap-1">
                <span>P(M₁ ∩ M₂) =</span>
                {withReplacement ? (
                  <>
                    <Fraction num={redBalls} den={totalBalls} />
                    <span>×</span>
                    <Fraction num={redBalls} den={totalBalls} />
                    <span>=</span>
                    <strong>{(probBothRed * 100).toFixed(2)}%</strong>
                  </>
                ) : (
                  <>
                    <Fraction num={redBalls} den={totalBalls} />
                    <span>×</span>
                    <Fraction
                      num={Math.max(0, redBalls - 1)}
                      den={Math.max(1, totalBalls - 1)}
                    />
                    <span>=</span>
                    <strong>{(probBothRed * 100).toFixed(2)}%</strong>
                  </>
                )}
              </div>
              <p className="text-xs text-violet-800">
                {withReplacement
                  ? 'Karena bola pertama dikembalikan, penyebut ruang sampel tetap sama pada pengambilan kedua.'
                  : 'Karena tanpa pengembalian, jumlah total bola dan bola merah berkurang 1 setelah pengambilan pertama.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1 tabular-nums">
                  <span>Jumlah Bola Merah</span>
                  <span className="font-mono text-rose-600">{redBalls} bola</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={redBalls}
                  onChange={(e) => {
                    setRedBalls(Number(e.target.value));
                    setDrawResult(null);
                  }}
                  className="w-full accent-rose-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1 tabular-nums">
                  <span>Jumlah Bola Biru</span>
                  <span className="font-mono text-sky-600">{blueBalls} bola</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={blueBalls}
                  onChange={(e) => {
                    setBlueBalls(Number(e.target.value));
                    setDrawResult(null);
                  }}
                  className="w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1 tabular-nums">
                  <span>Jumlah Bola Hijau</span>
                  <span className="font-mono text-emerald-600">{greenBalls} bola</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={8}
                  value={greenBalls}
                  onChange={(e) => {
                    setGreenBalls(Number(e.target.value));
                    setDrawResult(null);
                  }}
                  className="w-full accent-emerald-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setWithReplacement(true);
                  setDrawResult(null);
                }}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                  withReplacement
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Dengan Pengembalian
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setWithReplacement(false);
                  setDrawResult(null);
                }}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                  !withReplacement
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Tanpa Pengembalian
              </motion.button>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={drawTwoBalls}
              className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-sm cursor-pointer"
            >
              Ambil 2 Bola Secara Acak
            </motion.button>

            {drawResult && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 space-y-1"
              >
                <p className="font-bold">Hasil Pengambilan:</p>
                <p>
                  Bola ke-1: <strong>{drawResult.first}</strong> · Bola ke-2:{' '}
                  <strong>{drawResult.second}</strong>
                </p>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* LAB 3: Venn Diagram Interactive */}
      {labMode === 'venn' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-slate-950">
                Diagram Venn Interaktif (n(S) = {vennTotal})
              </h3>
              <span className="font-mono text-sm font-bold text-sky-700 tabular-nums inline-flex items-center gap-1">
                <span>P(A ∪ B) =</span>
                <Fraction num={vennUnion} den={vennTotal} />
                <span>({((vennUnion / vennTotal) * 100).toFixed(0)}%)</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-center">
                <p className="text-xs font-semibold text-sky-700">Hanya A</p>
                <p className="text-xl font-extrabold font-mono text-sky-950 tabular-nums">
                  {Math.max(0, vennA - effectiveIntersection)}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-center">
                <p className="text-xs font-semibold text-amber-800">Irisan (A ∩ B)</p>
                <p className="text-xl font-extrabold font-mono text-amber-950 tabular-nums">
                  {effectiveIntersection}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-center">
                <p className="text-xs font-semibold text-rose-700">Hanya B</p>
                <p className="text-xl font-extrabold font-mono text-rose-950 tabular-nums">
                  {Math.max(0, vennB - effectiveIntersection)}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-center">
                <p className="text-xs font-semibold text-slate-600">Luar (A ∪ B)ᶜ</p>
                <p className="text-xl font-extrabold font-mono text-slate-900 tabular-nums">
                  {Math.max(0, vennTotal - vennUnion)}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 text-amber-300 font-mono text-xs sm:text-sm tabular-nums flex flex-wrap items-center gap-1">
              <span>P(A ∪ B) =</span>
              <Fraction num={vennA} den={vennTotal} />
              <span>+</span>
              <Fraction num={vennB} den={vennTotal} />
              <span>−</span>
              <Fraction num={effectiveIntersection} den={vennTotal} />
              <span>=</span>
              <Fraction num={vennUnion} den={vennTotal} />
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <div className="grid grid-cols-2 gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setMutuallyExclusive(false)}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                  !mutuallyExclusive
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Tidak Saling Lepas
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setMutuallyExclusive(true)}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                  mutuallyExclusive
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Saling Lepas (A ∩ B = ∅)
              </motion.button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1 tabular-nums">
                  <span>Banyak Anggota A — n(A)</span>
                  <span className="font-mono text-sky-700">{vennA}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={12}
                  value={vennA}
                  onChange={(e) => setVennA(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1 tabular-nums">
                  <span>Banyak Anggota B — n(B)</span>
                  <span className="font-mono text-rose-700">{vennB}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={12}
                  value={vennB}
                  onChange={(e) => setVennB(Number(e.target.value))}
                  className="w-full accent-rose-600"
                />
              </div>

              {!mutuallyExclusive && (
                <div>
                  <div className="flex justify-between text-sm font-semibold text-slate-800 mb-1 tabular-nums">
                    <span>Irisan — n(A ∩ B)</span>
                    <span className="font-mono text-violet-700">{effectiveIntersection}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={Math.min(vennA, vennB)}
                    value={effectiveIntersection}
                    onChange={(e) => setVennIntersection(Number(e.target.value))}
                    className="w-full accent-violet-600"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
