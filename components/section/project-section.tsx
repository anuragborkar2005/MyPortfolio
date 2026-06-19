"use client"

import { ExternalLink } from "lucide-react"
import { Project } from "@/types"

interface ProjectSectionProps {
  projects: Project[]
  onSelectProject: (project: Project) => void
}

export default function ProjectSection({
  projects,
  onSelectProject,
}: ProjectSectionProps) {
  return (
    <section id="projects" className="mx-auto max-w-4xl px-4 py-16 md:px-6">
      {/* Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-brand-primary text-2xl font-bold md:text-3xl">
            Featured Case Studies
          </h2>
          <p className="text-brand-on-surface-variant max-w-xl text-sm mt-2">
            Selected UX/UI design systems, interactive prototypes, and high-fidelity web products.
          </p>
        </div>
        <div className="text-brand-on-surface-variant font-mono text-xs tracking-widest uppercase">
          02 // Portfolio
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group border-brand-outline-variant/65 hover:border-brand-primary flex flex-col justify-between rounded border bg-white p-6 transition-colors duration-200"
          >
            <div>
              {/* Badge Chips row */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex gap-2">
                  {project.tags.slice(0, 2).map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-brand-surface border border-brand-outline-variant/30 text-brand-on-surface-variant rounded px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {project.badge.value === "LIVE" && (
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  )}
                  <span className="text-brand-on-surface-variant font-mono text-[9px] font-semibold tracking-wide uppercase">
                    {project.badge.value}
                  </span>
                </div>
              </div>

              <h3 className="font-display text-brand-primary group-hover:text-brand-secondary mb-2 text-lg font-bold transition-colors">
                {project.title}
              </h3>

              <p className="text-brand-on-surface-variant mb-6 text-sm leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Card Actions Footer */}
            <div className="border-brand-outline-variant/30 flex items-center justify-end border-t pt-4">
              <button
                onClick={() => onSelectProject(project)}
                className="text-brand-primary hover:text-brand-secondary inline-flex cursor-pointer items-center gap-1 font-mono text-xs font-bold tracking-wider uppercase transition-colors"
              >
                Case Study
                <ExternalLink size={12} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
