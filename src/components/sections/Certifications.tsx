'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, Calendar, Building2, BadgeCheck, X, ZoomIn } from 'lucide-react';
import { certifications } from '@/lib/data';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';

const issuerMeta: Record<string, { initial: string; color: string; verified: boolean }> = {
  'Deloitte Australia via Forage': { initial: 'D', color: 'from-green-500 to-teal-400', verified: true },
  'Personifwy (Online)': { initial: 'P', color: 'from-purple-500 to-pink-400', verified: true },
};

function CertImageModal({ src, title, onClose }: { src: string; title: string; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="relative max-w-3xl w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute -top-4 -right-4 w-9 h-9 rounded-xl glass-strong flex items-center justify-center text-slate-300 hover:text-white z-10 border border-white/10"
          >
            <X size={18} />
          </button>
          <div className="glass-strong rounded-2xl overflow-hidden gradient-border">
            <div className="bg-dark-700 px-4 py-2.5 flex items-center gap-2 border-b border-white/5">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-xs text-slate-500 font-mono ml-2">{title}</span>
            </div>
            <img src={src} alt={title} className="w-full h-auto object-contain max-h-[75vh]" />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState<{ src: string; title: string } | null>(null);

  return (
    <SectionWrapper id="certifications">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          title="Certifications"
          subtitle="Industry-recognized credentials validating real-world expertise"
          accent="Certifications"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => {
            const meta = issuerMeta[cert.issuer] || { initial: cert.issuer[0], color: cert.color, verified: false };
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className="glass-strong rounded-2xl overflow-hidden gradient-border hover:glow-purple transition-all duration-300 group relative"
              >
                {/* Certificate image preview */}
                {cert.image && (
                  <div
                    className="relative h-44 overflow-hidden cursor-pointer"
                    onClick={() => setPreviewCert({ src: cert.image!, title: cert.title })}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/30 to-transparent" />
                    {/* Zoom hint */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="glass-strong rounded-xl px-3 py-2 flex items-center gap-2 border border-white/10">
                        <ZoomIn size={14} className="text-neon-blue" />
                        <span className="text-xs text-slate-300 font-medium">View Certificate</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-6 relative">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cert.color} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`} />

                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${meta.color} flex items-center justify-center text-white font-black text-base shadow-lg`}>
                          {meta.initial}
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 font-mono">Issued by</p>
                          <p className="text-sm font-semibold text-slate-300">{cert.issuer}</p>
                        </div>
                      </div>
                      {meta.verified && (
                        <span className="flex items-center gap-1 text-xs text-green-400 bg-green-400/10 border border-green-400/20 px-2 py-0.5 rounded-full shrink-0">
                          <BadgeCheck size={11} /> Verified
                        </span>
                      )}
                    </div>

                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cert.color} flex items-center justify-center shrink-0`}>
                        <Award size={15} className="text-white" />
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-neon-blue transition-colors leading-tight">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Calendar size={11} className="text-neon-blue" />
                        {cert.date}
                      </span>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed mb-4">{cert.description}</p>

                    <div className="flex items-center gap-3">
                      {cert.image && (
                        <button
                          onClick={() => setPreviewCert({ src: cert.image!, title: cert.title })}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                        >
                          <ZoomIn size={12} /> View Certificate
                        </button>
                      )}
                      {cert.link !== '#' ? (
                        <a href={cert.link} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-slate-400 text-xs font-semibold hover:text-white hover:border-neon-blue/30 transition-all">
                          <ExternalLink size={12} /> Verify
                        </a>
                      ) : (
                        <span className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-slate-500 text-xs">
                          <Building2 size={12} /> On File
                        </span>
                      )}
                    </div>

                    <div className={`mt-4 h-px w-0 group-hover:w-full bg-gradient-to-r ${cert.color} transition-all duration-500 rounded-full`} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {previewCert && (
        <CertImageModal
          src={previewCert.src}
          title={previewCert.title}
          onClose={() => setPreviewCert(null)}
        />
      )}
    </SectionWrapper>
  );
}
