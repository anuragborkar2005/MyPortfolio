"use client"

import { ArrowRight } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"

interface HeroSectionProps {
  onViewProjects: () => void
  onDownloadResume: () => void
}

export default function HeroSection({
  onViewProjects,
  onDownloadResume,
}: HeroSectionProps) {
  return (
    <section className="relative flex items-center border-b border-brand-outline-variant/20 py-20 md:py-32 bg-brand-background">
      <div className="mx-auto w-full max-w-4xl px-4 md:px-6 space-y-8">
        {/* Availability Tag */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-outline-variant/40 bg-brand-surface px-3 py-1">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          <span className="font-mono text-[10px] font-bold tracking-wider text-brand-on-surface-variant uppercase">
            Final Year IT Student
          </span>
        </div>

        {/* Display Titles */}
        <div className="space-y-4">
          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-brand-primary sm:text-6xl md:text-7xl">
            Anurag Borkar
          </h1>
          <h2 className="font-display text-xl font-medium text-brand-on-surface-variant sm:text-2xl md:text-3xl">
            Final Year Information Technology Student
          </h2>
        </div>

        {/* Paragraph Intro */}
        <p className="max-w-2xl font-sans text-base leading-relaxed text-brand-on-surface-variant sm:text-lg">
          Studying Information Technology at YCCE with a deep interest in software engineering, human-computer interaction, and building clean, responsive interfaces. Passionate about applying design thinking to backend systems and frontend products.
        </p>

        {/* Action button rows */}
        <div className="flex flex-wrap gap-3 pt-4">
          <button
            onClick={onViewProjects}
            className="group flex cursor-pointer items-center gap-2 rounded border border-brand-primary bg-brand-primary px-6 py-2.5 font-mono text-xs font-semibold text-white shadow-sm transition-all hover:bg-brand-secondary hover:border-brand-secondary active:scale-95"
          >
            View Projects
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>

          <button
            onClick={onDownloadResume}
            className="cursor-pointer rounded border border-brand-outline bg-transparent px-6 py-2.5 font-mono text-xs font-semibold text-brand-on-surface transition-all hover:bg-brand-surface active:scale-95"
          >
            Download Resume
          </button>

          <a
            href="https://github.com/anuragborkar2005"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded border border-brand-outline bg-transparent px-4 py-2.5 font-mono text-xs text-brand-on-surface transition-all hover:bg-brand-surface"
          >
            <FaGithub size={13} /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/anurag-borkar25/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded border border-brand-outline bg-transparent px-4 py-2.5 font-mono text-xs text-brand-on-surface transition-all hover:bg-brand-surface"
          >
            <FaLinkedin size={13} /> LinkedIn
          </a>
        </div>

        {/* Bottom Core Expertise row */}
        <div className="grid grid-cols-2 gap-6 border-t border-brand-outline-variant/30 pt-10 sm:grid-cols-4">
          <div>
            <div className="font-mono text-[10px] font-bold tracking-wider text-brand-on-surface-variant uppercase">
              Core Focus
            </div>
            <div className="mt-1 font-sans text-xs font-semibold text-brand-primary">
              User Interface Design
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] font-bold tracking-wider text-brand-on-surface-variant uppercase">
              Design Systems
            </div>
            <div className="mt-1 font-sans text-xs font-semibold text-brand-primary">
              Figma & Prototyping
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] font-bold tracking-wider text-brand-on-surface-variant uppercase">
              Frontend Tech
            </div>
            <div className="mt-1 font-sans text-xs font-semibold text-brand-primary">
              React & Next.js
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] font-bold tracking-wider text-brand-on-surface-variant uppercase">
              HCI Foundations
            </div>
            <div className="mt-1 font-sans text-xs font-semibold text-brand-primary">
              User-Centered Systems
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
