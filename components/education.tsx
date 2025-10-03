import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Calendar } from "lucide-react"

const education = [
  {
    degree: "Engineering Cycle in Software and Intelligent Systems (LSI)",
    institution: "Faculty of Science and Technology, Tangier",
    period: "2023 - Present",
    description: "3rd year engineering program – Software and Intelligent Systems (LSI)",
  },
  {
    degree: "DEUST Diploma",
    institution: "Faculty of Science and Technology, Errachidia",
    period: "2020 - 2023",
    description: "Undergraduate degree in Sciences and Technology, major: Mathematics, Computer Science, Physics (MIP)",
  },
  {
    degree: "Baccalaureate - Mathematics Sciences, Option B",
    institution: "Lycée Technique Ibn Soulimane Rasmouki",
    period: "2016 - 2019",
    description: "High school diploma with focus on Mathematics and Sciences",
  },
]

const languages = [
  { language: "Arabic", level: "Native" },
  { language: "French", level: "B2 (Intermediate)" },
  { language: "English", level: "Advanced" },
]

export function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-balance">Education</h2>
        <div className="space-y-6 mb-12">
          {education.map((edu, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <GraduationCap className="h-6 w-6 text-primary mt-1 shrink-0" />
                  <div className="flex-1">
                    <CardTitle className="text-xl text-balance">{edu.degree}</CardTitle>
                    <CardDescription className="text-base font-medium text-foreground mt-1">
                      {edu.institution}
                    </CardDescription>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                      <Calendar className="h-4 w-4" />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-pretty">{edu.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-foreground mb-6">Languages</h3>
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {languages.map((lang, index) => (
                <div key={index} className="text-center">
                  <p className="font-semibold text-foreground">{lang.language}</p>
                  <p className="text-sm text-muted-foreground">{lang.level}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
