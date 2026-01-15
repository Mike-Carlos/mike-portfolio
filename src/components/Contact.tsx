import { useEffect, useRef, useState } from "react"
import { Mail, Phone, MapPin, ArrowUpRight, Copy, Check } from "lucide-react"

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [copied, setCopied] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const copyEmail = async () => {
    await navigator.clipboard.writeText("mikeedaya@gmail.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-32 bg-card/30 relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="text-primary font-mono text-sm tracking-wider mb-4">WHAT'S NEXT?</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Get In Touch</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-12">
              I'm currently looking for new opportunities. Whether you have a question, want to discuss a project, or
              just want to say hi, my inbox is always open. I'll try my best to get back to you!
            </p>
          </div>

          {/* Email CTA */}
          <div
            className={`transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="inline-flex items-center gap-4 p-2 bg-card border border-border rounded-xl mb-8">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mikeedaya@gmail.com&su=Hello%20Mike&body=Hi%20Mike,%0A%0AI%20would%20like%20to%20connect%20with%20you."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Mail size={18} />
                Say Hello
                <ArrowUpRight size={16} />
              </a>
              <button
                onClick={copyEmail}
                className="flex items-center gap-2 px-4 py-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                {copied ? <Check size={18} className="text-primary" /> : <Copy size={18} />}
                <span className="text-sm font-mono">{copied ? "Copied!" : "mikeedaya@gmail.com"}</span>
              </button>
            </div>
          </div>

          {/* Contact Details */}
          <div
            className={`flex flex-wrap justify-center gap-8 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <a
              href="tel:+639067493893"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone size={16} />
              <span className="text-sm">+63 991-692-3523</span>
            </a>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={16} />
              <span className="text-sm">San Pablo City, Laguna 4000</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
