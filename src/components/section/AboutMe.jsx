import React, { useState } from 'react'
import SectionHeader from '../common/SectionHeader'
import image1 from '../images/slick-1-color.jpeg'
import image2 from '../images/market-color.jpeg'
import image3 from '../images/make-money-color.jpeg'
import image4 from '../images/lo-color.jpeg'

const AboutMe = () => {
  const [mainImage, setMainImage] = useState(image4);
  const galleryImages = [image1, image2, image3, image4];

  return (
    <section className='bg-tate-platinum lg:min-h-[90vh] tall:max-h-[90vh] w-[92vw] md:w-[85vw] mt-4 mx-auto p-5 md:p-10 flex flex-col'>
      <SectionHeader />

      <div className='flex mb-6' data-reveal>
        <h1 className='text-2xl md:text-4xl lg:text-5xl font-bold font-tate-primary w-full lg:w-10/12 xl:w-8/12 mx-auto leading-tight'>
          Tate is a Photographer, Painter and Creative from Miami, Florida. This website is a compilation of creative pieces spanning from Photography to Painting and more.
        </h1>
      </div>

      <div className='bio-section mx-auto flex flex-col md:flex-row gap-6 w-full flex-1 tall:overflow-hidden'>
        <div className='image-gallery-container flex flex-col w-full md:w-1/2 h-[42svh] sm:h-[50svh] md:h-auto md:min-h-[420px] overflow-hidden shadow-lg' data-reveal>
          <img
            key={mainImage}
            src={mainImage}
            alt='Tate, photographer and painter'
            loading='lazy'
            decoding='async'
            className='w-full h-full object-cover'
            style={{ animation: 'fadeIn 0.4s ease-out both' }}
          />
        </div>

        <div className='bio-text flex flex-col w-full md:w-1/2'>
          <h1 className='text-3xl md:text-4xl font-semibold mb-4' data-reveal>About Tate.</h1>
          <p className='font-tate-secondary text-lg md:text-base mb-3 lg:w-2/3' data-reveal>
            Hyedia Tate is a Photographer, Painter, Model and Creative from North Miami, Florida. Her journey as a creator has spanned over 5 years and has made her a go-to name in the Miami scene.
          </p>
          <p className='font-tate-secondary text-lg md:text-base mb-3 lg:w-2/3' data-reveal>
            Her style of Photography includes film and other analog sources. Her experience shooting and developing film while modeling gives her a special eye that she brings into every creative endeavor.
          </p>
          <p className='font-tate-secondary text-lg md:text-base mb-4 lg:w-2/3' data-reveal>
            In addition to film, she also paints and has made a range of creative pieces that show her creativity. If you would like to work with Tate or connect, share your information in the Contact Me section and she will get in touch.
          </p>

          <div className='thumbnail-gallery grid grid-cols-4 md:grid-cols-2 gap-2 md:gap-3 mt-auto' data-reveal>
            {galleryImages.map((img, index) => (
              <button
                key={index}
                type='button'
                onMouseEnter={() => setMainImage(img)}
                onFocus={() => setMainImage(img)}
                onClick={() => setMainImage(img)}
                className={`overflow-hidden shadow-md border-2 transition-all duration-300 ${
                  mainImage === img ? 'border-gray-800 opacity-100' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
                aria-label={`Show photo ${index + 1}`}
                aria-pressed={mainImage === img}
              >
                <img
                  src={img}
                  alt=''
                  loading='lazy'
                  decoding='async'
                  className='w-full aspect-square md:aspect-auto md:h-[15vh] object-cover transition-transform duration-500 hover:scale-110'
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutMe
