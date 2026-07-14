'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

const plans = [
  {
    name: 'Essential',
    price: 49,
    tagline: 'Everything to get started',
    features: [
      'Full gym floor access',
      '24/7 secure entry',
      '2 group classes / week',
      'Fitness assessment',
    ],
    featured: false,
  },
  {
    name: 'Performance',
    price: 99,
    tagline: 'Our most popular tier',
    features: [
      'Everything in Essential',
      'Unlimited group classes',
      '2 PT sessions / month',
      'Recovery sanctuary access',
      'Nutrition blueprint',
    ],
    featured: true,
  },
  {
    name: 'Elite',
    price: 189,
    tagline: 'The complete Zenith experience',
    features: [
      'Everything in Performance',
      'Weekly 1:1 coaching',
      'Priority class booking',
      'Body composition scans',
      'Guest passes included',
    ],
    featured: false,
  },
]

export function Membership() {
  return (
    <section id="plans" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
            Membership Plans
          </p>
          <h2 className="font-display mt-3 text-balance text-4xl font-bold uppercase leading-tight sm:text-5xl">
            Choose your commitment
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            No hidden fees. No lock-ins. Just world-class training at a price that respects
            your goals.
          </p>
        </Reveal>

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 120} className="h-full">
              <div
                className={cn(
                  'relative flex h-full flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2',
                  plan.featured
                    ? 'border-primary bg-card red-glow'
                    : 'glass border-border hover:border-primary/40',
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                    Most Popular
                  </span>
                )}

                <h3 className="font-display text-2xl font-bold uppercase">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>

                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl font-bold">${plan.price}</span>
                  <span className="mb-1.5 text-sm text-muted-foreground">/month</span>
                </div>

                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check className="size-3" />
                      </span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    'mt-8 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300',
                    plan.featured
                      ? 'bg-primary text-primary-foreground hover:brightness-110'
                      : 'border border-border hover:border-primary hover:text-primary',
                  )}
                >
                  Get Started
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
