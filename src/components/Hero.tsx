import { useEffect, useState } from "react"
import { ArrowDown, Mail, MapPin, Download } from "lucide-react"

const roles = ["Software Engineer", "Full Stack Developer", "Logical Thinker", "Problem Solver"]

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0)
  const [displayed, setDisplayed] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const role = roles[currentRole]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayed.length < role.length) {
            setDisplayed(role.slice(0, displayed.length + 1))
          } else {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          if (displayed.length > 0) {
            setDisplayed(role.slice(0, displayed.length - 1))
          } else {
            setIsDeleting(false)
            setCurrentRole((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 50 : 100,
    )

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, currentRole])

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-pulse-glow animation-delay-200" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="grid lg:grid-cols-[1fr,1.2fr] gap-16 items-center">
          {/* Left Column - Sticky Info */}
          <div className="lg:sticky lg:top-32">
            <div className="space-y-6">
              <p className="text-primary font-mono text-sm tracking-wider animate-slide-up">{"<hello world />"}</p>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight animate-slide-up animation-delay-200">
                Mike Carlos
                <br />
                <span className="text-primary">Daya</span>
              </h1>

              <div className="h-8 animate-slide-up animation-delay-400">
                <span className="text-xl text-muted-foreground font-mono">
                  {displayed}
                  <span className="animate-pulse text-primary">|</span>
                </span>
              </div>

              <p className="text-muted-foreground text-lg leading-relaxed max-w-md animate-slide-up animation-delay-600">
              I build reliable and user-focused web applications with experience across both
              <span className="text-foreground font-medium"> frontend </span>
              and
              <span className="text-foreground font-medium"> backend </span>
              development. I focus on writing clean, efficient code and creating solutions that are accessible, scalable, and well-engineered.
              </p>

              <div className="flex items-center gap-2 text-muted-foreground text-sm animate-slide-up animation-delay-600">
                <MapPin size={14} className="text-primary" />
                <span>San Pablo City, Laguna, Philippines</span>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4 animate-slide-up animation-delay-600">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=mikeedaya@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all hover:gap-3"
                >
                  <Mail size={18} />
                  <span>Get in Touch</span>
                </a>
                <a
                   href="/Mike_Carlos_Daya_Resume.pdf"
                   download
                   target="_blank"
                  className="group flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-lg hover:border-primary hover:text-primary transition-all"
                >
                  <Download size={18} />
                  <span>View Resume</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div className="hidden lg:flex justify-center items-center">
            <div className="relative">
              <div className="w-full max-w-lg bg-card border border-border rounded-xl p-6 font-mono text-sm animate-float">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-destructive/50" />
                  <div className="w-3 h-3 rounded-full bg-chart-4/50" />
                  <div className="w-3 h-3 rounded-full bg-primary/50" />
                  <span className="ml-4 text-muted-foreground text-xs">developer.tsx</span>
                </div>
                <pre className="text-muted-foreground">
                  <code>
                    {`const `}
                    <span className="text-primary">Mike</span>
                    {` = {
  role: "`}
                    <span className="text-chart-4">Software Engineer</span>
                    {`",
  skills: [`}
                    <br />
                    {`    "`}
                    <span className="text-accent">React</span>
                    {`", "`}
                    <span className="text-accent">TypeScript</span>
                    {`",`}
                    <br />
                    {`    "`}
                    <span className="text-accent">Spring</span>
                    {`", "`}
                    <span className="text-accent">Java</span>
                    {`"`}
                    <br />
                    {`  ],
  passion: "`}
                    <span className="text-chart-2">Clean Code</span>
                    {`",
  available: `}
                    <span className="text-primary">true</span>
                    <br />
                    {`};`}
                  </code>
                </pre>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-card border border-border rounded-lg px-3 py-2 animate-float animation-delay-200">
                <span className="text-xs text-muted-foreground">2 Years Exp</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-lg px-3 py-2 animate-float animation-delay-400">
                <span className="text-xs text-muted-foreground">Full Stack</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-xs tracking-widest">SCROLL</span>
            <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
