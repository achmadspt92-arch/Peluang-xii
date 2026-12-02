import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { NavigationDeck } from './components/NavigationDeck';
import { PageBackdrop } from './components/PageBackdrop';
import { CoverSection } from './components/sections/CoverSection';
import { PendahuluanSection } from './components/sections/PendahuluanSection';
import { MateriSection } from './components/sections/MateriSection';
import { SimulasiSection } from './components/sections/SimulasiSection';
import { LatihanSection } from './components/sections/LatihanSection';
import { HotsSection } from './components/sections/HotsSection';
import { RefleksiSection } from './components/sections/RefleksiSection';
import { PenutupSection } from './components/sections/PenutupSection';
import { SECTIONS } from './data/probabilityData';
import { ReflectionData, SectionId } from './types/learning';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('sampul');
  const [visitedSections, setVisitedSections] = useState<Set<SectionId>>(
    () => new Set(['sampul'])
  );
  const [lockWarningTick, setLockWarningTick] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [hotsCompleted, setHotsCompleted] = useState<Record<string, boolean>>({});
  const [reflection, setReflection] = useState<ReflectionData>({
    studentName: '',
    studentClass: '',
    ratings: {
      ruangSampel: 4,
      peluangTunggal: 4,
      kejadianMajemuk: 3,
      masalahNyata: 4,
    },
    understoodMost: '',
    stillChallenging: '',
    realLifeConnection: '',
  });

  const isIdentityComplete =
    reflection.studentName.trim().length > 0 && reflection.studentClass.trim().length > 0;

  const handleSelectSection = (id: SectionId) => {
    if (id !== 'sampul' && !isIdentityComplete) {
      setActiveSection('sampul');
      setLockWarningTick((t) => t + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveSection(id);
    setVisitedSections((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextSection = () => {
    if (!isIdentityComplete) {
      setActiveSection('sampul');
      setLockWarningTick((t) => t + 1);
      return;
    }

    const idx = SECTIONS.findIndex((s) => s.id === activeSection);
    if (idx < SECTIONS.length - 1) {
      handleSelectSection(SECTIONS[idx + 1].id);
    } else {
      handleSelectSection('sampul');
    }
  };

  const handleSelectQuizAnswer = (questionId: number, optionIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleMarkHotsSolved = (caseId: string, isCorrect: boolean) => {
    if (isCorrect) {
      setHotsCompleted((prev) => ({ ...prev, [caseId]: true }));
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col text-slate-900">
        <PageBackdrop activeSection={activeSection} />
        <NavigationDeck
          activeSection={activeSection}
          visitedSections={visitedSections}
          isIdentityComplete={isIdentityComplete}
          onSelectSection={handleSelectSection}
          onNextSection={handleNextSection}
        />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeSection === 'sampul' && (
                <CoverSection
                  studentName={reflection.studentName}
                  studentClass={reflection.studentClass}
                  onChangeName={(name) =>
                    setReflection((prev) => ({ ...prev, studentName: name }))
                  }
                  onChangeClass={(cls) =>
                    setReflection((prev) => ({ ...prev, studentClass: cls }))
                  }
                  isIdentityComplete={isIdentityComplete}
                  lockWarningTick={lockWarningTick}
                  onNavigate={handleSelectSection}
                />
              )}
              {activeSection === 'pendahuluan' && (
                <PendahuluanSection onNavigate={handleSelectSection} />
              )}
              {activeSection === 'materi' && (
                <MateriSection onNavigate={handleSelectSection} />
              )}
              {activeSection === 'simulasi' && (
                <SimulasiSection onNavigate={handleSelectSection} />
              )}
              {activeSection === 'latihan' && (
                <LatihanSection
                  answers={quizAnswers}
                  onSelectAnswer={handleSelectQuizAnswer}
                  onResetQuiz={() => setQuizAnswers({})}
                  onNavigate={handleSelectSection}
                />
              )}
              {activeSection === 'hots' && (
                <HotsSection
                  hotsCompleted={hotsCompleted}
                  onMarkHotsSolved={handleMarkHotsSolved}
                  onNavigate={handleSelectSection}
                />
              )}
              {activeSection === 'refleksi' && (
                <RefleksiSection
                  reflection={reflection}
                  onUpdateReflection={setReflection}
                  visitedCount={visitedSections.size}
                  quizAnswers={quizAnswers}
                  hotsCompleted={hotsCompleted}
                  onNavigate={handleSelectSection}
                />
              )}
              {activeSection === 'penutup' && (
                <PenutupSection onNavigate={handleSelectSection} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="no-print border-t border-slate-200/80 bg-white/90 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Media Pembelajaran Matematika Kelas XII · SMAN 1 Balai Riam
              {isIdentityComplete
                ? ` · Peserta: ${reflection.studentName.trim()} (${reflection.studentClass.trim()})`
                : ''}
            </span>
            <span className="tabular-nums">
              Pengembang: ACHMAD MUJAHID, S.Pt, M.Pd · Tahun 2026
            </span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
