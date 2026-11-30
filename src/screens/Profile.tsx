import { useState } from 'react'
import { Bookmark, Images, MapPin, Pencil, Play, Share2, Star } from 'lucide-react'
import { drops, profileAvatar, spots } from '../data'
import { SkateIcon } from '../components/Icons'
import SpotCard from '../components/SpotCard'
import Sheet from '../components/Sheet'
import { useToast } from '../components/Toast'

export default function Profile() {
  const toast = useToast()
  const [tab, setTab] = useState<'drops' | 'spots'>('drops')
  const [name, setName] = useState('Matheus Santos')
  const [city, setCity] = useState('Curitiba, PR')
  const [editing, setEditing] = useState(false)
  const [draftName, setDraftName] = useState(name)
  const [draftCity, setDraftCity] = useState(city)

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/2 size-56 -translate-x-1/2 rounded-full bg-violet/15 blur-[128px]" />

      <section className="relative flex flex-col items-center px-5 pt-4">
        <div className="relative p-4">
          <div className="bg-brand rounded-full p-1 shadow-[0_4px_6px_rgba(0,0,0,0.4)]">
            <div className="rounded-full bg-ink p-0.5">
              <img src={profileAvatar} alt={`Foto de ${name}`} className="size-24 rounded-full object-cover" />
            </div>
          </div>
          <span className="absolute right-4 bottom-4 grid size-6 place-items-center rounded-full bg-cyan text-ink shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
            <SkateIcon size={14} />
          </span>
        </div>
        <h2 className="font-display text-2xl leading-[30px] font-bold text-fg">{name}</h2>
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-fg-dim">
          <MapPin size={13} className="text-cyan" />
          {city}
        </p>
        <span className="mt-3 rounded-full bg-surface-hi px-4 py-1 text-[11px] font-bold text-lilac">STANCE GOOFY • STREET</span>

        <div className="mt-6 grid w-full grid-cols-3 rounded-xl bg-surface-low px-2 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.4)]">
          {[
            ['28', 'DROPS'],
            ['15', 'PICOS SALVOS'],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-col items-center">
              <span className="font-display text-xl leading-[26px] font-semibold text-fg">{v}</span>
              <span className="mt-0.5 text-[10px] font-medium text-fg-dim">{l}</span>
            </div>
          ))}
          <div className="flex flex-col items-center">
            <span className="flex items-center gap-1 font-display text-xl leading-[26px] font-semibold text-cyan">
              4.8 <Star size={13} className="fill-cyan" />
            </span>
            <span className="mt-0.5 text-[10px] font-medium text-fg-dim">REPUTAÇÃO</span>
          </div>
        </div>

        <div className="mt-4 flex w-full gap-2">
          <button
            onClick={() => {
              setDraftName(name)
              setDraftCity(city)
              setEditing(true)
            }}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-surface-hi text-xs font-semibold text-fg transition active:scale-[0.98]"
          >
            <Pencil size={14} className="text-cyan" />
            Editar Perfil
          </button>
          <button
            aria-label="Compartilhar perfil"
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href).catch(() => {})
              toast('Link do perfil copiado')
            }}
            className="grid size-11 place-items-center rounded-xl bg-surface-hi text-fg transition active:scale-90"
          >
            <Share2 size={16} />
          </button>
        </div>

        <div className="mt-4 flex w-full rounded-xl bg-ink p-1" role="tablist">
          {(
            [
              ['drops', 'Meus Drops', Images],
              ['spots', 'Spots Favoritos', Bookmark],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`flex h-9 flex-1 items-center justify-center gap-2 rounded-lg text-xs font-semibold transition ${
                tab === id ? 'bg-surface text-lilac shadow-[0_1px_2px_rgba(0,0,0,0.4)]' : 'text-fg-dim hover:text-fg'
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="relative px-5 pt-4 pb-6">
        {tab === 'drops' ? (
          <div className="grid grid-cols-3 gap-1">
            {drops.map((d, i) => (
              <button key={d.img} onClick={() => toast(`Drop ${i + 1} de 9`)} className="relative aspect-square overflow-hidden rounded-lg bg-surface-hi transition active:scale-95">
                <img src={d.img} alt={`Drop ${i + 1}`} loading="lazy" className="size-full object-cover" />
                {d.video && <Play size={11} className="absolute top-1.5 right-1.5 fill-cyan text-cyan drop-shadow" />}
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {spots.map((s) => (
              <SpotCard key={s.id} spot={s} />
            ))}
          </div>
        )}
      </section>

      {editing && (
        <Sheet title="Editar Perfil" onClose={() => setEditing(false)}>
          <input value={draftName} onChange={(e) => setDraftName(e.target.value)} aria-label="Nome" className="h-11 w-full rounded-xl bg-surface-hi px-3 text-sm text-fg focus:outline-none focus:ring-2 focus:ring-cyan/60" />
          <input value={draftCity} onChange={(e) => setDraftCity(e.target.value)} aria-label="Cidade" className="mt-3 h-11 w-full rounded-xl bg-surface-hi px-3 text-sm text-fg focus:outline-none focus:ring-2 focus:ring-cyan/60" />
          <button
            onClick={() => {
              setName(draftName.trim() || name)
              setCity(draftCity.trim() || city)
              setEditing(false)
              toast('Perfil atualizado')
            }}
            className="bg-brand mt-4 h-12 w-full rounded-xl text-sm font-bold text-violet-deep transition active:scale-[0.98]"
          >
            Salvar
          </button>
        </Sheet>
      )}
    </div>
  )
}
