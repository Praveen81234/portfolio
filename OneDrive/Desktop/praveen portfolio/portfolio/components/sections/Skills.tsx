"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2, Globe, BarChart3, Cpu, Wrench, Sparkles, Zap
} from "lucide-react";
import { skills } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Code2, Globe, BarChart3, Cpu, Wrench, Sparkles,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="blob w-96 h-96 bg-neon-blue top-1/2 left-0 opacity-5" />
      <div className="blob w-80 h-80 bg-neon-pink top-0 right-0 opacity-5" style={{ animationDelay: "3s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Zap className="w-3 h-3" /> Technical Skills
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            My <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A curated skill set across programming, web development, data analytics,
            and core computer science fundamentals.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((category) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <motion.div
                key={category.category}
                variants={cardVariants}
                className="group glass gradient-border rounded-2xl p-6 hover-card"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}
                    style={{ boxShadow: `0 0 20px ${category.glow}` }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-display text-sm font-semibold text-white group-hover:text-neon-blue transition-colors">
                    {category.category}
                  </h3>
                </div>

                {/* Skills */}
                <div className="space-y-4">
                  {category.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
                        <span className="text-slate-500 text-xs font-mono">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <motion.div
                          className="skill-bar-fill"
                          initial={{ scaleX: 0 }}
                          animate={isInView ? { scaleX: skill.level / 100 } : { scaleX: 0 }}
                          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
