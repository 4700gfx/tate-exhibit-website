import React from 'react'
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

  return (
    <section className='bg-tate-platinum md:min-h-[90vh] w-[92vw] md:w-[85vw] mt-20 mb-10 mx-auto p-5 md:p-10 flex flex-col'>
      <SectionHeader className='mb-6 md:mb-8' />

      {/* Tagline Section */}
      <div className='hero-tagline font-bold text-3xl sm:text-4xl md:text-6xl font-tate-primary mt-6 md:mt-16 mb-auto leading-tight space-y-1 md:space-y-2'>
        <h1>From the Lens of a Creative</h1>
        <h1>Bring Memories Solidified in Light Forever</h1>
        <h1>Venture into the Creative Works of Tate</h1>
      </div>

      {/* Image Strip */}
      <div className='hero-gallery flex flex-row gap-4 md:gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory mt-8 md:mt-10 pb-4 -mx-5 px-5 md:mx-0 md:px-0'>
        {heroImages.map((image, index) => (
          <div
            key={index}
            className='group snap-start flex-shrink-0 overflow-hidden rounded-sm shadow-lg'
          >
            <img
              src={image.src}
              alt={image.alt}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding='async'
              className='h-[40vh] md:h-[50vh] w-auto object-cover grayscale-[15%] transition duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0'
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Hero
