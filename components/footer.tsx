'use client'

import { AtSign, Hash, MessageCircle, Rss } from 'lucide-react'

const columns = [
  {
    title: 'Explore',
    links: ['Why Us', 'Trainers', 'Programs', 'Results'],
  },
  {
    title: 'Membership',
    links: ['Essential', 'Performance', 'Elite', 'Corporate'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Press', 'Contact'],
  },
]

const socials = [AtSign, Hash, MessageCircle, Rss]

export function Footer() {
  return (
    <footer className="relative border-t border-border pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <span className="flex size-9 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
                Z
              </span>
              <span className="font-display text-lg font-semibold uppercase tracking-widest">
                Zenith
              </span>
            </a>
            <p className="mt-5 max-w-xs text-pretty leading-relaxed text-muted-foreground">
              A luxury training experience engineered for those who refuse to settle. Elevate
              beyond limits.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social media"
                  className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border py-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Zenith Fitness. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#top" className="transition-colors hover:text-foreground">
              Privacy Policy
            </a>
            <a href="#top" className="transition-colors hover:text-foreground">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
