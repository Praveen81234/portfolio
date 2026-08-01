"use client";

import { motion } from "framer-motion";

interface SkeletonLoaderProps {
  className?: string;
  lines?: number;
}

export function SkeletonBlock({ className = "" }: { className?: string }) {
  return (
    <div className={`skeleton rounded-lg ${className}`} />
  );
}

export function CodingStatsSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {[0, 1].map((i) => (
        <div key={i} className="glass gradient-border rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="w-12 h-12 rounded-xl" />
            <div className="flex-1 space-y-2">
              <SkeletonBlock className="w-32 h-5" />
              <SkeletonBlock className="w-20 h-3" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[0,1,2].map(j => (
              <SkeletonBlock key={j} className="h-20 rounded-xl" />
            ))}
          </div>
          <SkeletonBlock className="h-48 rounded-xl" />
        </div>
      ))}
    </div>
  );
}

export default SkeletonBlock;
