import { useState } from 'react'
import { Bookmark, Compass, Heart, MapPin, MessageSquare, MoreHorizontal, Pause, Play, Plus, Share2, Shield } from 'lucide-react'
import { initialPosts, profileAvatar } from '../data'
import type { Post } from '../data'
import Sheet from '../components/Sheet'
import { useToast } from '../components/Toast'

function PostCard({ post }: { post: Post }) {
  const toast = useToast()
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [playing, setPlaying] = useState(false)

  const header = (
    <div className="flex items-center justify-between gap-3 p-4">
      <div className="flex items-center gap-2">
        <div className="relative size-10">
          <img src={post.avatar} alt={post.author} className="size-10 rounded-full object-cover shadow-[0_2px_4px_rgba(0,0,0,0.4)]" />
          {post.online && <span className="absolute right-0 bottom-0 size-3 rounded-full bg-cyan" />}
        </div>
        <div>
          <p className="text-sm leading-[18px] font-semibold text-fg">{post.author}</p>
          <p className="text-[10px] font-medium text-fg-dim">{post.time}</p>
        </div>
      </div>
      {post.badge ? (
        <span className="rounded-full bg-cyan/15 px-2 py-0.5 text-[10px] font-semibold text-cyan">{post.badge}</span>
      ) : (
        <button aria-label="Mais opções" onClick={() => toast('Opções em breve')} className="grid size-8 place-items-center rounded-full bg-ink/50 text-fg backdrop-blur-xl">
          <MoreHorizontal size={16} />
        </button>
      )}
    </div>
  )

  const SpotIcon = post.spotIcon === 'compass' ? Compass : MapPin

  const spotBadge = post.spot && (
    <div className="flex items-center justify-between gap-3">
      <span className="flex min-w-0 items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-cyan backdrop-blur-xl">
        <SpotIcon size={13} className="shrink-0" />
        <span className="truncate">@ {post.spot}</span>
      </span>
      {post.trick && (
        <span className="rounded-full bg-violet/20 px-2.5 py-1 text-[11px] font-bold text-lilac backdrop-blur-xl">{post.trick}</span>
      )}
    </div>
  )

  return (
    <article className="overflow-hidden rounded-xl bg-surface shadow-[0_8px_10px_rgba(0,0,0,0.3)]">
      {post.media ? (
        <div className="relative bg-surface-low" style={{ height: post.mediaHeight }}>
          <img src={post.media} alt={`Drop de ${post.author}`} loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,14,26,0.7) 0%, transparent 35%, transparent 60%, #1b1f2c 100%)' }} />
          <div className="absolute inset-x-0 top-0">{header}</div>
          {post.video && (
            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pausar' : 'Reproduzir'}
              className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink/50 text-cyan shadow-[0_4px_6px_rgba(0,0,0,0.4)] backdrop-blur-xl transition active:scale-90"
            >
              {playing ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
            </button>
          )}
          <div className="absolute inset-x-4 bottom-4">{spotBadge}</div>
        </div>
      ) : (
        header
      )}

      <div className="flex flex-col gap-2 p-4">
        {!post.media && spotBadge}
        {post.chips && (
          <div className="flex items-center justify-between gap-2 p-0.5">
            <div className="flex flex-wrap gap-2">
              {post.chips.map((c) => (
                <span key={c} className="rounded-full bg-surface-hi px-2 py-0.5 text-[11px] font-bold text-fg-dim">{c}</span>
              ))}
            </div>
            {post.note && (
              <span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-cyan">
                <Shield size={12} />
                {post.note}
              </span>
            )}
          </div>
        )}
        <p className="text-sm leading-[19px] text-fg">{post.text}</p>
        <div className="flex items-center justify-between p-1 text-fg-dim">
          <div className="flex items-center gap-6">
            <button onClick={() => setLiked((l) => !l)} aria-pressed={liked} className={`flex items-center gap-1.5 text-xs font-semibold transition ${liked ? 'text-violet' : ''}`}>
              <Heart size={18} className={liked ? 'animate-pop fill-violet' : ''} />
              {post.likes + (liked ? 1 : 0)}
            </button>
            <button onClick={() => toast('Comentários em breve')} className="flex items-center gap-1.5 text-xs font-semibold hover:text-fg">
              <MessageSquare size={18} />
              {post.comments}
            </button>
            <button
              aria-label="Compartilhar"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href).catch(() => {})
                toast('Link copiado')
              }}
              className="hover:text-fg"
            >
              <Share2 size={17} />
            </button>
          </div>
          <button onClick={() => { setSaved((s) => !s); toast(saved ? 'Removido dos salvos' : 'Spot salvo') }} aria-label="Salvar" aria-pressed={saved} className={saved ? 'text-lilac' : 'hover:text-fg'}>
            <Bookmark size={20} className={saved ? 'fill-lilac' : ''} />
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Feed() {
  const toast = useToast()
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [tab, setTab] = useState<'you' | 'following'>('you')
  const [composing, setComposing] = useState(false)
  const [text, setText] = useState('')
  const [spot, setSpot] = useState('')

  const list = tab === 'you' ? posts : posts.filter((p) => p.following)

  const publish = () => {
    if (!text.trim()) return
    setPosts([
      {
        id: `n${Date.now()}`,
        author: 'Matheus Santos',
        avatar: profileAvatar,
        time: 'agora',
        spot: spot.trim() || undefined,
        spotIcon: 'pin',
        text: text.trim(),
        likes: 0,
        comments: 0,
        following: true,
      },
      ...posts,
    ])
    setText('')
    setSpot('')
    setComposing(false)
    toast('Drop publicado')
  }

  return (
    <div>
      <div className="sticky top-16 z-30 flex h-12 items-center justify-between bg-ink/80 px-5 backdrop-blur-xl">
        <div className="flex items-center gap-6" role="tablist">
          {([['you', 'Para Você'], ['following', 'Seguindo']] as const).map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className="relative flex flex-col items-center px-1 py-1">
              <span className={`font-display text-lg leading-6 font-semibold transition ${tab === id ? 'text-fg' : 'text-fg-dim'}`}>{label}</span>
              {tab === id && <span className="bg-brand absolute -bottom-0.5 h-1 w-6 rounded-full" />}
            </button>
          ))}
        </div>
        <span className="flex items-center gap-1 text-[10px] font-medium text-cyan">
          <span className="size-2 animate-pulse rounded-full bg-cyan" />
          AO VIVO SP
        </span>
      </div>

      <div className="flex flex-col gap-8 px-5 pt-4 pb-32">
        {list.length === 0 && <p className="py-10 text-center text-sm text-fg-dim">Nada por aqui ainda.</p>}
        {list.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>

      <div className="pointer-events-none fixed bottom-20 left-1/2 z-30 flex w-full max-w-[430px] -translate-x-1/2 justify-end px-5">
        <button
          onClick={() => setComposing(true)}
          className="bg-brand pointer-events-auto flex h-14 items-center gap-2 rounded-full px-6 text-sm font-bold tracking-wide text-violet-deep shadow-[0_8px_30px_rgba(160,120,255,0.45)] transition active:scale-95"
        >
          <Plus size={20} />
          DROP
        </button>
      </div>

      {composing && (
        <Sheet title="Novo Drop" onClose={() => setComposing(false)}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            placeholder="Conta como foi o rolê..."
            className="w-full resize-none rounded-xl bg-surface-hi p-3 text-sm text-fg placeholder:text-fg-mute focus:outline-none focus:ring-2 focus:ring-cyan/60"
          />
          <input
            value={spot}
            onChange={(e) => setSpot(e.target.value)}
            placeholder="Pista (opcional)"
            className="mt-3 h-11 w-full rounded-xl bg-surface-hi px-3 text-sm text-fg placeholder:text-fg-mute focus:outline-none focus:ring-2 focus:ring-cyan/60"
          />
          <button
            onClick={publish}
            disabled={!text.trim()}
            className="bg-brand mt-4 h-12 w-full rounded-xl text-sm font-bold text-violet-deep transition active:scale-[0.98] disabled:opacity-40"
          >
            Publicar
          </button>
        </Sheet>
      )}
    </div>
  )
}
