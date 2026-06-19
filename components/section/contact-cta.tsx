"use client"

import { PhoneCall } from "lucide-react"

interface ContactCTAProps {
  onHireMe: () => void
  onScheduleCall: () => void
}

export default function ContactCTA({
  onHireMe,
  onScheduleCall,
}: ContactCTAProps) {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-4 py-16 md:px-6">
      <div className="relative flex flex-col items-center justify-between gap-8 rounded border border-brand-outline-variant/50 bg-white p-8 md:flex-row md:p-12">
        <div className="space-y-3 text-center md:text-left">
          <h2 className="font-display text-2xl leading-tight font-bold tracking-tight text-brand-primary md:text-3xl">
            Ready for the next sprint?
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-brand-on-surface-variant">
            Let&apos;s discuss how we can craft user-centered interfaces, build high-fidelity interactive prototypes, and bridge design with production-ready code.
          </p>
        </div>

        {/* Interactive button slots */}
        <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
          <button
            onClick={onHireMe}
            className="cursor-pointer rounded border border-brand-primary bg-brand-primary px-8 py-3 text-center font-mono text-xs font-bold text-white uppercase transition-colors hover:bg-brand-secondary active:scale-95"
          >
            Hire Me
          </button>

          <button
            onClick={onScheduleCall}
            className="flex cursor-pointer items-center justify-center gap-1.5 rounded border border-brand-outline bg-transparent px-8 py-3 text-center font-mono text-xs font-bold text-brand-primary uppercase transition-colors hover:bg-brand-surface active:scale-95"
          >
            <PhoneCall size={12} /> Schedule a Call
          </button>
        </div>
      </div>
    </section>
  )
}
