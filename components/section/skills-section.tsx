"use client"

import {
  Terminal,
  Layers,
  Server,
  Database,
  Cloud,
  Workflow,
  Cpu,
} from "lucide-react"
import { SkillCategory } from "@/types"

interface SkillsSectionProps {
  skillCategories: SkillCategory[]
  computerScienceFundamentals: string[]
}

export default function SkillsSection({
  skillCategories,
  computerScienceFundamentals,
}: SkillsSectionProps) {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Terminal":
        return <Terminal size={18} className="text-brand-on-surface-variant" />
      case "Layers":
        return <Layers size={18} className="text-brand-on-surface-variant" />
      case "Dns":
        return <Server size={18} className="text-brand-on-surface-variant" />
      case "Database":
        return <Database size={18} className="text-brand-on-surface-variant" />
      case "Cloud":
        return <Cloud size={18} className="text-brand-on-surface-variant" />
      case "Hub":
        return <Workflow size={18} className="text-brand-on-surface-variant" />
      default:
        return <Cpu size={18} className="text-brand-on-surface-variant" />
    }
  }

  return (
    <section
      id="skills"
      className="bg-brand-surface border-brand-outline-variant/30 border-b py-16"
    >
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-brand-primary text-2xl font-bold md:text-3xl">
              Design & Dev Stack
            </h2>
            <p className="text-brand-on-surface-variant max-w-xl text-sm mt-2">
              The tools, frameworks, and design processes I use to craft digital experiences.
            </p>
          </div>
          <div className="text-brand-on-surface-variant font-mono text-xs tracking-widest uppercase">
            01 // Skills Stack
          </div>
        </div>

        {/* Stack Categories Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skillCategories.map((category) => {
            return (
              <div
                key={category.id}
                className="rounded border border-brand-outline-variant/40 bg-white p-5 hover:border-brand-secondary transition-colors duration-200"
              >
                <div className="mb-4 flex items-center gap-2">
                  {getCategoryIcon(category.iconName)}
                  <h3 className="text-brand-primary font-mono text-xs font-bold tracking-wider uppercase">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, index) => {
                    return (
                      <span
                        key={index}
                        className="rounded bg-brand-surface px-2.5 py-1 font-mono text-[11px] text-brand-on-surface border border-brand-outline-variant/30 font-medium"
                      >
                        {skill}
                      </span>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Foundations sub-rail */}
        <div className="border-brand-outline-variant/30 mt-16 border-t pt-8">
          <div className="mb-6 flex flex-col gap-1">
            <h3 className="text-brand-primary font-mono text-xs font-bold tracking-wider uppercase">
              Design & Engineering Foundations
            </h3>
            <p className="text-brand-on-surface-variant text-xs">
              Core academic and human-computer systems principles.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {computerScienceFundamentals.map((foundation, i) => (
              <span
                key={i}
                className="border-brand-outline-variant/40 text-brand-on-surface rounded border bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium"
              >
                {foundation}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
