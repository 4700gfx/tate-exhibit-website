import React, { useState } from 'react'

const Gallery = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [mainImage, setMainImage] = useState(null);

  const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=800&fit=crop', title: 'Portrait Series', category: 'Photography', description: 'Capturing the essence of human emotion through intimate portrait work' },
    { src: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&h=800&fit=crop', title: 'Abstract Art', category: 'Painting', description: 'Exploring color theory and form through abstract expressionism' },
    { src: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=800&h=800&fit=crop', title: 'Digital Dreams', category: 'Digital Art', description: 'Contemporary digital compositions blending technology and creativity' },
    { src: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&h=800&fit=crop', title: 'Urban Life', category: 'Photography', description: 'Street photography documenting the pulse of city living' },
    { src: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&h=800&fit=crop', title: 'Color Studies', category: 'Painting', description: 'Bold canvas work experimenting with vibrant color palettes' },
    { src: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&h=800&fit=crop', title: 'Street Scenes', category: 'Photography', description: 'Candid moments captured in urban environments' },
    { src: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=800&fit=crop', title: 'Nature Abstracts', category: 'Mixed Media', description: 'Combining natural elements with artistic mediums' },
    { src: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800&h=800&fit=crop', title: 'Monochrome', category: 'Photography', description: 'Black and white studies exploring light and shadow' },
    { src: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&h=800&fit=crop', title: 'Texture Play', category: 'Painting', description: 'Layered paintings with rich textural depth' },
    { src: 'https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?w=800&h=800&fit=crop', title: 'Light Studies', category: 'Photography', description: 'Experimenting with natural and artificial light sources' },
    { src: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&h=800&fit=crop', title: 'Geometric Forms', category: 'Digital Art', description: 'Precision-crafted digital compositions with geometric elements' },
    { src: 'https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=800&h=800&fit=crop', title: 'Fluid Motion', category: 'Mixed Media', description: 'Dynamic pieces capturing movement and flow' }
  ];

  const filters = ['All', 'Photography', 'Painting', 'Digital Art', 'Mixed Media'];

  const filteredImages = selectedFilter === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedFilter);

  const displayImage = mainImage || filteredImages[0];

  return (
    <section className='bg-tate-platinum min-h-[90vh] max-h-[90vh] w-[85vw] mt-4 mx-auto p-10 flex flex-col'>
      {/* Header Row */}
      <div className='hero-heading-row flex flex-row justify-between items-center text-3xl font-tate-primary mb-6'>
        <h1 className='breathing-font'>Tate</h1>
        <h3 className='text-2xl'>Miami-Dade, Florida</h3>
      </div>

      {/* Section Title & Filters */}
      <div className='flex justify-between items-end mb-4'>
        <div className='hero-tagline font-semibold text-3xl md:text-6xl font-tate-primary leading-tight'>
          <h1>Gallery</h1>
        </div>
        <div className='flex gap-2'>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3 py-2 font-tate-secondary text-sm transition-all duration-300 ${
                selectedFilter === filter 
                  ? 'bg-gray-800 text-white scale-105' 
                  : 'bg-white text-gray-800 hover:bg-gray-200'
              } shadow-sm hover:shadow-md`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Content */}
      <div className='flex gap-6 flex-1 overflow-hidden'>
        {/* Main Image Display */}
        <div className='w-2/3 flex flex-col'>
          <div className='relative flex-1 overflow-hidden shadow-lg'>
            <img 
              src={displayImage.src}
              alt={displayImage.title}
              className='w-full h-full object-cover'
            />
            <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4'>
              <h2 className='text-3xl font-semibold text-white font-tate-primary mb-1'>{displayImage.title}</h2>
              <p className='text-base text-white/90 font-tate-secondary mb-1'>{displayImage.category}</p>
              <p className='text-sm text-white/80 font-tate-secondary'>{displayImage.description}</p>
            </div>
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className='w-1/3 overflow-y-auto pr-2'>
          <div className='grid grid-cols-2 gap-2'>
            {filteredImages.map((image, index) => (
              <div 
                key={index}
                className='relative group cursor-pointer overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:scale-105'
                onMouseEnter={() => setMainImage(image)}
                style={{
                  animation: `fadeIn 0.4s ease-out ${index * 0.05}s both`
                }}
              >
                <img 
                  src={image.src}
                  alt={image.title}
                  className='w-full h-[16vh] object-cover transition-transform duration-300 group-hover:scale-110'
                />
                <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center'>
                  <p className='text-white text-sm font-semibold font-tate-primary text-center px-2'>{image.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  )
}

export default Gallery