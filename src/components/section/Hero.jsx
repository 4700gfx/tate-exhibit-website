import React, { useLayoutEffect, useRef } from 'react'
import { gsap, MOTION } from '../../lib/motion'
import SectionHeader from '../common/SectionHeader'
import image1 from '../images/slick-bw.jpeg'
import image2 from '../images/sunrise-bw.jpeg'
import image3 from '../images/blacksuit-bw.jpeg'
import image4 from '../images/blackwoman-bw.jpeg'

const Hero = () => {
  const heroImages = [
    { src: image1, alt: 'Slick portrait in black and white' },
    { src: image2, alt: 'Sunrise landscape in black and white' },
    { src: image3, alt: 'Black suit portrait in black and white' },
    { src: image4, alt: 'Portrait of black woman in black and white' }
  ]

  const heroRef = useRef(null)

  // Opening sequence: the lines rise in one after another, then the photos
  // wipe up into place. Runs once on load, on every screen size.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(heroRef)

    mm.add(MOTION.any, () => {
      const isSmall = window.matchMedia('(max-width: 767px)').matches
      const tl = gsap.timeline({ delay: 0.15 })

      tl.from('.hero-heading-row', { autoAlpha: 0, y: -12, duration: 0.6 })
        .from('.hero-line', { autoAlpha: 0, yPercent: 60, duration: 0.9, stagger: 0.14 }, '-=0.3')
        .from('.hero-photo', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power4.out',
          stagger: isSmall ? 0.08 : 0.12,
          y: 24,
          clearProps: 'clipPath,transform',
        }, '-=0.5')
    })

    return () => mm.revert()
  }, [])

  return (
    <section ref={heroRef} className='bg-tate-platinum md:min-h-[90vh] w-[92vw] md:w-[85vw] mt-20 mb-10 mx-auto p-5 md:p-10 flex flex-col'>
      <SectionHeader className='mb-6 md:mb-8' />

      {/* Tagline Section */}
      <div className='hero-tagline font-bold text-3xl sm:text-4xl md:text-6xl font-tate-primary mt-6 md:mt-16 mb-auto leading-tight space-y-1 md:space-y-2'>
        <h1 className='hero-line'>From the Lens of a Creative</h1>
        <h1 className='hero-line'>Bring Memories Solidified in Light Forever</h1>
        <h1 className='hero-line'>Venture into the Creative Works of Tate</h1>
      </div>

      {/* Image Strip */}
      <div className='hero-gallery flex flex-row gap-4 md:gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory mt-8 md:mt-10 pb-4 -mx-5 px-5 md:mx-0 md:px-0'>
        {heroImages.map((image, index) => (
          <div
            key={index}
            className='hero-photo group snap-start flex-shrink-0 overflow-hidden rounded-sm shadow-lg'
          >
            <img
              src={image.src}
              alt={image.alt}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding='async'
              className='h-[38svh] sm:h-[42svh] md:h-[46svh] lg:h-[50vh] w-auto object-cover grayscale-[15%] transition duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0'
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Hero
