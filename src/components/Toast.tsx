import { createContext, useCallback, useContext, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const ToastCtx = createContext<(message: string) => void>(() => {})

export const useToast = () => useContext(ToastCtx)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  const show = useCallback((m: string) => {
    setMessage(m)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMessage(null), 2200)
  }, [])

  return (
    <ToastCtx.Provider value={show}>
      {children}
      {message && (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-6">
          <div
            role="status"
            className="animate-pop rounded-full border border-white/10 bg-surface-hi px-4 py-2 text-xs font-semibold text-fg shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
          >
            {message}
          </div>
        </div>
      )}
    </ToastCtx.Provider>
  )
}
