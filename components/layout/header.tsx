"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Menu, X, Download } from "lucide-react"

interface HeaderProps {
  activeSection: string
  onScrollTo: (section: string) => void
  onContactClick: () => void
  onDownloadResume: () => void
}

export default function Header({
  activeSection,
  onScrollTo,
  onContactClick,
  onDownloadResume,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
  ]

  const handleNavClick = (id: string) => {
    onScrollTo(id)
    setMobileMenuOpen(false)
  }

  return (
    <>
      <nav className="fixed top-0 z-40 h-16 w-full border-b border-brand-outline-variant/30 bg-brand-surface/80 backdrop-blur-md transition-all duration-300">
        <div className="mx-auto flex h-full max-w-4xl items-center justify-between px-4 md:px-6">
          <button
            onClick={() => onScrollTo("hero")}
            className="cursor-pointer font-display text-lg font-bold tracking-tight text-brand-primary transition-opacity hover:opacity-85 md:text-xl"
          >
            Anurag.dev
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onScrollTo(item.id)}
                className={`cursor-pointer font-mono text-xs tracking-wider uppercase transition-colors duration-200 ${
                  activeSection === item.id
                    ? "font-bold text-brand-secondary"
                    : "text-brand-on-surface-variant hover:text-brand-primary"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={onContactClick}
              className="hover:text-brand-secondary-container cursor-pointer font-mono text-xs font-bold tracking-wider text-brand-secondary uppercase transition-colors"
            >
              Contact
            </button>
            <button
              onClick={onDownloadResume}
              className="flex cursor-pointer items-center gap-1.5 rounded bg-brand-primary px-4 py-1.5 font-mono text-xs text-white shadow-sm transition-all hover:bg-brand-secondary active:scale-95"
            >
              <Download size={12} /> Resume
            </button>
          </div>

          {/* Mobile Menu Toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="touch-manipulation p-2 text-brand-primary focus:outline-none md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 right-0 left-0 z-30 flex flex-col gap-4 border-b border-brand-outline-variant/50 bg-brand-surface p-6 shadow-lg md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="py-2 text-left font-mono text-xs text-brand-on-surface-variant uppercase hover:text-brand-primary"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onContactClick()
              }}
              className="py-2 text-left font-mono text-xs font-bold text-brand-secondary uppercase"
            >
              Contact
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onDownloadResume()
              }}
              className="flex items-center justify-center gap-1.5 rounded bg-brand-primary px-4 py-2 text-center font-mono text-xs text-white transition-all hover:bg-brand-secondary"
            >
              <Download size={12} /> Download Resume
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
