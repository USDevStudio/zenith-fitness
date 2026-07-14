'use client'

import { Dumbbell, HeartPulse, ShieldCheck, Clock } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { StatCounter } from '@/components/stat-counter'
import { ProgressBar } from '@/components/progress-bar'

const features = [
  {
    icon: Dumbbell,
    title: 'Elite Equipment',
    desc: 'Hand-picked, precision-engineered machines and free weights refreshed every quarter.',
  },
  {
    icon: HeartPulse,
    title: 'Data-Driven Coaching',
    desc: 'Every session is tracked, measured, and optimized around your unique physiology.',
  },
  {
    icon: ShieldCheck,
    title: 'Recovery Sanctuary',
    desc: 'Cryotherapy, infrared saunas, and contrast pools to rebuild you stronger.',
  },
  {
    icon: Clock,
    title: '24/7 Access',
    desc: 'Members train on their schedule with round-the-clock secure entry.',
  },
]

export function WhyChoose() {
  return (
    <section id="why" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-4 -top-4 -z-10 size-full rounded-3xl border border-primary/20" />
              <img
                src="/images/why-choose.png"
                alt="Luxury Zenith Fitness gym floor"
                className="aspect-[4/5] w-full rounded-3xl object-cover"
              />
              <div className="glass absolute -bottom-6 -right-4 rounded-2xl px-6 py-5 sm:-right-8">
                <StatCounter value={12} suffix="+" label="Years Elite" />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
                Why Choose Us
              </p>
              <h2 className="font-display mt-3 text-balance text-4xl font-bold uppercase leading-tight sm:text-5xl">
                Built for those who refuse average
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
                We obsess over the details other gyms ignore. From air quality to equipment
                calibration, every element is engineered to unlock your peak performance.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {features.map((feature, i) => (
                <Reveal key={feature.title} delay={i * 100}>
                  <div className="glass group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:red-glow">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <feature.icon className="size-5" />
                    </span>
                    <h3 className="font-display mt-4 text-lg font-semibold uppercase tracking-wide">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={150}>
              <div className="mt-10 space-y-5">
                <ProgressBar label="Member Retention" value={94} />
                <ProgressBar label="Goal Achievement Rate" value={88} />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats bar */}
        <Reveal>
          <div className="mt-24 grid grid-cols-2 gap-8 rounded-3xl border border-border bg-card/40 py-12 lg:grid-cols-4">
            <StatCounter value={8500} suffix="+" label="Active Members" />
            <StatCounter value={45} suffix="+" label="Expert Trainers" />
            <StatCounter value={120} suffix="+" label="Weekly Classes" />
            <StatCounter value={99} suffix="%" label="Satisfaction" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
