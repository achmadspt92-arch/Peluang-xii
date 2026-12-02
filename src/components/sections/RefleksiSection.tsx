import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Copy, Printer } from 'lucide-react';
import { ReflectionData, SectionId } from '../../types/learning';
import { QUIZ_QUESTIONS, HOTS_CASES } from '../../data/probabilityData';

interface RefleksiSectionProps {
  reflection: ReflectionData;
  onUpdateReflection: (updated: ReflectionData) => void;
  visitedCount: number;
  quizAnswers: Record<number, number>;
  hotsCompleted: Record<string, boolean>;
  onNavigate: (id: SectionId) => void;
}

const RATING_LABELS: Record<keyof ReflectionData['ratings'], string> = {
  ruangSampel: 'Menentukan Ruang Sampel & Titik Sampel (S)',
  peluangTunggal: 'Menghitung Peluang Kejadian, Komplemen & Frekuensi Harapan',
  kejadianMajemuk: 'Membedakan Saling Lepas, Saling Bebas & Peluang Bersyarat',
  masalahNyata: 'Memodelkan Kasus Nyata & Soal HOTS Peluang',
};

const RATING_COLORS = [
  'bg-rose-600 text-white',
  'bg-amber-600 text-white',
  'bg-sky-600 text-white',
  'bg-indigo-600 text-white',
  'bg-emerald-600 text-white',
];

export const RefleksiSection: React.FC<RefleksiSectionProps> = ({
  reflection,
  onUpdateReflection,
  visitedCount,
  quizAnswers,
  hotsCompleted,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const quizCorrect = QUIZ_QUESTIONS.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;
  const quizScore = Math.round((quizCorrect / QUIZ_QUESTIONS.length) * 100);
  const hotsSolvedCount = Object.values(hotsCompleted).filter(Boolean).length;

  const setRating = (key: keyof ReflectionData['ratings'], value: number) => {
    onUpdateReflection({
      ...reflection,
      ratings: { ...reflection.ratings, [key]: value },
    });
  };

  const handleCopySummary = async () => {
    const text = [
      '=== REFLEKSI PEMBELAJARAN MATEMATIKA KELAS XII (PELUANG) ===',
      `Sekolah: SMAN 1 Balai Riam`,
      `Nama Siswa: ${reflection.studentName || '-'}`,
      `Kelas: ${reflection.studentClass || 'XII'}`,
      `Progres Modul: ${visitedCount}/8 bagian | Skor Kuis: ${quizScore}/100 | HOTS Selesai: ${hotsSolvedCount}/${HOTS_CASES.length}`,
      '',
      'Skala Pemahaman (1-5):',
      `- Ruang Sampel: ${reflection.ratings.ruangSampel}/5`,
      `- Peluang Kejadian & Komplemen: ${reflection.ratings.peluangTunggal}/5`,
      `- Kejadian Majemuk: ${reflection.ratings.kejadianMajemuk}/5`,
      `- Masalah Nyata & HOTS: ${reflection.ratings.masalahNyata}/5`,
      '',
      `Hal yang paling dipahami: ${reflection.understoodMost || '-'}`,
      `Bagian yang masih menantang: ${reflection.stillChallenging || '-'}`,
      `Manfaat peluang dalam hidup sehari-hari: ${reflection.realLifeConnection || '-'}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="space-y-6">
      {/* Header & Automated Learning Summary */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-teal-700">
              07. Refleksi Proses Pembelajaran · Evaluasi Diri Siswa
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
              Refleksi Pengalaman Belajar Peluang
            </h2>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('penutup')}
            className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Menuju Halaman Penutup</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </motion.button>
        </div>

        {/* Quantitative Progress Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Bagian Modul Dijelajahi</p>
            <p className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums mt-1">
              {visitedCount} / 8
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Skor Latihan Soal</p>
            <p className="text-2xl font-extrabold text-emerald-700 font-mono tabular-nums mt-1">
              {quizScore} / 100
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs text-slate-500">Studi Kasus HOTS Terselesaikan</p>
            <p className="text-2xl font-extrabold text-violet-700 font-mono tabular-nums mt-1">
              {hotsSolvedCount} / {HOTS_CASES.length}
            </p>
          </div>
        </div>
      </div>

      {/* Student Reflection Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Confidence Ratings */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
          <h3 className="text-lg font-bold text-slate-950">
            1. Seberapa Paham Kamu pada Topik Berikut?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Pilih angka 1 (Belum Paham) hingga 5 (Sangat Menguasai).
          </p>

          <div className="space-y-4">
            {(Object.keys(RATING_LABELS) as Array<keyof ReflectionData['ratings']>).map(
              (key) => {
                const currentVal = reflection.ratings[key];
                return (
                  <div
                    key={key}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                  >
                    <p className="text-sm font-semibold text-slate-900">{RATING_LABELS[key]}</p>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((num) => {
                        const active = currentVal === num;
                        return (
                          <motion.button
                            key={num}
                            type="button"
                            whileTap={{ scale: 0.92 }}
                            onClick={() => setRating(key, num)}
                            className={`flex-1 py-2 rounded-xl font-mono text-sm font-bold cursor-pointer transition-shadow ${
                              active
                                ? `${RATING_COLORS[num - 1]} ring-2 ring-slate-900 ring-offset-1 shadow-sm`
                                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {num}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* Right: Open Reflection Journal */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-slate-950">
            2. Catatan Refleksi Proses Pembelajaran
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Peserta Didik
              </label>
              <input
                type="text"
                value={reflection.studentName}
                onChange={(e) =>
                  onUpdateReflection({ ...reflection, studentName: e.target.value })
                }
                placeholder="Contoh: Nadia Putri"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kelas
              </label>
              <input
                type="text"
                value={reflection.studentClass}
                onChange={(e) =>
                  onUpdateReflection({ ...reflection, studentClass: e.target.value })
                }
                placeholder="Contoh: XII IPA 1"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Konsep apa yang paling berkesan dan mudah kamu pahami hari ini?
            </label>
            <textarea
              rows={2}
              value={reflection.understoodMost}
              onChange={(e) =>
                onUpdateReflection({ ...reflection, understoodMost: e.target.value })
              }
              placeholder="Tuliskan konsep atau simulasi yang paling membantumu..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Bagian mana yang masih terasa menantang atau perlu dibahas ulang bersama guru?
            </label>
            <textarea
              rows={2}
              value={reflection.stillChallenging}
              onChange={(e) =>
                onUpdateReflection({ ...reflection, stillChallenging: e.target.value })
              }
              placeholder="Contoh: membedakan peluang bersyarat dengan kejadian saling bebas..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Sebutkan satu contoh penerapan peluang dalam kehidupan sehari-harimu!
            </label>
            <textarea
              rows={2}
              value={reflection.realLifeConnection}
              onChange={(e) =>
                onUpdateReflection({ ...reflection, realLifeConnection: e.target.value })
              }
              placeholder="Contoh: memperkirakan peluang hujan atau strategi memilih jurusan SNBT..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div className="no-print flex flex-wrap items-center gap-3 pt-2">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-sm cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
              <span>{copied ? 'Laporan Tersalin!' : 'Salin Laporan Refleksi'}</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>Cetak Ringkasan</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
