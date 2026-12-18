import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Phones show and hide the address bar while scrolling, which changes the
// viewport height. Without this, every scroll on iOS and Android re-measures
// all triggers and the animations stutter.
ScrollTrigger.config({ ignoreMobileResize: true })

gsap.defaults({ ease: 'power3.out', duration: 0.8 })

// Breakpoints shared by every animation, matching Tailwind's lg (1024px).
// Anyone who turns off motion in their system settings matches none of them.
export const MOTION = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  touch: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
  any: '(prefers-reduced-motion: no-preference)',
}

// Fades and lifts every [data-reveal] element inside `scope` the first time
// it scrolls into view, in small staggered groups. Transform and opacity only,
// so it stays smooth on phones.
export function revealChildren(scope, { y = 28, start = 'top 88%' } = {}) {
  const items = gsap.utils.toArray('[data-reveal]', scope)
  if (!items.length) return

  gsap.set(items, { autoAlpha: 0, y })
  ScrollTrigger.batch(items, {
    start,
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.08,
        overwrite: true,
        clearProps: 'transform',
      }),
  })
}

export { gsap, ScrollTrigger }
