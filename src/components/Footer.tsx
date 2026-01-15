import { Linkedin, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">Designed & Built by Mike Carlos Daya</p>

          <div className="flex items-center gap-6">
            {/* 
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github size={18} />
            </a>
            */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mikeedaya@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors">
              <Mail size={18} />
            </a>
          </div>

          <p className="text-muted-foreground text-xs font-mono">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  )
}
