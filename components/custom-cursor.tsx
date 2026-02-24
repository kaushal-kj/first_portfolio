"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const followerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    // Check for touch device
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0
    if (isTouchDevice) return

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX - 5,
        y: e.clientY - 5,
        duration: 0.08,
        ease: "power2.out",
      })
      gsap.to(follower, {
        x: e.clientX - 20,
        y: e.clientY - 20,
        duration: 0.35,
        ease: "power2.out",
      })
    }

    const handleMouseEnter = () => {
      gsap.to(cursor, { scale: 0.5, opacity: 0.5, duration: 0.3 })
      gsap.to(follower, { scale: 1.8, opacity: 0.4, borderColor: "oklch(0.80 0.15 75)", duration: 0.3 })
    }

    const handleMouseLeave = () => {
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 })
      gsap.to(follower, { scale: 1, opacity: 0.7, borderColor: "oklch(0.75 0.12 180 / 0.4)", duration: 0.3 })
    }

    const handleMouseDown = () => {
      gsap.to(follower, { scale: 0.8, duration: 0.15 })
    }

    const handleMouseUp = () => {
      gsap.to(follower, { scale: 1, duration: 0.15 })
    }

    window.addEventListener("mousemove", moveCursor)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)

    // Use MutationObserver to watch for new links/buttons
    const attachListeners = () => {
      const interactives = document.querySelectorAll("a, button, input, textarea, [role='button']")
      interactives.forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnter)
        el.addEventListener("mouseleave", handleMouseLeave)
      })
      return interactives
    }

    const interactives = attachListeners()

    const observer = new MutationObserver(() => {
      attachListeners()
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener("mousemove", moveCursor)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
      })
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2.5 w-2.5 rounded-full bg-primary lg:block"
        style={{ transform: "translate(-100px, -100px)" }}
      />
      <div
        ref={followerRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-10 w-10 rounded-full border border-primary/40 lg:block"
        style={{ transform: "translate(-100px, -100px)", opacity: 0.7 }}
      />
    </>
  )
}
