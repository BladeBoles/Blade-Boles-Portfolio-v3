import { Navigation } from "@/components/navigation"
import { Github, Linkedin, Mail } from "lucide-react"
import Image from "next/image"

export default function Home() {
  return (
    <>
      <Navigation />

      <main className="flex flex-col">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 md:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
                Hello, world!
              </h1>
              <h2 className="text-3xl md:text-5xl font-semibold">
                I'm{" "}
                <span className="text-[rgb(var(--color-primary))]">
                  Blade
                </span>
                .
              </h2>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Full stack developer with 5+ years building production applications. Currently shipping Next.js + Supabase projects.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-lg bg-[rgb(var(--color-primary))] text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-lg border border-border bg-card hover:bg-accent/50 font-medium transition-colors"
              >
                Contact Me
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen flex items-center justify-center px-4 md:px-8 py-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">About Me</h2>
            <div className="grid md:grid-cols-[300px_1fr] gap-8 md:gap-12 items-start">
              <div className="flex justify-center">
                <div className="w-full max-w-[300px] aspect-square rounded-lg overflow-hidden border border-border">
                  <Image
                    src="/headshot.jpg"
                    alt="Blade Boles"
                    width={300}
                    height={300}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  I've been building web applications professionally for over 5 years, working primarily with React, Vue, Node.js, and MongoDB. I transitioned from chemistry to software development because coding makes me feel like a wizard.  My five year plan is to become Gandalf.
                </p>
                <p>
                  I'm currently based in Southern Illinois and work remotely in ed-tech. I'm open to new remote opportunities or relocating to vibrant nearby tech scenes like Nashville. Right now I'm spending a lot of my spare time shipping side projects using Next.js and Supabase, aiming to build several micro-SaaS products that solve real problems.
                </p>
                <p>
                  When I'm not coding, I'm reading, gaming, struggling to break 90 in golf, or out somewhere petting every dog I can find. I believe the two most important things for a person to have are a sense of humor and a sense of purpose.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen flex items-center justify-center px-4 md:px-8 py-20">
          <div className="max-w-6xl mx-auto w-full">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="group rounded-lg border border-border bg-card p-6 hover:border-[rgb(var(--color-primary))]/50 transition-all hover:shadow-lg hover:shadow-[rgb(var(--color-primary))]/10"
                >
                  <div className="aspect-video rounded-md bg-muted mb-4 flex items-center justify-center border border-border">
                    <span className="text-muted-foreground">Project Preview</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-[rgb(var(--color-primary))] transition-colors">
                    Project Title {i}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    A brief description of this amazing project and what technologies were used to build it.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground border border-border">
                      React
                    </span>
                    <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground border border-border">
                      TypeScript
                    </span>
                    <span className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground border border-border">
                      Next.js
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href="#"
                      className="text-sm text-[rgb(var(--color-secondary))] hover:underline flex items-center gap-1"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                    <a
                      href="#"
                      className="text-sm text-[rgb(var(--color-secondary))] hover:underline flex items-center gap-1"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center max-w-2xl mx-auto">
              <p className="text-muted-foreground">
                Check out my{" "}
                <a
                  href="https://github.com/BladeBoles"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[rgb(var(--color-primary))] hover:underline"
                >
                  GitHub
                </a>{" "}
                to see more of what I've been working on, or{" "}
                <a
                  href="#contact"
                  className="text-[rgb(var(--color-primary))] hover:underline"
                >
                  contact me
                </a>{" "}
                to hear about my professional experience and side projects.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="min-h-[60vh] flex items-center justify-center px-4 md:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center w-full">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Get In Touch</h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              I'm always interested in hearing about new opportunities and collaborations.
              Feel free to reach out!
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a
                href="mailto:bladerboles@gmail.com"
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors group"
              >
                <Mail className="h-5 w-5 text-[rgb(var(--color-primary))]" />
                <span>bladerboles@gmail.com</span>
              </a>
              <a
                href="https://github.com/BladeBoles"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors group"
              >
                <Github className="h-5 w-5 text-[rgb(var(--color-primary))]" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/blade-boles"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card hover:bg-accent/50 transition-colors group"
              >
                <Linkedin className="h-5 w-5 text-[rgb(var(--color-primary))]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-8 px-4 md:px-8">
          <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Blade Boles. Built with Next.js and TypeScript.</p>
          </div>
        </footer>
      </main>
    </>
  )
}
