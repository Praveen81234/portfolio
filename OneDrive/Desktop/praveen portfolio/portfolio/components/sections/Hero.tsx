"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, Mail, Download, ArrowDown, ChevronRight } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Hero() {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Particle Background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          particles: {
            number: { value: 60, density: { enable: true, width: 800 } },
            color: { value: ["#00d4ff", "#9f5cf7", "#ff2d78"] },
            links: {
              enable: true,
              distance: 120,
              color: "#9f5cf7",
              opacity: 0.15,
              width: 1,
            },
            move: { enable: true, speed: 0.8, random: true, outModes: "bounce" },
            opacity: { value: { min: 0.1, max: 0.4 } },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 2.5 } },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              onClick: { enable: true, mode: "push" },
            },
            modes: {
              repulse: { distance: 80, duration: 0.4 },
              push: { quantity: 3 },
            },
          },
          detectRetina: true,
        }}
      />

      {/* Gradient Background */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Floating Blobs */}
      <div className="blob w-[500px] h-[500px] bg-neon-blue top-10 -left-20 opacity-10" />
      <div className="blob w-[600px] h-[600px] bg-neon-purple bottom-10 -right-20 opacity-10" style={{ animationDelay: "3s" }} />
      <div className="blob w-[300px] h-[300px] bg-neon-cyan top-1/2 left-1/2 -translate-x-1/2 opacity-5" style={{ animationDelay: "5s" }} />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <span className="section-tag">
            <span className="w-2 h-2 rounded-full bg-neon-purple animate-pulse" />
            Open to Opportunities
          </span>
        </motion.div>

        {/* Profile Avatar */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, type: "spring", bounce: 0.4 }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-[3px] animate-glow-pulse">
              <div className="w-full h-full rounded-full bg-bg-card flex items-center justify-center text-5xl font-display font-bold gradient-text-blue-purple">
                PH
              </div>
            </div>
            {/* Online indicator */}
            <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-bg-primary" />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl sm:text-6xl lg:text-8xl font-bold mb-4 leading-tight"
        >
          <span className="text-white">Praveen </span>
          <span className="gradient-text">Humnabade</span>
        </motion.h1>

        {/* Typing Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-xl sm:text-2xl lg:text-3xl font-light text-slate-400 mb-8 h-10"
        >
          <span className="text-slate-500 mr-2">&gt;</span>
          <TypeAnimation
            sequence={[
              "AI & ML Enthusiast", 2000,
              "Python Developer", 2000,
              "Java Engineer", 2000,
              "Full-Stack Developer", 2000,
              "Problem Solver", 2000,
              "DSA Enthusiast", 2000,
            ]}
            wrapper="span"
            speed={50}
            deletionSpeed={70}
            repeat={Infinity}
            className="neon-text-blue font-mono"
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          B.Tech CSE (AI & ML) student at Parul University. Building scalable software,
          training ML models, and solving 100+ DSA challenges. Actively seeking
          software engineering opportunities at top-tier tech companies.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold text-base shadow-neon-strong hover:shadow-neon-blue hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            View My Work
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/resume.pdf"
            download
            className="group px-8 py-4 rounded-xl glass gradient-border text-white font-semibold text-base hover:bg-white/10 hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            Download Resume
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="flex items-center justify-center gap-5 mb-16"
        >
          {[
            { href: personalInfo.github, icon: Github, label: "GitHub" },
            { href: personalInfo.linkedin, icon: Linkedin, label: "LinkedIn" },
            { href: `mailto:${personalInfo.email}`, icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group w-12 h-12 rounded-xl glass gradient-border flex items-center justify-center text-slate-400 hover:text-neon-blue hover:border-neon-blue/40 hover:shadow-neon-blue transition-all duration-300 hover:scale-110"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center gap-2 text-slate-500 hover:text-neon-blue transition-colors duration-300 animate-bounce"
          aria-label="Scroll down"
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <ArrowDown className="w-4 h-4" />
        </motion.a>
      </div>
    </section>
  );
}
