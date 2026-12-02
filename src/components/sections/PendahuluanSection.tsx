import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { LEARNING_OBJECTIVES } from '../../data/probabilityData';
import { SectionId } from '../../types/learning';

interface PendahuluanSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const PendahuluanSection: React.FC<PendahuluanSectionProps> = ({ onNavigate }) => {
  const [selectedGuess, setSelectedGuess] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const guesses = [
    {
      id: 'a',
      label: 'A. 30% + 40% = 70%',
      isCorrect: false,
      feedback:
        'Hati-hati! Menjumlahkan langsung dua peluang berlaku untuk kejadian saling lepas pada satu percobaan, bukan gabungan peluang hujan di dua hari berbeda.',
    },
    {
      id: 'b',
      label: 'B. 30% × 40% = 12%',
      isCorrect: false,
      feedback:
        '12% adalah peluang hujan turun pada KEDUA hari sekaligus (Sabtu dan Minggu). Yang ditanyakan adalah minimal satu hari hujan.',
    },
    {
      id: 'c',
      label: 'C. 1 − (70% × 60%) = 58%',
      isCorrect: true,
      feedback:
        'Tepat sekali! Dengan konsep komplemen, kita hitung peluang kedua hari cerah (0,7 × 0,6 = 0,42), lalu 1 − 0,42 = 0,58 atau 58%.',
    },
  ];

  const chosenObj = guesses.find((g) => g.id === selectedGuess);

  return (
    <section className="space-y-8">
      {/* Section Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-sky-700">
            02. Pendahuluan · Tujuan Pembelajaran &amp; Apersepsi
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 [text-wrap:balance]">
            Mengapa Kita Mempelajari Peluang di Kelas XII?
          </h2>
          <p className="text-slate-600 max-w-3xl leading-relaxed">
            Hampir setiap keputusan penting di dunia nyata—mulai dari prakiraan cuaca, strategi
            seleksi masuk perguruan tinggi, hingga manajemen risiko—melibatkan ketidakpastian yang
            dapat diukur secara matematis melalui teori peluang.
          </p>
        </div>

        {/* Tujuan Pembelajaran Grid */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Tujuan Pembelajaran</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LEARNING_OBJECTIVES.map((item) => (
              <div
                key={item.code}
                className="p-5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-sky-700">{item.code}</span>
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                </div>
                <h4 className="text-base font-bold text-slate-900">{item.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Apersepsi Kontekstual */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-slate-100 min-h-[260px]">
            {!imgError ? (
              <img
                src="/src/assets/images/apersepsi_weather_sports_1796214446667.jpg"
                alt="Suasana halaman sekolah SMA saat persiapan lomba olahraga dan papan prakiraan cuaca"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8 bg-sky-50 text-sky-900 font-semibold">
                Ilustrasi Apersepsi: Prakiraan Cuaca &amp; Lomba Sekolah
              </div>
            )}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sky-700 text-sm font-semibold">
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>Apersepsi: Dilema Panitia Turnamen Sekolah</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-950 [text-wrap:balance]">
                Jika Sabtu Berpeluang Hujan 30% dan Minggu 40%, Apakah Acara Tetap Aman?
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Bayangkan kamu menjadi ketua panitia class meeting di lapangan SMAN 1 Balai Riam.
                Prakiraan cuaca menunjukkan peluang hujan hari Sabtu adalah{' '}
                <span className="font-mono font-semibold text-slate-900">30%</span> dan hari
                Minggu <span className="font-mono font-semibold text-slate-900">40%</span>. Sebelum
                mempelajari rumusnya lebih dalam, menurut intuisimu berapakah peluang turnamen
                terganggu hujan pada <strong>minimal satu hari</strong>?
              </p>

              {/* Interactive Mini-Poll */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {guesses.map((guess) => {
                  const active = selectedGuess === guess.id;
                  return (
                    <motion.button
                      key={guess.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setSelectedGuess(guess.id)}
                      className={`p-3 rounded-xl text-left text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? guess.isCorrect
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-amber-600 text-white shadow-sm'
                          : 'bg-sky-600 hover:bg-sky-700 text-white'
                      }`}
                    >
                      {guess.label}
                    </motion.button>
                  );
                })}
              </div>

              {chosenObj && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl border text-sm leading-relaxed ${
                    chosenObj.isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <p className="font-bold mb-1">
                    {chosenObj.isCorrect ? 'Benar — Intuisi Matematismu Tajam!' : 'Belum Tepat — Mari Cek Logikanya:'}
                  </p>
                  <p>{chosenObj.feedback}</p>
                </motion.div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200">
              <p className="text-xs sm:text-sm text-slate-500">
                Siap membedah rumus ruang sampel dan peluang secara utuh?
              </p>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('materi')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Lanjut ke Uraian Materi</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
