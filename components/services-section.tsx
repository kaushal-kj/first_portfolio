"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Code, Palette, Smartphone, Globe, Zap, Shield } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: Code,
    title: "MERN Stack Development",
    description:
      "Building full-stack applications using MongoDB, Express.js, React.js, and Node.js with scalable architecture and clean code practices.",
  },
  {
    icon: Palette,
    title: "Frontend Development",
    description:
      "Crafting pixel-perfect, interactive user interfaces using React.js, Redux, TailwindCSS, and modern frontend frameworks.",
  },
  {
    icon: Smartphone,
    title: "Responsive Web Design",
    description:
      "Creating fluid layouts that adapt seamlessly across all devices, achieving 98%+ mobile compatibility using TailwindCSS and Bootstrap.",
  },
  {
    icon: Globe,
    title: "REST API Development",
    description:
      "Designing and building robust RESTful APIs with Express.js, implementing authentication, authorization, and efficient data handling.",
  },
  {
    icon: Zap,
    title: "Database Architecture",
    description:
      "Designing MongoDB schemas, implementing efficient queries, aggregation pipelines, and integrating with Cloudinary for media management.",
  },
  {
    icon: Shield,
    title: "Authentication & Security",
    description:
      "Implementing JWT-based authentication, role-based access control, secure user management, and data protection best practices.",
  },
]

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".svc-chapter",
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
        ".svc-title",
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
        ".svc-card",
        { opacity: 0, y: 60, rotateY: -10, transformPerspective: 600 },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".svc-grid", start: "top 85%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".svc-icon",
        { scale: 0 },
        {
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".svc-grid", start: "top 80%", toggleActions: "play none none reverse" },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="relative px-6 py-32">
      <div className="mx-auto mb-20 max-w-7xl flex items-center gap-4">
        <div className="h-px flex-1 bg-border/50" />
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Services</span>
        <div className="h-px flex-1 bg-border/50" />
      </div>

      <div className="mx-auto max-w-7xl">
        <span
          className="svc-chapter mb-3 inline-block text-xs uppercase tracking-[0.3em] text-primary"
          style={{ opacity: 0 }}
        >
          What I Offer
        </span>
        <h2
          className="svc-title font-serif text-4xl font-bold text-foreground md:text-5xl"
          style={{ opacity: 0 }}
        >
          How I Can Help
        </h2>

        <div className="svc-grid mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={i}
                className="svc-card group relative overflow-hidden rounded-xl border border-border/50 bg-card p-7 transition-all duration-500 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                style={{ opacity: 0 }}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                <div
                  className="svc-icon relative mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20"
                  style={{ transform: "scale(0)" }}
                >
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
