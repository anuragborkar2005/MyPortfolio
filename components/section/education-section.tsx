"use client"

import { GraduationCap, Award, Shield, Laptop } from "lucide-react"
import { Credential } from "@/types"

interface EducationSectionProps {
  credentials: Credential[]
}

export default function EducationSection({
  credentials,
}: EducationSectionProps) {
  return (
    <section
      id="experience"
      className="bg-brand-surface border-brand-outline-variant/20 border-b py-16"
    >
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left explanation text block */}
          <div className="space-y-4 lg:col-span-5">
            <div className="text-brand-on-surface-variant mb-1 font-mono text-xs tracking-widest uppercase">
              03 // Background
            </div>
            <h2 className="font-display text-brand-primary text-2xl font-bold md:text-3xl">
              Education & Design Foundation
            </h2>
            <p className="text-brand-on-surface-variant text-sm leading-relaxed">
              Formal systems engineering foundation combined with a deep focus on human-computer interaction and user-centered design practices.
            </p>

            {/* Aesthetic status notice */}
            <div className="border-brand-outline-variant/30 hidden max-w-sm rounded border bg-white p-4 lg:block">
              <div className="mb-1.5 flex items-center gap-2">
                <Laptop size={14} className="text-brand-on-surface-variant" />
                <span className="text-brand-primary font-mono text-[11px] font-bold uppercase">
                  Target Timeline Status
                </span>
              </div>
              <p className="text-brand-on-surface-variant text-xs leading-relaxed">
                Applying design thinking to software systems. Seeking technology graduate program roles or software engineering positions starting 2027.
              </p>
            </div>
          </div>

          {/* Right Timeline details */}
          <div className="space-y-4 lg:col-span-7">
            {credentials.map((cred) => {
              return (
                <div
                  key={cred.id}
                  className="border-brand-outline-variant/40 hover:border-brand-primary flex gap-4 rounded border bg-white p-5 transition-colors duration-200"
                >
                  {/* Icon panel */}
                  <div className="bg-brand-surface border-brand-outline-variant/30 flex h-12 w-12 shrink-0 items-center justify-center rounded border">
                    {cred.iconName === "school" && (
                      <GraduationCap
                        size={20}
                        className="text-brand-on-surface-variant"
                      />
                    )}
                    {cred.iconName === "award" && (
                      <Award
                        size={20}
                        className="text-brand-on-surface-variant"
                      />
                    )}
                    {cred.iconName === "shield" && (
                      <Shield
                        size={20}
                        className="text-brand-on-surface-variant"
                      />
                    )}
                  </div>

                  {/* Info details */}
                  <div className="grow space-y-2">
                    <div>
                      <span className="text-brand-on-surface-variant mb-0.5 block font-mono text-[10px] font-bold tracking-widest uppercase">
                        {cred.organization}
                      </span>
                      <h4 className="font-display text-brand-primary text-base leading-tight font-bold md:text-lg">
                        {cred.title}
                      </h4>
                    </div>

                    <p className="text-brand-on-surface-variant font-mono text-xs">
                      {cred.period}
                    </p>

                    <p className="text-brand-on-surface-variant text-xs leading-relaxed">
                      {cred.details}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {cred.skillsGained.map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-brand-surface border border-brand-outline-variant/30 text-brand-on-surface-variant rounded px-2 py-0.5 font-mono text-[9px] uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
