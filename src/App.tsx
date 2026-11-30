import { useState } from 'react'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import type { Tab } from './components/BottomNav'
import { ToastProvider } from './components/Toast'
import Explore from './screens/Explore'
import Feed from './screens/Feed'
import Profile from './screens/Profile'

const TITLES: Record<Tab, string> = {
  explorar: 'EXPLORAR',
  feed: 'FEED',
  perfil: 'PERFIL',
}

function App() {
  const [tab, setTab] = useState<Tab>('explorar')

  const go = (t: Tab) => {
    setTab(t)
    window.scrollTo({ top: 0 })
  }

  return (
    <ToastProvider>
      <div className="relative mx-auto min-h-screen w-full max-w-[430px] bg-canvas shadow-[0_0_120px_rgba(160,120,255,0.08)]">
        <Header title={TITLES[tab]} onProfile={() => go('perfil')} />
        <main className="pt-16 pb-16">
          <div className={tab === 'explorar' ? 'animate-rise' : 'hidden'}>
            <Explore />
          </div>
          <div className={tab === 'feed' ? 'animate-rise' : 'hidden'}>
            <Feed />
          </div>
          <div className={tab === 'perfil' ? 'animate-rise' : 'hidden'}>
            <Profile />
          </div>
        </main>
        <BottomNav tab={tab} onChange={go} />
      </div>
    </ToastProvider>
  )
}

export default App
