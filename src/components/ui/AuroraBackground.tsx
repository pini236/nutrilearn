export function AuroraBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        className="absolute rounded-full"
        style={{
          width: 650, height: 650,
          background: 'radial-gradient(circle, rgba(60,20,110,0.8), transparent 65%)',
          top: -280, left: -200,
          filter: 'blur(100px)',
          opacity: 0.2,
          animation: 'aurora1 16s ease-in-out infinite alternate',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 550, height: 550,
          background: 'radial-gradient(circle, rgba(5,50,25,0.7), transparent 65%)',
          bottom: -200, right: -150,
          filter: 'blur(100px)',
          opacity: 0.18,
          animation: 'aurora2 20s ease-in-out infinite alternate',
        }}
      />
      <style>{`
        @keyframes aurora1 { to { transform: translate(55px, 35px); } }
        @keyframes aurora2 { to { transform: translate(-35px, -50px); } }
      `}</style>
    </div>
  )
}
