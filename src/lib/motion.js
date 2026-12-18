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

// Entrance styles for [data-reveal] elements. Each section mixes a few so
// they don't all arrive the same way. Only transform, opacity and clip-path
// are animated, so it stays smooth on phones.
//   rise        fades up
//   fade-left   slides in from the left
//   fade-right  slides in from the right
//   pop         scales up with a small overshoot
//   tilt        swings up in 3D from its bottom edge
//   clip-up     wipes open from the bottom
//   clip-left   wipes open from the left
//   words       each .split-word inside rises out of its own mask (see SplitWords)
//   stagger     animates the element's children one after another, using
//               data-reveal-child for their style (rise by default)
// Inside a clip-up or clip-left element, a [data-zoom] child also settles
// from a slight zoom, like a camera pulling focus.
const VARIANTS = {
  rise: (d) => ({ from: { autoAlpha: 0, y: d.y }, to: { autoAlpha: 1, y: 0 } }),
  'fade-left': (d) => ({ from: { autoAlpha: 0, x: -d.x }, to: { autoAlpha: 1, x: 0 } }),
  'fade-right': (d) => ({ from: { autoAlpha: 0, x: d.x }, to: { autoAlpha: 1, x: 0 } }),
  pop: () => ({
    from: { autoAlpha: 0, scale: 0.86 },
    to: { autoAlpha: 1, scale: 1, ease: 'back.out(1.7)' },
  }),
  tilt: (d) => ({
    from: {
      autoAlpha: 0,
      y: d.y * 1.6,
      rotateX: d.touch ? -8 : -16,
      transformPerspective: 1000,
      transformOrigin: '50% 100%',
    },
    to: { autoAlpha: 1, y: 0, rotateX: 0, duration: d.touch ? 0.8 : 1.05 },
  }),
  'clip-up': (d) => ({
    from: { clipPath: 'inset(100% 0% 0% 0%)' },
    to: { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power4.out', duration: d.touch ? 0.9 : 1.2 },
  }),
  'clip-left': (d) => ({
    from: { clipPath: 'inset(0% 100% 0% 0%)' },
    to: { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power4.inOut', duration: d.touch ? 1 : 1.3 },
  }),
}

const CLEAR = 'transform,clipPath,opacity,visibility'

export function revealChildren(scope, { touch = false, start = 'top 88%' } = {}) {
  const d = { y: touch ? 20 : 32, x: touch ? 24 : 48, touch }
  const plans = new Map()

  gsap.utils.toArray('[data-reveal]', scope).forEach((el) => {
    const kind = el.dataset.reveal || 'rise'
    let targets
    let preset
    let stagger = 0

    if (kind === 'words') {
      targets = gsap.utils.toArray('.split-word', el)
      preset = {
        from: { yPercent: 110 },
        to: { yPercent: 0, ease: 'power4.out', duration: touch ? 0.7 : 0.9 },
      }
      stagger = touch ? 0.025 : 0.04
    } else if (kind === 'stagger') {
      targets = Array.from(el.children)
      preset = (VARIANTS[el.dataset.revealChild] || VARIANTS.rise)(d)
      stagger = touch ? 0.05 : 0.08
    } else {
      targets = [el]
      preset = (VARIANTS[kind] || VARIANTS.rise)(d)
    }
    if (!targets.length) return

    const zoom = kind.startsWith('clip') ? el.querySelector('[data-zoom]') : null
    gsap.set(targets, preset.from)
    if (zoom) gsap.set(zoom, { scale: touch ? 1.15 : 1.25 })
    plans.set(el, { targets, preset, stagger, zoom })
  })

  if (!plans.size) return

  ScrollTrigger.batch([...plans.keys()], {
    start,
    once: true,
    onEnter: (batch) =>
      batch.forEach((el, i) => {
        const { targets, preset, stagger, zoom } = plans.get(el)
        const delay = i * (touch ? 0.08 : 0.12)
        gsap.to(targets, {
          duration: touch ? 0.7 : 0.9,
          ...preset.to,
          stagger,
          delay,
          overwrite: true,
          clearProps: CLEAR,
        })
        if (zoom) {
          gsap.to(zoom, {
            scale: 1,
            duration: touch ? 1.1 : 1.6,
            ease: 'power3.out',
            delay,
            clearProps: 'transform',
          })
        }
      }),
  })
}

export { gsap, ScrollTrigger }
