'use client'

import { useCountUp } from '@/hooks/use-count-up'

type StatCounterProps = {
  value: number
  suffix?: string
  label: string
}

export function StatCounter({ value, suffix = '', label }: StatCounterProps) {
  const { ref, value: current } = useCountUp(value)

  return (
    <div className="text-center">
      <span
        ref={ref}
        className="font-display block text-5xl font-bold text-primary sm:text-6xl"
      >
        {current}
        {suffix}
      </span>
      <span className="mt-2 block text-sm uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
    </div>
  )
}
