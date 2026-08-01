'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2 } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Coding', href: '#coding' },
  { label: 'Contact', href: '#contact' },
];

const RESUME_URL = 'https://drive.google.com/uc?export=download&id=1CEixg-iZxP55ucass9GNftBz-7v8y_rA';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
          scrolled ? 'glass-strong shadow-lg shadow-black/20' : 'glass'
        } rounded-2xl px-4 py-2.5 w-[95%] max-w-6xl`}
      >
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', width: '100%' }}>

          {/* Logo */}
          <button onClick={() => scrollTo('#hero')} style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, marginRight: '8px' }}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
              <Code2 size={16} className="text-white" />
            </div>
            <span className="font-black text-sm gradient-text">PH</span>
          </button>

          {/* Desktop links */}
          {!isMobile && (
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '2px', flex: 1 }}>
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  style={{ position: 'relative', padding: '6px 8px', fontSize: '12px', fontWeight: 500, borderRadius: '8px', whiteSpace: 'nowrap', background: 'none', border: 'none', cursor: 'pointer' }}
                  className={active === link.href.slice(1) ? 'text-neon-blue' : 'text-slate-400 hover:text-slate-200'}
                >
                  {active === link.href.slice(1) && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-neon-blue/10 rounded-lg border border-neon-blue/20"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 10 }}>{link.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Resume — desktop */}
          {!isMobile && (
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ flexShrink: 0, marginLeft: 'auto' }}
              className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Resume
            </a>
          )}

          {/* Hamburger — mobile */}
          {isMobile && (
            <button
              style={{ marginLeft: 'auto' }}
              className="text-slate-300 hover:text-white"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          )}

        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-4 right-4 z-40 glass-strong rounded-2xl p-4"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  active === link.href.slice(1)
                    ? 'text-neon-blue bg-neon-blue/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-2 px-4 py-3 text-center text-sm font-semibold rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white"
            >
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
