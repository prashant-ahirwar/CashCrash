import { Github, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-10 border-t-3 border-ink bg-paper">
      <div className="flex w-full flex-wrap items-center justify-between gap-4 px-6 py-5">
        <div className="font-mono text-xs">
          Made with <span aria-hidden="true">💖</span> by Prashant A.
        </div>

        <div className="flex items-center gap-3">
          <a
            className="inline-flex items-center gap-2 border-3 border-ink bg-bg px-3 py-2 shadow-brutalSm font-mono text-xs"
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            className="inline-flex items-center gap-2 border-3 border-ink bg-bg px-3 py-2 shadow-brutalSm font-mono text-xs"
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
