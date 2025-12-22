import React, { useState, useEffect } from 'react'

const ScrollNavigationButtons = () => {
  const [currentSection, setCurrentSection] = useState(0)
  const totalSections = 5

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.section-wrapper')
      const scrollPosition = window.scrollY + window.innerHeight / 2

      sections.forEach((section, index) => {
        const sectionTop = section.offsetTop
        const sectionBottom = sectionTop + section.offsetHeight

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setCurrentSection(index)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (index) => {
    const sections = document.querySelectorAll('.section-wrapper')
    if (sections[index]) {
      sections[index].scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const scrollToNext = () => {
    if (currentSection < totalSections - 1) {
      scrollToSection(currentSection + 1)
    }
  }

  const scrollToTop = () => {
    scrollToSection(0)
  }

  return (
    <div className='fixed right-8 bottom-8 z-[100] flex flex-col gap-4'>
      {/* Scroll to Top Button */}
      {currentSection > 0 && (
        <button
          onClick={scrollToTop}
          className='group bg-gray-800 text-white p-4 rounded-full shadow-lg hover:bg-black transition-all duration-300 hover:scale-110 active:scale-95'
          aria-label='Scroll to top'
        >
          <svg 
            className='w-6 h-6 transition-transform duration-300 group-hover:-translate-y-1' 
            fill='none' 
            stroke='currentColor' 
            viewBox='0 0 24 24'
          >
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 10l7-7m0 0l7 7m-7-7v18' />
          </svg>
        </button>
      )}

      {/* Scroll to Next Section Button */}
      {currentSection < totalSections - 1 && (
        <button
          onClick={scrollToNext}
          className='group bg-gray-800 text-white p-4 rounded-full shadow-lg hover:bg-black transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce'
          aria-label='Scroll to next section'
        >
          <svg 
            className='w-6 h-6 transition-transform duration-300 group-hover:translate-y-1' 
            fill='none' 
            stroke='currentColor' 
            viewBox='0 0 24 24'
          >
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 14l-7 7m0 0l-7-7m7 7V3' />
          </svg>
        </button>
      )}

      {/* Section Indicators */}
      <div className='flex flex-col gap-2 items-center mt-2'>
        {[...Array(totalSections)].map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToSection(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentSection === index 
                ? 'bg-gray-800 w-3 h-3' 
                : 'bg-gray-400 hover:bg-gray-600'
            }`}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default ScrollNavigationButtons