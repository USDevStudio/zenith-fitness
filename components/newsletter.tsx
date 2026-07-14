'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="relative py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-card p-10 text-center sm:p-16">
            <div className="animate-float-slow absolute -right-10 -top-10 size-40 rounded-full bg-primary/10 blur-2xl" />
            <div className="animate-float absolute -bottom-12 -left-8 size-48 rounded-full bg-primary/10 blur-2xl" />

            <div className="relative">
              <h2 className="font-display mx-auto max-w-2xl text-balance text-3xl font-bold uppercase leading-tight sm:text-4xl">
                Join the Zenith inner circle
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
                Weekly training tips, member-only offers, and early access to new programs.
                Straight to your inbox.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="w-full rounded-full border border-input bg-background/60 px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                />
                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:brightness-110"
                >
                  {submitted ? 'Subscribed!' : 'Subscribe'}
                  {!submitted && (
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </button>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
