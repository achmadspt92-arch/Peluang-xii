import React from 'react';
import { motion } from 'motion/react';
import { BookMarked, Home, Mail, School, UserCheck } from 'lucide-react';
import { REFERENCES_LIST } from '../../data/probabilityData';
import { SchoolLogo } from '../SchoolLogo';
import { SectionId } from '../../types/learning';

interface PenutupSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const PenutupSection: React.FC<PenutupSectionProps> = ({ onNavigate }) => {
  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* References Card */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-700">
                08. Penutup · Daftar Pustaka &amp; Identitas Pengembang
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
                Referensi Pembelajaran
              </h2>
            </div>

            <div className="space-y-3 pt-1">
              {REFERENCES_LIST.map((ref, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3"
                >
                  <BookMarked className="w-4 h-4 text-indigo-600 mt-1 shrink-0" />
                  <div className="text-sm text-slate-700 leading-relaxed">
                    <span className="font-semibold text-slate-900">{ref.author}</span> ({ref.year}).{' '}
                    <em>{ref.title}</em>. {ref.publisher}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-indigo-50 border border-indigo-200 text-sm text-indigo-950 leading-relaxed">
            <p className="font-bold mb-1">Pesan Penutup Guru:</p>
            <p>
              Matematika bukan sekadar menghafal rumus, melainkan melatih ketajaman nalar untuk
              membaca pola dan mengambil keputusan bijak di tengah ketidakpastian. Teruslah berlatih
              dan berdiskusi!
            </p>
          </div>
        </div>

        {/* Developer Identity Card */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-2 rounded-2xl bg-white border border-slate-200 shrink-0">
                <SchoolLogo size="md" />
              </div>
              <div>
                <p className="text-xs font-semibold text-amber-300 tracking-wide">
                  IDENTITAS PENGEMBANG
                </p>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  SMAN 1 Balai Riam
                </h3>
                <p className="text-xs text-slate-400">
                  Kabupaten Sukamara, Kalimantan Tengah
                </p>
              </div>
            </div>

            <hr className="border-slate-800" />

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <UserCheck className="w-4 h-4 text-amber-300 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Nama Pengembang</p>
                  <p className="font-bold text-white text-base">ACHMAD MUJAHID, S.Pt, M.Pd</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <School className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Jabatan &amp; Mata Pelajaran</p>
                  <p className="font-semibold text-slate-100">
                    Guru Matematika Kelas XII · SMAN 1 Balai Riam
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Kontak Resmi</p>
                  <p className="font-mono text-xs sm:text-sm text-slate-200">
                    achmadspt92@guru.sma.belajar.id
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-400 tabular-nums">
              Tahun Pembuatan: <strong className="text-amber-300">2026</strong>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('sampul')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
            >
              <Home className="w-4 h-4 shrink-0" />
              <span>Kembali ke Halaman Sampul</span>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
