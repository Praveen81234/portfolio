"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2, FolderOpen, Award, GraduationCap,
  MapPin, Mail, Phone, Zap
} from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { personalInfo, stats, timeline } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Code2, FolderOpen, Award, GraduationCap,
  School: GraduationCap, BookOpen: FolderOpen, Briefcase: Zap,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background blobs */}
      <div className="blob w-96 h-96 bg-neon-purple top-0 right-0 opacity-5" />
      <div className="blob w-64 h-64 bg-neon-blue bottom-0 left-0 opacity-5" style={{ animationDelay: "4s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Zap className="w-3 h-3" /> About Me
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Who I <span className="gradient-text">Am</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A passionate Computer Science engineer crafting intelligent software solutions
            at the intersection of AI, data, and full-stack development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Bio + Fun Facts */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="glass gradient-border rounded-2xl p-8">
              <h3 className="font-display text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-neon-blue" /> Professional Summary
              </h3>
              {personalInfo.about.split("\n\n").map((para, i) => (
                <p key={i} className="text-slate-400 leading-relaxed mb-3 text-sm">
                  {para}
                </p>
              ))}
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants} className="glass gradient-border rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white mb-4">Contact Info</h3>
              <div className="space-y-3">
                {[
                  { icon: Mail, label: personalInfo.email },
                  { icon: Phone, label: personalInfo.phone },
                  { icon: MapPin, label: personalInfo.location },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 text-slate-400 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-neon-blue/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-neon-blue" />
                    </div>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Fun Facts */}
            <motion.div variants={itemVariants} className="glass gradient-border rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white mb-4">Fun Facts</h3>
              <div className="space-y-2">
                {personalInfo.funFacts.map((fact, i) => (
                  <div key={i} className="flex items-start gap-2 text-slate-400 text-sm">
                    <span>{fact}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Stats + Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
              {stats.map((stat) => {
                const Icon = iconMap[stat.icon] || Code2;
                return (
                  <div
                    key={stat.label}
                    className="glass gradient-border rounded-2xl p-6 text-center hover-card group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-neon-blue/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-neon-blue/20 transition-colors">
                      <Icon className="w-5 h-5 text-neon-blue" />
                    </div>
                    <div className="font-display text-3xl font-bold gradient-text-blue-purple mb-1">
                      <AnimatedCounter
                        end={stat.value}
                        suffix={stat.suffix}
                        decimal={stat.decimal}
                      />
                    </div>
                    <p className="text-slate-400 text-xs">{stat.label}</p>
                  </div>
                );
              })}
            </motion.div>

            {/* Career Timeline */}
            <motion.div variants={itemVariants} className="glass gradient-border rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white mb-6">Career Journey</h3>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-neon-blue via-neon-purple to-transparent" />
                <div className="space-y-6">
                  {timeline.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="flex gap-4 pl-2"
                    >
                      <div className={`relative z-10 w-8 h-8 rounded-full ${item.color} flex items-center justify-center flex-shrink-0 shadow-neon-blue`}>
                        <span className="text-white text-xs font-bold">
                          {item.year.slice(-2)}
                        </span>
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-neon-blue text-xs font-mono">{item.year}</span>
                        </div>
                        <h4 className="text-white text-sm font-semibold">{item.title}</h4>
                        <p className="text-neon-purple text-xs mb-1">{item.org}</p>
                        <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
