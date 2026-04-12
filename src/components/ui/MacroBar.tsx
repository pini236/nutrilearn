interface MacroBarProps {
  label: string
  grams: number
  fraction: number  // 0–1
  dotColor: string  // inline style color
}

export function MacroBar({ label, grams, fraction, dotColor }: MacroBarProps) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-[5px] h-[5px] rounded-full flex-shrink-0" style={{ background: dotColor, boxShadow: `0 0 5px ${dotColor}80` }} />
      <span className="font-heading text-[9px] font-semibold text-white/30 w-[34px]">{label}</span>
      <div className="flex-1 h-[3px] bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${Math.round(fraction * 100)}%`, background: dotColor }}
        />
      </div>
      <span className="font-heading text-[9px] font-bold text-white/55 w-[24px] text-right">{grams}g</span>
    </div>
  )
}
