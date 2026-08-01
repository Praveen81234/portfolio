"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Github, ExternalLink, X, Star, Zap, ChevronRight } from "lucide-react";
import { projects } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="blob w-96 h-96 bg-neon-purple bottom-0 right-0 opacity-5" />
      <div className="blob w-64 h-64 bg-neon-cyan top-0 left-1/4 opacity-5" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Zap className="w-3 h-3" /> Featured Projects
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            What I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A showcase of projects spanning full-stack web apps, machine learning pipelines,
            and computer vision systems — each built with real-world use cases in mind.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="group glass gradient-border rounded-2xl overflow-hidden hover-card cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/50 to-transparent" />
                <div className="absolute top-3 right-3 flex gap-2">
                  <span className="tech-badge">{project.category}</span>
                  <span className="tech-badge !bg-emerald-500/10 !border-emerald-500/30 !text-emerald-400">
                    {project.status}
                  </span>
                </div>
                <div className="absolute bottom-3 left-4">
                  <span className="text-slate-400 text-xs font-mono">{project.year}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-white mb-1 group-hover:text-neon-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-neon-purple text-xs font-semibold mb-3">{project.tagline}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="tech-badge">{tag}</span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="tech-badge !text-slate-400 !border-slate-600 !bg-slate-800/50">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 py-2.5 rounded-xl glass border border-white/10 text-slate-300 hover:text-white hover:border-neon-blue/40 transition-all text-sm font-medium flex items-center justify-center gap-2 hover:shadow-neon-blue"
                  >
                    <Github className="w-4 h-4" /> GitHub
                  </a>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 text-neon-blue text-sm font-medium flex items-center justify-center gap-2 hover:from-neon-blue/30 hover:to-neon-purple/30 transition-all"
                  >
                    Details <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[800]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              transition={{ type: "spring", bounce: 0.2 }}
              className="fixed inset-4 sm:inset-8 lg:inset-16 z-[850] glass gradient-border rounded-3xl overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 sm:h-80 overflow-hidden rounded-t-3xl">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent" />
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-1">
                      {selectedProject.title}
                    </h3>
                    <p className="text-neon-purple font-semibold">{selectedProject.tagline}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="tech-badge">{selectedProject.year}</span>
                    <span className="tech-badge !bg-emerald-500/10 !border-emerald-500/30 !text-emerald-400">
                      {selectedProject.status}
                    </span>
                  </div>
                </div>

                <p className="text-slate-400 leading-relaxed mb-6">{selectedProject.description}</p>

                <h4 className="font-display text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Star className="w-4 h-4 text-neon-blue" /> Key Features
                </h4>
                <ul className="space-y-2 mb-6">
                  {selectedProject.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
                      <ChevronRight className="w-4 h-4 text-neon-blue flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <h4 className="font-display text-lg font-semibold text-white mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="tech-badge">{tag}</span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3.5 rounded-xl glass border border-white/10 text-white font-semibold flex items-center justify-center gap-2 hover:border-neon-blue/40 hover:shadow-neon-blue transition-all"
                  >
                    <Github className="w-5 h-5" /> View on GitHub
                  </a>
                  {selectedProject.demo !== "#" && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold flex items-center justify-center gap-2 hover:shadow-neon-strong transition-all"
                    >
                      <ExternalLink className="w-5 h-5" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
