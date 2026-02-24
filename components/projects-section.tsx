"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ExternalLink, Github, Star } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    title: "EduConnect",
    description:
      "Educational platform enabling appointment scheduling between students and teachers. Integrated secure JWT authentication, real-time messaging, role-based access control, and a rating system with production deployment optimization.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Redux", "JWT"],
    liveUrl: "https://edu-connect-kk.vercel.app",
    githubUrl: "https://github.com/kaushalkumbhani",
    featured: true,
  },
  {
    title: "PetCircle",
    description:
      "Full-stack MERN platform connecting pet owners, experts, and animal lovers. Built a social feed with Instagram-like post, like, comment, and share options. Created community features with member lists, post sharing, banner support, and messaging.",
    technologies: ["React.js", "Node.js", "MongoDB", "Cloudinary", "JWT", "Express.js"],
    liveUrl: "https://pet-circle-kk.vercel.app",
    githubUrl: "https://github.com/kaushalkumbhani",
    featured: true,
  },
  {
    title: "Student-Teacher Booking",
    description:
      "Architected a comprehensive appointment booking system with Redux state management, improving booking efficiency by 40%. Features include calendar integration, real-time availability, and notification system.",
    technologies: ["React.js", "Redux", "Node.js", "MongoDB", "TailwindCSS"],
    liveUrl: "#",
    githubUrl: "https://github.com/kaushalkumbhani",
    featured: true,
  },
  {
    title: "Weather Application",
    description:
      "Beautiful weather visualization app with location-based forecasts, animated weather icons, and responsive design achieving 98% mobile compatibility.",
    technologies: ["React.js", "Weather API", "TailwindCSS", "Responsive Design"],
    liveUrl: "#",
    githubUrl: "https://github.com/kaushalkumbhani",
    featured: false,
  },
  {
    title: "Expense Tracker",
    description:
      "Full-stack expense tracking application with categorized spending, visual charts, and monthly reports. Built with the MERN stack for real-time data updates.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "https://github.com/kaushalkumbhani",
    featured: false,
  },
  {
    title: "Catering Reservation System",
    description:
      "End-to-end catering reservation platform with menu management, booking calendar, and responsive UI. Implemented using modern development practices and agile workflows.",
    technologies: ["React.js", "Node.js", "MongoDB", "Bootstrap"],
    liveUrl: "#",
    githubUrl: "https://github.com/kaushalkumbhani",
    featured: false,
  },
]

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".proj-chapter",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".proj-title",
        { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none reverse" },
        }
      )

      gsap.utils.toArray<HTMLElement>(".proj-card").forEach((card, i) => {
        const isFeatured = card.classList.contains("proj-featured")
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: isFeatured ? 80 : 50,
            scale: isFeatured ? 0.95 : 0.98,
            rotateY: (i % 2 === 0 ? -5 : 5),
            transformPerspective: 600,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateY: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })

      gsap.fromTo(
        ".proj-badge",
        { scale: 0, rotation: -20 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".proj-grid", start: "top 80%", toggleActions: "play none none reverse" },
        }
      )

      gsap.utils.toArray<HTMLElement>(".proj-card").forEach((card) => {
        const tags = card.querySelectorAll(".proj-tech")
        gsap.fromTo(
          tags,
          { opacity: 0, x: -10 },
          {
            opacity: 1,
            x: 0,
            duration: 0.3,
            stagger: 0.05,
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="projects" className="relative px-6 py-32">
      <div className="mx-auto mb-20 max-w-7xl flex items-center gap-4">
        <div className="h-px flex-1 bg-border/50" />
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">05</span>
        <div className="h-px flex-1 bg-border/50" />
      </div>

      <div className="mx-auto max-w-7xl">
        <span
          className="proj-chapter mb-3 inline-block text-xs uppercase tracking-[0.3em] text-primary"
          style={{ opacity: 0 }}
        >
          Chapter 05 &mdash; Projects
        </span>
        <h2
          className="proj-title font-serif text-4xl font-bold text-foreground md:text-5xl"
          style={{ opacity: 0 }}
        >
          What I{"'"}ve Built
        </h2>

        <div className="proj-grid mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`proj-card group relative flex flex-col overflow-hidden rounded-xl border border-border/50 bg-card p-7 transition-all duration-500 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 ${
                project.featured ? "proj-featured" : ""
              }`}
              style={{ opacity: 0 }}
            >
              <div className="pointer-events-none absolute inset-0 bg-primary/[0.02] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {project.featured && (
                <span
                  className="proj-badge relative mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                  style={{ transform: "scale(0)" }}
                >
                  <Star className="h-3 w-3 fill-primary" />
                  Featured
                </span>
              )}

              <h3 className="relative font-serif text-xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                {project.title}
              </h3>

              <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="proj-tech rounded-full border border-border/80 bg-secondary px-3 py-1 text-xs text-secondary-foreground transition-all duration-200 hover:border-primary/30 hover:text-primary"
                    style={{ opacity: 0 }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="relative mt-6 flex items-center gap-5 border-t border-border/50 pt-5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-all duration-300 hover:text-foreground hover:translate-x-0.5"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <Github className="h-4 w-4" />
                  Code
                </a>
                {project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-all duration-300 hover:text-primary hover:translate-x-0.5"
                    aria-label={`View ${project.title} live`}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
