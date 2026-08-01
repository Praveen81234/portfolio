"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimal?: boolean;
  className?: string;
}

export default function AnimatedCounter({
  end,
  duration = 2000,
  suffix = "",
  prefix = "",
  decimal = false,
  className = "",
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;

    const startTime = Date.now();
    const startValue = 0;
    const endValue = end;

    const update = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (endValue - startValue) * eased;

      setCount(decimal ? Math.round(current * 100) / 100 : Math.floor(current));

      if (progress < 1) requestAnimationFrame(update);
      else setCount(endValue);
    };

    requestAnimationFrame(update);
  }, [isInView, end, duration, decimal]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {decimal ? count.toFixed(2) : count}
      {suffix}
    </span>
  );
}
