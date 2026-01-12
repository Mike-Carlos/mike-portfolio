import { useEffect, useRef, useState } from "react"
import { GraduationCap, MapPin, Calendar, Globe } from "lucide-react"

export default function Education() {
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
    <section id="education" className="py-32 relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-primary font-mono text-sm tracking-wider mb-4">BACKGROUND</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-balance">Education & Languages</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education Card */}
          <div
            className={`group bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <GraduationCap className="text-primary" size={28} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-1">Bachelor of Science</h3>
                <p className="text-primary font-medium mb-4">Information Technology</p>
                <p className="text-muted-foreground mb-4">San Pablo Colleges</p>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-primary" />
                    <span>San Pablo City, Laguna</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-primary" />
                    <span>Class of 2019</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Languages Card */}
          <div
            className={`group bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Globe className="text-primary" size={28} />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-6">Languages</h3>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-foreground">English</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className={`w-2 h-2 rounded-full ${i <= 5 ? "bg-primary" : "bg-muted"}`} />
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-foreground">Tagalog</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className={`w-2 h-2 rounded-full ${i <= 5 ? "bg-primary" : "bg-muted"}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
