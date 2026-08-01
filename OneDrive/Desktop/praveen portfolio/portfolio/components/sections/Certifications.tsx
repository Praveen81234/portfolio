"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, ExternalLink, Calendar, Zap, CheckCircle2 } from "lucide-react";
import { certifications } from "@/lib/data";

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="relative py-24 overflow-hidden">
      <div className="blob w-80 h-80 bg-neon-cyan top-0 right-0 opacity-5" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Zap className="w-3 h-3" /> Certifications
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Credentials &amp; <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Industry-recognized certifications and program completions that validate
            my expertise in data analytics and artificial intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass gradient-border rounded-2xl p-6 hover-card group"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-5">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl flex-shrink-0 shadow-lg`}>
                  {cert.logo}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="tech-badge mb-2 inline-block">{cert.badge}</span>
                  <h3 className="font-display text-base font-bold text-white group-hover:text-neon-blue transition-colors leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-neon-purple text-sm font-semibold mt-0.5">{cert.issuer}</p>
                </div>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                  <Calendar className="w-3.5 h-3.5" /> {cert.date}
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                  <Award className="w-3.5 h-3.5" /> {cert.platform}
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-4">{cert.description}</p>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {cert.skills.map((s) => (
                  <span key={s} className="tech-badge text-[10px]">{s}</span>
                ))}
              </div>

              {/* CTA */}
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-semibold text-neon-blue hover:text-neon-cyan transition-colors group/link"
              >
                <CheckCircle2 className="w-4 h-4" />
                View Credential
                <ExternalLink className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
