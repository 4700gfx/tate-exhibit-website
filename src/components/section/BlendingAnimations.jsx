import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const BlendingAnimations = ({ children, index, id, isLast = false }) => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current

    // Visitors who turn off motion get the sections without the scroll effects
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    // Softer movement on phones so sections don't swing off a narrow screen
    const m = window.matchMedia('(max-width: 767px)').matches ? 0.35 : 1

    // Different animation styles based on index - MORE NOTICEABLE
    const animations = {
      0: { // Hero - Dramatic Fade and Scale
        fadeIn: (progress) => ({
          opacity: Math.pow(progress, 0.5),
          scale: 0.6 + (progress * 0.4),
          y: 120 * m * (1 - progress),
          rotateX: 25 * m * (1 - progress)
        }),
        fadeOut: (progress) => ({
          opacity: 1 - Math.pow(progress, 0.8),
          scale: 1 - (progress * 0.2),
          y: -100 * m * progress
        })
      },
      1: { // AboutMe - Bold Slide from Left
        fadeIn: (progress) => ({
          opacity: Math.pow(progress, 0.5),
          scale: 0.75 + (progress * 0.25),
          x: -200 * m * (1 - progress),
          rotateY: -35 * m * (1 - progress)
        }),
        fadeOut: (progress) => ({
          opacity: 1 - Math.pow(progress, 0.8),
          scale: 1 - (progress * 0.15),
          x: 120 * m * progress
        })
      },
      2: { // Works - Bold Slide from Right
        fadeIn: (progress) => ({
          opacity: Math.pow(progress, 0.5),
          scale: 0.75 + (progress * 0.25),
          x: 200 * m * (1 - progress),
          rotateY: 35 * m * (1 - progress)
        }),
        fadeOut: (progress) => ({
          opacity: 1 - Math.pow(progress, 0.8),
          scale: 1 - (progress * 0.15),
          x: -120 * m * progress
        })
      },
      3: { // Gallery - Dramatic Zoom In
        fadeIn: (progress) => ({
          opacity: Math.pow(progress, 0.5),
          scale: 0.5 + (progress * 0.5),
          y: 150 * m * (1 - progress),
          rotateX: 20 * m * (1 - progress)
        }),
        fadeOut: (progress) => ({
          opacity: 1 - Math.pow(progress, 0.8),
          scale: 1 + (progress * 0.25),
          y: -120 * m * progress
        })
      },
      4: { // Contact - Smooth Fade In (stays visible at bottom)
        fadeIn: (progress) => ({
          opacity: Math.pow(progress, 0.5),
          scale: 0.85 + (progress * 0.15),
          y: 80 * m * (1 - progress)
        }),
        fadeOut: () => ({
          opacity: 1, // Stay visible
          scale: 1,
          y: 0
        })
      }
    }

    const animationStyle = animations[index] || animations[0]

    // Single smooth animation that handles both scroll directions
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: isLast ? 'bottom bottom' : 'bottom top',
        scrub: 0.8,
        onUpdate: (self) => {
          const progress = self.progress
          
          // Fade in from 0 to 0.3 of scroll progress
          if (progress < 0.3) {
            const fadeInProgress = progress / 0.3
            gsap.set(section, animationStyle.fadeIn(fadeInProgress))
          }
          // Fully visible from 0.3 to 0.7
          else if (progress >= 0.3 && progress <= 0.7) {
            gsap.set(section, {
              opacity: 1,
              scale: 1,
              x: 0,
              y: 0,
              rotateX: 0,
              rotateY: 0
            })
          }
          // Fade out from 0.7 to 1.0 (unless it's the last section)
          else if (!isLast) {
            const fadeOutProgress = (progress - 0.7) / 0.3
            gsap.set(section, animationStyle.fadeOut(fadeOutProgress))
          }
        }
      }
    })

    return () => {
      timeline.scrollTrigger?.kill()
      timeline.kill()
    }
  }, [index, isLast])

  return (
    <div 
      ref={sectionRef}
      id={id}
      className='section-wrapper'
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        willChange: 'transform, opacity',
        perspective: '1500px'
      }}
    >
      {children}
    </div>
  )
}

export default BlendingAnimations