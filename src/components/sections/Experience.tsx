'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';

const experiences = [
  {
    role: 'Artificial Intelligence Intern',
    company: 'Personifwy',
    companyInitial: 'P',
    period: '2025',
    location: 'Remote',
    type: 'Internship',
    color: 'from-purple-500 to-pink-400',
    badge: '🤖 AI/ML',
    achievements: ['ML Models Built', 'Neural Networks', 'Real-world Projects'],
    description: [
      'Completed a structured AI internship program covering core machine learning concepts and neural network architectures.',
      'Developed practical AI applications using Python-based frameworks including TensorFlow and scikit-learn.',
      'Worked on real-world problem-solving scenarios involving data preprocessing, model training, and evaluation.',
      'Gained hands-on experience with supervised and unsupervised learning algorithms.',
    ],
    tech: ['Python', 'TensorFlow', 'Scikit-learn', 'NumPy', 'Pandas'],
  },
  {
    role: 'Data Analytics Virtual Intern',
    company: 'Deloitte Australia (via Forage)',
    companyInitial: 'D',
    period: 'October 2025',
    location: 'Remote',
    type: 'Virtual Simulation',
    color: 'from-blue-500 to-cyan-400',
    badge: '📊 Analytics',
    achievements: ['Tableau Dashboards', 'SQL Queries', 'Data Insights'],
    description: [
      "Completed Deloitte Australia's Data Analytics Job Simulation on the Forage platform.",
      'Performed practical data analysis tasks mirroring real Deloitte consulting engagements.',
      'Built interactive dashboards and visualizations using Tableau to communicate data insights.',
      'Applied forensic technology concepts to analyze and interpret complex datasets.',
      'Utilized Excel and SQL for data manipulation, querying, and reporting.',
    ],
    tech: ['Tableau', 'Excel', 'SQL', 'Data Visualization', 'Forensic Technology'],
  },
];

function TimelineItem({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative flex gap-6"
    >
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: index * 0.2 + 0.2, type: 'spring' }}
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center shrink-0 shadow-lg text-white font-black text-lg`}
        >
          {exp.companyInitial}
        </motion.div>
        {index < experiences.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.2 + 0.4 }}
            style={{ originY: 0 }}
            className="w-px flex-1 bg-gradient-to-b from-neon-blue/40 to-transparent mt-2"
          />
        )}
      </div>

      {/* Card */}
      <motion.div
        whileHover={{ y: -4, boxShadow: '0 0 30px rgba(0,212,255,0.15)' }}
        className="glass-strong rounded-2xl p-6 gradient-border flex-1 mb-8 transition-all duration-300 group"
      >
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-neon-blue transition-colors">{exp.role}</h3>
            <p className={`text-sm font-semibold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent`}>
              {exp.company}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Calendar size={11} /> {exp.period}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <MapPin size={11} /> {exp.location}
            </span>
            <span className={`text-xs px-2.5 py-0.5 rounded-full bg-gradient-to-r ${exp.color} text-white font-medium`}>
              {exp.type}
            </span>
          </div>
        </div>

        {/* Achievement badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {exp.achievements.map((a) => (
            <span key={a} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-neon-blue/10 text-neon-blue border border-neon-blue/20">
              <Award size={10} /> {a}
            </span>
          ))}
        </div>

        <ul className="space-y-2 mb-4">
          {exp.description.map((d, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: 10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2 + 0.3 + i * 0.06 }}
              className="text-sm text-slate-300 flex items-start gap-2"
            >
              <span className="text-neon-blue mt-1.5 shrink-0">▸</span>
              {d}
            </motion.li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <span key={t} className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-dark-700 text-slate-400 border border-white/5 hover:border-neon-blue/20 hover:text-slate-300 transition-all">
              {t}
            </span>
          ))}
        </div>

        <div className={`mt-4 h-px w-0 group-hover:w-full bg-gradient-to-r ${exp.color} transition-all duration-500 rounded-full`} />
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="max-w-4xl mx-auto px-4">
        <SectionHeading
          title="Work Experience"
          subtitle="Hands-on industry experience through internships and virtual simulations"
          accent="Experience"
        />
        <div>
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.role} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
