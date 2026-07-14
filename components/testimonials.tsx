'use client'

import { Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const testimonials = [
  {
    name: 'Olivia Bennett',
    role: 'Marathon Runner',
    quote:
      'Zenith is the only gym that ever made me feel like an athlete. The coaches genuinely care about my progress.',
  },
  {
    name: 'David Chen',
    role: 'Entrepreneur',
    quote:
      'The 24/7 access fits my chaotic schedule and the recovery lounge is worth the membership alone.',
  },
  {
    name: 'Priya Nair',
    role: 'Physiotherapist',
    quote:
      'As a health professional, I appreciate how technical and evidence-based the programming is here.',
  },
  {
    name: 'Marcus Reid',
    role: 'Former Athlete',
    quote:
      'I have trained everywhere. Nothing compares to the standard, energy, and community at Zenith.',
  },
  {
    name: 'Hannah Fox',
    role: 'Designer',
    quote:
      'Beautiful space, incredible people, and results I did not think were possible for me.',
  },
]

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="glass mx-3 flex w-80 shrink-0 flex-col rounded-3xl p-7">
      <div className="flex gap-1 text-primary">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-muted-foreground">
        &ldquo;{t.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6">
        <p className="font-display font-semibold uppercase tracking-wide">{t.name}</p>
        <p className="text-sm text-muted-foreground">{t.role}</p>
      </figcaption>
    </figure>
  )
}

export function Testimonials() {
  const loop = [...testimonials, ...testimonials]

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
            Client Testimonials
          </p>
          <h2 className="font-display mt-3 text-balance text-4xl font-bold uppercase leading-tight sm:text-5xl">
            Loved by our members
          </h2>
        </Reveal>
      </div>

      <div className="group relative mt-16 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
