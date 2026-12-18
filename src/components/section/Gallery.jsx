import { createPortal } from 'react-dom'
import React, { useCallback, useEffect, useState } from 'react'
import SectionHeader from '../common/SectionHeader'
import picture1 from '../images/creative.jpg'
import picture2 from '../images/painting.jpg'
import picture3 from '../images/sunrise-bw.jpeg'
import picture4 from '../images/market-color.jpeg'
import picture5 from '../images/slick-bw.jpeg'
import picture6 from '../images/lo-color.jpeg'
import picture7 from '../images/make-money-color.jpeg'
import picture8 from '../images/blacksuit-bw.jpeg'
import picture9 from '../images/blackwoman-bw.jpeg'

const Gallery = () => {
  const [mainImage, setMainImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const thumbnailContainerRef = React.useRef(null);

  const galleryImages = [
    { 
      src: picture1, 
      title: 'Creative Vision', 
      category: 'Portrait', 
      style: 'Color',
      year: '2024',
      description: 'A bold exploration of creative identity through vibrant portraiture, capturing the essence of artistic expression and personal vision in contemporary photography.'
    },
    { 
      src: picture2, 
      title: 'Paint & Canvas', 
      category: 'Abstract', 
      style: 'Color',
      year: '2024',
      description: 'An intimate study of the painting process, showcasing the raw materials and textures that form the foundation of visual art creation.'
    },
    { 
      src: picture3, 
      title: 'Sunrise Silhouette', 
      category: 'Landscape', 
      style: 'Black & White',
      year: '2023',
      description: 'Dramatic monochrome capture of dawn breaking, where light and shadow dance across the horizon in perfect harmony.'
    },
    { 
      src: picture4, 
      title: 'Market Colors', 
      category: 'Street', 
      style: 'Color',
      year: '2024',
      description: 'Vibrant documentation of local market life, celebrating the rich tapestry of culture, community, and daily commerce.'
    },
    { 
      src: picture5, 
      title: 'Slick Style', 
      category: 'Portrait', 
      style: 'Black & White',
      year: '2023',
      description: 'Classic monochrome portrait emphasizing sharp contrasts and timeless elegance in contemporary fashion photography.'
    },
    { 
      src: picture6, 
      title: 'Lo-Fi Aesthetic', 
      category: 'Street', 
      style: 'Color',
      year: '2024',
      description: 'Raw and unfiltered glimpse into urban life, capturing authentic moments with a nostalgic, film-inspired quality.'
    },
    { 
      src: picture7, 
      title: 'Making Moves', 
      category: 'Portrait', 
      style: 'Color',
      year: '2024',
      description: 'Dynamic portraiture showcasing ambition and determination, freezing a moment of decisive action and forward momentum.'
    },
    { 
      src: picture8, 
      title: 'Black Suit', 
      category: 'Portrait', 
      style: 'Black & White',
      year: '2023',
      description: 'Sophisticated monochrome study in formal wear, exploring themes of professionalism, power, and timeless style.'
    },
    { 
      src: picture9, 
      title: 'Strength & Grace', 
      category: 'Portrait', 
      style: 'Black & White',
      year: '2023',
      description: 'Powerful portrait celebrating beauty, confidence, and resilience through stark black and white composition.'
    }
  ];

  const categoryFilters = ['All', 'Portrait', 'Street', 'Landscape', 'Abstract'];
  const styleFilters = ['All Styles', 'Color', 'Black & White'];
  const yearFilters = ['All Years', '2024', '2023'];

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [styleFilter, setStyleFilter] = useState('All Styles');
  const [yearFilter, setYearFilter] = useState('All Years');

  const filteredImages = galleryImages.filter(img => {
    const categoryMatch = categoryFilter === 'All' || img.category === categoryFilter;
    const styleMatch = styleFilter === 'All Styles' || img.style === styleFilter;
    const yearMatch = yearFilter === 'All Years' || img.year === yearFilter;
    return categoryMatch && styleMatch && yearMatch;
  });

  const displayImage = mainImage || filteredImages[0] || galleryImages[0];

  const openModal = (image) => {
    setModalImage(image);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImage(null);
  };

  // Close the full-size view with Escape and stop the page scrolling behind it
  useEffect(() => {
    if (!isModalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
        setModalImage(null);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isModalOpen]);

  const scrollThumbnails = useCallback((direction) => {
    const container = thumbnailContainerRef.current;
    if (!container) return;

    // Thumbnails scroll down on desktop and sideways on phones
    const isHorizontal = container.scrollWidth > container.clientWidth + 1;
    const scrollAmount = isHorizontal ? container.clientWidth * 0.8 : 300;
    const current = isHorizontal ? container.scrollLeft : container.scrollTop;
    const maxScroll = isHorizontal
      ? container.scrollWidth - container.clientWidth
      : container.scrollHeight - container.clientHeight;

    let newPosition = current + (direction === 'down' ? scrollAmount : -scrollAmount);

    // Loop back around at either end
    if (newPosition > maxScroll + 1) {
      newPosition = 0;
    } else if (newPosition < -1) {
      newPosition = maxScroll;
    }

    container.scrollTo(isHorizontal
      ? { left: newPosition, behavior: 'smooth' }
      : { top: newPosition, behavior: 'smooth' });
  }, []);

  // Auto-scroll every 3 seconds, paused while the visitor is hovering or has the full view open
  useEffect(() => {
    if (isPaused || isModalOpen) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const interval = setInterval(() => scrollThumbnails('down'), 3000);
    return () => clearInterval(interval);
  }, [isPaused, isModalOpen, scrollThumbnails]);

  // Masonry layout heights for variety
  const masonryHeights = ['md:h-[20vh]', 'md:h-[24vh]', 'md:h-[18vh]', 'md:h-[22vh]'];

  return (
    <section className='bg-tate-platinum lg:min-h-[90vh] tall:max-h-[90vh] w-[92vw] md:w-[85vw] mt-4 mx-auto p-5 md:p-10 flex flex-col tall:overflow-hidden'>
      <SectionHeader className='mb-4' />

      {/* Section Title & Filters */}
      <div className='mb-4' data-reveal>
        <div className='hero-tagline font-semibold text-3xl md:text-5xl font-tate-primary leading-tight mb-3'>
          <h1>Gallery</h1>
        </div>
        
        {/* Multi-row Filters */}
        <div className='flex flex-col gap-2'>
          {/* Category Filter */}
          <div className='flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-center'>
            <span className='text-sm font-tate-secondary font-semibold min-w-[80px]'>Category:</span>
            <div className='flex gap-2 flex-wrap'>
              {categoryFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => { setCategoryFilter(filter); setMainImage(null); }}
                  aria-pressed={categoryFilter === filter}
                  className={`px-3 py-1.5 sm:py-1 font-tate-secondary text-sm sm:text-xs transition-all duration-300 ${
                    categoryFilter === filter 
                      ? 'bg-gray-800 text-white scale-105' 
                      : 'bg-white text-gray-800 hover:bg-gray-200'
                  } shadow-sm hover:shadow-md`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Style & Year Filters */}
          <div className='flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4'>
            <div className='flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-center'>
              <span className='text-sm font-tate-secondary font-semibold min-w-[80px]'>Style:</span>
              <div className='flex gap-2 flex-wrap'>
                {styleFilters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => { setStyleFilter(filter); setMainImage(null); }}
                    aria-pressed={styleFilter === filter}
                    className={`px-3 py-1.5 sm:py-1 font-tate-secondary text-sm sm:text-xs transition-all duration-300 ${
                      styleFilter === filter 
                        ? 'bg-gray-800 text-white scale-105' 
                        : 'bg-white text-gray-800 hover:bg-gray-200'
                    } shadow-sm hover:shadow-md`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className='flex flex-col sm:flex-row gap-1 sm:gap-2 sm:items-center'>
              <span className='text-sm font-tate-secondary font-semibold'>Year:</span>
              <div className='flex gap-2 flex-wrap'>
                {yearFilters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => { setYearFilter(filter); setMainImage(null); }}
                    aria-pressed={yearFilter === filter}
                    className={`px-3 py-1.5 sm:py-1 font-tate-secondary text-sm sm:text-xs transition-all duration-300 ${
                      yearFilter === filter 
                        ? 'bg-gray-800 text-white scale-105' 
                        : 'bg-white text-gray-800 hover:bg-gray-200'
                    } shadow-sm hover:shadow-md`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Content */}
      <div className='flex flex-col md:flex-row gap-4 flex-1 tall:overflow-hidden'>
        {/* Main Image Display */}
        <div className='w-full md:w-3/5 flex flex-col h-[52svh] sm:h-[56svh] md:h-[60vh] tall:h-auto' data-reveal>
          <button
            type='button'
            className='relative flex-1 overflow-hidden shadow-lg cursor-pointer group text-left'
            onClick={() => openModal(displayImage)}
            aria-label={`View ${displayImage.title} full size`}
          >
            <img
              key={displayImage.src}
              src={displayImage.src}
              alt={displayImage.title}
              loading='lazy'
              decoding='async'
              className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
              style={{ animation: 'fadeIn 0.4s ease-out both' }}
            />
            <div className='absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300' />
            <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 to-transparent p-4'>
              <div className='flex items-center gap-2 mb-2'>
                <span className='text-xs bg-white/20 text-white px-2 py-1 font-tate-secondary'>{displayImage.category}</span>
                <span className='text-xs bg-white/20 text-white px-2 py-1 font-tate-secondary'>{displayImage.style}</span>
                <span className='text-xs bg-white/20 text-white px-2 py-1 font-tate-secondary'>{displayImage.year}</span>
              </div>
              <h2 className='text-2xl font-semibold text-white font-tate-primary mb-1'>{displayImage.title}</h2>
              <p className='text-sm text-white/80 font-tate-secondary line-clamp-2'>{displayImage.description}</p>
              <p className='text-xs text-white/60 font-tate-secondary mt-2'><span className='[@media(hover:hover)]:hidden'>Tap</span><span className='[@media(hover:none)]:hidden'>Click</span> to view full size</p>
            </div>
          </button>
        </div>

        {/* Masonry Thumbnail Grid with Scroll Buttons */}
        <div
          className='w-full md:w-2/5 flex flex-col gap-2 md:h-[60vh] tall:h-auto'
          data-reveal
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          {/* Scroll Up Button */}
          <button
            onClick={() => scrollThumbnails('up')}
            className='hidden md:flex w-full bg-gray-800 text-white py-2 hover:bg-black transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 shadow-md'
            aria-label='Scroll up'
          >
            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 15l7-7 7 7' />
            </svg>
            <span className='text-sm font-tate-secondary'>Scroll Up</span>
          </button>

          {/* Thumbnail Container - No Scrollbar */}
          <div 
            ref={thumbnailContainerRef}
            className='md:flex-1 overflow-x-auto md:overflow-x-hidden md:overflow-y-scroll scrollbar-hide snap-x snap-mandatory md:snap-none'
            onTouchStart={() => setIsPaused(true)}
          >
            <div className='flex md:grid md:grid-cols-2 gap-2 md:auto-rows-min'>
              {/* Duplicate images for infinite loop effect */}
              {[...filteredImages, ...filteredImages].map((image, index) => (
                <div 
                  key={index}
                  role='button'
                  tabIndex={0}
                  aria-label={`Show ${image.title}`}
                  className={`relative group cursor-pointer overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-800 snap-start flex-shrink-0 w-[42vw] sm:w-[30vw] md:w-auto h-[22vh] ${masonryHeights[index % masonryHeights.length]}`}
                  onMouseEnter={() => setMainImage(image)}
                  onFocus={() => setMainImage(image)}
                  onClick={() => openModal(image)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openModal(image);
                    }
                  }}
                  style={{
                    animation: `fadeIn 0.4s ease-out ${(index % filteredImages.length) * 0.05}s both`
                  }}
                >
                  <img
                    src={image.src}
                    alt=''
                    loading='lazy'
                    decoding='async'
                    className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-110'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 [@media(hover:none)]:opacity-100 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3'>
                    <p className='text-white text-sm font-semibold font-tate-primary'>{image.title}</p>
                    <p className='text-white/80 text-xs font-tate-secondary'>{image.category}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll Down Button */}
          <button
            onClick={() => scrollThumbnails('down')}
            className='hidden md:flex w-full bg-gray-800 text-white py-2 hover:bg-black transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 shadow-md'
            aria-label='Scroll down'
          >
            <span className='text-sm font-tate-secondary'>Scroll Down</span>
            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
            </svg>
          </button>
        </div>
      </div>

      {/* Full Screen Modal, rendered on <body> so the section's scroll animation can't shift it */}
      {isModalOpen && modalImage && createPortal(
        <div 
          className='fixed inset-0 bg-black/95 z-[200] flex items-center justify-center p-4 md:p-8 overflow-y-auto'
          onClick={closeModal}
          role='dialog'
          aria-modal='true'
          aria-label={modalImage.title}
          style={{ animation: 'fadeIn 0.25s ease-out both' }}
        >
          <button
            onClick={closeModal}
            className='absolute top-4 right-4 md:top-8 md:right-8 text-white text-4xl hover:text-gray-400 transition-colors duration-300 z-[201]'
            aria-label='Close modal'
          >
            ×
          </button>
          
          <div className='max-w-6xl w-full flex flex-col md:flex-row gap-6 md:gap-8 items-center my-auto' onClick={(e) => e.stopPropagation()}>
            <div className='flex-1'>
              <img 
                src={modalImage.src}
                alt={modalImage.title}
                className='w-full h-auto max-h-[60vh] md:max-h-[80vh] object-contain shadow-2xl'
              />
            </div>
            
            <div className='w-full md:w-1/3 text-white'>
              <div className='flex gap-2 mb-4'>
                <span className='text-xs bg-white/20 px-3 py-1 font-tate-secondary'>{modalImage.category}</span>
                <span className='text-xs bg-white/20 px-3 py-1 font-tate-secondary'>{modalImage.style}</span>
                <span className='text-xs bg-white/20 px-3 py-1 font-tate-secondary'>{modalImage.year}</span>
              </div>
              <h2 className='text-3xl md:text-4xl font-bold font-tate-primary mb-4'>{modalImage.title}</h2>
              <p className='text-base md:text-lg font-tate-secondary leading-relaxed'>{modalImage.description}</p>
            </div>
          </div>
        </div>,
        document.body
      )}

    </section>
  )
}

export default Gallery