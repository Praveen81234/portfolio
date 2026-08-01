"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from "recharts";
import {
  Code2, Trophy, Flame, Target, Globe, ExternalLink,
  RefreshCw, AlertCircle, Zap, TrendingUp, Star, CheckCircle2
} from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { CodingStatsSkeleton } from "@/components/ui/SkeletonLoader";

// ===== Types =====
interface LeetCodeData {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  ranking: number;
  streak: number;
  totalActiveDays: number;
  contestRating: number;
  contestCount: number;
  contestGlobalRank: number;
  topPercentage: number;
  recentSubmissions: Array<{ title: string; statusDisplay: string; lang: string; timestamp: string }>;
  profileUrl: string;
}

interface GFGData {
  username: string;
  fullName: string;
  institute: string;
  totalSolved: number;
  codingScore: number;
  monthlyScore: number;
  instituteRank: string;
  globalRank: string;
  currentStreak: string;
  maxStreak: string;
  languages: string;
  schoolSolved: number;
  basicSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  profileUrl: string;
}

// ===== Helpers =====
const DIFFICULTY_COLORS = {
  Easy: "#00c896",
  Medium: "#ffb700",
  Hard: "#ff4757",
};

function StatCard({ label, value, icon: Icon, color }: {
  label: string; value: string | number; icon: React.ElementType; color: string;
}) {
  return (
    <div className={`glass rounded-xl p-4 border ${color} flex flex-col gap-2`}>
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-slate-400" />
        <span className="text-xs text-slate-400">{label}</span>
      </div>
      <span className="font-display text-xl font-bold text-white">
        {typeof value === "number" && value > 0 ? (
          <AnimatedCounter end={value} />
        ) : (
          value || "—"
        )}
      </span>
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
      <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center">
        <AlertCircle className="w-7 h-7 text-red-400" />
      </div>
      <p className="text-slate-400 text-sm max-w-xs">
        Couldn&apos;t load coding stats. The API may be temporarily unavailable.
      </p>
      <button
        onClick={onRetry}
        className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-white/10 text-slate-300 hover:text-white text-sm transition-colors"
      >
        <RefreshCw className="w-4 h-4" /> Retry
      </button>
    </div>
  );
}

