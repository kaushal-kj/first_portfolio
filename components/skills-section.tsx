"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", level: 92 },
      { name: "Redux", level: 85 },
      { name: "TailwindCSS", level: 90 },
      { name: "Bootstrap", level: 82 },
      { name: "HTML / CSS / JavaScript", level: 95 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 87 },
      { name: "REST APIs", level: 90 },
      { name: "MongoDB", level: 85 },
      { name: "JWT Authentication", level: 82 },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Postman", level: 88 },
      { name: "Vercel", level: 85 },
      { name: "Render", level: 80 },
      { name: "Cloudinary", level: 78 },
    ],
  },
]

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-chapter",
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
        ".skills-title",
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
        ".skill-category",
        { opacity: 0, y: 60, rotateX: 5, transformPerspective: 800 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: { trigger: ".skills-grid", start: "top 85%", toggleActions: "play none none reverse" },
        }
      )

      gsap.utils.toArray<HTMLElement>(".skill-category").forEach((category) => {
        const bars = category.querySelectorAll(".skill-bar-fill")
        gsap.fromTo(
          bars,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: category,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })

      gsap.utils.toArray<HTMLElement>(".skill-category").forEach((category) => {
        const names = category.querySelectorAll(".skill-name")
        gsap.fromTo(
          names,
          { opacity: 0, x: -15 },
          {
            opacity: 1,
            x: 0,
            duration: 0.4,
            stagger: 0.06,
            scrollTrigger: {
              trigger: category,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })

      gsap.utils.toArray<HTMLElement>(".skill-percent").forEach((el) => {
        const target = parseInt(el.getAttribute("data-percent") || "0", 10)
        gsap.fromTo(
          el,
          { textContent: "0" },
          {
            textContent: target,
            duration: 1.5,
            ease: "power2.out",
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
            onUpdate() {
              el.textContent = Math.round(parseFloat(el.textContent || "0")) + "%"
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="skills" className="relative px-6 py-32">
      <div className="mx-auto mb-20 max-w-7xl flex items-center gap-4">
        <div className="h-px flex-1 bg-border/50" />
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">04</span>
        <div className="h-px flex-1 bg-border/50" />
      </div>

      <div className="mx-auto max-w-7xl">
        <span
          className="skills-chapter mb-3 inline-block text-xs uppercase tracking-[0.3em] text-primary"
          style={{ opacity: 0 }}
        >
          Chapter 04 &mdash; Skills
        </span>
        <h2
          className="skills-title font-serif text-4xl font-bold text-foreground md:text-5xl"
          style={{ opacity: 0 }}
        >
          My Tech Arsenal
        </h2>

        <div className="skills-grid mt-16 grid gap-8 md:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="skill-category rounded-xl border border-border/50 bg-card p-7 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
              style={{ opacity: 0 }}
            >
              <h3 className="mb-7 font-serif text-xl font-semibold text-foreground flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {category.title}
              </h3>
              <div className="flex flex-col gap-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="skill-name text-sm text-foreground/90" style={{ opacity: 0 }}>
                        {skill.name}
                      </span>
                      <span
                        className="skill-percent text-xs font-medium text-primary"
                        data-percent={skill.level}
                      >
                        0%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <div
                        className="skill-bar-fill h-full origin-left rounded-full bg-primary transition-shadow"
                        style={{
                          width: `${skill.level}%`,
                          transform: "scaleX(0)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
