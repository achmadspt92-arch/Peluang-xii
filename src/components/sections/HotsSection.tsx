import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, HelpCircle, Lightbulb, XCircle } from 'lucide-react';
import { HOTS_CASES } from '../../data/probabilityData';
import { MathText } from '../MathFraction';
import { SectionId } from '../../types/learning';

interface HotsSectionProps {
  hotsCompleted: Record<string, boolean>;
  onMarkHotsSolved: (caseId: string, isCorrect: boolean) => void;
  onNavigate: (id: SectionId) => void;
}

export const HotsSection: React.FC<HotsSectionProps> = ({
  hotsCompleted,
  onMarkHotsSolved,
  onNavigate,
}) => {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSteps, setRevealedSteps] = useState<Record<string, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [checkedCases, setCheckedCases] = useState<Record<string, boolean>>({});

  const currentCase = HOTS_CASES[activeCaseIdx];
  const selectedVal = selectedAnswers[currentCase.id];
  const isChecked = !!checkedCases[currentCase.id];
  const isCorrect = selectedVal === currentCase.correctValue;

  const toggleHint = (key: string) =>
    setRevealedHints((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleStep = (key: string) =>
    setRevealedSteps((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleVerifyCase = () => {
    if (!selectedVal) return;
    setCheckedCases((prev) => ({ ...prev, [currentCase.id]: true }));
    onMarkHotsSolved(currentCase.id, selectedVal === currentCase.correctValue);
  };

  return (
    <section className="space-y-6">
      {/* Header & Case Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-violet-700">
              06. Studi Kasus &amp; Soal HOTS · Penalaran Tingkat Tinggi
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
              Pemecahan Masalah Kontekstual Kompleks
            </h2>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('refleksi')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Lanjut ke Refleksi Belajar</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {HOTS_CASES.map((item, idx) => {
            const active = idx === activeCaseIdx;
            const solved = hotsCompleted[item.id];
            const colors = [
              'bg-violet-600 hover:bg-violet-700',
              'bg-indigo-600 hover:bg-indigo-700',
              'bg-sky-600 hover:bg-sky-700',
            ];
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCaseIdx(idx)}
                className={`p-3.5 rounded-xl text-left text-white font-semibold text-xs sm:text-sm flex items-center justify-between gap-2 cursor-pointer ${
                  colors[idx % colors.length]
                } ${active ? 'ring-2 ring-slate-900 ring-offset-2 shadow-md' : 'opacity-85'}`}
              >
                <span className="truncate">{item.title}</span>
                {solved && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Active HOTS Case Card */}
      <motion.div
        key={currentCase.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Left: Scenario & Answer Verification */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-slate-950">{currentCase.title}</h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              {currentCase.scenario}
            </p>
            <p className="text-base font-bold text-slate-900 leading-snug">
              {currentCase.question}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {currentCase.options.map((opt) => {
              const chosen = selectedVal === opt.value;
              const isTrueOption = opt.value === currentCase.correctValue;
              let btnClass = 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-200';
              if (isChecked) {
                if (isTrueOption) {
                  btnClass = 'bg-emerald-600 text-white border-emerald-700';
                } else if (chosen) {
                  btnClass = 'bg-rose-600 text-white border-rose-700';
                }
              } else if (chosen) {
                btnClass = 'bg-violet-600 text-white border-violet-700 shadow-sm';
              }

              return (
                <motion.button
                  key={opt.value}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    if (!isChecked) {
                      setSelectedAnswers((prev) => ({ ...prev, [currentCase.id]: opt.value }));
                    }
                  }}
                  className={`p-3.5 rounded-xl border font-mono text-sm font-bold text-left flex items-center justify-between gap-2 cursor-pointer ${btnClass}`}
                >
                  <span>
                    <MathText text={opt.label} />
                  </span>
                  {isChecked && isTrueOption && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {isChecked && chosen && !isTrueOption && <XCircle className="w-4 h-4 shrink-0" />}
                </motion.button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              disabled={!selectedVal || isChecked}
              onClick={handleVerifyCase}
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:bg-slate-300 text-white text-sm font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              Uji Kesimpulan Analisis
            </motion.button>
            {isChecked && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setCheckedCases((prev) => ({ ...prev, [currentCase.id]: false }))
                }
                className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-sm font-semibold cursor-pointer"
              >
                Coba Pilih Ulang
              </motion.button>
            )}
          </div>

          {isChecked && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl border text-sm leading-loose ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <p className="font-bold mb-1">
                {isCorrect ? (
                  'Analisis Tepat!'
                ) : (
                  <>
                    Perlu Ditinjau Kembali — Jawaban tepat:{' '}
                    <MathText text={currentCase.correctValue} />
                  </>
                )}
              </p>
              <p>
                <MathText text={currentCase.conclusion} />
              </p>
            </motion.div>
          )}
        </div>

        {/* Right: Guided 3-Stage HOTS Scaffolding */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-violet-700 text-sm font-semibold">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>Panduan Berpikir Bertahap (Scaffolding HOTS)</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Gunakan tahapan di bawah ini untuk memetakan strategi penyelesaian masalah sebelum
            menentukan hasil akhir.
          </p>

          <div className="space-y-3">
            {currentCase.steps.map((step, sIdx) => {
              const key = `${currentCase.id}-${sIdx}`;
              const showHint = !!revealedHints[key];
              const showAns = !!revealedSteps[key];

              return (
                <div
                  key={key}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-indigo-700">{step.label}</p>
                    <p className="text-sm font-semibold text-slate-900">{step.prompt}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => toggleHint(key)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{showHint ? 'Tutup Petunjuk' : 'Lihat Petunjuk'}</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => toggleStep(key)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      <span>{showAns ? 'Tutup Pembahasan' : 'Buka Analisis Tahap Ini'}</span>
                    </motion.button>
                  </div>

                  {showHint && (
                    <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-loose">
                      <strong>Petunjuk:</strong> <MathText text={step.hint} />
                    </div>
                  )}

                  {showAns && (
                    <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950 font-mono leading-loose">
                      <MathText text={step.answerReveal} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
