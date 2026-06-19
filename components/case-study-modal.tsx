"use client"

import { motion } from "framer-motion"
import { X, ExternalLink, CheckCircle2 } from "lucide-react"
import { Project } from "@/types"
import { FaGithub } from "react-icons/fa"

interface CaseStudyModalProps {
  project: Project
  onClose: () => void
}

export default function CaseStudyModal({
  project,
  onClose,
}: CaseStudyModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-background/80 p-4 backdrop-blur-sm md:p-6">
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 15, scale: 0.98 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="dark:bg-brand-surface-container-lowest relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-brand-outline-variant bg-white shadow-2xl"
      >
        {/* Sticky Close Button */}
        <div className="pointer-events-none sticky top-0 z-30 flex justify-end p-4">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="pointer-events-auto rounded-full border border-brand-outline-variant/50 bg-white/80 p-2 text-brand-on-surface-variant shadow-md backdrop-blur-md transition-all hover:scale-105 hover:text-brand-primary dark:bg-slate-900/80"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 pt-2 pb-10 md:px-10 md:pb-14">
          {/* Header Block */}
          <div className="mb-8 border-b border-brand-outline-variant/20 pb-6">
            <span className="mb-2 block font-mono text-xs font-bold tracking-widest text-brand-secondary uppercase">
              Case Study // {project.subtitle}
            </span>
            <h2 className="mb-4 font-display text-3xl font-bold tracking-tight text-brand-primary md:text-4xl">
              {project.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  className="rounded-full border border-brand-outline/5 bg-brand-surface-container px-3 py-1 font-mono text-xs text-brand-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Main 2-Column Grid */}
          <div className="grid gap-10 md:grid-cols-3">
            {/* Left Content Column */}
            <div className="space-y-10 md:col-span-2">
              <section className="space-y-3">
                <h3 className="font-display text-xl font-bold text-brand-primary">
                  Overview
                </h3>
                <p className="leading-relaxed text-brand-on-surface-variant">
                  {project.caseStudy.overview}
                </p>
              </section>

              {/* Architecture Section */}
              <section className="space-y-4">
                <h3 className="font-display text-xl font-bold tracking-tight text-brand-primary">
                  Design Process & System
                </h3>
                <p className="text-base leading-relaxed text-brand-on-surface-variant">
                  {project.caseStudy.architecture}
                </p>
              </section>

              <section className="space-y-4">
                <h3 className="font-display text-xl font-bold text-brand-primary">
                  Key Challenges
                </h3>
                <ul className="space-y-3">
                  {project.caseStudy.challenges.map((challenge, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-brand-on-surface-variant"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-brand-secondary"
                      />
                      <span className="leading-relaxed">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Right Action/Metric Sidebar */}
            <div className="space-y-6">
              <section className="rounded-xl border border-brand-outline-variant/40 bg-brand-surface-container-low p-6 shadow-sm">
                <h3 className="mb-4 font-mono text-xs font-bold tracking-widest text-brand-primary uppercase">
                  Project Scope
                </h3>
                <div className="space-y-5">
                  {project.caseStudy.metrics.map((metric, i) => (
                    <div
                      key={i}
                      className="border-l-2 border-brand-secondary/30 pl-3"
                    >
                      <div className="font-mono text-[9px] font-bold tracking-widest text-brand-on-surface-variant uppercase">
                        {metric.label}
                      </div>
                      <div className="mt-0.5 text-sm font-semibold tracking-tight text-brand-primary">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <div className="flex flex-col gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 font-mono text-xs font-bold tracking-wider text-white uppercase transition-all hover:bg-brand-secondary hover:shadow-lg active:scale-[0.99]"
                  >
                    <FaGithub size={16} /> View Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-brand-outline px-6 py-3.5 font-mono text-xs font-bold tracking-wider text-brand-primary uppercase transition-all hover:bg-brand-surface-container hover:shadow-sm active:scale-[0.99]"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Technical Breakdown (Code Only) */}
          <section className="mt-12 space-y-4 border-t border-brand-outline-variant/20 pt-8">
            <h3 className="font-mono text-xs font-bold tracking-widest text-brand-primary uppercase">
              Technical Breakdown
            </h3>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-5 shadow-inner">
              <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-2 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                <span>Source Snippet</span>
                <span className="text-slate-600">Read-Only</span>
              </div>
              <div className="custom-scrollbar max-h-[300px] overflow-x-auto overflow-y-auto">
                <pre className="font-mono text-xs leading-relaxed text-emerald-400 selection:bg-emerald-500/20">
                  <code className="break-all whitespace-pre-wrap">
                    {project.caseStudy.codeSnippet}
                  </code>
                </pre>
              </div>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  )
}
