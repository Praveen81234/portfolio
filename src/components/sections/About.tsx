'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { personalInfo, achievements } from '@/lib/data';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import { CheckCircle2, User, Code2, Target, Rocket } from 'lucide-react';
import { useLeetCode, useGFG } from '@/hooks/useCodingStats';

function StatCard({ label, value, suffix, decimals = 0, delay }: {
  label: string; value: number; suffix: string; decimals?: number; delay: number;
}) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass-strong rounded-2xl p-6 text-center gradient-border hover:glow-blue transition-all duration-300 group"
    >
      <div className="text-3xl font-black gradient-text mb-1">
        {inView ? <CountUp end={value} duration={2} decimals={decimals} suffix={suffix} /> : `0${suffix}`}
      </div>
      <p className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">{label}</p>
    </motion.div>
  );
}

function LiveStatCards() {
  const { data: lcData } = useLeetCode();
  const { data: gfgData } = useGFG();
  const { ref: ref1, inView: inView1 } = useInView({ threshold: 0.5, triggerOnce: true });
  const { ref: ref2, inView: inView2 } = useInView({ threshold: 0.5, triggerOnce: true });
  const lcTotal = lcData?.totalSolved ?? 0;
  const gfgTotal = gfgData?.totalProblemsSolved ?? 0;
  return (
    <>
      <motion.div ref={ref1} initial={{ opacity: 0, scale: 0.8 }} animate={inView1 ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5 }} whileHover={{ y: -4, scale: 1.02 }} className="glass-strong rounded-2xl p-6 text-center gradient-border hover:glow-blue transition-all duration-300 group">
        <div className="text-3xl font-black gradient-text mb-1">
          {inView1 && lcTotal > 0 ? <CountUp end={lcTotal} duration={2} /> : lcTotal || '...'}
        </div>
        <p className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">LeetCode Solved</p>
      </motion.div>
      <motion.div ref={ref2} initial={{ opacity: 0, scale: 0.8 }} animate={inView2 ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.1 }} whileHover={{ y: -4, scale: 1.02 }} className="glass-strong rounded-2xl p-6 text-center gradient-border hover:glow-blue transition-all duration-300 group">
        <div className="text-3xl font-black gradient-text mb-1">
          {inView2 && gfgTotal > 0 ? <CountUp end={gfgTotal} duration={2} /> : gfgTotal || '...'}
        </div>
        <p className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">GFG Solved</p>
      </motion.div>
    </>
  );
}

const aboutSections = [
  {
    icon: User,
    title: 'Who I Am',
    color: 'from-neon-blue to-cyan-400',
    content: 'A passionate Computer Science Engineering student at Parul University specializing in AI & ML. I love turning complex problems into elegant solutions through code.',
  },
  {
    icon: Code2,
    title: 'What I Build',
    color: 'from-neon-purple to-pink-400',
    content: 'Full-stack web apps, AI/ML models, data pipelines, and computer vision systems — using Python, Java, Flask, and modern web technologies.',
  },
  {
    icon: Target,
    title: 'Current Focus',
    color: 'from-green-400 to-teal-400',
    content: 'Mastering the MERN Stack, advancing DSA skills, and building projects that solve real-world problems while maintaining a strong academic record.',
  },
  {
    icon: Rocket,
    title: 'Career Goal',
    color: 'from-orange-400 to-red-400',
    content: 'To join a top-tier tech company as a Software Engineer or AI/ML Engineer, contributing to impactful products while continuously growing as a developer.',
  },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <SectionWrapper id="about" className="bg-dark-800/30">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          title="About Me"
          subtitle="Passionate engineer building the future, one line of code at a time"
          accent="Me"
        />

        {/* Who I Am / What I Build / Focus / Goal */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {aboutSections.map(({ icon: Icon, title, color, content }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-strong rounded-2xl p-5 gradient-border hover:glow-blue transition-all duration-300 group"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3 shadow-lg`}>
                <Icon size={18} className="text-white" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">{title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{content}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Info card */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-strong rounded-2xl p-8 gradient-border">
              <h3 className="text-xl font-bold text-white mb-6">Quick Info</h3>
              <div className="space-y-4">
                {[
                  { label: 'Name', value: personalInfo.name },
                  { label: 'Email', value: personalInfo.email },
                  { label: 'Location', value: personalInfo.location },
                  { label: 'Status', value: '🟢 Open to Opportunities' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-3 text-sm items-start border-b border-white/5 pb-3 last:border-0 last:pb-0">
                    <span className="text-neon-blue font-mono w-20 shrink-0 text-xs pt-0.5">{label}:</span>
                    <span className="text-slate-300">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Achievements + Fun Facts */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="glass-strong rounded-2xl p-8 gradient-border"
            >
              <h3 className="text-xl font-bold text-white mb-4">Key Achievements</h3>
              <ul className="space-y-3">
                {achievements.map((a, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="flex items-start gap-3 text-sm text-slate-300 group/item hover:text-white transition-colors"
                  >
                    <CheckCircle2 size={15} className="text-neon-blue shrink-0 mt-0.5" />
                    {a}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="glass-strong rounded-2xl p-6 gradient-border"
            >
              <h3 className="text-lg font-bold text-white mb-4">Fun Facts</h3>
              <div className="grid grid-cols-2 gap-2">
                {personalInfo.funFacts.map((fact, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02, x: 2 }}
                    className="text-sm text-slate-400 bg-dark-700/50 rounded-lg px-3 py-2 hover:text-slate-200 hover:bg-dark-700 transition-all cursor-default"
                  >
                    {fact}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <LiveStatCards />
          {personalInfo.stats.filter(s => s.label !== 'LeetCode Solved' && s.label !== 'GFG Solved').map((stat, i) => (
            <StatCard key={stat.label} {...stat} delay={(i + 2) * 0.1} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
