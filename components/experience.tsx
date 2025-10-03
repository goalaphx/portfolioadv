import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

const experiences = [
  {
    title: "End-of-Year Internship",
    company: "YOOL Education",
    location: "Remote",
    period: "June 2025 - August 2025",
    duration: "2 Months",
    description: "Development of a web platform for predicting student dropout rates in real-time using AI.",
    technologies: ["React", "Laravel", "Python", "AI/ML"],
  },
  {
    title: "End-of-Year Internship",
    company: "OCP Jorf Lasfar",
    location: "Jorf Lasfar, Morocco",
    period: "June 2024 - July 2024",
    duration: "3 Months",
    description:
      "Development of a web application for managing surveys and dashboards with React & Laravel (Frontend/Backend).",
    technologies: ["React", "Laravel", "MySQL", "REST API"],
  },
  {
    title: "Member",
    company: "Organization of IT Geeks Club FST TANGER",
    location: "Tangier, Morocco",
    period: "2023 - 2025",
    duration: "Ongoing",
    description: "Active member contributing to technical workshops, hackathons, and community events.",
    technologies: ["Community", "Collaboration", "Technical Events"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-balance">Experience</h2>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <CardTitle className="text-xl text-balance">{exp.title}</CardTitle>
                    <CardDescription className="text-base font-medium text-foreground mt-1">
                      {exp.company}
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="w-fit">
                    {exp.duration}
                  </Badge>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 text-sm text-muted-foreground pt-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-pretty">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
