export default function ObjectDetectionIllustration() {
  return (
    <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="od-bg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#0a1628" />
          <stop offset="100%" stopColor="#030712" />
        </radialGradient>
        <radialGradient id="od-glow1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="od-glow2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b44fff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#b44fff" stopOpacity="0" />
        </radialGradient>
        <filter id="od-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="od-card" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="od-cam" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0d1f3c" />
        </linearGradient>
      </defs>

      <rect width="400" height="220" fill="url(#od-bg)" />
      <ellipse cx="200" cy="110" rx="140" ry="100" fill="url(#od-glow1)" />
      <ellipse cx="340" cy="60" rx="80" ry="80" fill="url(#od-glow2)" />

      {/* Scan lines */}
      {[40,60,80,100,120,140,160,180].map((y,i) => (
        <line key={i} x1="80" y1={y} x2="320" y2={y} stroke="#00d4ff" strokeWidth="0.3" opacity="0.06" />
      ))}

      {/* Camera body */}
      <g filter="url(#od-glow)">
        <rect x="20" y="75" width="90" height="65" rx="10" fill="url(#od-cam)" stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.5" />
        {/* Lens */}
        <circle cx="65" cy="107" r="22" fill="#030712" stroke="#00d4ff" strokeWidth="1" strokeOpacity="0.6" />
        <circle cx="65" cy="107" r="16" fill="#0a1628" stroke="#00d4ff" strokeWidth="0.6" strokeOpacity="0.4" />
        <circle cx="65" cy="107" r="10" fill="#00d4ff" opacity="0.15" />
        <circle cx="65" cy="107" r="5" fill="#00d4ff" opacity="0.4" />
        <circle cx="60" cy="102" r="2" fill="#fff" opacity="0.3" />
        {/* Flash */}
        <rect x="96" y="80" width="8" height="5" rx="2" fill="#fbbf24" opacity="0.6" />
        {/* Shutter button */}
        <circle cx="100" cy="92" r="4" fill="#64748b" opacity="0.6" />
        {/* Viewfinder */}
        <rect x="26" y="80" width="20" height="14" rx="3" fill="#0a1628" stroke="#64748b" strokeWidth="0.5" strokeOpacity="0.4" />
      </g>

      {/* Camera beam */}
      <polygon points="110,90 110,124 160,140 160,74" fill="#00d4ff" opacity="0.04" />
      <line x1="110" y1="90" x2="160" y2="74" stroke="#00d4ff" strokeWidth="0.5" opacity="0.2" strokeDasharray="3,3" />
      <line x1="110" y1="124" x2="160" y2="140" stroke="#00d4ff" strokeWidth="0.5" opacity="0.2" strokeDasharray="3,3" />

      {/* Main detection frame */}
      <rect x="160" y="40" width="200" height="150" rx="4" fill="url(#od-card)" stroke="#00d4ff" strokeWidth="0.5" strokeOpacity="0.2" />

      {/* Crosshair */}
      <line x1="255" y1="40" x2="255" y2="190" stroke="#00d4ff" strokeWidth="0.4" opacity="0.15" />
      <line x1="160" y1="115" x2="360" y2="115" stroke="#00d4ff" strokeWidth="0.4" opacity="0.15" />

      {/* Bounding box 1 — Person */}
      <g filter="url(#od-glow)">
        <rect x="175" y="55" width="60" height="90" rx="3" fill="none" stroke="#22c55e" strokeWidth="1.5" />
        {/* Corner markers */}
        {[[175,55],[235,55],[175,145],[235,145]].map(([bx,by],i) => (
          <g key={i}>
            <line x1={bx} y1={by} x2={bx+(i%2===0?8:-8)} y2={by} stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
            <line x1={bx} y1={by} x2={bx} y2={by+(i<2?8:-8)} stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ))}
        <rect x="175" y="45" width="60" height="12" rx="3" fill="#22c55e" opacity="0.85" />
        <text x="205" y="54" fill="#030712" fontSize="7" textAnchor="middle" fontWeight="800" fontFamily="monospace">PERSON 97%</text>
      </g>

      {/* Bounding box 2 — Object */}
      <g filter="url(#od-glow)">
        <rect x="255" y="80" width="75" height="55" rx="3" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
        {[[255,80],[330,80],[255,135],[330,135]].map(([bx,by],i) => (
          <g key={i}>
            <line x1={bx} y1={by} x2={bx+(i%2===0?7:-7)} y2={by} stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
            <line x1={bx} y1={by} x2={bx} y2={by+(i<2?7:-7)} stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ))}
        <rect x="255" y="70" width="75" height="12" rx="3" fill="#f59e0b" opacity="0.85" />
        <text x="292" y="79" fill="#030712" fontSize="7" textAnchor="middle" fontWeight="800" fontFamily="monospace">LAPTOP 89%</text>
      </g>

      {/* Bounding box 3 — small */}
      <rect x="270" y="148" width="50" height="32" rx="3" fill="none" stroke="#b44fff" strokeWidth="1.2" opacity="0.8" />
      <rect x="270" y="138" width="50" height="12" rx="3" fill="#b44fff" opacity="0.8" />
      <text x="295" y="147" fill="#fff" fontSize="6.5" textAnchor="middle" fontWeight="800" fontFamily="monospace">PHONE 82%</text>

      {/* Stats panel */}
      <rect x="162" y="168" width="90" height="18" rx="5" fill="url(#od-card)" stroke="#00d4ff" strokeWidth="0.4" strokeOpacity="0.3" />
      <text x="207" y="180" fill="#00d4ff" fontSize="7" textAnchor="middle" fontFamily="monospace">3 objects detected</text>

      {/* FPS counter */}
      <rect x="320" y="168" width="38" height="18" rx="5" fill="url(#od-card)" stroke="#22c55e" strokeWidth="0.4" strokeOpacity="0.4" />
      <text x="339" y="180" fill="#22c55e" fontSize="7" textAnchor="middle" fontFamily="monospace">30fps</text>

      {/* Scan animation line */}
      <line x1="160" y1="90" x2="360" y2="90" stroke="#00d4ff" strokeWidth="1" opacity="0.3" strokeDasharray="4,4" />

      <line x1="18" y1="219" x2="382" y2="219" stroke="#00d4ff" strokeWidth="0.8" opacity="0.15" />
    </svg>
  );
}
