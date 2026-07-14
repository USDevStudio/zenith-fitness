'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Send } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const details = [
  { icon: MapPin, label: 'Location', value: '410 Summit Avenue, New York, NY 10018' },
  { icon: Phone, label: 'Phone', value: '+1 (212) 555-0199' },
  { icon: Mail, label: 'Email', value: 'hello@zenithfitness.com' },
]

export function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <p className="font-display text-sm uppercase tracking-[0.3em] text-primary">
              Get In Touch
            </p>
            <h2 className="font-display mt-3 text-balance text-4xl font-bold uppercase leading-tight sm:text-5xl">
              Book your free assessment
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Drop us a message and our team will reach out within 24 hours to schedule your
              complimentary tour and fitness assessment.
            </p>

            <div className="mt-10 space-y-5">
              {details.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <item.icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps */}
            <div className="mt-10 overflow-hidden rounded-3xl border border-border">
              <iframe
                title="Zenith Fitness location map"
                src="https://www.google.com/maps?q=Bryant+Park,New+York,NY&output=embed"
                className="h-64 w-full grayscale-[0.4] invert-[0.9] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
              className="glass rounded-3xl p-8"
            >
              <div className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="First name" id="first" placeholder="Jane" />
                  <Field label="Last name" id="last" placeholder="Doe" />
                </div>
                <Field label="Email" id="email" type="email" placeholder="jane@email.com" />
                <Field label="Phone" id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                <div>
                  <label
                    htmlFor="goal"
                    className="mb-2 block text-sm font-medium text-muted-foreground"
                  >
                    Your goal
                  </label>
                  <textarea
                    id="goal"
                    rows={4}
                    placeholder="Tell us what you want to achieve..."
                    className="w-full resize-none rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:brightness-110"
                >
                  {sent ? 'Message Sent — Thank You!' : 'Send Message'}
                  {!sent && (
                    <Send className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  id,
  type = 'text',
  placeholder,
}: {
  label: string
  id: string
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary"
      />
    </div>
  )
}
