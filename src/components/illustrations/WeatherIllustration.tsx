export default function WeatherIllustration() {
  return (
    <svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="w-bg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#0d1f3c" />
          <stop offset="100%" stopColor="#030712" />
        </radialGradient>
        <radialGradient id="w-sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="w-blue-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
        </radialGradient>
        <filter id="w-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="w-card" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="w-cloud" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      <rect width="400" height="220" fill="url(#w-bg)" />
      <ellipse cx="320" cy="55" rx="80" ry="80" fill="url(#w-sun-glow)" />
      <ellipse cx="90" cy="160" rx="70" ry="70" fill="url(#w-blue-glow)" />

      {/* Stars */}
      {[[30,18],[70,30],[120,12],[200,8],[260,22],[350,15],[385,38]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="1" fill="#fff" opacity="0.35" />
      ))}

      {/* Sun */}
      <g filter="url(#w-glow)">
        <circle cx="318" cy="52" r="20" fill="#fbbf24" opacity="0.92" />
        {[0,45,90,135,180,225,270,315].map((a,i) => {
          const r = (a*Math.PI)/180;
          return <line key={i} x1={318+Math.cos(r)*26} y1={52+Math.sin(r)*26} x2={318+Math.cos(r)*34} y2={52+Math.sin(r)*34} stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />;
        })}
      </g>

      {/* Main cloud */}
      <g filter="url(#w-glow)">
        <ellipse cx="168" cy="82" rx="54" ry="27" fill="url(#w-cloud)" />
        <ellipse cx="138" cy="93" rx="37" ry="21" fill="url(#w-cloud)" />
        <ellipse cx="198" cy="90" rx="31" ry="19" fill="url(#w-cloud)" />
        <ellipse cx="168" cy="98" rx="54" ry="17" fill="url(#w-cloud)" />
      </g>

      {/* Small cloud */}
      <ellipse cx="78" cy="68" rx="26" ry="13" fill="#94a3b8" opacity="0.4" />
      <ellipse cx="63" cy="74" rx="17" ry="10" fill="#94a3b8" opacity="0.4" />
      <ellipse cx="93" cy="73" rx="15" ry="9" fill="#94a3b8" opacity="0.4" />

      {/* Rain */}
      {[[152,116],[163,124],[174,118],[185,126],[196,113],[143,128],[204,120]].map(([x,y],i) => (
        <line key={i} x1={x} y1={y} x2={x-3} y2={y+10} stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
      ))}

      {/* Main card */}
      <rect x="18" y="114" width="132" height="92" rx="12" fill="url(#w-card)" stroke="#00d4ff" strokeWidth="0.5" strokeOpacity="0.3" />
      <text x="32" y="144" fill="#fff" fontSize="30" fontWeight="800" fontFamily="monospace">24°</text>
      <text x="32" y="160" fill="#64748b" fontSize="8" fontFamily="sans-serif">CELSIUS</text>
      <text x="32" y="175" fill="#00d4ff" fontSize="9" fontFamily="sans-serif">Partly Cloudy</text>
      <text x="32" y="190" fill="#64748b" fontSize="8" fontFamily="sans-serif">Mumbai, India</text>
      {[0,1,2,3].map(i => (
        <rect key={i} x={32+i*18} y={196} width="12" height={[8,13,6,10][i]} rx="2" fill="#00d4ff" opacity={0.25+i*0.15} />
      ))}

      {/* Forecast */}
      {[
        {x:162,label:'MON',temp:'28°',color:'#fbbf24',icon:'☀'},
        {x:218,label:'TUE',temp:'22°',color:'#94a3b8',icon:'⛅'},
        {x:274,label:'WED',temp:'18°',color:'#00d4ff',icon:'🌧'},
        {x:330,label:'THU',temp:'16°',color:'#b44fff',icon:'⛈'},
      ].map(({x,label,temp,color,icon}) => (
        <g key={label}>
          <rect x={x} y="138" width="48" height="68" rx="10" fill="url(#w-card)" stroke={color} strokeWidth="0.5" strokeOpacity="0.4" />
          <text x={x+24} y="154" fill="#64748b" fontSize="7" textAnchor="middle" fontFamily="sans-serif">{label}</text>
          <text x={x+24} y="174" fontSize="15" textAnchor="middle">{icon}</text>
          <text x={x+24} y="194" fill={color} fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="monospace">{temp}</text>
        </g>
      ))}

      {/* Stats bar */}
      <rect x="162" y="114" width="222" height="20" rx="6" fill="url(#w-card)" stroke="#fff" strokeWidth="0.2" strokeOpacity="0.1" />
      <text x="172" y="127" fill="#64748b" fontSize="8" fontFamily="sans-serif">💧 68%  💨 12km/h  👁 10km</text>

      <line x1="18" y1="219" x2="382" y2="219" stroke="#00d4ff" strokeWidth="0.8" opacity="0.15" />
    </svg>
  );
}
