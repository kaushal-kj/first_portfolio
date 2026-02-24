"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Quote } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote:
      "One of the most talented developers I've worked with. Their attention to detail and ability to translate designs into flawless code is remarkable.",
    name: "Sarah Chen",
    role: "Lead Designer, Tech Corp",
    initials: "SC",
  },
  {
    quote:
      "A true team player who consistently delivers high-quality work. Their proactive approach to problem-solving makes them an invaluable asset to any team.",
    name: "Michael Rodriguez",
    role: "Engineering Manager, Digital Agency",
    initials: "MR",
  },
  {
    quote:
      "Exceptional communication skills and technical expertise. They brought our vision to life and exceeded every expectation we had for the project.",
    name: "Emily Watson",
    role: "Product Owner, StartUp Inc",
    initials: "EW",
  },
]

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".test-chapter",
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
        ".test-title",
        { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none reverse" },
        }
      )

      // Cards slide up with stagger and slight rotation
      gsap.utils.toArray<HTMLElement>(".test-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 70,
            rotateY: i === 0 ? -8 : i === 2 ? 8 : 0,
            transformPerspective: 600,
          },
          {
            opacity: 1,
            y: 0,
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

      // Quote icons rotate in
      gsap.fromTo(
        ".test-quote-icon",
        { opacity: 0, rotation: -45, scale: 0 },
        {
          opacity: 1,
          rotation: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".test-grid", start: "top 80%", toggleActions: "play none none reverse" },
        }
      )

      // Author info slides up
      gsap.fromTo(
        ".test-author",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.15,
          scrollTrigger: { trigger: ".test-grid", start: "top 75%", toggleActions: "play none none reverse" },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative px-6 py-32">
      {/* Section divider */}
      <div className="mx-auto mb-20 max-w-7xl flex items-center gap-4">
        <div className="h-px flex-1 bg-border/50" />
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Voices</span>
        <div className="h-px flex-1 bg-border/50" />
      </div>

      <div className="mx-auto max-w-7xl">
        <span
          className="test-chapter mb-3 inline-block text-xs uppercase tracking-[0.3em] text-primary"
          style={{ opacity: 0 }}
        >
          What Others Say
        </span>
        <h2
          className="test-title font-serif text-4xl font-bold text-foreground md:text-5xl"
          style={{ opacity: 0 }}
        >
          Testimonials
        </h2>

        <div className="test-grid mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="test-card group flex flex-col rounded-xl border border-border/50 bg-card p-7 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
              style={{ opacity: 0 }}
            >
              <div
                className="test-quote-icon mb-5"
                style={{ opacity: 0, transform: "scale(0)" }}
              >
                <Quote className="h-8 w-8 text-primary/30" />
              </div>

              <p className="flex-1 text-sm italic leading-relaxed text-foreground/80">
                {`"${t.quote}"`}
              </p>

              <div className="test-author mt-7 flex items-center gap-4 border-t border-border/50 pt-5" style={{ opacity: 0 }}>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-serif text-sm font-bold text-primary">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">
                    {t.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
