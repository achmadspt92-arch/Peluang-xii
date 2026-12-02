import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, ArrowRight, ChevronDown, ChevronUp, Eye, Layers } from 'lucide-react';
import { CONCEPT_NODES, MATERIAL_EXAMPLES } from '../../data/probabilityData';
import { MathText } from '../MathFraction';
import { SectionId } from '../../types/learning';

interface MateriSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const MateriSection: React.FC<MateriSectionProps> = ({ onNavigate }) => {
  const [selectedConceptId, setSelectedConceptId] = useState<string>(CONCEPT_NODES[0].id);
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>({});

  const activeConcept =
    CONCEPT_NODES.find((c) => c.id === selectedConceptId) || CONCEPT_NODES[0];

  const handleRevealNextStep = (exampleId: string, maxSteps: number) => {
    setRevealedSteps((prev) => {
      const current = prev[exampleId] ?? 0;
      const next = current >= maxSteps ? 0 : current + 1;
      return { ...prev, [exampleId]: next };
    });
  };

  const handleToggleAllSteps = (exampleId: string, maxSteps: number) => {
    setRevealedSteps((prev) => {
      const current = prev[exampleId] ?? 0;
      return { ...prev, [exampleId]: current >= maxSteps ? 0 : maxSteps };
    });
  };

  return (
    <section className="space-y-8">
      {/* Header & Interactive Concept Map */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-emerald-700">
            03. Uraian Materi · Peta Konsep, Ringkasan &amp; Contoh Soal
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 [text-wrap:balance]">
            Alur Peta Konsep Peluang Kelas XII
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
            Klik setiap blok pada alur peta konsep di bawah ini untuk memfokuskan ringkasan rumus,
            aturan penting, dan contoh aplikasinya.
          </p>
        </div>

        {/* Visual Flowchart Concept Map */}
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
          {/* Row 1: Root Percobaan -> Ruang Sampel -> Peluang Tunggal */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-center gap-3">
            <div className="px-4 py-3 rounded-xl bg-slate-800 text-white text-center font-semibold text-sm shrink-0">
              Percobaan Acak
            </div>
            <div className="flex justify-center text-slate-400 shrink-0">
              <ArrowRight className="w-5 h-5 hidden lg:block" />
              <ArrowDown className="w-5 h-5 lg:hidden" />
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedConceptId('ruang-sampel')}
              className={`px-4 py-3 rounded-xl font-semibold text-sm text-white bg-sky-600 hover:bg-sky-700 shadow-sm cursor-pointer transition-shadow ${
                selectedConceptId === 'ruang-sampel' ? 'ring-2 ring-sky-300 ring-offset-2' : 'opacity-90'
              }`}
            >
              1. Ruang Sampel (S)
            </motion.button>
            <div className="flex justify-center text-slate-400 shrink-0">
              <ArrowRight className="w-5 h-5 hidden lg:block" />
              <ArrowDown className="w-5 h-5 lg:hidden" />
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedConceptId('peluang-kejadian')}
              className={`px-4 py-3 rounded-xl font-semibold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm cursor-pointer transition-shadow ${
                selectedConceptId === 'peluang-kejadian'
                  ? 'ring-2 ring-emerald-300 ring-offset-2'
                  : 'opacity-90'
              }`}
            >
              2. Peluang Kejadian P(A)
            </motion.button>
          </div>

          {/* Branch Connector */}
          <div className="flex justify-center text-slate-400">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* Row 2: 3 Branches */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedConceptId('komplemen-fh')}
              className={`px-4 py-3.5 rounded-xl font-semibold text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-sm cursor-pointer transition-shadow ${
                selectedConceptId === 'komplemen-fh' ? 'ring-2 ring-amber-300 ring-offset-2' : 'opacity-90'
              }`}
            >
              3. Komplemen &amp; Frekuensi Harapan
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedConceptId('kejadian-gabungan')}
              className={`px-4 py-3.5 rounded-xl font-semibold text-sm text-white bg-rose-600 hover:bg-rose-700 shadow-sm cursor-pointer transition-shadow ${
                selectedConceptId === 'kejadian-gabungan'
                  ? 'ring-2 ring-rose-300 ring-offset-2'
                  : 'opacity-90'
              }`}
            >
              4. Saling Lepas &amp; Tidak Saling Lepas
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedConceptId('bebas-bersyarat')}
              className={`px-4 py-3.5 rounded-xl font-semibold text-sm text-white bg-violet-600 hover:bg-violet-700 shadow-sm cursor-pointer transition-shadow ${
                selectedConceptId === 'bebas-bersyarat'
                  ? 'ring-2 ring-violet-300 ring-offset-2'
                  : 'opacity-90'
              }`}
            >
              5. Saling Bebas &amp; Peluang Bersyarat
            </motion.button>
          </div>
        </div>

        {/* Active Concept Summary Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeConcept.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-lg text-xs font-bold ${activeConcept.colorClass}`}>
                  Ringkasan Konsep
                </span>
                <h3 className="text-xl font-bold text-slate-950">{activeConcept.title}</h3>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 text-amber-300 font-mono text-sm sm:text-base overflow-x-auto leading-loose">
              <MathText text={activeConcept.formula} />
            </div>

            <p className="text-slate-700 leading-relaxed">{activeConcept.summary}</p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
              <div className="lg:col-span-7 space-y-2.5">
                <p className="text-sm font-bold text-slate-900">Poin Penting:</p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {activeConcept.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-bold text-emerald-700 mt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>
                        <MathText text={detail} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col justify-center space-y-1.5">
                <p className="text-xs font-bold text-emerald-800">Contoh Cepat</p>
                <p className="text-sm text-emerald-950 leading-relaxed font-medium">
                  <MathText text={activeConcept.exampleMini} />
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Contoh Soal Interaktif */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-700 text-sm font-semibold">
              <Layers className="w-4 h-4 shrink-0" />
              <span>Contoh Soal &amp; Pembahasan Bertahap</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950">
              Pelajari Alur Penyelesaian Masalah
            </h3>
          </div>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('simulasi')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Uji di Lab Simulasi</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MATERIAL_EXAMPLES.map((ex) => {
            const shownCount = revealedSteps[ex.id] ?? 0;
            const allShown = shownCount >= ex.steps.length;

            return (
              <div
                key={ex.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <h4 className="text-base sm:text-lg font-bold text-slate-950">{ex.title}</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">{ex.problem}</p>

                  {shownCount > 0 && (
                    <div className="space-y-2 pt-2 border-t border-slate-200">
                      {ex.steps.slice(0, shownCount).map((step, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-3 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-800 leading-loose"
                        >
                          <MathText text={step} />
                        </motion.div>
                      ))}
                      {allShown && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-3 rounded-xl bg-emerald-600 text-white font-mono text-sm font-bold"
                        >
                          Kesimpulan: <MathText text={ex.answer} />
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleRevealNextStep(ex.id, ex.steps.length)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {allShown
                        ? 'Sembunyikan Pembahasan'
                        : `Tampilkan Langkah ${shownCount + 1}/${ex.steps.length}`}
                    </span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleToggleAllSteps(ex.id, ex.steps.length)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    {allShown ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                        <span>Tutup Semua</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                        <span>Lihat Pembahasan Penuh</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