// ===== LeetCode Panel =====
function LeetCodePanel() {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/leetcode", { cache: "no-store" });
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [retryCount]);

  const pieData = data
    ? [
        { name: "Easy", value: data.easySolved, color: DIFFICULTY_COLORS.Easy },
        { name: "Medium", value: data.mediumSolved, color: DIFFICULTY_COLORS.Medium },
        { name: "Hard", value: data.hardSolved, color: DIFFICULTY_COLORS.Hard },
      ]
    : [];

  if (loading) return <CodingStatsSkeleton />;
  if (error) return <ErrorState onRetry={() => setRetryCount(c => c + 1)} />;
  if (!data) return null;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
            <Code2 className="w-5 h-5 text-yellow-400" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-white">LeetCode</h3>
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neon-blue hover:underline flex items-center gap-1"
            >
              @{data.username} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        <span className="tech-badge !bg-yellow-500/10 !border-yellow-500/30 !text-yellow-400">
          Active
        </span>
      </div>

      {/* Total Solved Hero */}
      <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-2xl p-6 border border-yellow-500/20 text-center">
        <div className="font-display text-5xl font-bold text-white mb-1">
          <AnimatedCounter end={data.totalSolved} />
        </div>
        <p className="text-slate-400 text-sm">Problems Solved</p>
        {data.ranking > 0 && (
          <p className="text-yellow-400 text-xs mt-2 font-mono">
            Global Rank #{data.ranking.toLocaleString()}
          </p>
        )}
      </div>

      {/* Difficulty Breakdown */}
      <div className="grid grid-cols-3 gap-3">
        {(["Easy", "Medium", "Hard"] as const).map((diff) => {
          const key = diff.toLowerCase() + "Solved" as keyof LeetCodeData;
          const totalKey = "total" + diff as keyof LeetCodeData;
          const solved = data[key] as number;
          const total = data[totalKey] as number;
          const pct = total > 0 ? Math.round((solved / total) * 100) : 0;
          return (
            <div
              key={diff}
              className="glass rounded-xl p-3 text-center border border-white/5"
              style={{ borderColor: `${DIFFICULTY_COLORS[diff]}30` }}
            >
              <div className="text-xs mb-1" style={{ color: DIFFICULTY_COLORS[diff] }}>{diff}</div>
              <div className="font-display text-xl font-bold text-white">
                <AnimatedCounter end={solved} />
              </div>
              <div className="text-xs text-slate-500 mt-0.5">/{total}</div>
              <div className="mt-2 h-1 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
                  className="h-full rounded-full"
                  style={{ background: DIFFICULTY_COLORS[diff] }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Pie Chart */}
      {data.totalSolved > 0 && (
        <div className="glass rounded-xl p-4 border border-white/5">
          <p className="text-xs text-slate-400 mb-3 font-semibold">Difficulty Distribution</p>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#e2e8f0",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4">
            {pieData.map((e) => (
              <div key={e.name} className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: e.color }} />
                {e.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Extra Stats */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Contest Rating" value={data.contestRating || "—"} icon={Trophy} color="border-yellow-500/20" />
        <StatCard label="Contests" value={data.contestCount} icon={Star} color="border-blue-500/20" />
        <StatCard label="Streak (days)" value={data.streak} icon={Flame} color="border-orange-500/20" />
        <StatCard label="Active Days" value={data.totalActiveDays} icon={Target} color="border-green-500/20" />
      </div>

      {/* Recent Submissions */}
      {data.recentSubmissions.length > 0 && (
        <div className="glass rounded-xl p-4 border border-white/5">
          <p className="text-xs text-slate-400 mb-3 font-semibold">Recent Submissions</p>
          <div className="space-y-2">
            {data.recentSubmissions.map((sub, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="text-slate-300 truncate max-w-[60%]">{sub.title}</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-slate-500">{sub.lang}</span>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                    sub.statusDisplay === "Accepted"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "bg-red-500/20 text-red-400"
                  }`}>
                    {sub.statusDisplay}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <a
        href={data.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 py-3 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/20 transition-all text-sm font-semibold w-full"
      >
        View LeetCode Profile <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
}

// ===== GFG Panel =====
function GFGPanel() {
  const [data, setData] = useState<GFGData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("/api/gfg", { cache: "no-store" });
      const json = await res.json();
      if (json.data) {
        setData(json.data);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [retryCount]);

  const pieData = data ? [
    { name: "School", value: data.schoolSolved + data.basicSolved, color: "#00c896" },
    { name: "Easy", value: data.easySolved, color: "#00b4d8" },
    { name: "Medium", value: data.mediumSolved, color: "#ffb700" },
    { name: "Hard", value: data.hardSolved, color: "#ff4757" },
  ].filter(d => d.value > 0) : [];

  if (loading) return <CodingStatsSkeleton />;
  if (error) return <ErrorState onRetry={() => setRetryCount(c => c + 1)} />;
  if (!data) return null;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
            <Globe className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-white">GeeksforGeeks</h3>
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-neon-blue hover:underline flex items-center gap-1"
            >
              @{data.username} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
        <span className="tech-badge !bg-emerald-500/10 !border-emerald-500/30 !text-emerald-400">
          Active
        </span>
      </div>

      {/* Total Hero */}
      <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl p-6 border border-emerald-500/20 text-center">
        <div className="font-display text-5xl font-bold text-white mb-1">
          <AnimatedCounter end={data.totalSolved} />
        </div>
        <p className="text-slate-400 text-sm">Problems Solved</p>
        {data.codingScore > 0 && (
          <p className="text-emerald-400 text-xs mt-2 font-mono">
            Coding Score: {data.codingScore}
          </p>
        )}
      </div>

      {/* Difficulty */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { label: "School/Basic", value: data.schoolSolved + data.basicSolved, color: "#00c896" },
          { label: "Easy", value: data.easySolved, color: "#00b4d8" },
          { label: "Medium", value: data.mediumSolved, color: "#ffb700" },
          { label: "Hard", value: data.hardSolved, color: "#ff4757" },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className="glass rounded-xl p-3 text-center border border-white/5"
            style={{ borderColor: `${color}30` }}
          >
            <div className="text-xs mb-1" style={{ color }}>{label}</div>
            <div className="font-display text-xl font-bold text-white">
              <AnimatedCounter end={value} />
            </div>
          </div>
        ))}
      </div>

      {/* Pie Chart */}
      {pieData.length > 0 && (
        <div className="glass rounded-xl p-4 border border-white/5">
          <p className="text-xs text-slate-400 mb-3 font-semibold">Difficulty Distribution</p>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", color: "#e2e8f0", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center flex-wrap gap-3">
            {pieData.map((e) => (
              <div key={e.name} className="flex items-center gap-1.5 text-xs text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: e.color }} />
                {e.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Coding Score" value={data.codingScore} icon={Trophy} color="border-emerald-500/20" />
        <StatCard label="Institute Rank" value={data.instituteRank} icon={TrendingUp} color="border-blue-500/20" />
        <StatCard label="Current Streak" value={data.currentStreak} icon={Flame} color="border-orange-500/20" />
        <StatCard label="Max Streak" value={data.maxStreak} icon={Star} color="border-yellow-500/20" />
      </div>

      {data.institute && (
        <div className="glass rounded-xl p-4 border border-white/5 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <div>
            <p className="text-xs text-slate-500">Institute</p>
            <p className="text-white text-sm font-semibold">{data.institute}</p>
          </div>
        </div>
      )}

      <a
        href={data.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all text-sm font-semibold w-full"
      >
        View GFG Profile <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
}

// ===== Main Section =====
export default function CodingProfiles() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="coding" className="relative py-24 overflow-hidden">
      <div className="blob w-96 h-96 bg-neon-blue top-0 left-0 opacity-5" />
      <div className="blob w-80 h-80 bg-neon-green bottom-0 right-0 opacity-5" style={{ animationDelay: "3s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-tag">
            <Zap className="w-3 h-3" /> Coding Profiles
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-4">
            Live <span className="gradient-text">Coding Stats</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Real-time statistics fetched live from LeetCode and GeeksforGeeks.
            Updated every 24 hours automatically.
          </p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400 font-mono">Live Data</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <div className="glass gradient-border rounded-2xl p-6">
            <LeetCodePanel />
          </div>
          <div className="glass gradient-border rounded-2xl p-6">
            <GFGPanel />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
