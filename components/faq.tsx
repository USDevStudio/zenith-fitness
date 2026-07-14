'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

const faqs = [
  {
    q: 'Do you offer a free trial?',
    a: 'Absolutely. Every prospective member receives a complimentary day pass plus a full fitness assessment with one of our coaches before committing to any plan.',
  },
  {
    q: 'Can I freeze my membership?',
    a: 'Yes. All plans can be frozen for up to 3 months per year at no charge — perfect for travel, injury, or a busy season.',
  },
  {
    q: 'Are personal training sessions included?',
    a: 'Performance and Elite tiers include monthly personal training. Essential members can add sessions à la carte at member-preferred rates.',
  },
  {
    q: 'What are your opening hours?',
    a: 'The main floor is accessible 24/7 for all members. Staffed hours, group classes, and the recovery sanctuary run daily from 5am to 11pm.',
  },
  {
    q: 'Is there parking available?',
    a: 'Complimentary secure underground parking is available for all members, with dedicated EV charging bays.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
            Frequently Asked
          </p>
          <h2 className="font-display mt-3 text-balance text-4xl font-bold uppercase leading-tight sm:text-5xl">
            Questions, answered
          </h2>
        </Reveal>

        <div className="mt-14 space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            return (
              <Reveal key={faq.q} delay={i * 60}>
                <div
                  className={cn(
                    'glass overflow-hidden rounded-2xl border transition-colors duration-300',
                    isOpen ? 'border-primary/40' : 'border-border',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg font-medium uppercase tracking-wide">
                      {faq.q}
                    </span>
                    <span
                      className={cn(
                        'flex size-8 shrink-0 items-center justify-center rounded-full transition-all duration-300',
                        isOpen ? 'rotate-45 bg-primary text-primary-foreground' : 'bg-secondary',
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                  <div
                    className={cn(
                      'grid transition-all duration-500 ease-out',
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 leading-relaxed text-muted-foreground">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
