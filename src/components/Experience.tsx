import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Calendar } from "lucide-react"

const experiences = [
  {
    period: "October 2023 — October 2025",
    title: "Software Engineer I",
    company: "Tsukiden Global Solutions Inc",
    location: "Ortigas",
    description:
      "Build and maintain critical components used to construct enterprise frontend and backend systems. Work closely with cross-functional teams to implement and advocate for best practices in web development and security.",
    responsibilities: [
      "Developed internal web applications using React, TypeScript, Material UI, and Redux to enhance functionality and user experience",
      "Managed the maintenance and enhancement of a Java-based admin panel with in-depth code analysis",
      "Designed and implemented automation scripts and test cases using TDASH, Python, and Robot Framework",
      "Developed RESTful APIs using the Spring Framework to support backend services",
      "Integrated Spring Security modules for authentication, password encoding, and access control",
    ],
    skills: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "Material UI",
      "Redux",
      "Python",
      "Robot Framework",
      "MySQL",
    ],
  },
]

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="py-32 relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-primary font-mono text-sm tracking-wider mb-4">WHERE I'VE WORKED</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-balance">Experience</h2>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`group relative grid md:grid-cols-[200px,1fr] gap-8 p-8 rounded-xl transition-all duration-500 hover:bg-card/50 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              {/* Timeline indicator */}
              <div className="hidden md:block">
                <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono sticky top-32">
                  <Calendar size={14} />
                  {exp.period}
                </div>
              </div>

              {/* Content */}
              <div>
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {exp.title}
                  </h3>
                  <span className="hidden md:inline text-muted-foreground">·</span>
                  <a href="#" className="text-primary font-medium flex items-center gap-1 hover:underline">
                    {exp.company}
                    <ArrowUpRight size={14} />
                  </a>
                </div>

                <p className="text-sm text-muted-foreground mb-4 md:hidden font-mono flex items-center gap-2">
                  <Calendar size={14} />
                  {exp.period}
                </p>

                <p className="text-muted-foreground mb-6 leading-relaxed">{exp.description}</p>

                <ul className="space-y-2 mb-6">
                  {exp.responsibilities.map((resp, respIndex) => (
                    <li key={respIndex} className="flex gap-3 text-muted-foreground text-sm">
                      <span className="text-primary mt-1">▸</span>
                      <span className="leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
