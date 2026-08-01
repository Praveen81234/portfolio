export default function LostFoundIllustration() {
  return (
    <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="lf-bg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1a0d2e" />
          <stop offset="100%" stopColor="#030712" />
        </radialGradient>
        <radialGradient id="lf-purple-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b44fff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#b44fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lf-blue-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
        <filter id="lf-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="lf-card" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="lf-box" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b44fff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="lf-box-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c084fc" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      <rect width="400" height="220" fill="url(#lf-bg)" />
      <ellipse cx="200" cy="110" rx="120" ry="100" fill="url(#lf-purple-glow)" />
      <ellipse cx="320" cy="160" rx="70" ry="70" fill="url(#lf-blue-glow)" />

      {/* Grid dots */}
      {Array.from({length:6},(_,row)=>Array.from({length:10},(_,col)=>(
        <circle key={`${row}-${col}`} cx={20+col*40} cy={20+row*36} r="0.8" fill="#fff" opacity="0.06" />
      )))}

      {/* 3D Box */}
      <g filter="url(#lf-glow)">
        {/* Front face */}
        <rect x="130" y="95" width="80" height="70" rx="4" fill="url(#lf-box)" stroke="#b44fff" strokeWidth="0.8" strokeOpacity="0.6" />
        {/* Top face */}
        <polygon points="130,95 170,75 250,75 210,95" fill="url(#lf-box-top)" stroke="#c084fc" strokeWidth="0.8" strokeOpacity="0.5" />
        {/* Right face */}
        <polygon points="210,95 250,75 250,145 210,165" fill="#7c3aed" opacity="0.5" stroke="#b44fff" strokeWidth="0.8" strokeOpacity="0.4" />
        {/* Box tape */}
        <line x1="130" y1="130" x2="210" y2="130" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.4" />
        <line x1="170" y1="95" x2="170" y2="165" stroke="#e2e8f0" strokeWidth="1.5" opacity="0.4" />
        {/* Question mark on box */}
        <text x="155" y="125" fill="#e2e8f0" fontSize="22" fontWeight="900" fontFamily="monospace" opacity="0.6">?</text>
      </g>

      {/* Location pin */}
      <g filter="url(#lf-glow)" transform="translate(240, 55)">
        <ellipse cx="0" cy="0" rx="16" ry="16" fill="#00d4ff" opacity="0.15" />
        <path d="M0,-18 C-10,-18 -18,-10 -18,0 C-18,12 0,28 0,28 C0,28 18,12 18,0 C18,-10 10,-18 0,-18 Z" fill="#00d4ff" opacity="0.8" />
        <circle cx="0" cy="0" r="6" fill="#030712" opacity="0.9" />
      </g>

      {/* Search bar */}
      <rect x="18" y="18" width="100" height="28" rx="14" fill="url(#lf-card)" stroke="#00d4ff" strokeWidth="0.6" strokeOpacity="0.4" />
      <circle cx="36" cy="32" r="7" fill="none" stroke="#00d4ff" strokeWidth="1.5" opacity="0.7" />
      <line x1="41" y1="37" x2="46" y2="42" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <text x="52" y="36" fill="#64748b" fontSize="8" fontFamily="sans-serif">Search items...</text>

      {/* Notification bell */}
      <g transform="translate(350, 35)" filter="url(#lf-glow)">
        <path d="M0,-14 C-8,-14 -14,-8 -14,0 L-14,8 L-18,12 L18,12 L14,8 L14,0 C14,-8 8,-14 0,-14 Z" fill="#b44fff" opacity="0.7" />
        <rect x="-4" y="12" width="8" height="4" rx="2" fill="#b44fff" opacity="0.7" />
        <circle cx="10" cy="-12" r="5" fill="#ef4444" />
        <text x="10" y="-9" fill="#fff" fontSize="6" textAnchor="middle" fontWeight="700">3</text>
      </g>

      {/* Item cards */}
      {[
        {x:18, y:58, label:'Lost: Wallet', color:'#ef4444', status:'LOST'},
        {x:18, y:108, label:'Found: Keys', color:'#22c55e', status:'FOUND'},
        {x:18, y:158, label:'Lost: Laptop', color:'#f59e0b', status:'LOST'},
      ].map(({x,y,label,color,status})=>(
        <g key={label}>
          <rect x={x} y={y} width="100" height="38" rx="8" fill="url(#lf-card)" stroke={color} strokeWidth="0.5" strokeOpacity="0.4" />
          <rect x={x+8} y={y+8} width="6" height="6" rx="1" fill={color} opacity="0.8" />
          <text x={x+20} y={y+15} fill="#e2e8f0" fontSize="8" fontFamily="sans-serif">{label}</text>
          <rect x={x+8} y={y+22} width="30" height="10" rx="4" fill={color} opacity="0.2" />
          <text x={x+23} y={y+30} fill={color} fontSize="7" textAnchor="middle" fontWeight="700">{status}</text>
        </g>
      ))}

      {/* Mobile screen */}
      <rect x="290" y="90" width="88" height="118" rx="10" fill="url(#lf-card)" stroke="#b44fff" strokeWidth="0.8" strokeOpacity="0.5" />
      <rect x="298" y="100" width="72" height="98" rx="6" fill="#0a0f1e" opacity="0.8" />
      <circle cx="334" cy="96" r="3" fill="#64748b" opacity="0.5" />
      {/* App content */}
      <text x="334" y="118" fill="#b44fff" fontSize="8" textAnchor="middle" fontWeight="700" fontFamily="sans-serif">Lost & Found</text>
      <rect x="304" y="122" width="60" height="16" rx="4" fill="#b44fff" opacity="0.15" stroke="#b44fff" strokeWidth="0.4" strokeOpacity="0.4" />
      <text x="334" y="133" fill="#94a3b8" fontSize="6" textAnchor="middle">Search items...</text>
      {[0,1,2].map(i=>(
        <g key={i}>
          <rect x="304" y={142+i*22} width="60" height="18" rx="4" fill="url(#lf-card)" stroke="#ffffff" strokeWidth="0.2" strokeOpacity="0.1" />
          <circle cx="312" cy={151+i*22} r="4" fill={['#ef4444','#22c55e','#f59e0b'][i]} opacity="0.7" />
          <rect x="320" y={147+i*22} width="35" height="3" rx="1" fill="#64748b" opacity="0.5" />
          <rect x="320" y={153+i*22} width="22" height="2" rx="1" fill="#64748b" opacity="0.3" />
        </g>
      ))}

      <line x1="18" y1="219" x2="382" y2="219" stroke="#b44fff" strokeWidth="0.8" opacity="0.15" />
    </svg>
  );
}
