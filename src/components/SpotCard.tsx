import { Star } from 'lucide-react'
import type { Spot } from '../data'

export default function SpotCard({ spot, onClick }: { spot: Spot; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex min-w-0 flex-col gap-2 rounded-xl bg-surface p-2 text-left shadow-[0_1px_2px_rgba(0,0,0,0.4)] transition active:scale-[0.97] hover:bg-surface-hi/60"
    >
      <div className="relative h-24 w-full overflow-hidden rounded-lg bg-surface-low">
        <img src={spot.img} alt={spot.name} loading="lazy" className="size-full object-cover" />
        <span className="absolute bottom-1.5 left-1.5 rounded bg-ink/80 px-1.5 py-0.5 text-[11px] font-bold text-cyan">
          {spot.distance}
        </span>
      </div>
      <div className="min-w-0 px-0.5 pb-1">
        <h3 className="truncate text-sm font-semibold text-fg">{spot.name}</h3>
        <p className="truncate text-[10px] font-medium text-fg-dim">
          {spot.area} • {spot.kind}
        </p>
        <p className="mt-1 flex items-center gap-1 text-[10px] font-medium text-fg">
          <Star size={11} className="fill-cyan text-cyan" />
          {spot.rating} ({spot.reviews})
        </p>
      </div>
    </button>
  )
}
