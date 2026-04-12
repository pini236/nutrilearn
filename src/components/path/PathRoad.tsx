// Draws road ONLY in the 40px gaps between stop rows.
// Row layout: 64px rows, 40px gaps.
// Row tops: 0, 104, 208, 312
// Gap zones: 64–104, 168–208, 272–312
// Node centers (x): right=241, left=38
// Node centers (y): 32, 136, 240, 344

interface PathRoadProps {
  activeStop: number   // 1-indexed
}

export function PathRoad({ activeStop }: PathRoadProps) {
  const doneColor = 'rgba(34,197,94,0.3)'
  const doneBright = 'rgba(34,197,94,0.7)'
  const activeColor = 'rgba(168,85,247,0.35)'

  return (
    <svg
      className="absolute top-0 left-0 pointer-events-none"
      style={{ width: 279, height: 380, zIndex: 10 }}
      viewBox="0 0 279 380"
      fill="none"
    >
      <defs>
        <filter id="glow-done" x="-8%" y="-20%" width="116%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glow-active" x="-8%" y="-20%" width="116%" height="140%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(3,8,20,0)" />
          <stop offset="100%" stopColor="rgba(3,8,20,0.85)" />
        </linearGradient>
        <path id="mp1" d="M 241 64 C 241 84, 38 84, 38 104" />
        <path id="mp2" d="M 38 168 C 38 188, 241 188, 241 208" />
      </defs>

      {/* Gap 1: stop 1 → stop 2 (done if activeStop >= 2) */}
      {activeStop >= 2 ? (
        <>
          <path d="M 241 64 C 241 84, 38 84, 38 104" stroke={doneColor} strokeWidth="7" strokeLinecap="round" filter="url(#glow-done)" />
          <path d="M 241 64 C 241 84, 38 84, 38 104" stroke={doneBright} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 241 64 C 241 84, 38 84, 38 104" stroke="rgba(34,197,94,0.95)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="8 10">
            <animate attributeName="stroke-dashoffset" values="0;-36" dur="1.8s" repeatCount="indefinite" />
          </path>
          <circle r="4" fill="#4ADE80" style={{ filter: 'drop-shadow(0 0 5px #22C55E)' }}>
            <animateMotion dur="2.8s" repeatCount="indefinite" rotate="auto"><mpath href="#mp1" /></animateMotion>
          </circle>
          <circle r="2.5" fill="rgba(34,197,94,0.6)">
            <animateMotion dur="2.8s" repeatCount="indefinite" rotate="auto" begin="-0.09s"><mpath href="#mp1" /></animateMotion>
          </circle>
        </>
      ) : (
        <path d="M 241 64 C 241 84, 38 84, 38 104" stroke="rgba(255,255,255,0.06)" strokeWidth="8" strokeLinecap="round" />
      )}

      {/* Gap 2: stop 2 → stop 3 */}
      {activeStop >= 3 ? (
        <>
          <path d="M 38 168 C 38 188, 241 188, 241 208" stroke={doneColor} strokeWidth="7" strokeLinecap="round" filter="url(#glow-done)" />
          <path d="M 38 168 C 38 188, 241 188, 241 208" stroke={doneBright} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 38 168 C 38 188, 241 188, 241 208" stroke="rgba(34,197,94,0.95)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="8 10">
            <animate attributeName="stroke-dashoffset" values="0;-36" dur="1.8s" repeatCount="indefinite" />
          </path>
          <circle r="4" fill="#4ADE80" style={{ filter: 'drop-shadow(0 0 5px #22C55E)' }}>
            <animateMotion dur="2.8s" repeatCount="indefinite" rotate="auto"><mpath href="#mp2" /></animateMotion>
          </circle>
          <circle r="2.5" fill="rgba(34,197,94,0.6)">
            <animateMotion dur="2.8s" repeatCount="indefinite" rotate="auto" begin="-0.09s"><mpath href="#mp2" /></animateMotion>
          </circle>
        </>
      ) : activeStop === 2 ? (
        <>
          <path d="M 38 168 C 38 176, 80 185, 115 188" stroke={activeColor} strokeWidth="6" strokeLinecap="round" filter="url(#glow-active)" />
          <path d="M 38 168 C 38 188, 241 188, 241 208" stroke="rgba(255,255,255,0.06)" strokeWidth="8" strokeLinecap="round" />
        </>
      ) : (
        <path d="M 38 168 C 38 188, 241 188, 241 208" stroke="rgba(255,255,255,0.04)" strokeWidth="8" strokeLinecap="round" />
      )}

      {/* Gap 3: stop 3 → stop 4 (locked) */}
      <path d="M 241 272 C 241 292, 38 292, 38 312" stroke="rgba(255,255,255,0.04)" strokeWidth="8" strokeLinecap="round" />
      <path d="M 241 272 C 241 292, 38 292, 38 312" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" strokeDasharray="4 16" strokeLinecap="round" />

      {/* Fog of war */}
      <rect x="0" y="268" width="279" height="112" fill="url(#fog)" />
    </svg>
  )
}
