import React from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  Compass,
  FlaskConical,
  ClipboardCheck,
  BrainCircuit,
  MessageSquareHeart,
  Award,
  Home,
  Check,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { SECTIONS } from '../data/probabilityData';
import { SectionId } from '../types/learning';

interface NavigationDeckProps {
  activeSection: SectionId;
  visitedSections: Set<SectionId>;
  isIdentityComplete: boolean;
  onSelectSection: (id: SectionId) => void;
  onNextSection: () => void;
}

const SECTION_ICONS: Record<SectionId, React.ReactNode> = {
  sampul: <Home className="w-4 h-4 shrink-0" />,
  pendahuluan: <Compass className="w-4 h-4 shrink-0" />,
  materi: <BookOpen className="w-4 h-4 shrink-0" />,
  simulasi: <FlaskConical className="w-4 h-4 shrink-0" />,
  latihan: <ClipboardCheck className="w-4 h-4 shrink-0" />,
  hots: <BrainCircuit className="w-4 h-4 shrink-0" />,
  refleksi: <MessageSquareHeart className="w-4 h-4 shrink-0" />,
  penutup: <Award className="w-4 h-4 shrink-0" />,
};

export const NavigationDeck: React.FC<NavigationDeckProps> = ({
  activeSection,
  visitedSections,
  isIdentityComplete,
  onSelectSection,
  onNextSection,
}) => {
  const currentIndex = SECTIONS.findIndex((s) => s.id === activeSection);
  const isLast = currentIndex === SECTIONS.length - 1;

  return (
    <div className="no-print bg-white/92 backdrop-blur-md border-b border-slate-200/80">
      {/* Clean 3-Zone Top Bar */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectSection('sampul')}
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-indigo-700 transition-colors cursor-pointer"
        >
          Peluang XII
        </button>

        {/* Zone 2: Concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {(['pendahuluan', 'materi', 'simulasi', 'latihan', 'hots'] as SectionId[]).map(
            (navId) => {
              const labels: Record<string, string> = {
                pendahuluan: 'Pendahuluan',
                materi: 'Materi',
                simulasi: 'Simulasi',
                latihan: 'Latihan',
                hots: 'HOTS',
              };
              const underlineColors: Record<string, string> = {
                pendahuluan: 'decoration-sky-600',
                materi: 'decoration-emerald-600',
                simulasi: 'decoration-amber-600',
                latihan: 'decoration-rose-600',
                hots: 'decoration-violet-600',
              };
              const locked = !isIdentityComplete;
              return (
                <button
                  key={navId}
                  type="button"
                  onClick={() => onSelectSection(navId)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeSection === navId
                      ? `text-slate-950 underline underline-offset-4 decoration-2 ${underlineColors[navId]}`
                      : locked
                        ? 'text-slate-400 hover:text-slate-600'
                        : 'hover:text-slate-900'
                  }`}
                >
                  {locked && <Lock className="w-3 h-3 shrink-0" />}
                  <span>{labels[navId]}</span>
                </button>
              );
            }
          )}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            onClick={isLast ? () => onSelectSection('sampul') : onNextSection}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-sm whitespace-nowrap shrink-0 cursor-pointer ${
              isIdentityComplete
                ? 'bg-indigo-600 hover:bg-indigo-700'
                : 'bg-amber-600 hover:bg-amber-700'
            }`}
          >
            {!isIdentityComplete && <Lock className="w-3.5 h-3.5 shrink-0" />}
            <span>
              {!isIdentityComplete
                ? 'Isi Nama & Kelas'
                : isLast
                  ? 'Kembali ke Sampul'
                  : 'Menu Berikutnya'}
            </span>
            {isIdentityComplete && <ArrowRight className="w-4 h-4 shrink-0" />}
          </motion.button>
        </div>
      </header>

      {/* Colorful Blocked 8-Menu Interactive Module Switcher */}
      <div className="bg-slate-50/90 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5"
            role="tablist"
            aria-label="Navigasi Modul Pembelajaran Peluang"
          >
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              const isVisited = visitedSections.has(section.id);
              const isLocked = section.id !== 'sampul' && !isIdentityComplete;

              return (
                <motion.button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-disabled={isLocked}
                  onClick={() => onSelectSection(section.id)}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 26 }}
                  className={`relative group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-left font-semibold text-xs sm:text-[13px] shadow-sm transition-shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                    section.blockClass
                  } ${
                    isActive
                      ? `${section.activeRingClass} shadow-md`
                      : isLocked
                        ? 'opacity-65 hover:opacity-85'
                        : 'opacity-90 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {SECTION_ICONS[section.id]}
                    <span className="truncate whitespace-nowrap">
                      {section.number}. {section.shortLabel}
                    </span>
                  </div>
                  {isLocked ? (
                    <Lock className="w-3.5 h-3.5 shrink-0 opacity-90" aria-label="Terkunci hingga nama dan kelas diisi" />
                  ) : isVisited && !isActive ? (
                    <Check className="w-3.5 h-3.5 shrink-0 opacity-85" aria-label="Sudah dibuka" />
                  ) : null}
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuDot"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="w-1.5 h-1.5 rounded-full bg-white shrink-0"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
