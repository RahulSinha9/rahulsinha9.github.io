import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

const LINES = [
  '[OK] Loading interface modules',
  '[OK] Initializing cloud architecture',
  '[OK] Loading DevOps environment',
  '[OK] Preparing observability dashboard',
  '[OK] Loading engineering projects',
  '[OK] Initializing interactive experience',
];

const DISCIPLINES = ['DEVOPS', 'CLOUD', 'SRE', 'PLATFORM'];
const SESSION_KEY = 'rahul_dev_intro_seen_v2';

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      // ignore storage errors
    }

    if (prefersReduced || seen) {
      setVisible(false);
      return;
    }

    setVisible(true);
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }

    const total = LINES.length + 1;
    let current = 0;
    const timer = setInterval(() => {
      current += 1;
      setStep(current);
      if (current >= total) {
        clearInterval(timer);
        setTimeout(() => setVisible(false), 260);
      }
    }, 190);

    return () => clearInterval(timer);
  }, []);

  const progress = Math.min((step / (LINES.length + 1)) * 100, 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          onClick={() => setVisible(false)}
          role="status"
          aria-live="polite"
          aria-label="Initializing Engineering OS"
          className="fixed inset-0 z-[100] bg-[#060A13] flex flex-col items-center justify-center px-6 cursor-pointer select-none"
        >
          <div className="pointer-events-none absolute w-[480px] h-[480px] rounded-full bg-cyan-500/12 blur-[120px]" />

          {/* Orbital Engineering Emblem */}
          <div className="relative w-24 h-24 mb-5 flex items-center justify-center">
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-cyan-400/45"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2 rounded-full p-[1.5px] bg-[conic-gradient(from_0deg,transparent_55%,#22d3ee_85%,#2dd4bf_100%)]"
            >
              <div className="w-full h-full rounded-full bg-[#060A13]" />
            </motion.div>
            <div className="relative z-10 flex items-center justify-center">
              <BrandLogo size={54} />
            </div>
          </div>

          {/* 4 Disciplines activating */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
            {DISCIPLINES.map((d, i) => {
              const active = step > i;
              return (
                <span
                  key={d}
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-widest border transition-all duration-300 ${
                    active
                      ? 'text-cyan-200 bg-cyan-500/15 border-cyan-400/50 shadow-[0_0_12px_-4px_rgba(34,211,238,0.7)]'
                      : 'text-slate-600 bg-transparent border-slate-800'
                  }`}
                >
                  {d}
                </span>
              );
            })}
          </div>

          {/* Compact Terminal Loader */}
          <div className="w-full max-w-sm rounded-xl bg-[#0A111F]/95 border border-slate-800/90 p-4 font-mono text-[11px] leading-relaxed mb-4">
            <p className="text-cyan-300 mb-2">INITIALIZING ENGINEERING OS...</p>
            <div className="space-y-1 min-h-[108px]">
              {LINES.slice(0, Math.min(step, LINES.length)).map((line) => (
                <motion.p
                  key={line}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-slate-300"
                >
                  <span className="text-emerald-400 font-semibold">[OK]</span>{' '}
                  {line.replace('[OK] ', '')}
                </motion.p>
              ))}
              {step >= LINES.length + 1 && (
                <p className="text-emerald-400 font-semibold pt-1">SYSTEM READY.</p>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-sm h-1 rounded-full bg-slate-800 overflow-hidden mb-3">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-300"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>

          <span className="text-[10px] font-mono text-slate-500">
            Click anywhere to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
