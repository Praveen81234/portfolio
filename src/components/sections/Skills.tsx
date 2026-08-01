'use client';
import { useRef, useCallback } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '@/lib/data';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';

const categoryColors: Record<string, string> = {
  Languages: 'from-blue-500 to-cyan-400',
  Frameworks: 'from-purple-500 to-pink-400',
  'Data & Analytics': 'from-green-500 to-teal-400',
  'Tools & Platforms': 'from-orange-500 to-yellow-400',
  'CS Fundamentals': 'from-red-500 to-pink-400',
};

const categoryIcons: Record<string, string> = {
  Languages: '{ }',
  Frameworks: '⚡',
  'Data & Analytics': '📊',
  'Tools & Platforms': '🛠',
  'CS Fundamentals': '🧠',
};

const skillIcons: Record<string, string> = {
  Java: '☕', Python: '🐍', SQL: '🗄', C: '⚙', HTML: '🌐', CSS: '🎨',
  Flask: '🧪', Django: '🎸', 'React (Learning)': '⚛', 'Node.js (Learning)': '🟢',
  Tableau: '📈', 'Microsoft Excel': '📊', 'Data Visualization': '📉', Pandas: '🐼',
  'Git & GitHub': '🐙', 'VS Code': '💻', 'Jupyter Notebook': '📓', 'REST APIs': '🔌',
  'Data Structures & Algorithms': '🌳', 'OOP Principles': '🏗', DBMS: '🗃',
  'Operating Systems': '💾', 'Computer Networks': '🌐', 'Problem Solving': '🧩',
};

function SkillBar({ name, level, delay, color }: { name: string; level: number; delay: number; color: string }) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  return (
    <div ref={ref} className="group/skill">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-300 font-medium group-hover/skill:text-white transition-colors flex items-center gap-1.5">
          <span className="text-xs">{skillIcons[name] || '•'}</span>
          {name}
        </span>
        <span className="text-xs text-slate-500 font-mono group-hover/skill:text-neon-blue transition-colors">{level}%</span>
      </div>
      <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${color} relative`}
        >
          <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse opacity-0 group-hover/skill:opacity-100 transition-opacity" />
        </motion.div>
      </div>
    </div>
  );
}

function SkillCard({ category, items, catIdx }: { category: string; items: { name: string; level: number }[]; catIdx: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-40, 40], [5, -5]);
  const rotateY = useTransform(x, [-40, 40], [-5, 5]);
  const color = categoryColors[category] || 'from-blue-500 to-purple-500';

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: catIdx * 0.1 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-strong rounded-2xl p-6 gradient-border hover:glow-blue transition-shadow duration-300 group"
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-lg shadow-lg`}>
          {categoryIcons[category]}
        </div>
        <div>
          <span className="text-sm font-bold text-white">{category}</span>
          <p className="text-xs text-slate-500">{items.length} skills</p>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            delay={catIdx * 0.1 + i * 0.05}
            color={color}
          />
        ))}
      </div>

      {/* Animated bottom border */}
      <div className={`mt-5 h-px w-0 group-hover:w-full bg-gradient-to-r ${color} transition-all duration-500 rounded-full`} />
    </motion.div>
  );
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          title="Technical Skills"
          subtitle="A comprehensive toolkit built through hands-on projects and continuous learning"
          accent="Skills"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items], catIdx) => (
            <SkillCard key={category} category={category} items={items} catIdx={catIdx} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
