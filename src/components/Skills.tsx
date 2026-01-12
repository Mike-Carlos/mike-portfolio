import { useEffect, useRef, useState } from "react"

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "TypeScript", level: 90 },
      { name: "React", level: 90 },
      { name: "Redux", level: 85 },
      { name: "HTML/CSS", level: 95 },
      { name: "Material UI", level: 85 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Java", level: 85 },
      { name: "Spring Boot", level: 80 },
      { name: "Spring Security", level: 80 },
      { name: "Python", level: 75 },
      { name: "REST APIs", level: 85 },
    ],
  },
  {
    title: "Testing & Tools",
    skills: [
      { name: "Robot Framework", level: 80 },
      { name: "Automation Testing", level: 85 },
      { name: "Postman", level: 90 },
      { name: "MySQL", level: 80 },
      { name: "Git", level: 85 },
    ],
  },
]

export default function Skills() {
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
    <section id="skills" className="py-32 bg-card/30 relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-primary font-mono text-sm tracking-wider mb-4">WHAT I WORK WITH</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-balance">Skills & Technologies</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={`bg-card border border-border rounded-xl p-8 transition-all duration-500 hover:border-primary/30 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${catIndex * 150 + 200}ms` }}
            >
              <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {category.title}
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-muted-foreground text-sm">{skill.name}</span>
                      <span className="text-primary text-xs font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%",
                          transitionDelay: `${catIndex * 150 + skillIndex * 100 + 400}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <div
          className={`mt-12 transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-muted-foreground text-sm mb-4">Also experienced with:</p>
          <div className="flex flex-wrap gap-2">
            {[
              "Redux-Saga",
              "Bootstrap",
              "JSP",
              "Jinja",
              "Flask",
              "Swagger/OpenAPI",
              "TDASH",
              "Systems Analysis",
              "Code Optimization",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 border border-border text-muted-foreground text-sm rounded-lg hover:border-primary/50 hover:text-primary transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
