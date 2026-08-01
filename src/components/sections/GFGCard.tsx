'use client';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Trophy, Flame, Star, BookOpen } from 'lucide-react';

const username = process.env.NEXT_PUBLIC_GFG_USERNAME || 'praveenhumnabade2';
const profileUrl = `https://www.geeksforgeeks.org/profile/${username}`;

const highlights = [
  { icon: <Code2 size={16} className="text-green-400" />, label: 'DSA Problems', value: '50+' },
  { icon: <Trophy size={16} className="text-yellow-400" />, label: 'Coding Score', value: 'Active' },
  { icon: <Flame size={16} className="text-orange-400" />, label: 'Streak', value: 'Ongoing' },
  { icon: <Star size={16} className="text-purple-400" />, label: 'Institute Rank', value: 'Ranked' },
];

const topics = ['Arrays', 'Strings', 'Linked Lists', 'Trees', 'Dynamic Programming', 'Graphs', 'Sorting', 'Searching'];

export default function GFGCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-strong rounded-3xl p-6 gradient-border hover:glow-purple transition-all duration-300 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center font-black text-white text-xs">
            GFG
          </div>
          <div>
            <h3 className="font-bold text-white">GeeksforGeeks</h3>
            <p className="text-xs text-slate-500 font-mono">@{username}</p>
          </div>
        </div>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-green-400/10 text-green-400 border border-green-400/20 hover:bg-green-400/20 transition-colors"
        >
          Profile <ExternalLink size={10} />
        </a>
      </div>

      {/* Hero banner */}
      <div className="relative rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-green-900/30 to-emerald-900/20 border border-green-500/10 p-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-green-400/5 to-transparent" />
        <div className="relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-green-500/20">
            <BookOpen size={28} className="text-white" />
          </div>
          <p className="text-white font-bold text-lg">Active GFG Coder</p>
          <p className="text-slate-400 text-sm mt-1">Practicing DSA & Problem Solving</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {highlights.map((h, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-xl p-3 text-center"
          >
            <div className="flex justify-center mb-1">{h.icon}</div>
            <div className="text-sm font-bold text-white">{h.value}</div>
            <div className="text-xs text-slate-500">{h.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Topics practiced */}
      <div className="mb-6">
        <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">Topics Practiced</p>
        <div className="flex flex-wrap gap-1.5">
          {topics.map((t) => (
            <span key={t} className="px-2 py-0.5 rounded-full text-xs bg-green-400/10 text-green-400 border border-green-400/20">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Notice + CTA */}
      <div className="mt-auto">
        <p className="text-xs text-slate-600 text-center mb-3">
          GFG does not provide a public API — live stats unavailable
        </p>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold hover:opacity-90 transition-opacity text-sm"
        >
          View Full GFG Profile <ExternalLink size={14} />
        </a>
      </div>
    </motion.div>
  );
}
