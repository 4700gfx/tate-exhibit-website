

import React from 'react'

const Works = () => {
  const workTypes = [
    {
      title: 'Photography',
      description: 'Capturing moments through the lens, from portraits to landscapes, each frame tells a unique story.',
      image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop'
    },
    {
      title: 'Painting',
      description: 'Expressing creativity through color and texture, bringing imagination to life on canvas.',
      image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&h=600&fit=crop'
    },
    {
      title: 'Digital Art',
      description: 'Blending traditional techniques with modern technology to create contemporary visual experiences.',
      image: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=800&h=600&fit=crop'
    },
    {
      title: 'Mixed Media',
      description: 'Combining various artistic mediums to push creative boundaries and explore new dimensions.',
      image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&h=600&fit=crop'
    }
  ]

  return (
    <section className='bg-tate-platinum min-h-[90vh] max-h-[90vh] w-[85vw] mt-4 mx-auto p-10 flex flex-col'>
      {/* Header Row */}
      <div className='hero-heading-row flex flex-row justify-between items-center text-3xl font-tate-primary mb-6'>
        <h1 className='font-semibold'>Tate.</h1>
        <h3 className='text-2xl'>Miami-Dade, Florida</h3>
      </div>

      {/* Section Title */}
      <div className='hero-tagline font-semibold text-3xl md:text-6xl font-tate-primary mb-8 leading-tight'>
        <h1>Types of Work</h1>
        <h2 className='text-2xl font-tate-secondary font-normal mt-2'>Exploring creativity across multiple mediums</h2>
      </div>

      {/* Work Types Grid */}
      <div className='grid grid-cols-2 gap-6 flex-1 overflow-hidden'>
        {workTypes.map((work, index) => (
          <div 
            key={index}
            className='group relative overflow-hidden shadow-lg cursor-pointer transition-all duration-300 hover:scale-[1.02]'
          >
            <img 
              src={work.image}
              alt={work.title}
              className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6'>
              <h3 className='text-3xl font-semibold text-white mb-2 font-tate-primary'>{work.title}</h3>
              <p className='text-white/90 text-base font-tate-secondary'>
                {work.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Works