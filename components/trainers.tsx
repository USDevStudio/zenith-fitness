'use client'

import { AtSign, Share2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const trainers = [
  {
    name: 'Marcus Vaughn',
    role: 'Head Strength Coach',
    img: '/images/trainer-1.png',
    tag: 'Powerlifting',
  },
  {
    name: 'Elena Rios',
    role: 'Conditioning Specialist',
    img: '/images/trainer-2.png',
    tag: 'HIIT & Mobility',
  },
  {
    name: 'Damien Cole',
    role: 'Performance Director',
    img: '/images/trainer-3.png',
    tag: 'Hypertrophy',
  },
]

export function Trainers() {
  return (
    <section id="trainers" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
            Expert Trainers
          </p>
          <h2 className="font-display mt-3 text-balance text-4xl font-bold uppercase leading-tight sm:text-5xl">
            Coached by the best in the game
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            World-class certified professionals who have trained champions, executives, and
            everyday warriors alike.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer, i) => (
            <Reveal key={trainer.name} delay={i * 120}>
              <div className="group relative overflow-hidden rounded-3xl border border-border">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={trainer.img || '/placeholder.svg'}
                    alt={`${trainer.name}, ${trainer.role}`}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                <span className="absolute left-5 top-5 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary backdrop-blur-sm">
                  {trainer.tag}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl font-bold uppercase">{trainer.name}</h3>
                  <p className="text-sm text-muted-foreground">{trainer.role}</p>
                  <div className="mt-4 flex gap-3 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <a
                      href="#contact"
                      aria-label={`Message ${trainer.name}`}
                      className="flex size-9 items-center justify-center rounded-full bg-secondary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <AtSign className="size-4" />
                    </a>
                    <a
                      href="#contact"
                      aria-label={`Share ${trainer.name}'s profile`}
                      className="flex size-9 items-center justify-center rounded-full bg-secondary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Share2 className="size-4" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
