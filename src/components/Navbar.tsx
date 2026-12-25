import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Github, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { MagneticButton } from './motion/MotionPrimitives';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080D18]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.65)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px]">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            aria-label={`${PROFILE.name} Home`}
          >
            <BrandLogo size={38} />
            <span className="font-display font-bold text-lg tracking-tight text-[#F5F7FA]">
              Rahul<span className="text-cyan-400">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-cyan-300'
                      : 'text-[#91A0B8] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-lg bg-cyan-500/10 border border-cyan-500/25"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg text-[#91A0B8] hover:text-cyan-300 hover:bg-slate-800/70 border border-transparent hover:border-slate-700/80 transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
            <MagneticButton>
              <a
                href={PROFILE.resumePath}
                download="RahulDevOps.pdf"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-[#080D18] bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-300 hover:brightness-110 transition-all shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)]"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-lg text-[#F5F7FA] hover:bg-slate-800/70 border border-slate-700/60 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-[#0D1524]/95 backdrop-blur-xl border-b border-slate-800"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === link.href
                      ? 'bg-cyan-500/12 text-cyan-300 border border-cyan-500/25'
                      : 'text-[#91A0B8] hover:text-[#F5F7FA] hover:bg-slate-800/60'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-3 border-t border-slate-800 flex items-center gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#F5F7FA] bg-slate-800/80 border border-slate-700 hover:border-cyan-500/40 transition-colors flex-1"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href={PROFILE.resumePath}
                  download="RahulDevOps.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#080D18] bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-300 flex-1"
                >
                  <Download className="w-4 h-4" />
                  Resume
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
