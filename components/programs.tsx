'use client'

import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const programs = [
  {
    title: 'Strength & Power',
    desc: 'Progressive overload programming to build raw, functional strength.',
    img: '/images/program-strength.png',
    level: 'All Levels',
  },
  {
    title: 'HIIT Conditioning',
    desc: 'High-intensity intervals engineered to torch fat and spike endurance.',
    img: '/images/program-hiit.png',
    level: 'Intermediate',
  },
  {
    title: 'Combat & Boxing',
    desc: 'Technique-driven striking sessions that sharpen power and reflexes.',
    img: '/images/program-boxing.png',
    level: 'All Levels',
  },
  {
    title: 'Mobility & Recovery',
    desc: 'Restorative flows and mobility work to keep you resilient and pain-free.',
    img: '/images/program-mobility.png',
    level: 'Beginner',
  },
]

export function Programs() {
  return (
    <section id="programs" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
              Fitness Programs
            </p>
            <h2 className="font-display mt-3 text-balance text-4xl font-bold uppercase leading-tight sm:text-5xl">
              Train with intention
            </h2>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Every program is periodized and coached in person — no cookie-cutter routines,
            ever.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {programs.map((program, i) => (
            <Reveal key={program.title} delay={i * 100}>
              <a
                href="#contact"
                className="group relative flex h-72 items-end overflow-hidden rounded-3xl border border-border p-7 sm:h-80"
              >
                <img
                  src={program.img || '/placeholder.svg'}
                  alt={program.title}
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent transition-opacity duration-500 group-hover:from-background" />

                <span className="absolute right-6 top-6 flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight className="size-5" />
                </span>

                <div className="relative">
                  <span className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs uppercase tracking-wider text-muted-foreground backdrop-blur-sm">
                    {program.level}
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-bold uppercase sm:text-3xl">
                    {program.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {program.desc}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
