import React, { useLayoutEffect, useRef } from 'react'
import { gsap, MOTION } from '../../lib/motion'
import SectionHeader from '../common/SectionHeader'
import SplitWords from '../common/SplitWords'
import { PHOTOS } from '../../config/photos'

const Hero = () => {
  const heroImages = [PHOTOS.roots, PHOTOS.firstLight, PHOTOS.twoInBlack, PHOTOS.sunlitSmile]

  const heroRef = useRef(null)

  // Opening sequence: each line rises in word by word, then the photos wipe
  // up into place with their captions following. Runs once on load, on every
  // screen size.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(heroRef)

    mm.add(MOTION.any, () => {
      const isSmall = window.matchMedia('(max-width: 767px)').matches
      const tl = gsap.timeline({ delay: 0.15 })

      tl.from('.hero-line .split-word', {
        yPercent: 110,
        duration: isSmall ? 0.7 : 0.9,
        ease: 'power4.out',
        stagger: isSmall ? 0.025 : 0.035,
      })
        .from('.hero-photo', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power4.out',
          stagger: isSmall ? 0.08 : 0.12,
          y: 24,
          clearProps: 'clipPath,transform',
        }, '-=0.5')
        .from('.hero-caption', {
          autoAlpha: 0,
          y: 16,
          duration: 0.6,
          stagger: isSmall ? 0.06 : 0.1,
          clearProps: 'transform,opacity,visibility',
        }, '-=0.6')
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={heroRef} className='bg-tate-platinum md:min-h-[90vh] w-[92vw] md:w-[85vw] mt-20 mb-10 mx-auto p-5 md:p-10 flex flex-col'>
      <SectionHeader className='mb-6 md:mb-8' />

      {/* Tagline Section */}
      <div className='hero-tagline font-bold text-3xl sm:text-4xl md:text-6xl font-tate-primary mt-6 md:mt-16 mb-auto leading-tight space-y-1 md:space-y-2'>
        <h1 className='hero-line'><SplitWords text='From the Lens of a Creative' /></h1>
        <h1 className='hero-line'><SplitWords text='Bring Memories Solidified in Light Forever' /></h1>
        <h1 className='hero-line'><SplitWords text='Venture into the Creative Works of Tate' /></h1>
      </div>

      {/* Image Strip */}
      <div className='hero-gallery flex flex-row gap-4 md:gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory mt-8 md:mt-10 pb-4 -mx-5 px-5 md:mx-0 md:px-0'>
        {heroImages.map((image, index) => (
          <figure
            key={index}
            className='hero-photo group relative m-0 snap-start flex-shrink-0 overflow-hidden rounded-sm shadow-lg'
          >
            <img
              src={image.src}
              alt={image.alt}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding='async'
              className='h-[38svh] sm:h-[42svh] md:h-[46svh] lg:h-[50vh] w-auto object-cover grayscale-[15%] transition duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0'
            />
            <figcaption className='hero-caption pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 pt-10 text-white'>
              <p className='text-base md:text-lg font-semibold font-tate-primary leading-tight transition-transform duration-500 [@media(hover:hover)]:translate-y-1 group-hover:translate-y-0'>{image.title}</p>
              <p className='text-xs md:text-sm text-white/80 font-tate-secondary'>{image.category} · {image.style}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Hero
