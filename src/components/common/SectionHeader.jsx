import React from 'react'

// The "Tate / Miami-Dade, Florida" row at the top of every section
const SectionHeader = ({ className = 'mb-6' }) => (
  <div className={`hero-heading-row flex flex-row justify-between items-center gap-4 font-tate-primary ${className}`}>
    <span className='breathing-font text-2xl md:text-3xl' data-reveal='fade-left'>Tate</span>
    <span className='text-base md:text-2xl text-right' data-reveal='fade-right'>Miami-Dade, Florida</span>
  </div>
)

export default SectionHeader
