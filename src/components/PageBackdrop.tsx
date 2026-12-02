import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionId } from '../types/learning';

interface PageBackdropProps {
  activeSection: SectionId;
}

const BACKDROP_THEMES: Record<
  SectionId,
  {
    gradient: string;
    orbOne: string;
    orbTwo: string;
    orbThree: string;
    strokeColor: string;
    patternType: 'grid' | 'dots' | 'waves' | 'rings';
  }
> = {
  sampul: {
    gradient: 'from-slate-950 via-indigo-950 to-emerald-950',
    orbOne: 'bg-sky-500/25',
    orbTwo: 'bg-emerald-500/25',
    orbThree: 'bg-amber-400/20',
    strokeColor: '#38BDF8',
    patternType: 'waves',
  },
  pendahuluan: {
    gradient: 'from-sky-100 via-cyan-50 to-indigo-100',
    orbOne: 'bg-sky-300/45',
    orbTwo: 'bg-cyan-300/40',
    orbThree: 'bg-indigo-300/35',
    strokeColor: '#0284C7',
    patternType: 'waves',
  },
  materi: {
    gradient: 'from-emerald-100 via-teal-50 to-sky-100/80',
    orbOne: 'bg-emerald-300/45',
    orbTwo: 'bg-teal-300/40',
    orbThree: 'bg-amber-200/40',
    strokeColor: '#059669',
    patternType: 'dots',
  },
  simulasi: {
    gradient: 'from-amber-100 via-orange-50 to-rose-100/70',
    orbOne: 'bg-amber-300/50',
    orbTwo: 'bg-orange-300/40',
    orbThree: 'bg-sky-200/35',
    strokeColor: '#D97706',
    patternType: 'grid',
  },
  latihan: {
    gradient: 'from-rose-100 via-pink-50 to-amber-100/70',
    orbOne: 'bg-rose-300/45',
    orbTwo: 'bg-fuchsia-300/35',
    orbThree: 'bg-amber-300/35',
    strokeColor: '#E11D48',
    patternType: 'rings',
  },
  hots: {
    gradient: 'from-violet-100 via-indigo-100/75 to-fuchsia-100/70',
    orbOne: 'bg-violet-300/50',
    orbTwo: 'bg-indigo-300/45',
    orbThree: 'bg-pink-300/30',
    strokeColor: '#7C3AED',
    patternType: 'grid',
  },
  refleksi: {
    gradient: 'from-teal-100 via-emerald-50 to-sky-100',
    orbOne: 'bg-teal-300/45',
    orbTwo: 'bg-emerald-300/40',
    orbThree: 'bg-sky-300/40',
    strokeColor: '#0D9488',
    patternType: 'rings',
  },
  penutup: {
    gradient: 'from-slate-900 via-indigo-950 to-emerald-950',
    orbOne: 'bg-indigo-500/25',
    orbTwo: 'bg-emerald-500/20',
    orbThree: 'bg-amber-400/20',
    strokeColor: '#FACC15',
    patternType: 'waves',
  },
};

export const PageBackdrop: React.FC<PageBackdropProps> = ({ activeSection }) => {
  const theme = BACKDROP_THEMES[activeSection];

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className={`absolute inset-0 bg-gradient-to-br ${theme.gradient}`}
        >
          {/* Ambient Blurred Color Orbs */}
          <div
            className={`absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full blur-3xl ${theme.orbOne}`}
          />
          <div
            className={`absolute top-1/3 -right-24 w-[30rem] h-[30rem] rounded-full blur-3xl ${theme.orbTwo}`}
          />
          <div
            className={`absolute -bottom-28 left-1/3 w-[26rem] h-[26rem] rounded-full blur-3xl ${theme.orbThree}`}
          />

          {/* Subtle Geometric / Organic Pattern Overlay */}
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.22]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {theme.patternType === 'grid' && (
                <pattern id="bgGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke={theme.strokeColor}
                    strokeWidth="0.7"
                    strokeOpacity="0.3"
                  />
                </pattern>
              )}
              {theme.patternType === 'dots' && (
                <pattern id="bgDots" width="28" height="28" patternUnits="userSpaceOnUse">
                  <circle cx="4" cy="4" r="1.4" fill={theme.strokeColor} fillOpacity="0.35" />
                </pattern>
              )}
            </defs>

            {theme.patternType === 'grid' && (
              <rect width="100%" height="100%" fill="url(#bgGrid)" />
            )}
            {theme.patternType === 'dots' && (
              <rect width="100%" height="100%" fill="url(#bgDots)" />
            )}
            {theme.patternType === 'waves' && (
              <>
                <path
                  d="M0 160 Q 360 80 720 160 T 1440 160"
                  fill="none"
                  stroke={theme.strokeColor}
                  strokeWidth="1.5"
                  strokeOpacity="0.28"
                />
                <path
                  d="M0 420 Q 360 320 720 420 T 1440 420"
                  fill="none"
                  stroke={theme.strokeColor}
                  strokeWidth="1.5"
                  strokeOpacity="0.22"
                />
                <path
                  d="M0 680 Q 360 580 720 680 T 1440 680"
                  fill="none"
                  stroke={theme.strokeColor}
                  strokeWidth="1.5"
                  strokeOpacity="0.18"
                />
              </>
            )}
            {theme.patternType === 'rings' && (
              <>
                <circle
                  cx="12%"
                  cy="28%"
                  r="180"
                  fill="none"
                  stroke={theme.strokeColor}
                  strokeWidth="1.4"
                  strokeOpacity="0.24"
                  strokeDasharray="8 6"
                />
                <circle
                  cx="88%"
                  cy="72%"
                  r="220"
                  fill="none"
                  stroke={theme.strokeColor}
                  strokeWidth="1.4"
                  strokeOpacity="0.22"
                />
                <circle
                  cx="88%"
                  cy="72%"
                  r="140"
                  fill="none"
                  stroke={theme.strokeColor}
                  strokeWidth="1.2"
                  strokeOpacity="0.18"
                  strokeDasharray="5 5"
                />
              </>
            )}
          </svg>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
