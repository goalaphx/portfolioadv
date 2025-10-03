import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8 text-center text-balance">Get In Touch</h2>
        <p className="text-lg text-muted-foreground text-center mb-12 text-pretty">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>

        <Card className="mb-12">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a
                href="mailto:idlahcen.elmahdi@etu.uae.ac.ma"
                className="flex items-center gap-3 p-4 rounded-lg hover:bg-muted transition-colors"
              >
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">idlahcen.elmahdi@etu.uae.ac.ma</p>
                </div>
              </a>

              <a
                href="tel:+212689488850"
                className="flex items-center gap-3 p-4 rounded-lg hover:bg-muted transition-colors"
              >
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <p className="text-sm text-muted-foreground">+212 689 488 850</p>
                </div>
              </a>

              <div className="flex items-center gap-3 p-4 rounded-lg">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Location</p>
                  <p className="text-sm text-muted-foreground">Tiznit, Rue Tiwizi - Morocco</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-lg">
                <div className="flex gap-4">
                  <a
                    href="https://github.com/el-mahdi-id-lahcen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github className="h-5 w-5" />
                    <span className="text-sm">GitHub</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/goalaphx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button asChild size="lg" className="gap-2">
            <a href="mailto:idlahcen.elmahdi@etu.uae.ac.ma">
              <Mail className="h-4 w-4" />
              Send me an email
            </a>
          </Button>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-border text-center text-sm text-muted-foreground">
        <p>© 2025 El Mahdi Id Lahcen. Built with Next.js and Tailwind CSS.</p>
      </footer>
    </section>
  )
}
