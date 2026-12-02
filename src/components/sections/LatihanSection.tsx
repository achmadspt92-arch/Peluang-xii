import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../../data/probabilityData';
import { MathText } from '../MathFraction';
import { SectionId } from '../../types/learning';

interface LatihanSectionProps {
  answers: Record<number, number>;
  onSelectAnswer: (questionId: number, optionIndex: number) => void;
  onResetQuiz: () => void;
  onNavigate: (id: SectionId) => void;
}

const OPTION_COLORS = [
  'bg-sky-600 hover:bg-sky-700 text-white',
  'bg-emerald-600 hover:bg-emerald-700 text-white',
  'bg-amber-600 hover:bg-amber-700 text-white',
  'bg-violet-600 hover:bg-violet-700 text-white',
];

export const LatihanSection: React.FC<LatihanSectionProps> = ({
  answers,
  onSelectAnswer,
  onResetQuiz,
  onNavigate,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [checkedQuestions, setCheckedQuestions] = useState<Record<number, boolean>>({});

  const currentQ = QUIZ_QUESTIONS[activeIndex];
  const selectedOpt = answers[currentQ.id];
  const isChecked = !!checkedQuestions[currentQ.id];

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const scorePercent = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);

  const handleCheck = () => {
    if (selectedOpt === undefined) return;
    setCheckedQuestions((prev) => ({ ...prev, [currentQ.id]: true }));
  };

  const handleCheckAll = () => {
    const all: Record<number, boolean> = {};
    QUIZ_QUESTIONS.forEach((q) => {
      if (answers[q.id] !== undefined) all[q.id] = true;
    });
    setCheckedQuestions(all);
  };

  const handleFullReset = () => {
    setCheckedQuestions({});
    setActiveIndex(0);
    onResetQuiz();
  };

  return (
    <section className="space-y-6">
      {/* Header & Score Summary */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-rose-700">
              05. Latihan Soal · Kuis Berbasis Kasus Nyata
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
              Uji Pemahaman Konsep Peluang
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-100 text-sm font-bold text-slate-900 tabular-nums">
              Terjawab: {answeredCount}/{QUIZ_QUESTIONS.length} · Skor Sementara: {scorePercent}
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleFullReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>Ulangi Kuis</span>
            </motion.button>
          </div>
        </div>

        {/* Question Number Selector Strip */}
        <div className="flex flex-wrap gap-2">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const isActive = idx === activeIndex;
            const userAns = answers[q.id];
            const checked = checkedQuestions[q.id];
            let btnStyle = 'bg-slate-100 hover:bg-slate-200 text-slate-800';
            if (checked) {
              btnStyle =
                userAns === q.correctIndex
                  ? 'bg-emerald-600 text-white'
                  : 'bg-rose-600 text-white';
            } else if (userAns !== undefined) {
              btnStyle = 'bg-indigo-600 text-white';
            }

            return (
              <motion.button
                key={q.id}
                type="button"
                whileTap={{ scale: 0.93 }}
                onClick={() => setActiveIndex(idx)}
                className={`w-10 h-10 rounded-xl font-mono text-sm font-bold cursor-pointer transition-shadow ${btnStyle} ${
                  isActive ? 'ring-2 ring-slate-900 ring-offset-2' : ''
                }`}
              >
                {q.id}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Active Question Card */}
      <motion.div
        key={currentQ.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-500">
            <span className="text-rose-700">Soal {currentQ.id} dari {QUIZ_QUESTIONS.length}</span>
            <span aria-hidden="true">·</span>
            <span>{currentQ.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{currentQ.context}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-950 leading-relaxed">
            {currentQ.question}
          </h3>
        </div>

        {/* Colorful Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentQ.options.map((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx];
            const isSelected = selectedOpt === idx;
            const isCorrectOpt = idx === currentQ.correctIndex;

            let colorClass = OPTION_COLORS[idx % OPTION_COLORS.length];
            if (isChecked) {
              if (isCorrectOpt) {
                colorClass = 'bg-emerald-600 text-white ring-2 ring-emerald-300 ring-offset-2';
              } else if (isSelected) {
                colorClass = 'bg-rose-600 text-white ring-2 ring-rose-300 ring-offset-2';
              } else {
                colorClass = 'bg-slate-200 text-slate-600';
              }
            } else if (isSelected) {
              colorClass = `${OPTION_COLORS[idx % OPTION_COLORS.length]} ring-2 ring-slate-900 ring-offset-2`;
            }

            return (
              <motion.button
                key={idx}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  if (!isChecked) onSelectAnswer(currentQ.id, idx);
                }}
                className={`p-4 rounded-xl text-left font-semibold text-sm sm:text-base flex items-center justify-between gap-3 shadow-sm cursor-pointer ${colorClass}`}
              >
                <span className="inline-flex items-center">
                  <span className="font-mono mr-2">{letter}.</span>
                  <MathText text={opt} />
                </span>
                {isChecked && isCorrectOpt && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                {isChecked && isSelected && !isCorrectOpt && <XCircle className="w-5 h-5 shrink-0" />}
              </motion.button>
            );
          })}
        </div>

        {/* Feedback Box */}
        {isChecked && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-5 rounded-xl border text-sm leading-loose ${
              selectedOpt === currentQ.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <p className="font-bold mb-1">
              {selectedOpt === currentQ.correctIndex ? (
                'Jawaban Benar!'
              ) : (
                <>
                  Kurang Tepat — Jawaban yang benar adalah{' '}
                  {['A', 'B', 'C', 'D'][currentQ.correctIndex]}.{' '}
                  <MathText text={currentQ.options[currentQ.correctIndex]} />
                </>
              )}
            </p>
            <p>
              <MathText text={currentQ.explanation} />
            </p>
          </motion.div>
        )}

        {/* Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
          <div className="flex flex-wrap items-center gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              disabled={selectedOpt === undefined || isChecked}
              onClick={handleCheck}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white text-sm font-semibold cursor-pointer disabled:cursor-not-allowed"
            >
              Periksa Jawaban
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleCheckAll}
              className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
            >
              Nilai Semua Terjawab
            </motion.button>
          </div>

          <div className="flex items-center gap-2">
            {activeIndex > 0 && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveIndex((i) => i - 1)}
                className="px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-sm font-semibold cursor-pointer"
              >
                Sebelumnya
              </motion.button>
            )}
            {activeIndex < QUIZ_QUESTIONS.length - 1 ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveIndex((i) => i + 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold cursor-pointer"
              >
                <span>Soal Berikutnya</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('hots')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold cursor-pointer"
              >
                <span>Lanjut ke Studi Kasus HOTS</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
