import { useEffect, useRef, useState } from "react"
import { Code2, Layers, Shield, Zap } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, efficient, and well-documented code",
  },
  {
    icon: Layers,
    title: "Full Stack",
    description: "End-to-end development from frontend to backend systems",
  },
  {
    icon: Shield,
    title: "Security First",
    description: "Implementing secure authentication and access control",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing applications for speed and scalability",
  },
]

export default function About() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section id="about" className="py-32 relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Text Content */}
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <p className="text-primary font-mono text-sm tracking-wider mb-4">ABOUT ME</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-balance">
              Crafting digital experiences with precision
            </h2>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                I’m a software developer with a strong focus on building reliable and well-structured web applications using{" "}
                <span className="text-foreground font-medium">React</span>,{" "}
                <span className="text-foreground font-medium">TypeScript</span>, and the{" "}
                <span className="text-foreground font-medium">Spring Framework</span>. I enjoy transforming ideas into clean,
                functional user interfaces backed by solid engineering principles.
                </p>

                <p>
                As a <span className="text-primary font-medium">Software Engineer</span>, I work on internal enterprise systems where
                I handle code analysis, implement automation testing, and integrate security features such as{" "}
                <span className="text-foreground font-medium">Spring Security</span>. I focus on writing code that is efficient,
                maintainable, and secure, while ensuring a smooth and intuitive user experience.
                </p>

                <p>
                I’m quick to adapt, eager to learn new technologies, and enjoy solving complex problems. In my free time, I explore
                modern tools, improve existing solutions, and continuously refine my development practices.
                </p>

            </div>
          </div>

          {/* Right - Highlight Cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`group p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-500 hover:-translate-y-1 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-foreground font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
