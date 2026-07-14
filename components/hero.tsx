'use client'

import { ArrowRight, Play } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.png"
          alt="Athlete training in a dramatic dark gym"
          className="animate-slow-zoom size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      {/* Floating accents */}
      <div className="animate-float absolute right-[12%] top-[28%] hidden size-24 rounded-full border border-primary/30 md:block" />
      <div className="animate-float-slow absolute right-[26%] top-[62%] hidden size-4 rounded-full bg-primary md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-primary" />
            Members-Only Performance Club
          </div>

          <h1 className="font-display mt-6 text-balance text-6xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Elevate
            <br />
            Beyond <span className="text-glow text-primary">Limits</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Zenith Fitness is where elite coaching, cutting-edge equipment, and a relentless
            community converge. This isn&apos;t just a gym — it&apos;s the standard.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="#plans"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground transition-all duration-300 hover:red-glow hover:brightness-110"
            >
              Start Your Journey
              <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#programs"
              className="group inline-flex items-center gap-3 rounded-full border border-border px-6 py-4 text-base font-semibold transition-colors hover:border-primary/60"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-secondary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Play className="size-4 fill-current" />
              </span>
              Watch Tour
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <span className="flex h-10 w-6 justify-center rounded-full border border-border p-1">
          <span className="animate-float h-2 w-1 rounded-full bg-primary" />
        </span>
      </div>
    </section>
  )
}
