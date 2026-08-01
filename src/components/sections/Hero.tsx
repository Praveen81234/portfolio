'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { GithubIcon, Linkedin, Mail, Download, ChevronDown, MapPin } from 'lucide-react';
import { personalInfo } from '@/lib/data';
import { useLeetCode, useGFG } from '@/hooks/useCodingStats';

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    const count = Math.min(80, Math.floor(window.innerWidth / 15));

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} id="particle-canvas" aria-hidden="true" />;
}

function LiveSolvedBadge() {
  const { data: lcData, loading: lcLoading } = useLeetCode();
  const { data: gfgData, loading: gfgLoading } = useGFG();
  const lcTotal = lcData?.totalSolved ?? 0;
  const gfgTotal = gfgData?.totalProblemsSolved ?? 0;
  const total = lcTotal + gfgTotal;
  const loading = lcLoading || gfgLoading;

  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute -top-4 -right-4 glass-strong rounded-xl px-3 py-2 border border-neon-blue/20 min-w-[130px]"
    >
      <p className="text-[10px] text-slate-500 mb-1 font-mono">DSA SOLVED</p>
      {/* Total */}
      <p className="text-2xl font-black gradient-text leading-none mb-1.5">
        {loading ? '...' : total}
      </p>
      {/* LC + GFG breakdown */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          <span className="text-[9px] font-bold text-neon-blue bg-neon-blue/10 px-1.5 py-0.5 rounded-full">LC</span>
          <span className="text-[11px] font-bold text-slate-300">{lcLoading ? '…' : lcTotal}</span>
        </div>
        <div className="w-px h-3 bg-white/10" />
        <div className="flex items-center gap-1">
          <span className="text-[9px] font-bold text-green-400 bg-green-400/10 px-1.5 py-0.5 rounded-full">GFG</span>
          <span className="text-[11px] font-bold text-slate-300">{gfgLoading ? '…' : gfgTotal}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const typeSequence = personalInfo.roles.flatMap((r) => [r, 2000]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900"
    >
      <ParticleCanvas />

      {/* Gradient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-neon-blue/20 text-neon-blue text-sm font-mono mb-6">
              <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
              Available for Internships & Opportunities
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-4"
          >
            Hi, I&apos;m{' '}
            <span className="gradient-text text-glow-blue block">
              {personalInfo.name.split(' ')[0]}
            </span>
            <span className="text-slate-300">{personalInfo.name.split(' ')[1]}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-xl md:text-2xl text-slate-400 mb-2 font-mono h-8"
          >
            <TypeAnimation
              sequence={typeSequence as (string | number)[]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-neon-purple"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex items-center gap-2 text-slate-500 text-sm mb-6"
          >
            <MapPin size={14} className="text-neon-blue" />
            {personalInfo.location}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-slate-400 text-base leading-relaxed mb-8 max-w-lg"
          >
            {personalInfo.summary.slice(0, 180)}...
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-3 mb-8"
          >
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-neon-blue/25"
            >
              Get In Touch
            </a>
            <a
              href="https://drive.google.com/uc?export=download&id=1CEixg-iZxP55ucass9GNftBz-7v8y_rA"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl glass-strong gradient-border text-slate-200 font-semibold hover:text-neon-blue transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              <Download size={16} />
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center gap-4"
          >
            {[
              { icon: GithubIcon, href: personalInfo.github, label: 'GitHub' },
              { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-xl glass-strong flex items-center justify-center text-slate-400 hover:text-neon-blue hover:border-neon-blue/30 transition-all duration-300 hover:scale-110 border border-white/5"
              >
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, type: 'spring' }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Rotating ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-neon-blue/20 animate-spin-slow" style={{ margin: '-16px' }} />
            <div className="absolute inset-0 rounded-full border border-neon-purple/20 animate-spin-slow" style={{ margin: '-32px', animationDirection: 'reverse', animationDuration: '12s' }} />

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 blur-2xl" />

            {/* Avatar */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full glass-strong border-2 border-neon-blue/30 overflow-hidden">
              <img
                src="/profile.jpg"
                alt="Praveen Humnabade"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Floating badges */}
            <LiveSolvedBadge />

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute -bottom-4 -left-4 glass-strong rounded-xl px-3 py-2 border border-neon-purple/20"
            >
              <p className="text-xs text-slate-400">CGPA</p>
              <p className="text-lg font-black gradient-text-warm">7.53/10</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500"
      >
        <span className="text-xs font-mono">Scroll to explore</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
