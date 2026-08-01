"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, BookOpen, MapPin, Calendar, Award, Zap } from "lucide-react";
import { education } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  GraduationCap, BookOpen, School: GraduationCap,
};

export default function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="relative py-24 overflow-hidden">
      <div className="blob w-80 h-80 bg-neon-blue bottom-0 left-0 opacity-5" />
      <div className="blob w-64 h-64 bg-neon-purple top-1/3 right-0 opacity-5" style={{ animationDelay: "4s" }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Zap className="w-3 h-3" /> Education
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            A strong academic foundation in Computer Science, Mathematics,
            and Artificial Intelligence across CBSE, Karnataka State Board, and University levels.
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="space-y-6">
          {education.map((edu, i) => {
            const Icon = iconMap[edu.icon] || GraduationCap;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="glass gradient-border rounded-2xl p-6 sm:p-8 hover-card group"
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-white group-hover:text-neon-blue transition-colors">
                          {edu.institution}
                        </h3>
                        <p className="text-neon-purple text-sm font-semibold mt-0.5">{edu.degree}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`tech-badge ${edu.status === "Ongoing" ? "!bg-emerald-500/10 !border-emerald-500/30 !text-emerald-400" : "!bg-blue-500/10 !border-blue-500/30 !text-blue-400"}`}>
                          {edu.status}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                        <MapPin className="w-3.5 h-3.5" /> {edu.location}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                        <Calendar className="w-3.5 h-3.5" /> {edu.duration}
                      </div>
                      <div className="flex items-center gap-1.5 text-neon-blue text-xs font-semibold">
                        <Award className="w-3.5 h-3.5" /> {edu.grade}
                      </div>
                    </div>

                    {/* Courses */}
                    <div>
                      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">
                        Relevant Coursework
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.courses.map((course) => (
                          <span key={course} className="tech-badge text-[10px]">{course}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
