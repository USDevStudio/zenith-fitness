'use client'

import { Reveal } from '@/components/reveal'

const transformations = [
  {
    name: 'Jordan M.',
    result: '-38 lbs in 6 months',
    img: '/images/transform-1.png',
    quote: 'Zenith rebuilt my body and my discipline.',
  },
  {
    name: 'Sarah L.',
    result: '+12 lbs lean muscle',
    img: '/images/transform-2.png',
    quote: 'The coaching here is on another level entirely.',
  },
  {
    name: 'Andre K.',
    result: 'First marathon finished',
    img: '/images/transform-3.png',
    quote: 'I went from couch to competitive in one year.',
  },
]

export function Transformations() {
  return (
    <section id="results" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
            Success Transformations
          </p>
          <h2 className="font-display mt-3 text-balance text-4xl font-bold uppercase leading-tight sm:text-5xl">
            Real people. Real results.
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Numbers don&apos;t lie. These are members who committed to the process and
            transformed their lives at Zenith.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {transformations.map((item, i) => (
            <Reveal key={item.name} delay={i * 120}>
              <figure className="group relative overflow-hidden rounded-3xl border border-border">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.img || '/placeholder.svg'}
                    alt={`Transformation of ${item.name}`}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-6">
                  <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                    {item.result}
                  </span>
                  <blockquote className="mt-3 text-pretty text-lg font-medium leading-snug">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <p className="mt-1 text-sm text-muted-foreground">— {item.name}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
