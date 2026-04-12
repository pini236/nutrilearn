interface PillProps {
  icon: React.ReactNode
  label: string
  variant: 'fire' | 'xp'
}

export function Pill({ icon, label, variant }: PillProps) {
  const styles = {
    fire: 'bg-amber-500/10 border-amber-500/25 text-amber-300',
    xp: 'bg-purple-500/10 border-purple-500/25 text-purple-300',
  }
  return (
    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-heading text-xs font-semibold ${styles[variant]}`}>
      {icon}
      {label}
    </div>
  )
}
