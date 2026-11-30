import { Bell } from 'lucide-react'
import { MY_AVATAR } from '../data'
import { useToast } from './Toast'

export default function Header({ title, onProfile }: { title: string; onProfile: () => void }) {
  const toast = useToast()
  return (
    <header className="fixed top-0 left-1/2 z-40 h-16 w-full max-w-[430px] -translate-x-1/2 bg-ink/80 shadow-[0_1px_8px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div className="flex h-full items-center justify-between px-5">
        <div className="flex items-center gap-2">
          <div className="w-[134px]" aria-hidden="true" />
          <h1 className="font-display text-lg font-semibold tracking-wide text-fg">{title}</h1>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => toast('Nenhuma notificação nova')}
            aria-label="Notificações"
            className="grid size-11 place-items-center rounded-full text-fg-dim transition hover:text-fg active:scale-90"
          >
            <Bell size={20} />
          </button>
          <button
            onClick={onProfile}
            aria-label="Abrir meu perfil"
            className="grid size-11 place-items-center rounded-full transition active:scale-90"
          >
            <img
              src={MY_AVATAR}
              alt="Meu perfil"
              className="size-8 rounded-full object-cover ring-2 ring-white/15"
            />
          </button>
        </div>
      </div>
    </header>
  )
}
