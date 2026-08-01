'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  accent?: string;
}

export default function SectionHeading({ title, subtitle, accent }: SectionHeadingProps) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  const words = title.split(' ');
  const accentWord = accent || words[words.length - 1];

  return (
    <div ref={ref} className="text-center mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          {words.map((word, i) =>
            word === accentWord ? (
              <span key={i} className="gradient-text"> {word}</span>
            ) : (
              <span key={i}> {word}</span>
            )
          )}
        </h2>
        {subtitle && (
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">{subtitle}</p>
        )}
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-neon-blue" />
          <div className="w-2 h-2 rounded-full bg-neon-blue" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-neon-purple" />
        </div>
      </motion.div>
    </div>
  );
}
