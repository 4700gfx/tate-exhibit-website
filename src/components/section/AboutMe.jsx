import React, { useState } from 'react'
import image1 from '../images/slick-1-color.jpeg'
import image2 from '../images/market-color.jpeg'
import image3 from '../images/make-money-color.jpeg'
import image4 from '../images/lo-color.jpeg'

const AboutMe = () => {
  const [mainImage, setMainImage] = useState(image4);
  const galleryImages = [image1, image2, image3, image4];

  return (
    <section className='bg-tate-platinum min-h-[90vh] max-h-[90vh] w-[85vw] mt-4 mx-auto p-10 flex flex-col'>
      <div className='hero-heading-row flex flex-row justify-between items-center text-3xl font-tate-primary mb-6'>
        <h1 className='breathing-font '>Tate</h1>
        <h3 className='text-2xl'>Miami-Dade, Florida</h3>
      </div>
      
      <div className='flex mb-6'>
        <h1 className='text-5xl font-bold w-8/12 mx-auto leading-tight'>
          Tate is a Photographer, Painter and Creative from Miami, Florida. This website is a compliation of creative pieces spanning from Photography to Painting and more.
        </h1>
      </div>
      
      <div className='bio-section mx-auto flex flex-row gap-6 w-full flex-1 overflow-hidden'>
        <div className='image-gallery-container flex flex-col w-1/2'>
          <img 
            src={mainImage} 
            alt='bio-pic'
            className='w-full h-full object-cover transition-all duration-300 shadow-lg'
          />
        </div>
        
        <div className='bio-text flex flex-col w-1/2'>
          <h1 className='text-4xl font-semibold mb-4'>About Tate.</h1>
          <p className='font-tate-secondary text-base mb-3 w-2/3'>
            Hyedia Tate is a Photographer, Painter, Modal and Creative from North Miami, Florida. Her journey as a creator has spanned over 5 years and has made her a constant referred to source in the Miami Scene. 
          </p>
          <p className='font-tate-secondary text-base mb-3 w-2/3'>
            Her style of Photography includes film and other analog sources. Her experience shooting and developing film while modeling provides her a special taste that she bring into every creative endavor.
          </p>
          <p className='font-tate-secondary text-base mb-4 w-2/3'>
            In addition to film, she also paints as an artist and has made different creative pieces showing her creativity. If you would like to work with me or connect, you can provide your information in our Contact Me section and I will get in touch. 
          </p>
          
          <div className='thumbnail-gallery grid grid-cols-2 gap-3 mt-auto'>
            {galleryImages.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`thumbnail-${index}`}
                className='w-full h-[15vh] object-cover cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-200 border-2 border-transparent hover:border-gray-800 shadow-md'
                onMouseEnter={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutMe