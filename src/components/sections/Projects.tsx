'use client';
import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { GithubIcon, ExternalLink, X, CheckCircle2, ChevronRight, Monitor } from 'lucide-react';
import WeatherIllustration from '@/components/illustrations/WeatherIllustration';
import LostFoundIllustration from '@/components/illustrations/LostFoundIllustration';
import TextClassificationIllustration from '@/components/illustrations/TextClassificationIllustration';
import ObjectDetectionIllustration from '@/components/illustrations/ObjectDetectionIllustration';
import { projects } from '@/lib/data';
import type { Project } from '@/types';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';

const projectMeta: Record<string, { problem: string; solution: string; challenges: string; learning: string; image: string }> = {
  'Weather App': {
    problem: 'Users needed a fast, reliable way to check real-time weather for any city without navigating complex weather sites.',
    solution: 'Built a clean Flask web app integrating OpenWeather API with instant city search, displaying temperature, humidity, wind speed, and conditions.',
    challenges: 'Handling API rate limits, parsing inconsistent JSON responses, and building a responsive UI without a frontend framework.',
    learning: 'Deepened understanding of REST API integration, Flask routing, and building production-ready Python web apps.',
    image: '/weather-app.jpg',
  },
  'Lost & Found Platform': {
    problem: 'Campus communities lacked a centralized system to report and recover lost items efficiently.',
    solution: 'Developed a full-stack Java + MySQL platform with item reporting, categorized search, and a dashboard for managing reports.',
    challenges: 'Designing a normalized database schema, implementing JDBC connection pooling, and building an intuitive UI with pure HTML/CSS.',
    learning: 'Gained strong fundamentals in JDBC, MySQL schema design, and end-to-end Java web development.',
    image: '/lost-found.jpg',
  },
  'Text Classification Engine': {
    problem: 'Manual text categorization is slow and inconsistent — organizations needed automated, accurate classification at scale.',
    solution: 'Built an NLP pipeline using TF-IDF vectorization with Naive Bayes and SVM classifiers, achieving strong accuracy on benchmark datasets.',
    challenges: 'Handling class imbalance, tuning hyperparameters, and comparing multiple ML algorithms fairly.',
    learning: 'Mastered the full ML pipeline from preprocessing to evaluation, and gained hands-on experience with scikit-learn and NLTK.',
    image: '/text-classification.jpg',
  },
  'Object Detection System': {
    problem: 'Real-time object recognition requires efficient deep learning inference — a challenging problem for beginners.',
    solution: 'Implemented a Python + OpenCV system using pre-trained TensorFlow models to detect and label multiple objects with bounding boxes in real time.',
    challenges: 'Optimizing inference speed, handling multiple simultaneous detections, and supporting both image and video input sources.',
    learning: 'Gained practical experience with computer vision, TensorFlow model loading, and OpenCV video processing pipelines.',
    image: '/object-detection.jpg',
  },
};

const illustrationMap: Record<string, React.ComponentType> = {
  'Weather App': WeatherIllustration,
  'Lost & Found Platform': LostFoundIllustration,
  'Text Classification Engine': TextClassificationIllustration,
  'Object Detection System': ObjectDetectionIllustration,
};

function BrowserMockup({ title }: { title: string; image: string; color: string }) {
  const Illustration = illustrationMap[title];
  return (
    <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl">
      {/* Browser chrome */}
      <div className="bg-dark-700 px-4 py-2.5 flex items-center gap-2 border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <div className="flex-1 mx-3 bg-dark-800 rounded-md px-3 py-1 text-xs text-slate-500 font-mono truncate">
          localhost:3000/{title.toLowerCase().replace(/\s+/g, '-')}
        </div>
        <Monitor size={12} className="text-slate-600" />
      </div>
      {/* SVG Illustration */}
      <div className="relative h-48 bg-dark-900 overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
        {Illustration && <Illustration />}
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const meta = projectMeta[project.title];
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="glass-strong rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto gradient-border"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header illustration */}
          <div className={`relative h-56 bg-dark-900 overflow-hidden rounded-t-3xl`}>
            {(() => { const Ill = illustrationMap[project.title]; return Ill ? <Ill /> : null; })()}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-xl glass flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <X size={18} />
            </button>
            <div className="absolute bottom-4 left-6">
              <h3 className="text-2xl font-black text-white mb-1">{project.title}</h3>
              <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${project.color}`} />
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Tech stack */}
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full text-xs font-mono bg-neon-blue/10 text-neon-blue border border-neon-blue/20">
                  {t}
                </span>
              ))}
            </div>

            {/* Overview */}
            <div>
              <h4 className="text-xs font-bold text-neon-blue uppercase tracking-widest mb-2">Overview</h4>
              <p className="text-slate-300 text-sm leading-relaxed">{project.longDescription}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {/* Problem */}
              <div className="glass rounded-xl p-4 border border-red-500/10">
                <h4 className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2">Problem</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{meta?.problem}</p>
              </div>
              {/* Solution */}
              <div className="glass rounded-xl p-4 border border-green-500/10">
                <h4 className="text-xs font-bold text-green-400 uppercase tracking-widest mb-2">Solution</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{meta?.solution}</p>
              </div>
              {/* Challenges */}
              <div className="glass rounded-xl p-4 border border-yellow-500/10">
                <h4 className="text-xs font-bold text-yellow-400 uppercase tracking-widest mb-2">Challenges</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{meta?.challenges}</p>
              </div>
              {/* Learning */}
              <div className="glass rounded-xl p-4 border border-neon-purple/10">
                <h4 className="text-xs font-bold text-neon-purple uppercase tracking-widest mb-2">Learnings</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{meta?.learning}</p>
              </div>
            </div>

            {/* Features */}
            <div>
              <h4 className="text-xs font-bold text-neon-blue uppercase tracking-widest mb-3">Key Features</h4>
              <ul className="grid grid-cols-2 gap-2">
                {project.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                    <CheckCircle2 size={14} className="text-neon-blue shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-white/10 text-sm font-semibold text-slate-300 hover:text-white hover:border-neon-blue/30 transition-all">
                <GithubIcon size={16} /> GitHub
              </a>
              {project.demo !== '#' && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-semibold hover:opacity-90 transition-opacity">
                  <ExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [showModal, setShowModal] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [6, -6]);
  const rotateY = useTransform(x, [-50, 50], [-6, 6]);
  const meta = projectMeta[project.title];

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <>
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-strong rounded-2xl overflow-hidden gradient-border group hover:glow-blue transition-shadow duration-300 flex flex-col cursor-pointer"
      >
        {/* Browser mockup */}
        <div className="p-3 pb-0">
          <BrowserMockup image={meta?.image || ''} title={project.title} color={project.color} />
        </div>

        <div className="p-5 flex flex-col flex-1">
          {/* Tech badges */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-dark-700 text-slate-400 border border-white/5">
                {t}
              </span>
            ))}
          </div>

          <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-neon-blue transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-400 text-xs leading-relaxed mb-4 flex-1">{project.description}</p>

          <div className="flex items-center gap-2 mt-auto">
            <button
              onClick={() => setShowModal(true)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-neon-blue/10 to-neon-purple/10 border border-neon-blue/20 text-neon-blue hover:from-neon-blue/20 hover:to-neon-purple/20 transition-all group/btn"
            >
              View Case Study <ChevronRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
            </button>
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="p-2 rounded-xl glass border border-white/10 text-slate-400 hover:text-white hover:border-neon-blue/30 transition-all"
              aria-label="GitHub">
              <GithubIcon size={15} />
            </a>
            {project.demo !== '#' && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer"
                className="p-2 rounded-xl glass border border-white/10 text-slate-400 hover:text-neon-blue hover:border-neon-blue/30 transition-all"
                aria-label="Live Demo">
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {showModal && <ProjectModal project={project} onClose={() => setShowModal(false)} />}
    </>
  );
}

export default function Projects() {
  return (
    <SectionWrapper id="projects" className="bg-dark-800/30">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          title="Featured Projects"
          subtitle="Real-world applications built with modern technologies"
          accent="Projects"
        />
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
