"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { GraduationCap, Award, Globe, CheckCircle2 } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const education = [
  {
    degree: "B.E. in Computer Engineering",
    institution: "SAL Institute of Technology and Engineering Research",
    period: "2021 - 2025",
    description:
      "Graduated with a CGPA of 8.24. Focused on software engineering, data structures, algorithms, and web technologies. Gained strong foundations in computer science principles and practical application development.",
    icon: GraduationCap,
  },
]

const highlights = [
  { label: "Languages", items: ["English", "Hindi", "Gujarati"] },
]

const certifications = [
  "Full-Stack Web Development Internship - Unified Mentor Pvt. Ltd.",
  "MERN Stack Development Internship - Grownited Pvt. Ltd.",
  "Responsive Web Design with TailwindCSS",
  "Agile Development Methodologies",
  "JWT Authentication & Security Best Practices",
]

export default function QualificationsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".qual-chapter",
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
        ".qual-title",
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
        ".qual-card",
        { opacity: 0, y: 50, rotateX: 8, transformPerspective: 800 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: { trigger: ".qual-grid", start: "top 85%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".qual-icon",
        { scale: 0, rotation: -45 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.5,
          stagger: 0.15,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".qual-grid", start: "top 80%", toggleActions: "play none none reverse" },
        }
      )

      gsap.utils.toArray<HTMLElement>(".cert-item").forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, x: -30, clipPath: "inset(0 100% 0 0)" },
          {
            opacity: 1,
            x: 0,
            clipPath: "inset(0 0% 0 0)",
            duration: 0.6,
            delay: i * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })

      gsap.fromTo(
        ".cert-check",
        { scale: 0 },
        {
          scale: 1,
          duration: 0.3,
          stagger: 0.08,
          ease: "back.out(3)",
          scrollTrigger: { trigger: ".cert-list", start: "top 85%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".lang-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".lang-list", start: "top 85%", toggleActions: "play none none reverse" },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="qualifications" className="relative px-6 py-32">
      <div className="mx-auto mb-20 max-w-7xl flex items-center gap-4">
        <div className="h-px flex-1 bg-border/50" />
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">06</span>
        <div className="h-px flex-1 bg-border/50" />
      </div>

      <div className="mx-auto max-w-7xl">
        <span
          className="qual-chapter mb-3 inline-block text-xs uppercase tracking-[0.3em] text-primary"
          style={{ opacity: 0 }}
        >
          Chapter 06 &mdash; Qualifications
        </span>
        <h2
          className="qual-title font-serif text-4xl font-bold text-foreground md:text-5xl"
          style={{ opacity: 0 }}
        >
          Education & Credentials
        </h2>

        <div className="qual-grid mt-16 grid gap-10 lg:grid-cols-2">
          {/* Education + Languages */}
          <div className="flex flex-col gap-6">
            <h3 className="flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground">
              <span className="h-px w-6 bg-primary/40" />
              Education
            </h3>
            {education.map((edu, i) => {
              const Icon = edu.icon
              return (
                <div
                  key={i}
                  className="qual-card group rounded-xl border border-border/50 bg-card p-7 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
                  style={{ opacity: 0 }}
                >
                  <div className="flex items-start gap-5">
                    <div
                      className="qual-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20"
                      style={{ transform: "scale(0)" }}
                    >
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-lg leading-snug">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-primary">
                        {edu.institution}
                      </p>
                      <span className="mt-2 inline-block rounded-full bg-secondary px-3 py-0.5 text-xs text-muted-foreground">
                        {edu.period}
                      </span>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {edu.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Languages */}
            <h3 className="mt-4 flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground">
              <span className="h-px w-6 bg-primary/40" />
              Languages
            </h3>
            <div className="lang-list flex flex-wrap gap-3">
              {highlights[0].items.map((lang) => (
                <div
                  key={lang}
                  className="lang-item flex items-center gap-2 rounded-xl border border-border/50 bg-card px-5 py-4 transition-all duration-300 hover:border-primary/20"
                  style={{ opacity: 0 }}
                >
                  <Globe className="h-4 w-4 text-primary" />
                  <span className="text-sm text-foreground">{lang}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="flex items-center gap-2 text-sm uppercase tracking-wider text-muted-foreground">
              <span className="h-px w-6 bg-primary/40" />
              Achievements & Training
            </h3>
            <div className="cert-list mt-6 flex flex-col gap-3">
              {certifications.map((cert, i) => (
                <div
                  key={i}
                  className="cert-item group flex items-center gap-4 rounded-xl border border-border/50 bg-card px-6 py-5 transition-all duration-300 hover:border-primary/20 hover:bg-card/80 hover:shadow-md hover:shadow-primary/5 hover:translate-x-1"
                  style={{ opacity: 0 }}
                >
                  <div className="cert-check" style={{ transform: "scale(0)" }}>
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{cert}</span>
                  <Award className="ml-auto h-4 w-4 shrink-0 text-muted-foreground/30 transition-colors group-hover:text-primary/50" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
