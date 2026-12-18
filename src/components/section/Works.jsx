import React from 'react'
import SectionHeader from '../common/SectionHeader'
import SplitWords from '../common/SplitWords'
import photography from '../images/photography.jpg'
import painting from '../images/painting.jpg'

const Works = () => {
  const workTypes = [
    {
      title: 'Photography',
      description: 'Capturing moments through the lens, from portraits to landscapes, each frame tells a unique story.',
      image: photography
    },
    {
      title: 'Painting',
      description: 'Expressing creativity through color and texture, bringing imagination to life on canvas.',
      image: painting
    },
    {
      // Stock photo: swap for one of Tate's own pieces
      title: 'Digital Art',
      description: 'Blending traditional techniques with modern technology to create contemporary visual experiences.',
      image: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=800&h=600&fit=crop'
    },
    {
      // Stock photo: swap for one of Tate's own pieces
      title: 'Mixed Media',
      description: 'Combining various artistic mediums to push creative boundaries and explore new dimensions.',
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&h=600&fit=crop'
    }
  ]

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className='bg-tate-platinum lg:min-h-[90vh] tall:max-h-[90vh] w-[92vw] md:w-[85vw] mt-4 mx-auto p-5 md:p-10 flex flex-col'>
      <SectionHeader />

      {/* Section Title */}
      <div className='hero-tagline font-semibold text-3xl md:text-6xl font-tate-primary mb-6 md:mb-8 leading-tight'>
        <h1 data-reveal='words'><SplitWords text='Types of Work' /></h1>
        <h2 className='text-xl md:text-2xl font-tate-secondary font-normal mt-2' data-reveal='rise'>Exploring creativity across multiple mediums</h2>
      </div>

      {/* Work Types Grid */}
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 flex-1 tall:overflow-hidden'>
        {workTypes.map((work, index) => (
          <button
            key={index}
            type='button'
            onClick={scrollToGallery}
            className='group relative overflow-hidden shadow-lg cursor-pointer text-left h-56 sm:h-64 md:h-72 tall:h-auto transition-shadow duration-300 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-800'
            aria-label={`${work.title}: see the gallery`}
            data-reveal='tilt'
          >
            <img
              src={work.image}
              alt=''
              loading='lazy'
              decoding='async'
              className='absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent transition-colors duration-500 group-hover:from-black/95 flex flex-col justify-end p-5 md:p-6'>
              <h3 className='text-2xl md:text-3xl font-semibold text-white mb-2 font-tate-primary transition-transform duration-500 group-hover:-translate-y-1'>{work.title}</h3>
              <p className='text-white/90 text-base font-tate-secondary transition-transform duration-500 group-hover:-translate-y-1'>
                {work.description}
              </p>
              <span className='mt-3 text-sm text-white/0 [@media(hover:none)]:text-white/80 font-tate-secondary tracking-wide transition-all duration-500 group-hover:text-white/80 group-focus-visible:text-white/80'>
                See the gallery →
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

export default Works
