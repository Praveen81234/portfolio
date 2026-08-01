export default function TextClassificationIllustration() {
  const nodes = [
    // Input layer
    {x:50,y:60,r:8,color:'#00d4ff',layer:0},
    {x:50,y:95,r:8,color:'#00d4ff',layer:0},
    {x:50,y:130,r:8,color:'#00d4ff',layer:0},
    {x:50,y:165,r:8,color:'#00d4ff',layer:0},
    // Hidden layer 1
    {x:140,y:72,r:9,color:'#b44fff',layer:1},
    {x:140,y:110,r:9,color:'#b44fff',layer:1},
    {x:140,y:148,r:9,color:'#b44fff',layer:1},
    // Hidden layer 2
    {x:230,y:85,r:9,color:'#b44fff',layer:2},
    {x:230,y:125,r:9,color:'#b44fff',layer:2},
    // Output layer
    {x:310,y:75,r:8,color:'#22c55e',layer:3},
    {x:310,y:112,r:8,color:'#f59e0b',layer:3},
    {x:310,y:149,r:8,color:'#ef4444',layer:3},
  ];

  const connections: [number,number][] = [
    [0,4],[0,5],[0,6],[1,4],[1,5],[1,6],[2,4],[2,5],[2,6],[3,4],[3,5],[3,6],
    [4,7],[4,8],[5,7],[5,8],[6,7],[6,8],
    [7,9],[7,10],[7,11],[8,9],[8,10],[8,11],
  ];

  return (
    <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="tc-bg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#0f0a1e" />
          <stop offset="100%" stopColor="#030712" />
        </radialGradient>
        <radialGradient id="tc-glow1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#b44fff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#b44fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tc-glow2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
        <filter id="tc-node-glow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="tc-card" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect width="400" height="220" fill="url(#tc-bg)" />
      <ellipse cx="180" cy="110" rx="130" ry="100" fill="url(#tc-glow1)" />
      <ellipse cx="50" cy="110" rx="60" ry="80" fill="url(#tc-glow2)" />

      {/* Neural connections */}
      {connections.map(([a,b],i) => (
        <line key={i}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke={nodes[a].color} strokeWidth="0.6" opacity="0.18"
        />
      ))}

      {/* Active connections highlight */}
      {[[0,4],[4,7],[7,9]].map(([a,b],i) => (
        <line key={`h${i}`}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke="#00d4ff" strokeWidth="1.2" opacity="0.5"
        />
      ))}

      {/* Nodes */}
      <g filter="url(#tc-node-glow)">
        {nodes.map((n,i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r={n.r+4} fill={n.color} opacity="0.08" />
            <circle cx={n.x} cy={n.y} r={n.r} fill={n.color} opacity="0.85" />
            <circle cx={n.x} cy={n.y} r={n.r-3} fill="#030712" opacity="0.6" />
          </g>
        ))}
      </g>

      {/* Layer labels */}
      <text x="50" y="195" fill="#64748b" fontSize="7" textAnchor="middle" fontFamily="monospace">INPUT</text>
      <text x="140" y="195" fill="#64748b" fontSize="7" textAnchor="middle" fontFamily="monospace">HIDDEN</text>
      <text x="230" y="195" fill="#64748b" fontSize="7" textAnchor="middle" fontFamily="monospace">HIDDEN</text>
      <text x="310" y="195" fill="#64748b" fontSize="7" textAnchor="middle" fontFamily="monospace">OUTPUT</text>

      {/* Output labels */}
      {[
        {y:75,label:'Positive',color:'#22c55e'},
        {y:112,label:'Neutral',color:'#f59e0b'},
        {y:149,label:'Negative',color:'#ef4444'},
      ].map(({y,label,color})=>(
        <g key={label}>
          <rect x="324" y={y-8} width="52" height="16" rx="6" fill={color} opacity="0.12" stroke={color} strokeWidth="0.5" strokeOpacity="0.5" />
          <text x="350" y={y+4} fill={color} fontSize="8" textAnchor="middle" fontWeight="700" fontFamily="sans-serif">{label}</text>
        </g>
      ))}

      {/* Floating document cards */}
      <g>
        <rect x="340" y="18" width="52" height="38" rx="6" fill="url(#tc-card)" stroke="#00d4ff" strokeWidth="0.5" strokeOpacity="0.3" />
        <rect x="346" y="25" width="40" height="2.5" rx="1" fill="#64748b" opacity="0.5" />
        <rect x="346" y="31" width="32" height="2.5" rx="1" fill="#64748b" opacity="0.4" />
        <rect x="346" y="37" width="36" height="2.5" rx="1" fill="#64748b" opacity="0.3" />
        <rect x="346" y="43" width="24" height="2.5" rx="1" fill="#00d4ff" opacity="0.4" />
        <text x="366" y="52" fill="#00d4ff" fontSize="6" textAnchor="middle" fontFamily="monospace">TF-IDF</text>
      </g>

      <g>
        <rect x="340" y="165" width="52" height="38" rx="6" fill="url(#tc-card)" stroke="#b44fff" strokeWidth="0.5" strokeOpacity="0.3" />
        <rect x="346" y="172" width="40" height="2.5" rx="1" fill="#64748b" opacity="0.5" />
        <rect x="346" y="178" width="28" height="2.5" rx="1" fill="#64748b" opacity="0.4" />
        <rect x="346" y="184" width="34" height="2.5" rx="1" fill="#64748b" opacity="0.3" />
        <rect x="346" y="190" width="20" height="2.5" rx="1" fill="#b44fff" opacity="0.4" />
        <text x="366" y="199" fill="#b44fff" fontSize="6" textAnchor="middle" fontFamily="monospace">NLP</text>
      </g>

      {/* Accuracy badge */}
      <rect x="340" y="92" width="52" height="30" rx="8" fill="url(#tc-card)" stroke="#22c55e" strokeWidth="0.6" strokeOpacity="0.5" />
      <text x="366" y="104" fill="#22c55e" fontSize="7" textAnchor="middle" fontFamily="monospace">ACC</text>
      <text x="366" y="116" fill="#22c55e" fontSize="11" textAnchor="middle" fontWeight="800" fontFamily="monospace">94%</text>

      <line x1="18" y1="219" x2="382" y2="219" stroke="#b44fff" strokeWidth="0.8" opacity="0.15" />
    </svg>
  );
}
