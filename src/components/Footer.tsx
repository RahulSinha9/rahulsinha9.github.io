import { ArrowUp, BookText, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#060A13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800/70">
          {/* Branding */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3 group">
              <BrandLogo size={38} />
              <span className="font-display font-bold text-lg text-[#F5F7FA]">
                Rahul<span className="text-cyan-400">.dev</span>
              </span>
            </a>
            <p className="text-xs text-[#91A0B8] mt-2 max-w-xs">
              {PROFILE.title}
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#91A0B8] hover:text-cyan-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social + Back to top */}
          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg bg-[#0D1524] border border-slate-800 text-[#91A0B8] hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg bg-[#0D1524] border border-slate-800 text-[#91A0B8] hover:text-blue-300 hover:border-blue-500/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.hashnodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hashnode"
              className="p-2 rounded-lg bg-[#0D1524] border border-slate-800 text-[#91A0B8] hover:text-teal-300 hover:border-teal-500/40 transition-colors"
            >
              <BookText className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="p-2 rounded-lg bg-[#0D1524] border border-slate-800 text-[#91A0B8] hover:text-teal-300 hover:border-teal-500/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-2 p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p>Designed &amp; Built by Rahul Kumar.</p>
        </div>
      </div>
    </footer>
  );
}
