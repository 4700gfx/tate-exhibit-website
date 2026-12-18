import React, { useLayoutEffect, useRef } from 'react'
import { gsap, MOTION, revealChildren } from '../../lib/motion'

// How each section drifts in on desktop. Each comes from its own direction
// with a slight turn, so the page reads as a sequence rather than one effect
// repeated.
const desktopEnter = {
  0: { y: 60, scale: 0.97 },
  1: { x: -90, rotate: -1.5, scale: 0.95 },
  2: { x: 90, rotate: 1.5, scale: 0.95 },
  3: { y: 110, scale: 0.92 },
  4: { y: 80, rotateX: 10, transformPerspective: 1400, transformOrigin: '50% 100%', scale: 0.96 },
}

const BlendingAnimations = ({ children, index, id, isLast = false }) => {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const mm = gsap.matchMedia()

    // Desktop: sections blend in and out as you scroll, tied to the scrollbar
    mm.add(MOTION.desktop, () => {
      const enter = desktopEnter[index] || desktopEnter[0]

      // One scrubbed timeline per section: drift in, hold while it fills the
      // screen, then ease back as the next one arrives. A single timeline keeps
      // the in and out steps from fighting over the same properties.
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: isLast ? 'bottom bottom' : 'bottom top',
          scrub: 0.6,
        },
      })

      if (index === 0) {
        tl.to({}, { duration: 0.65 })
      } else {
        tl.fromTo(section, { autoAlpha: 0.15, ...enter }, { autoAlpha: 1, x: 0, y: 0, rotate: 0, rotateX: 0, scale: 1, duration: 0.35 })
          .to({}, { duration: 0.3 })
      }

      if (!isLast) {
        tl.to(section, { autoAlpha: 0.3, scale: 0.96, y: -40, duration: 0.35 })
      }

      revealChildren(section)
    })

    // Phones and tablets: one gentle reveal per section and no fade-out,
    // because sections are taller than the screen and people read them while scrolling
    mm.add(MOTION.touch, () => {
      if (index !== 0) {
        gsap.from(section, {
          autoAlpha: 0,
          y: 40,
          duration: 0.9,
          clearProps: 'transform',
          scrollTrigger: { trigger: section, start: 'top 92%', once: true },
        })
      }

      revealChildren(section, { touch: true, start: 'top 92%' })
    })

    return () => mm.revert()
  }, [index, isLast])

  return (
    <div
      ref={sectionRef}
      id={id}
      className='section-wrapper flex items-center justify-center lg:min-h-screen'
    >
      {children}
    </div>
  )
}

export default BlendingAnimations
