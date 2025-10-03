"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Globe, Database, Wrench, Brain } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["C/C++", "C#", "Java", "Python", "JavaScript", "TypeScript", "PHP"],
    color: "text-primary",
  },
  {
    title: "Web & Frameworks",
    icon: Globe,
    skills: [
      "React",
      "Next.js",
      "Node.js",
      "Angular",
      "Spring",
      "Laravel",
      "Symfony",
      "J2EE",
      ".NET Core",
      "MAUI",
      "WPF",
    ],
    color: "text-accent",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "Oracle", "PostgreSQL", "MongoDB"],
    color: "text-accent-secondary",
  },
  {
    title: "Tools & Methodologies",
    icon: Wrench,
    skills: ["Agile/Scrum", "Jira", "Git/GitHub", "Docker", "Kubernetes", "Jenkins"],
    color: "text-primary",
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    skills: ["scikit-learn", "PyTorch", "RAG"],
    color: "text-accent",
  },
]

export function Skills() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = cardRefs.current.map((card, index) => {
      if (!card) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleCards((prev) => new Set(prev).add(index))
            }
          })
        },
        { threshold: 0.1 },
      )

      observer.observe(card)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-balance">
          Skills & <span className="text-primary">Technologies</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                className={`transition-all duration-700 ${
                  visibleCards.has(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 hover:border-primary/50 h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Icon className={`h-5 w-5 ${category.color}`} />
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors duration-200 cursor-default"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
