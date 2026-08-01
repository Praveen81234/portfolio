import { GithubIcon, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm flex items-center gap-1">
          Built with <Heart size={14} className="text-neon-pink fill-neon-pink" /> by{' '}
          <span className="gradient-text font-semibold">Praveen Humnabade</span>
        </p>
        <div className="flex items-center gap-4">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-neon-blue transition-colors" aria-label="GitHub">
            <GithubIcon size={18} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-neon-blue transition-colors" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="text-slate-500 hover:text-neon-blue transition-colors" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
        <p className="text-slate-600 text-xs">© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
