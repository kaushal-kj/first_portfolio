"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Mail, Github, Linkedin, Send, MapPin, ArrowUpRight, CheckCircle, Phone } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const socials = [
  { label: "GitHub", url: "https://github.com/kaushalkumbhani", icon: Github },
  { label: "LinkedIn", url: "https://linkedin.com/in/kaushalkumbhani", icon: Linkedin },
  { label: "Email", url: "mailto:kaushalkumbhani17@gmail.com", icon: Mail },
]

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-chapter",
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
        ".contact-title",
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
        ".contact-info",
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact-info", start: "top 85%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".contact-detail",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          scrollTrigger: { trigger: ".contact-info", start: "top 80%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".contact-social",
        { opacity: 0, scale: 0, rotation: -20 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: "back.out(2)",
          scrollTrigger: { trigger: ".contact-socials", start: "top 85%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".contact-form",
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact-form", start: "top 85%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".form-field",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          scrollTrigger: { trigger: ".contact-form", start: "top 80%", toggleActions: "play none none reverse" },
        }
      )

      gsap.fromTo(
        ".form-submit",
        { opacity: 0, y: 15, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: "back.out(1.5)",
          scrollTrigger: { trigger: ".form-submit", start: "top 95%", toggleActions: "play none none reverse" },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section ref={sectionRef} id="contact" className="relative px-6 py-32">
      <div className="mx-auto mb-20 max-w-7xl flex items-center gap-4">
        <div className="h-px flex-1 bg-border/50" />
        <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">07</span>
        <div className="h-px flex-1 bg-border/50" />
      </div>

      <div className="mx-auto max-w-7xl">
        <span
          className="contact-chapter mb-3 inline-block text-xs uppercase tracking-[0.3em] text-primary"
          style={{ opacity: 0 }}
        >
          Chapter 07 &mdash; Connect
        </span>
        <h2
          className="contact-title font-serif text-4xl font-bold text-foreground md:text-5xl"
          style={{ opacity: 0 }}
        >
          Let{"'"}s Work Together
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-2">
          <div className="contact-info" style={{ opacity: 0 }}>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I{"'"}m actively looking for full-time opportunities as a MERN
              Stack Developer. Whether it{"'"}s a startup, an established
              company, or a freelance project, I{"'"}d love to hear from you.
              Let{"'"}s build something great together!
            </p>

            <div className="mt-10 flex flex-col gap-5">
              <a
                href="mailto:kaushalkumbhani17@gmail.com"
                className="contact-detail group flex items-center gap-4 rounded-xl border border-border/50 bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5"
                style={{ opacity: 0 }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                  <div className="text-sm font-medium text-foreground">kaushalkumbhani17@gmail.com</div>
                </div>
                <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground/30 transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* <div
                className="contact-detail flex items-center gap-4 rounded-xl border border-border/50 bg-card p-5"
                style={{ opacity: 0 }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Phone className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Phone</div>
                  <div className="text-sm font-medium text-foreground">+91 9173379199</div>
                </div>
              </div> */}

              <div
                className="contact-detail flex items-center gap-4 rounded-xl border border-border/50 bg-card p-5"
                style={{ opacity: 0 }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Location</div>
                  <div className="text-sm font-medium text-foreground">Ahmedabad, India</div>
                </div>
              </div>
            </div>

            <div className="contact-socials mt-10 flex items-center gap-3">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social flex h-11 w-11 items-center justify-center rounded-xl border border-border/50 bg-card text-muted-foreground transition-all duration-300 hover:border-primary/30 hover:text-primary hover:shadow-md hover:shadow-primary/5 hover:-translate-y-0.5"
                    aria-label={s.label}
                    style={{ opacity: 0 }}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <form
            className="contact-form flex flex-col gap-5"
            style={{ opacity: 0 }}
            onSubmit={handleSubmit}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="form-field" style={{ opacity: 0 }}>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-border bg-card px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                />
              </div>
              <div className="form-field" style={{ opacity: 0 }}>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@email.com"
                  className="w-full rounded-xl border border-border bg-card px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                />
              </div>
            </div>
            <div className="form-field" style={{ opacity: 0 }}>
              <label
                htmlFor="subject"
                className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="Job opportunity, project idea, etc."
                className="w-full rounded-xl border border-border bg-card px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300"
              />
            </div>
            <div className="form-field" style={{ opacity: 0 }}>
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="w-full rounded-xl border border-border bg-card px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-300 resize-none"
              />
            </div>
            <button
              type="submit"
              className="form-submit inline-flex items-center justify-center gap-2 self-start rounded-xl bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5"
              style={{ opacity: 0 }}
            >
              {sent ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  Message Sent!
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
