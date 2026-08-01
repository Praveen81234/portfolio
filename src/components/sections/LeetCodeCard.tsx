'use client';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, RefreshCw, AlertCircle } from 'lucide-react';
import { useLeetCode } from '@/hooks/useCodingStats';
import { StatCardSkeleton } from '@/components/ui/Skeleton';
import { formatNumber, timeAgo } from '@/lib/utils';

function CircleProgress({ value, max, color, size = 80 }: { value: number; max: number; color: string; size?: number }) {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = max > 0 ? Math.min(value / max, 1) : 0;

  return (
    <div ref={ref} className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={4} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={inView ? { strokeDashoffset: circumference * (1 - pct) } : {}}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-sm font-bold text-white">
          {inView ? <CountUp end={value} duration={1.5} /> : 0}
        </div>
        <div className="text-xs text-slate-500">{max}</div>
      </div>
    </div>
  );
}

export default function LeetCodeCard() {
  const { data, loading, error, refetch } = useLeetCode();
  const username = process.env.NEXT_PUBLIC_LEETCODE_USERNAME || 'Praveen_humnabade';

  if (loading) {
    return (
      <div className="glass-strong rounded-3xl p-6 gradient-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl shimmer bg-dark-600" />
          <div className="space-y-2">
            <div className="h-4 w-24 shimmer rounded bg-dark-600" />
            <div className="h-3 w-16 shimmer rounded bg-dark-600" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[...Array(6)].map((_, i) => <StatCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="glass-strong rounded-3xl p-6 gradient-border flex flex-col items-center justify-center gap-4 min-h-64">
        <AlertCircle size={32} className="text-slate-500" />
        <p className="text-slate-400 text-sm text-center">Unable to load LeetCode stats</p>
        <button onClick={refetch} className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm text-neon-blue border border-neon-blue/20 hover:bg-neon-blue/10 transition-colors">
          <RefreshCw size={14} /> Retry
        </button>
      </div>
    );
  }

  const diffStats = [
    { label: 'Easy', solved: data.easySolved, total: data.easyTotal, color: '#22c55e' },
    { label: 'Medium', solved: data.mediumSolved, total: data.mediumTotal, color: '#f59e0b' },
    { label: 'Hard', solved: data.hardSolved, total: data.hardTotal, color: '#ef4444' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-strong rounded-3xl p-6 gradient-border hover:glow-blue transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center font-black text-white text-sm">
            LC
          </div>
          <div>
            <h3 className="font-bold text-white">LeetCode</h3>
            <p className="text-xs text-slate-500 font-mono">@{username}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={refetch} className="text-slate-500 hover:text-neon-blue transition-colors p-1" aria-label="Refresh">
            <RefreshCw size={14} />
          </button>
          <a href={`https://leetcode.com/u/${username}`} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 hover:bg-yellow-400/20 transition-colors">
            Profile <ExternalLink size={10} />
          </a>
        </div>
      </div>

      {/* Total solved hero */}
      <div className="text-center mb-6 p-4 rounded-2xl bg-dark-700/50">
        <div className="text-5xl font-black gradient-text mb-1">
          <CountUp end={data.totalSolved} duration={2} />
        </div>
        <p className="text-slate-400 text-sm">Total Problems Solved</p>
        {data.acceptanceRate > 0 && (
          <p className="text-xs text-slate-500 mt-1">Acceptance Rate: <span className="text-neon-blue">{data.acceptanceRate}%</span></p>
        )}
      </div>

      {/* Difficulty circles */}
      <div className="flex justify-around mb-6">
        {diffStats.map((d) => (
          <div key={d.label} className="flex flex-col items-center gap-2">
            <CircleProgress value={d.solved} max={d.total} color={d.color} size={72} />
            <span className="text-xs font-medium" style={{ color: d.color }}>{d.label}</span>
          </div>
        ))}
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {[
          { label: 'Global Rank', value: data.ranking > 0 ? formatNumber(data.ranking) : 'N/A', icon: '🌍' },
          { label: 'Contest Rating', value: data.contestRating > 0 ? data.contestRating : 'N/A', icon: '🏆' },
          { label: 'Contests', value: data.contestsAttended, icon: '🎯' },
          { label: 'Reputation', value: data.reputation, icon: '⭐' },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-xl p-3 text-center">
            <div className="text-lg mb-0.5">{stat.icon}</div>
            <div className="text-sm font-bold text-white">{stat.value}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Languages */}
      {data.languages && data.languages.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">Top Languages</p>
          <div className="flex flex-wrap gap-2">
            {data.languages.map((l) => (
              <span key={l.languageName} className="px-2 py-1 rounded-lg text-xs bg-dark-700 text-slate-300 border border-white/5">
                {l.languageName} <span className="text-neon-blue">{l.problemsSolved}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recent submissions */}
      {data.recentSubmissions && data.recentSubmissions.length > 0 && (
        <div>
          <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">Recent Accepted</p>
          <div className="space-y-1.5">
            {data.recentSubmissions.slice(0, 3).map((s, i) => (
              <div key={i} className="flex items-center justify-between text-xs glass rounded-lg px-3 py-2">
                <a href={`https://leetcode.com/problems/${s.titleSlug}`} target="_blank" rel="noopener noreferrer"
                  className="text-slate-300 hover:text-neon-blue transition-colors truncate max-w-[60%]">
                  {s.title}
                </a>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-slate-500 font-mono">{s.lang}</span>
                  <span className="text-slate-600">{timeAgo(s.timestamp)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
