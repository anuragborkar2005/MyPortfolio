"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import {
  portfolioProjects,
  skillCategories,
  computerScienceFundamentals,
  educationalCredentials,
} from "@/lib/data"
import { Project } from "@/types"

import Header from "./layout/header"
import Footer from "./layout/footer"
import HeroSection from "./section/hero-section"
import SkillsSection from "./section/skills-section"
import ProjectSection from "./section/project-section"
import EducationSection from "./section/education-section"
import ContactCTA from "./section/contact-cta"
import CaseStudyModal from "./case-study-modal"
import ContactFormModal from "./contact-form-modal"

export default function PortfolioContainer() {
  // Active section scroll tracking
  const [activeSection, setActiveSection] = useState("hero")

  // Interactive Modals
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const [contactInitialTab, setContactInitialTab] = useState<
    "hire" | "schedule"
  >("hire")

  // Interactive Toasts
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // References for sections
  const heroRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLDivElement>(null)
  const experienceRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200 // Account for header height offset
      const sections = [
        { name: "hero", ref: heroRef },
        { name: "skills", ref: skillsRef },
        { name: "projects", ref: projectsRef },
        { name: "experience", ref: experienceRef },
        { name: "contact", ref: contactRef },
      ]

      for (const section of sections) {
        if (section.ref.current) {
          const offsetTop = section.ref.current.offsetTop
          const offsetHeight = section.ref.current.offsetHeight

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section.name)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Soft toast trigger helper
  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage(null)
    }, 3500)
  }

  // Download resume immediately
  const handleDownloadResume = () => {
    const link = document.createElement("a")
    link.href = "/resume.pdf"
    link.download = "resume.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    showToast("✔ Resume downloaded successfully!")
  }

  // Copy email helper
  const handleCopyEmail = () => {
    const email = "anuragborkar2005@gmail.com"
    navigator.clipboard.writeText(email).then(() => {
      showToast("✔ Copied email: anuragborkar2005@gmail.com")
    })
  }

  // Scrolling handler helper
  const scrollTo = (sectionId: string) => {
    let targetRef: React.RefObject<HTMLDivElement | null> | null = null

    if (sectionId === "hero") targetRef = heroRef
    else if (sectionId === "skills") targetRef = skillsRef
    else if (sectionId === "projects") targetRef = projectsRef
    else if (sectionId === "experience") targetRef = experienceRef
    else if (sectionId === "contact") targetRef = contactRef

    if (targetRef && targetRef.current) {
      window.scrollTo({
        top: targetRef.current.offsetTop - 64, // Subtract navbar height
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-brand-background font-sans text-brand-on-surface antialiased selection:bg-brand-secondary/20">
      <Header
        activeSection={activeSection}
        onScrollTo={scrollTo}
        onContactClick={() => {
          setContactInitialTab("hire")
          setContactModalOpen(true)
        }}
        onDownloadResume={handleDownloadResume}
      />

      <main className="mt-16 grow">
        <div ref={heroRef}>
          <HeroSection
            onViewProjects={() => scrollTo("projects")}
            onDownloadResume={handleDownloadResume}
          />
        </div>

        <div ref={skillsRef}>
          <SkillsSection
            skillCategories={skillCategories}
            computerScienceFundamentals={computerScienceFundamentals}
          />
        </div>

        <div ref={projectsRef}>
          <ProjectSection
            projects={portfolioProjects}
            onSelectProject={setSelectedProject}
          />
        </div>

        <div ref={experienceRef}>
          <EducationSection credentials={educationalCredentials} />
        </div>

        <div ref={contactRef}>
          <ContactCTA
            onHireMe={() => {
              setContactInitialTab("hire")
              setContactModalOpen(true)
            }}
            onScheduleCall={() => {
              setContactInitialTab("schedule")
              setContactModalOpen(true)
            }}
          />
        </div>
      </main>

      <Footer onCopyEmail={handleCopyEmail} />

      {/* REGULAR FEEDBACK TOASTS */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed right-6 bottom-6 z-50 flex items-center gap-2.5 rounded-lg border border-brand-outline-variant/60 bg-white px-4 py-3 font-mono text-xs text-brand-primary shadow-xl"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-secondary" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DYNAMIC MODALS PORTAL */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {contactModalOpen && (
          <ContactFormModal
            initialTab={contactInitialTab}
            onClose={() => setContactModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
