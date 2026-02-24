"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ExternalLink, Briefcase } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const experiences = [
  {
    period: "May 2025 — Aug 2025",
    role: "Full-Stack Web Development Intern",
    company: "Unified Mentor Pvt. Ltd.",
    url: "#",
    description:
      "Completed internship developing 4 MERN stack applications. Architected Student-Teacher Appointment Booking with Redux, improving booking efficiency by 40%. Delivered Weather App, Expense Tracker and Catering Reservation System. Implemented responsive design with TailwindCSS achieving 98% mobile compatibility. Applied agile development methodologies ensuring efficient project delivery.",
    technologies: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "TailwindCSS"],
  },
  {
    period: "Jan 2025 — Apr 2025",
    role: "MERN Stack Developer Intern",
    company: "Grownited Pvt. Ltd.",
    url: "#",
    description:
      "Architected and deployed PetCircle, a full-stack MERN application with 5+ core features. Collaborated with team members, reviewed code, and contributed to multiple project modules. Implemented Cloudinary for media uploads, JWT authentication and role-based authorization. Gained deep hands-on experience in React.js, Node.js, MongoDB, and secure user authentication.",
    technologies: ["React.js", "Node.js", "MongoDB", "JWT", "Cloudinary", "REST APIs"],
  },
]

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-chapter",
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
        ".exp-title",
        { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".exp-timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".exp-timeline",
            start: "top 80%",
            end: "bottom 60%",
            scrub: 1,
          },
        }
      )

      gsap.utils.toArray<HTMLElement>(".exp-card").forEach((card, i) => {
        const fromX = i % 2 === 0 ? -60 : 60
        gsap.fromTo(
          card,
          { opacity: 0, x: fromX },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })

      gsap.fromTo(
        ".exp-dot",
        { scale: 0 },
        {
          scale: 1,
          duration: 0.4,
          stagger: 0.15,
          ease: "back.out(3)",
          scrollTrigger: {
            trigger: ".exp-timeline",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.utils.toArray<HTMLElement>(".exp-card").forEach((card) => {
        const tags = card.querySelectorAll(".exp-tech")
        gsap.fromTo(
          tags,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.05,
            scrollTrigger: {
              trigger: card,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="experience" className="relative px-6 py-32">
      <div className="mx-auto mb-20 max-w-7xl flex items-center gap-4">
        <div className="h-px flex-1 bg-border/50" />
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">03</span>
        <div className="h-px flex-1 bg-border/50" />
      </div>

      <div className="mx-auto max-w-7xl">
        <span
          className="exp-chapter mb-3 inline-block text-xs uppercase tracking-[0.3em] text-primary"
          style={{ opacity: 0 }}
        >
          Chapter 03 &mdash; Experience
        </span>
        <h2
          className="exp-title font-serif text-4xl font-bold text-foreground md:text-5xl"
          style={{ opacity: 0 }}
        >
          Where I{"'"}ve Worked
        </h2>

        <div className="exp-timeline relative mt-16">
          <div
            className="exp-timeline-line absolute left-0 top-0 h-full w-px origin-top bg-primary/30 md:left-8"
            style={{ transform: "scaleY(0)" }}
          />

          <div className="flex flex-col gap-2">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="exp-card group relative grid gap-4 rounded-xl py-8 pl-8 pr-4 transition-all duration-300 hover:bg-card/60 md:grid-cols-8 md:gap-8 md:pl-20"
                style={{ opacity: 0 }}
              >
                <div
                  className="exp-dot absolute left-[-5px] top-10 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background md:left-[27px]"
                  style={{ transform: "scale(0)" }}
                />

                <div className="absolute left-2.5 top-[42px] h-px w-5 bg-primary/0 transition-all duration-300 group-hover:bg-primary/40 md:left-[37px] md:w-12" />

                <div className="md:col-span-2 flex items-start">
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <div className="md:col-span-6">
                  <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                    {exp.role}
                    <span className="text-muted-foreground font-normal">&middot;</span>
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline underline-offset-4"
                    >
                      {exp.company}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="exp-tech rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary transition-all duration-200 hover:bg-primary/15"
                        style={{ opacity: 0 }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
