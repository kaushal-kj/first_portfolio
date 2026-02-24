"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-content",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        }
      )

      gsap.fromTo(
        ".footer-social",
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }, footerRef)

    return () => ctx.revert()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer ref={footerRef} className="border-t border-border/50 px-6 py-16">
      <div className="footer-content mx-auto flex max-w-7xl flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left" style={{ opacity: 0 }}>
        <div>
          <span className="font-serif text-xl text-foreground">KK.</span>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            Crafted with <Heart className="h-3 w-3 text-primary fill-primary" /> by Kaushal Kumbhani
          </p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: Github, url: "https://github.com/kaushalkumbhani", label: "GitHub" },
            { icon: Linkedin, url: "https://linkedin.com/in/kaushalkumbhani", label: "LinkedIn" },
            { icon: Mail, url: "mailto:kaushalkumbhani17@gmail.com", label: "Email" },
          ].map((s) => {
            const Icon = s.icon
            return (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:text-primary hover:-translate-y-0.5"
                aria-label={s.label}
                style={{ opacity: 0 }}
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-6">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Kaushal Kumbhani. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:text-primary hover:-translate-y-0.5"
            aria-label="Back to top"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
