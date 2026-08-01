'use client';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { education } from '@/lib/data';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Education() {
  return (
    <SectionWrapper id="education" className="bg-dark-800/30">
      <div className="max-w-4xl mx-auto px-4">
        <SectionHeading
          title="Education"
          subtitle="Academic foundation built on excellence and continuous growth"
          accent="Education"
        />

        <div className="space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-strong rounded-2xl p-6 gradient-border hover:glow-blue transition-all duration-300 group"
            >
              <div className="flex flex-col md:flex-row gap-4">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center shrink-0 text-2xl`}>
                  {edu.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors">
                        {edu.degree}
                      </h3>
                      <p className={`text-sm font-semibold bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Calendar size={12} /> {edu.period}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <MapPin size={12} /> {edu.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap size={14} className="text-neon-blue" />
                    <span className="text-sm font-semibold text-neon-blue">{edu.score}</span>
                  </div>

                  {edu.coursework.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1 text-xs text-slate-500 mb-2">
                        <BookOpen size={12} />
                        <span>Relevant Coursework</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((c) => (
                          <span key={c} className="px-2 py-0.5 rounded-full text-xs bg-dark-700 text-slate-400 border border-white/5">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
