'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export function LoadingScreen() {
  const [done, setDone] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setDone(true), 1400)
    const t2 = setTimeout(() => setHidden(true), 2100)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (hidden) return null

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700',
        done && 'pointer-events-none opacity-0',
      )}
      aria-hidden={done}
    >
      <div className="relative flex size-24 items-center justify-center">
        <span className="absolute inset-0 rounded-full border-2 border-border" />
        <span className="animate-spin-ring absolute inset-0 rounded-full border-2 border-transparent border-t-primary" />
        <span className="font-display text-2xl font-bold tracking-tight text-primary">Z</span>
      </div>
      <p className="font-display mt-6 text-sm uppercase tracking-[0.4em] text-muted-foreground">
        Zenith Fitness
      </p>
    </div>
  )
}
