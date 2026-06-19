"use client"

interface FooterProps {
  onCopyEmail: () => void
}

export default function Footer({ onCopyEmail }: FooterProps) {
  return (
    <footer className="border-t border-brand-outline-variant/30 bg-white py-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 px-4 md:flex-row md:px-6">
        <div className="flex flex-col items-center gap-1 md:items-start">
          <span className="font-mono text-xs font-bold tracking-wider text-brand-primary uppercase">
            ANURAG.DEV
          </span>
          <p className="text-center text-xs font-medium text-brand-on-surface-variant md:text-left">
            © {new Date().getFullYear()} Anurag Borkar. Designed for clarity,
            built for impact.
          </p>
        </div>

        <div className="flex gap-6">
          <a
            href="https://github.com/anuragborkar2005"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-brand-on-surface-variant transition-colors hover:text-brand-secondary"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/anurag-borkar25/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-brand-on-surface-variant transition-colors hover:text-brand-secondary"
          >
            LinkedIn
          </a>
          <button
            onClick={onCopyEmail}
            className="cursor-pointer font-mono text-xs text-brand-on-surface-variant transition-colors hover:text-brand-secondary"
          >
            anuragborkar2005@gmail.com (Copy)
          </button>
        </div>
      </div>
    </footer>
  )
}
