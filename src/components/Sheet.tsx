import type { ReactNode } from 'react'
import { X } from 'lucide-react'

export default function Sheet({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: ReactNode
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        aria-label="Fechar"
        onClick={onClose}
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-label={title}
        className="animate-sheet relative w-full max-w-[430px] rounded-t-3xl border-t border-white/10 bg-surface p-5 pb-8 shadow-[0_-20px_60px_rgba(0,0,0,0.5)]"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-fg">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="grid size-9 place-items-center rounded-full bg-surface-hi text-fg-dim transition hover:text-fg"
          >
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
