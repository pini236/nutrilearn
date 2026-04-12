export function MacroIllustration() {
  return (
    <div className="w-full rounded-xl overflow-hidden mb-3" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
      <svg width="100%" viewBox="0 0 267 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="ibg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0c1628" />
            <stop offset="100%" stopColor="#040a18" />
          </radialGradient>
          <filter id="fg"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <filter id="fb"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <filter id="fa"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect width="267" height="120" fill="url(#ibg)" />
        <line x1="89" y1="58" x2="134" y2="58" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2" strokeDasharray="4,4" />
        <line x1="134" y1="58" x2="178" y2="58" stroke="rgba(255,255,255,0.07)" strokeWidth="1.2" strokeDasharray="4,4" />
        {/* Protein */}
        <g filter="url(#fg)">
          <circle cx="89" cy="58" r="30" fill="rgba(34,197,94,0.05)" stroke="rgba(34,197,94,0.18)" strokeWidth="0.8" />
          <circle cx="89" cy="58" r="19" fill="rgba(34,197,94,0.1)" stroke="rgba(34,197,94,0.4)" strokeWidth="1.2" />
          <circle cx="73" cy="46" r="4" fill="#22C55E" opacity="0.9" />
          <circle cx="105" cy="51" r="3" fill="#22C55E" opacity="0.75" />
          <circle cx="77" cy="72" r="3" fill="#22C55E" opacity="0.7" />
          <text x="89" y="55" textAnchor="middle" fill="#22C55E" fontSize="12" fontWeight="700" fontFamily="Space Grotesk,sans-serif">P</text>
          <text x="89" y="66" textAnchor="middle" fill="rgba(34,197,94,0.55)" fontSize="7.5" fontFamily="DM Sans,sans-serif">PROTEIN</text>
        </g>
        {/* Carbs */}
        <g filter="url(#fb)">
          <circle cx="134" cy="58" r="24" fill="rgba(59,130,246,0.05)" stroke="rgba(59,130,246,0.18)" strokeWidth="0.8" />
          <circle cx="134" cy="58" r="15" fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.4)" strokeWidth="1.2" />
          <circle cx="121" cy="47" r="3" fill="#3B82F6" opacity="0.9" />
          <circle cx="148" cy="50" r="2.5" fill="#3B82F6" opacity="0.75" />
          <text x="134" y="55" textAnchor="middle" fill="#3B82F6" fontSize="12" fontWeight="700" fontFamily="Space Grotesk,sans-serif">C</text>
          <text x="134" y="66" textAnchor="middle" fill="rgba(59,130,246,0.55)" fontSize="7.5" fontFamily="DM Sans,sans-serif">CARBS</text>
        </g>
        {/* Fat */}
        <g filter="url(#fa)">
          <circle cx="178" cy="58" r="28" fill="rgba(245,158,11,0.05)" stroke="rgba(245,158,11,0.18)" strokeWidth="0.8" />
          <circle cx="178" cy="58" r="17" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.4)" strokeWidth="1.2" />
          <circle cx="162" cy="46" r="4" fill="#F59E0B" opacity="0.9" />
          <circle cx="195" cy="50" r="3" fill="#F59E0B" opacity="0.75" />
          <circle cx="192" cy="70" r="3" fill="#F59E0B" opacity="0.7" />
          <text x="178" y="55" textAnchor="middle" fill="#F59E0B" fontSize="12" fontWeight="700" fontFamily="Space Grotesk,sans-serif">F</text>
          <text x="178" y="66" textAnchor="middle" fill="rgba(245,158,11,0.55)" fontSize="7.5" fontFamily="DM Sans,sans-serif">FAT</text>
        </g>
        {/* kcal labels */}
        <rect x="59" y="97" width="60" height="14" rx="4" fill="rgba(34,197,94,0.07)" stroke="rgba(34,197,94,0.18)" strokeWidth="0.8" />
        <text x="89" y="107" textAnchor="middle" fill="#22C55E" fontSize="8.5" fontWeight="700" fontFamily="Space Grotesk,sans-serif">4 kcal / g</text>
        <rect x="104" y="97" width="60" height="14" rx="4" fill="rgba(59,130,246,0.07)" stroke="rgba(59,130,246,0.18)" strokeWidth="0.8" />
        <text x="134" y="107" textAnchor="middle" fill="#3B82F6" fontSize="8.5" fontWeight="700" fontFamily="Space Grotesk,sans-serif">4 kcal / g</text>
        <rect x="148" y="97" width="60" height="14" rx="4" fill="rgba(245,158,11,0.07)" stroke="rgba(245,158,11,0.18)" strokeWidth="0.8" />
        <text x="178" y="107" textAnchor="middle" fill="#F59E0B" fontSize="8.5" fontWeight="700" fontFamily="Space Grotesk,sans-serif">9 kcal / g</text>
        {/* Floating particles */}
        <circle cx="18" cy="22" r="1.8" fill="rgba(168,85,247,0.45)">
          <animate attributeName="cy" values="22;15;22" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="247" cy="20" r="1.5" fill="rgba(34,197,94,0.45)">
          <animate attributeName="cy" values="20;28;20" dur="5s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  )
}
