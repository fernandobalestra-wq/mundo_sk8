import { useMemo, useState } from 'react'
import {
  Crosshair,
  Layers,
  List,
  Map as MapIcon,
  Navigation,
  Route,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react'
import { MAP_IMG, spots } from '../data'
import type { Spot } from '../data'
import { SkateIcon } from '../components/Icons'
import SpotCard from '../components/SpotCard'
import { useToast } from '../components/Toast'

const CATS = ['Todas', 'Street', 'Bowl', 'Mini Ramp', 'Plaza']

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function FocusCard({ spot, onRoutes }: { spot: Spot; onRoutes: () => void }) {
  return (
    <div className="rounded-xl bg-surface/95 p-4 shadow-[0_8px_10px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
      <div className="flex gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-surface-hi">
          <img src={spot.img} alt={spot.name} className="size-full object-cover" />
          <span className="absolute top-1.5 left-1.5 max-w-[56px] rounded bg-ink/80 px-1.5 py-0.5 text-[10px] leading-3 font-medium text-cyan">
            {spot.kind}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h2 className="truncate font-display text-lg font-semibold leading-6 text-fg">{spot.name}</h2>
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-surface-hi px-2 py-0.5 text-[11px] font-bold text-fg">
              <Star size={11} className="fill-cyan text-cyan" />
              {spot.rating}
            </span>
          </div>
          <p className="mt-0.5 text-[13px] leading-[18px] text-fg-dim">{spot.address}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="flex items-center gap-1 rounded-full bg-cyan/15 px-2 py-0.5 text-[11px] font-bold text-cyan">
              <Navigation size={9} />
              {spot.distance}
            </span>
            <span className="rounded-full bg-surface-top px-2 py-0.5 text-[11px] font-bold text-fg-dim">
              {spot.surface}
            </span>
            <span className="rounded-full bg-surface-hi px-2 py-0.5 text-[11px] font-bold text-fg-mute">
              {spot.lighting}
            </span>
          </div>
        </div>
      </div>
      <button
        onClick={onRoutes}
        className="bg-brand mt-2 flex h-11 w-full items-center justify-center gap-1.5 rounded-lg text-sm font-semibold text-ink shadow-[0_2px_4px_rgba(0,0,0,0.3)] transition active:scale-[0.98]"
      >
        <Route size={15} />
        Ver Pista &amp; Rotas
      </button>
    </div>
  )
}

export default function Explore() {
  const toast = useToast()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('Todas')
  const [selectedId, setSelectedId] = useState('pista-do-o')
  const [listMode, setListMode] = useState(false)
  const [located, setLocated] = useState(false)
  const [dim, setDim] = useState(false)

  const visible = useMemo(
    () =>
      spots.filter(
        (s) =>
          (cat === 'Todas' || s.cats.includes(cat)) &&
          norm(`${s.name} ${s.address} ${s.area} ${s.kind}`).includes(norm(query.trim())),
      ),
    [cat, query],
  )
  const selected = visible.find((s) => s.id === selectedId) ?? visible[0]
  const trending = spots.filter((s) => s.trending)
  const count = cat === 'Todas' && !query.trim() ? 18 : visible.length

  const openOnMap = (id: string) => {
    setCat('Todas')
    setQuery('')
    setSelectedId(id)
    setListMode(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const searchBlock = (
    <div className="flex flex-col gap-3 px-5">
      <label className="flex h-12 items-center gap-3 rounded-xl bg-surface/90 px-4 shadow-[0_4px_16px_rgba(0,0,0,0.35)] backdrop-blur-xl focus-within:ring-2 focus-within:ring-cyan/60">
        <Search size={18} className="shrink-0 text-fg-dim" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar pistas ou cidades..."
          aria-label="Buscar pistas ou cidades"
          className="min-w-0 flex-1 bg-transparent text-[15px] text-fg placeholder:text-fg-mute focus:outline-none"
        />
        {query ? (
          <button onClick={() => setQuery('')} aria-label="Limpar busca" className="text-fg-dim">
            <X size={18} />
          </button>
        ) : (
          <SlidersHorizontal size={18} className="shrink-0 text-fg-dim" />
        )}
      </label>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5" role="tablist" aria-label="Tipo de pista">
        {CATS.map((c) => {
          const active = c === cat
          return (
            <button
              key={c}
              role="tab"
              aria-selected={active}
              onClick={() => setCat(c)}
              className={`flex h-8 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13px] transition active:scale-95 ${
                active
                  ? 'border border-lilac/30 bg-violet/25 font-bold text-fg'
                  : 'border border-transparent bg-surface-hi/90 font-medium text-fg-dim backdrop-blur-xl hover:text-fg'
              }`}
            >
              {active && <span className="size-1.5 rounded-full bg-cyan" />}
              {c}
            </button>
          )
        })}
      </div>
    </div>
  )

  const toggleRow = (
    <div className="flex items-center justify-between px-2 py-1">
      <span className="text-[10px] font-medium text-fg-mute">{count} pistas ativas nesta área</span>
      <button
        onClick={() => setListMode((v) => !v)}
        className="flex items-center gap-1.5 rounded-full bg-surface/80 px-2.5 py-1 text-[11px] font-bold text-fg backdrop-blur-xl transition active:scale-95"
      >
        {listMode ? <MapIcon size={13} /> : <List size={13} />}
        {listMode ? 'Alternar para Mapa' : 'Alternar para Lista'}
      </button>
    </div>
  )

  return (
    <div>
      {!listMode ? (
        <section className="relative h-[610px] overflow-hidden bg-ink">
          <img
            src={MAP_IMG}
            alt="Mapa de São Paulo com pistas de skate"
            className={`absolute inset-0 size-full object-cover transition duration-500 ${dim ? 'brightness-50' : ''}`}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(10,14,26,0.95) 0%, rgba(10,14,26,0.55) 22%, rgba(10,14,26,0.05) 45%, rgba(10,14,26,0.35) 75%, rgba(10,14,26,0.85) 100%)',
            }}
          />

          <div className="absolute inset-x-0 top-3 z-10">{searchBlock}</div>

          <div className="absolute top-[118px] right-5 z-10 flex flex-col gap-1">
            <button
              onClick={() => {
                setLocated((v) => !v)
                toast(located ? 'Localização oculta' : 'Você está aqui')
              }}
              aria-label="Minha localização"
              className="grid size-10 place-items-center rounded-xl bg-surface-hi/90 text-cyan shadow-[0_4px_6px_rgba(0,0,0,0.35)] backdrop-blur-xl transition active:scale-90"
            >
              <Crosshair size={18} />
            </button>
            <button
              onClick={() => {
                setDim((v) => !v)
                toast(dim ? 'Mapa padrão' : 'Mapa escuro')
              }}
              aria-label="Camadas"
              aria-pressed={dim}
              className="grid size-10 place-items-center rounded-xl bg-surface-hi/90 text-fg shadow-[0_4px_6px_rgba(0,0,0,0.35)] backdrop-blur-xl transition active:scale-90"
            >
              <Layers size={16} />
            </button>
          </div>

          {located && (
            <span
              className="absolute z-[5] size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#3b82f6] shadow-[0_0_0_8px_rgba(59,130,246,0.25)]"
              style={{ left: '38%', top: 262 }}
              aria-label="Sua posição"
            />
          )}

          {visible.map((s) => {
            const active = s.id === selected?.id
            return (
              <button
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                aria-label={`Pista ${s.name}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 transition active:scale-90 ${active ? 'z-[6]' : 'z-[5]'}`}
                style={{ left: s.pin.left, top: s.pin.top }}
              >
                {active ? (
                  <span className="relative flex items-center justify-center">
                    <span className="animate-halo absolute size-12 rounded-full bg-violet/30" />
                    <span className="bg-brand relative flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold text-ink shadow-[0_8px_20px_rgba(160,120,255,0.45)]">
                      <SkateIcon size={13} />
                      {s.name}
                    </span>
                  </span>
                ) : (
                  <span className="grid size-8 place-items-center rounded-full bg-surface-hi/90 text-cyan shadow-[0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md">
                    <SkateIcon size={15} />
                  </span>
                )}
              </button>
            )
          })}

          <div className="absolute inset-x-5 bottom-3 z-10 flex flex-col gap-2">
            {selected ? (
              <FocusCard
                key={selected.id}
                spot={selected}
                onRoutes={() => toast(`Traçando rota até ${selected.name}`)}
              />
            ) : (
              <div className="rounded-xl bg-surface/95 p-5 text-center backdrop-blur-2xl">
                <p className="font-display text-base font-semibold text-fg">Nenhuma pista encontrada</p>
                <p className="mt-1 text-[13px] text-fg-dim">Tente outro filtro ou outra cidade.</p>
              </div>
            )}
            {toggleRow}
          </div>
        </section>
      ) : (
        <section className="bg-ink/40 pt-3 pb-4">
          {searchBlock}
          <div className="mt-4 flex flex-col gap-3 px-5">
            {visible.length === 0 && (
              <div className="rounded-xl bg-surface p-5 text-center">
                <p className="font-display text-base font-semibold text-fg">Nenhuma pista encontrada</p>
                <p className="mt-1 text-[13px] text-fg-dim">Tente outro filtro ou outra cidade.</p>
              </div>
            )}
            {visible.map((s) => (
              <button
                key={s.id}
                onClick={() => openOnMap(s.id)}
                className="flex gap-3 rounded-xl bg-surface p-3 text-left transition active:scale-[0.98]"
              >
                <img src={s.img} alt={s.name} className="size-20 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate font-display text-base font-semibold text-fg">{s.name}</h3>
                    <span className="flex items-center gap-1 text-[11px] font-bold text-fg">
                      <Star size={11} className="fill-cyan text-cyan" />
                      {s.rating}
                    </span>
                  </div>
                  <p className="text-xs text-fg-dim">{s.address}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-cyan/15 px-2 py-0.5 text-[11px] font-bold text-cyan">
                      {s.distance}
                    </span>
                    <span className="rounded-full bg-surface-top px-2 py-0.5 text-[11px] font-bold text-fg-dim">
                      {s.kind}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-3 px-5">{toggleRow}</div>
        </section>
      )}

      <section className="px-5 pt-6 pb-8">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-cyan" />
            <h2 className="font-display text-lg font-semibold text-fg">Pistas em Alta</h2>
          </div>
          <button onClick={() => setListMode(true)} className="text-xs font-semibold text-cyan hover:underline">
            Ver todas
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {trending.map((s) => (
            <SpotCard key={s.id} spot={s} onClick={() => openOnMap(s.id)} />
          ))}
        </div>
      </section>
    </div>
  )
}
