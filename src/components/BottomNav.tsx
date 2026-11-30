import { Compass, SquarePlay, User } from 'lucide-react'
import type { ComponentType } from 'react'

export type Tab = 'explorar' | 'feed' | 'perfil'

const items: { id: Tab; label: string; Icon: ComponentType<{ size?: number; strokeWidth?: number }> }[] = [
  { id: 'explorar', label: 'Explorar', Icon: Compass },
  { id: 'feed', label: 'Feed', Icon: SquarePlay },
  { id: 'perfil', label: 'Perfil', Icon: User },
]

export default function BottomNav({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed bottom-0 left-1/2 z-40 h-16 w-full max-w-[430px] -translate-x-1/2 bg-ink/85 shadow-[0_-1px_8px_rgba(0,0,0,0.35)] backdrop-blur-xl"
    >
      <div className="flex h-full items-center justify-around px-6">
        {items.map(({ id, label, Icon }) => {
          const active = tab === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-w-[58px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1 transition active:scale-90 ${
                active ? 'text-lilac' : 'text-fg-dim hover:text-fg'
              }`}
            >
              <Icon size={22} strokeWidth={active ? 2.4 : 1.8} />
              <span className="text-[11px] font-medium">{label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
