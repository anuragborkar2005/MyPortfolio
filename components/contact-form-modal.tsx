"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { X, Send, Calendar, Phone } from "lucide-react"

interface ContactFormModalProps {
  initialTab: "hire" | "schedule"
  onClose: () => void
}

export default function ContactFormModal({
  initialTab,
  onClose,
}: ContactFormModalProps) {
  const [activeTab, setActiveTab] = useState<"hire" | "schedule">(initialTab)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-background/80 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="relative w-full max-w-lg overflow-hidden rounded-xl border border-brand-outline-variant bg-white shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-brand-on-surface-variant transition-colors hover:text-brand-primary"
        >
          <X size={20} />
        </button>

        <div className="flex border-b border-brand-outline-variant">
          <button
            onClick={() => setActiveTab("hire")}
            className={`flex-1 py-4 font-mono text-xs font-bold tracking-widest uppercase transition-colors ${
              activeTab === "hire"
                ? "border-b-2 border-brand-secondary bg-white text-brand-secondary"
                : "bg-brand-surface-container-low text-brand-on-surface-variant"
            }`}
          >
            Hire Me
          </button>
          <button
            onClick={() => setActiveTab("schedule")}
            className={`flex-1 py-4 font-mono text-xs font-bold tracking-widest uppercase transition-colors ${
              activeTab === "schedule"
                ? "border-b-2 border-brand-secondary bg-white text-brand-secondary"
                : "bg-brand-surface-container-low text-brand-on-surface-variant"
            }`}
          >
            Schedule Call
          </button>
        </div>

        <div className="p-8">
          {activeTab === "hire" ? (
            <form className="space-y-4">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-bold text-brand-on-surface-variant uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full rounded border border-brand-outline-variant bg-brand-surface px-4 py-2.5 text-sm focus:border-brand-secondary focus:outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-bold text-brand-on-surface-variant uppercase">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full rounded border border-brand-outline-variant bg-brand-surface px-4 py-2.5 text-sm focus:border-brand-secondary focus:outline-none"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-bold text-brand-on-surface-variant uppercase">
                  Project Brief
                </label>
                <textarea
                  className="min-h-25 w-full rounded border border-brand-outline-variant bg-brand-surface px-4 py-2.5 text-sm focus:border-brand-secondary focus:outline-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded bg-brand-primary py-3 font-mono text-xs font-bold text-white uppercase transition-colors hover:bg-brand-secondary"
              >
                <Send size={14} /> Send Proposal
              </button>
            </form>
          ) : (
            <div className="space-y-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-surface-container text-brand-secondary">
                <Calendar size={32} />
              </div>
              <div>
                <h3 className="mb-2 font-display text-xl font-bold text-brand-primary">
                  Book a Discovery Call
                </h3>
                <p className="text-sm text-brand-on-surface-variant">
                  Pick a time for a 15-minute intro session to discuss your
                  requirements and how I can help.
                </p>
              </div>
              <a
                href="#"
                className="flex w-full items-center justify-center gap-2 rounded bg-brand-secondary py-3 font-mono text-xs font-bold text-white uppercase transition-colors hover:bg-brand-primary"
              >
                <Phone size={14} /> Open Scheduler
              </a>
              <p className="font-mono text-[10px] tracking-widest text-brand-on-surface-variant uppercase">
                Availability: Mon-Fri, 9am - 5pm IST
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
