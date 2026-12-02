import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  ClipboardCheck,
  BrainCircuit,
  User,
  GraduationCap,
  AlertCircle,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { SchoolLogo } from '../SchoolLogo';
import { Fraction } from '../MathFraction';
import { SectionId } from '../../types/learning';

interface CoverSectionProps {
  studentName: string;
  studentClass: string;
  onChangeName: (name: string) => void;
  onChangeClass: (cls: string) => void;
  isIdentityComplete: boolean;
  lockWarningTick: number;
  onNavigate: (id: SectionId) => void;
}

const CLASS_PRESETS = ['XII A', 'XII B', 'XII C', 'XII IPA 1', 'XII IPS 1'];

export const CoverSection: React.FC<CoverSectionProps> = ({
  studentName,
  studentClass,
  onChangeName,
  onChangeClass,
  isIdentityComplete,
  lockWarningTick,
  onNavigate,
}) => {
  const [bgError, setBgError] = useState(false);
  const [artError, setArtError] = useState(false);
  const [showError, setShowError] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const classInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (lockWarningTick > 0 && !isIdentityComplete) {
      setShowError(true);
      if (!studentName.trim()) {
        nameInputRef.current?.focus();
      } else if (!studentClass.trim()) {
        classInputRef.current?.focus();
      }
    }
  }, [lockWarningTick, isIdentityComplete, studentName, studentClass]);

  const handleActionClick = (target: SectionId) => {
    if (!isIdentityComplete) {
      setShowError(true);
      if (!studentName.trim()) {
        nameInputRef.current?.focus();
      } else {
        classInputRef.current?.focus();
      }
      return;
    }
    setShowError(false);
    onNavigate(target);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleActionClick('pendahuluan');
  };

  return (
    <section className="relative rounded-3xl border border-white/20 shadow-2xl overflow-hidden bg-slate-950">
      {/* Sleek Modern Aurora & Glass Ribbon Full-Bleed Background */}
      {!bgError ? (
        <img
          src="/src/assets/images/cover_modern_bg_1796216399101.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-85"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-emerald-950"
        />
      )}

      {/* Measured Contrast Scrim over Aurora Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/88 via-slate-950/70 to-slate-950/45"
      />

      {/* Main Cover Hero Split */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Identity, Metadata & Registration Gate */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-7">
          <div className="space-y-5">
            {/* School Crest + Institution Title */}
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="shrink-0 p-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-white/60 shadow-lg">
                <SchoolLogo size="lg" />
              </div>
              <div className="space-y-1 text-white">
                <p className="text-xs sm:text-sm font-semibold text-amber-300 tracking-wide">
                  PEMERINTAH PROVINSI KALIMANTAN TENGAH
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                  SMAN 1 Balai Riam
                </h2>
                <p className="text-sm text-sky-100/90">
                  Kabupaten Sukamara · Media Pembelajaran Interaktif Digital
                </p>
              </div>
            </div>

            <hr className="border-white/15" />

            {/* Clean Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-emerald-300">
              <span>Jenjang: SMA</span>
              <span aria-hidden="true">·</span>
              <span>Kelas: XII (Dua Belas)</span>
              <span aria-hidden="true">·</span>
              <span>Mata Pelajaran: Matematika</span>
            </div>

            {/* Dominant Display Title */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white tracking-tight leading-[1.12] [text-wrap:balance]">
                Peluang: Ruang Sampel, Peluang Kejadian &amp; Pemodelan Kasus Nyata
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                Jelajahi konsep ketidakpastian secara visual melalui peta konsep, laboratorium
                simulasi acak, latihan soal kontekstual, hingga studi kasus tingkat tinggi (HOTS).
              </p>
            </div>

            {/* Structured Identity Grid (Frosted Glass Cards) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-xl bg-white/12 backdrop-blur-md border border-white/20 text-white">
                <p className="text-xs text-sky-200">Mata Pelajaran</p>
                <p className="text-sm font-bold mt-0.5">Matematika</p>
              </div>
              <div className="p-3 rounded-xl bg-white/12 backdrop-blur-md border border-white/20 text-white">
                <p className="text-xs text-emerald-200">Materi Pokok</p>
                <p className="text-sm font-bold mt-0.5">Peluang</p>
              </div>
              <div className="p-3 rounded-xl bg-white/12 backdrop-blur-md border border-white/20 text-white">
                <p className="text-xs text-amber-200">Kelas</p>
                <p className="text-sm font-bold mt-0.5">XII (Fase F+)</p>
              </div>
              <div className="p-3 rounded-xl bg-white/12 backdrop-blur-md border border-white/20 text-white">
                <p className="text-xs text-violet-200">Jenjang</p>
                <p className="text-sm font-bold mt-0.5">SMA</p>
              </div>
            </div>

            {/* Required User Name & Class Entry Gate (High-Contrast Frosted Glass Card) */}
            <form
              onSubmit={handleFormSubmit}
              className={`p-5 rounded-2xl border bg-white/95 backdrop-blur-md shadow-xl space-y-4 transition-colors ${
                showError && !isIdentityComplete
                  ? 'border-rose-400 ring-2 ring-rose-300'
                  : isIdentityComplete
                    ? 'border-emerald-300'
                    : 'border-white/70'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm sm:text-base font-bold text-slate-950">
                  Identitas Pengguna Sebelum Memulai
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                    isIdentityComplete ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {isIdentityComplete ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Aplikasi Siap Dijalankan</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5 shrink-0" />
                      <span>Wajib diisi untuk membuka materi</span>
                    </>
                  )}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="cover-student-name"
                    className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5"
                  >
                    <User className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span>Nama Pengguna (Peserta Didik)</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="cover-student-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => {
                      onChangeName(e.target.value);
                      if (showError) setShowError(false);
                    }}
                    placeholder="Contoh: Nadia Putri"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-medium text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 ${
                      showError && !studentName.trim()
                        ? 'border-rose-400 focus:ring-rose-500'
                        : 'border-slate-300 focus:ring-emerald-600'
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="cover-student-class"
                    className="flex items-center gap-1.5 text-xs font-bold text-slate-700 mb-1.5"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Kelas</span>
                  </label>
                  <input
                    ref={classInputRef}
                    id="cover-student-class"
                    type="text"
                    required
                    value={studentClass}
                    onChange={(e) => {
                      onChangeClass(e.target.value);
                      if (showError) setShowError(false);
                    }}
                    placeholder="Contoh: XII IPA 1"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-medium text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 ${
                      showError && !studentClass.trim()
                        ? 'border-rose-400 focus:ring-rose-500'
                        : 'border-slate-300 focus:ring-emerald-600'
                    }`}
                  />
                </div>
              </div>

              {/* Quick class selector buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-500 mr-1">Pilih cepat kelas:</span>
                {CLASS_PRESETS.map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => {
                      onChangeClass(cls);
                      if (showError) setShowError(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      studentClass === cls
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>

              {showError && !isIdentityComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm font-semibold flex items-center gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>
                    Silakan tuliskan Nama Pengguna dan Kelas terlebih dahulu sebelum menjalankan
                    aplikasi pembelajaran ini.
                  </span>
                </motion.div>
              )}
            </form>
          </div>

          {/* Primary Action & Quick Colorful Access Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 450, damping: 25 }}
              onClick={() => handleActionClick('pendahuluan')}
              className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-white font-bold text-sm sm:text-base shadow-lg whitespace-nowrap shrink-0 cursor-pointer ${
                isIdentityComplete
                  ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/30'
                  : 'bg-indigo-600/80 hover:bg-indigo-600'
              }`}
            >
              {!isIdentityComplete && <Lock className="w-4 h-4 shrink-0" />}
              <span>Mulai Pembelajaran</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 450, damping: 25 }}
              onClick={() => handleActionClick('materi')}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-md shadow-emerald-600/25 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Uraian Materi</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 450, damping: 25 }}
              onClick={() => handleActionClick('simulasi')}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm shadow-md shadow-amber-600/25 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FlaskConical className="w-4 h-4 shrink-0" />
              <span>Lab Simulasi</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 450, damping: 25 }}
              onClick={() => handleActionClick('latihan')}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm shadow-md shadow-rose-600/25 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" />
              <span>Latihan Soal</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 450, damping: 25 }}
              onClick={() => handleActionClick('hots')}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm shadow-md shadow-violet-600/25 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BrainCircuit className="w-4 h-4 shrink-0" />
              <span>Studi Kasus HOTS</span>
            </motion.button>
          </div>
        </div>

        {/* Right Editorial Artwork Panel Framed in Glass */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="relative rounded-2xl overflow-hidden border border-white/25 shadow-2xl bg-slate-900/60 backdrop-blur-md min-h-[320px] lg:h-full">
            {!artError ? (
              <img
                src="/src/assets/images/cover_probability_art_1796214445393.jpg"
                alt="Ilustrasi matematika teori peluang dengan dadu geometris dan pohon peluang"
                referrerPolicy="no-referrer"
                onError={() => setArtError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-indigo-950 via-slate-900 to-emerald-950 text-white">
                <p className="font-mono text-2xl font-bold text-amber-300 flex items-center">
                  <span>P(A) =</span>
                  <Fraction num="n(A)" den="n(S)" />
                </p>
                <p className="text-sm text-slate-300 mt-2">
                  Eksplorasi Ruang Sampel &amp; Peluang Kejadian
                </p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent flex flex-col justify-end p-6 text-white">
              <p className="text-xs font-mono text-amber-300 tracking-wide">
                0 ≤ P(A) ≤ 1 · P(A) + P(Aᶜ) = 1
              </p>
              <p className="text-base sm:text-lg font-semibold mt-1 leading-snug">
                Dari percobaan acak sederhana menuju pengambilan keputusan berbasis data.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Clear Bottom Footer Bar on Cover Page with Developer Name & Creation Year */}
      <div className="relative z-10 bg-slate-950/85 backdrop-blur-md text-slate-100 px-6 sm:px-10 py-4 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-sm">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-sky-200/80">Pengembang:</span>
          <span className="font-semibold text-white">
            ACHMAD MUJAHID, S.Pt, M.Pd (Guru Matematika SMAN 1 Balai Riam)
          </span>
        </div>
        <div className="flex items-center gap-3 tabular-nums">
          <span className="text-sky-200/80">Tahun Pembuatan:</span>
          <span className="font-bold text-amber-300">2026</span>
        </div>
      </div>
    </section>
  );
};
