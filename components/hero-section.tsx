"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowDown, Sparkles } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.6 })

      // Ambient glow pulse
      tl.fromTo(
        ".hero-glow",
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2, ease: "power2.out" }
      )

      // Chapter label
      tl.fromTo(
        ".hero-chapter",
        { opacity: 0, letterSpacing: "0.5em", y: 30 },
        { opacity: 1, letterSpacing: "0.3em", y: 0, duration: 1, ease: "power3.out" },
        "-=1.5"
      )

      // Decorative line
      tl.fromTo(
        ".hero-line",
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power3.inOut" },
        "-=0.6"
      )

      // Title words stagger in
      tl.fromTo(
        ".hero-word",
        { opacity: 0, y: 80, rotateX: -40 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power4.out",
        },
        "-=0.4"
      )

      // Name highlight
      tl.fromTo(
        ".hero-name",
        { opacity: 0, y: 60, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power4.out" },
        "-=0.6"
      )

      // Subtitle reveal
      tl.fromTo(
        ".hero-subtitle",
        { opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" },
        { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 1, ease: "power3.out" },
        "-=0.5"
      )

      // Role badges
      tl.fromTo(
        ".hero-badge",
        { opacity: 0, scale: 0, rotation: -10 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(1.7)",
        },
        "-=0.3"
      )

      // CTA buttons
      tl.fromTo(
        ".hero-cta",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" },
        "-=0.2"
      )

      // Scroll indicator
      tl.fromTo(
        ".hero-scroll",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.3"
      )

      // Parallax on scroll
      gsap.to(".hero-content", {
        y: -100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })

      gsap.to(".hero-glow", {
        y: -150,
        scale: 1.5,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })

      // Floating particles
      gsap.utils.toArray<HTMLElement>(".hero-particle").forEach((particle) => {
        gsap.to(particle, {
          y: "random(-40, 40)",
          x: "random(-30, 30)",
          duration: "random(3, 6)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Ambient glow */}
      <div className="hero-glow pointer-events-none absolute inset-0" style={{ opacity: 0 }}>
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/6 blur-[150px]" />
        <div className="absolute right-1/4 top-1/2 h-[300px] w-[300px] rounded-full bg-primary/4 blur-[100px]" />
      </div>

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="hero-particle absolute h-1 w-1 rounded-full bg-primary/20"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
          />
        ))}
      </div>

      <div className="hero-content relative z-10 max-w-4xl" style={{ perspective: "800px" }}>
        <span
          className="hero-chapter mt-18 mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary"
          style={{ opacity: 0 }}
        >
          <Sparkles className="h-3 w-3" />
          Chapter 01 &mdash; The Beginning
          <Sparkles className="h-3 w-3" />
        </span>

        <div
          className="hero-line mx-auto mb-10 h-px w-32 bg-primary/40"
          style={{ transform: "scaleX(0)", transformOrigin: "center" }}
        />

        <h1 className="font-serif text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl">
          <span className="hero-word inline-block" style={{ opacity: 0 }}>Hello,</span>{" "}
          <span className="hero-word inline-block" style={{ opacity: 0 }}>I{"'"}m</span>
          <br />
          <span
            className="hero-name inline-block text-primary"
            style={{ opacity: 0 }}
          >
            Kaushal Kumbhani
          </span>
        </h1>

        <p
          className="hero-subtitle mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          style={{ opacity: 0 }}
        >
          A motivated Full-Stack MERN Developer building scalable and responsive
          web applications with MongoDB, Express.js, React.js, and Node.js.
          Focused on clean, maintainable code and delivering innovative solutions.
        </p>

        {/* Role badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {["MERN Stack Developer", "React.js Specialist", "Full-Stack Engineer"].map((role) => (
            <span
              key={role}
              className="hero-badge rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary"
              style={{ opacity: 0 }}
            >
              {role}
            </span>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <a
            href="#about"
            className="hero-cta inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
            style={{ opacity: 0 }}
          >
            Explore My Story
          </a>
          <a
            href="#contact"
            className="hero-cta inline-flex items-center gap-2 rounded-lg border border-border px-7 py-3.5 text-sm font-medium text-foreground hover:bg-secondary transition-all duration-300 hover:-translate-y-0.5"
            style={{ opacity: 0 }}
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      {/* <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2" style={{ opacity: 0 }}>
        <a href="#about" aria-label="Scroll to about section" className="flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
          <div className="relative h-10 w-5 rounded-full border border-muted-foreground/30">
            <div className="absolute left-1/2 top-2 -translate-x-1/2 h-2 w-0.5 rounded-full bg-primary animate-bounce" />
          </div>
          <ArrowDown className="h-4 w-4 text-muted-foreground animate-bounce" />
        </a>
      </div> */}
    </section>
  )
}
