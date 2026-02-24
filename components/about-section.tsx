"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { User, Coffee, Code2, Lightbulb } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: "1+", label: "Years Experience", icon: Coffee },
  { value: "6+", label: "Projects Delivered", icon: Code2 },
  { value: "10+", label: "Technologies", icon: Lightbulb },
  { value: "8.24", label: "CGPA", icon: User },
]

const tags = [
  "Problem Solver",
  "Team Player",
  "Fast Learner",
  "Agile Mindset",
  "Clean Code Advocate",
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-chapter",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".about-title",
        { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".about-text",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-text-container",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".about-stat",
        { opacity: 0, y: 40, scale: 0.85 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: ".about-stats",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".about-tag",
        { opacity: 0, scale: 0, rotation: -15 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.4,
          stagger: 0.08,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: ".about-tags",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".about-divider",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 1,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-20 flex items-center gap-4">
          <div className="h-px flex-1 bg-border/50" />
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">02</span>
          <div className="h-px flex-1 bg-border/50" />
        </div>

        <div className="grid gap-16 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <div
              className="about-divider absolute left-0 top-0 h-full w-px origin-top bg-primary/20 hidden lg:block"
              style={{ transform: "scaleY(0)" }}
            />

            <div className="lg:pl-8">
              <span
                className="about-chapter mb-3 inline-block text-xs uppercase tracking-[0.3em] text-primary"
                style={{ opacity: 0 }}
              >
                Chapter 02 &mdash; About
              </span>
              <h2
                className="about-title font-serif text-4xl font-bold text-foreground md:text-5xl"
                style={{ opacity: 0 }}
              >
                Who I Am
              </h2>

              <div className="about-stats mt-12 grid grid-cols-2 gap-4">
                {stats.map((stat) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={stat.label}
                      className="about-stat group rounded-xl border border-border/50 bg-card p-5 text-center transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                      style={{ opacity: 0 }}
                    >
                      <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                        <Icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="font-serif text-2xl font-bold text-primary">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="about-text-container lg:col-span-3 flex flex-col gap-6">
            <p
              className="about-text text-lg leading-relaxed text-foreground/90"
              style={{ opacity: 0 }}
            >
              I{"'"}m Kaushal Kumbhani, a Full-Stack MERN Developer from
              Ahmedabad, India. I{"'"}m passionate about building scalable
              and responsive web applications that solve real-world problems.
              My journey in web development started during my B.E. in Computer
              Engineering at SAL Institute of Technology.
            </p>
            <p
              className="about-text text-lg leading-relaxed text-muted-foreground"
              style={{ opacity: 0 }}
            >
              I specialize in the MERN stack &mdash; MongoDB, Express.js,
              React.js, and Node.js. I{"'"}ve had the opportunity to work at
              companies like Grownited and Unified Mentor, where I built
              full-stack applications, implemented secure authentication systems,
              and delivered production-ready projects using agile methodologies.
            </p>
            <p
              className="about-text text-lg leading-relaxed text-muted-foreground"
              style={{ opacity: 0 }}
            >
              I believe in writing clean, maintainable code and continuously
              learning new technologies. Whether it{"'"}s architecting a
              complex booking system or creating a social media platform for
              pet lovers, I bring dedication and attention to detail to every
              project I work on.
            </p>

            <div className="about-tags mt-4 flex flex-wrap gap-3">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="about-tag rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary transition-all duration-300 hover:bg-primary/20 hover:scale-105 cursor-default"
                  style={{ opacity: 0 }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
