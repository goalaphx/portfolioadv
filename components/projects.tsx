"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useEffect, useRef, useState } from "react"

const projects = [
  {
    title: "FinTech Project",
    description:
      "Implementation of a stock and transaction management system using Angular (Frontend) and Spring Boot microservices (Backend), deployed with DevOps tools.",
    duration: "3 Months",
    technologies: ["Angular", "Spring Boot", "Microservices", "Docker", "Kubernetes", "Jenkins"],
  },
  {
    title: "Business Intelligence Project",
    description:
      "Product analysis platform with web scraping and Machine Learning & AI, including a chatbot and dashboards with Kubernetes, Streamlit, and GitHub Actions.",
    duration: "2 Months",
    technologies: ["Python", "ML/AI", "Kubernetes", "Streamlit", "Web Scraping", "GitHub Actions"],
  },
  {
    title: "E-Commerce Project",
    description: "Development of an online store management system using Symfony.",
    duration: "2 Months",
    technologies: ["Symfony", "PHP", "MySQL", "Twig"],
  },
  {
    title: ".NET Library Project",
    description: "Development of a desktop library management application using .NET MAUI.",
    duration: "2 Months",
    technologies: [".NET MAUI", "C#", "XAML", "SQLite"],
  },
  {
    title: "OracleDB Manager Project",
    description: "Database administration and management system for OracleDB with REST API (Spring Boot + Angular).",
    duration: "2 Months",
    technologies: ["Spring Boot", "Angular", "Oracle DB", "REST API"],
  },
]

export function Projects() {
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
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-balance">
          Featured <span className="text-accent">Projects</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className={`transition-all duration-700 ${
                visibleCards.has(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 hover:border-accent/50 h-full">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-xl text-balance">{project.title}</CardTitle>
                    <Badge variant="outline" className="shrink-0 border-primary text-primary">
                      {project.duration}
                    </Badge>
                  </div>
                  <CardDescription className="text-pretty">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs hover:bg-accent hover:text-accent-foreground transition-colors duration-200 cursor-default"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
