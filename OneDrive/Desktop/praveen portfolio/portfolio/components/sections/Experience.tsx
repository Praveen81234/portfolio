"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Calendar, CheckCircle2, Zap } from "lucide-react";
import { experience } from "@/lib/data";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <div className="blob w-80 h-80 bg-neon-pink top-0 right-1/4 opacity-5" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Zap className="w-3 h-3" /> Experience
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Hands-on professional experience applying AI and machine learning concepts
            in real-world development environments.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-neon-blue via-neon-purple to-transparent hidden sm:block"
          />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot */}
                <div className="hidden sm:flex absolute left-0 top-6 w-16 items-center justify-center">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center shadow-neon-purple z-10`}>
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Card */}
                <div className="glass gradient-border rounded-2xl p-6 sm:p-8 hover-card group">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="tech-badge !bg-purple-500/10 !border-purple-500/30 !text-purple-400">
                          {exp.type}
                        </span>
                        <span className="tech-badge !bg-emerald-500/10 !border-emerald-500/30 !text-emerald-400">
                          {exp.location}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-neon-blue transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-neon-purple font-semibold mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  <h4 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-neon-blue" /> Key Responsibilities
                  </h4>
                  <ul className="space-y-2 mb-5">
                    {exp.responsibilities.map((r, j) => (
                      <li key={j} className="flex items-start gap-2 text-slate-400 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-blue mt-2 flex-shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((s) => (
                      <span key={s} className="tech-badge">{s}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
