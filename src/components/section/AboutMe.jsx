import React, { useState } from 'react'
import SectionHeader from '../common/SectionHeader'
import SplitWords from '../common/SplitWords'
import { PHOTOS } from '../../config/photos'

const AboutMe = () => {
  const galleryImages = [PHOTOS.standingGround, PHOTOS.marketDay, PHOTOS.makeMoney, PHOTOS.smokeBreak];
  const [mainImage, setMainImage] = useState(galleryImages[3]);

  return (
    <section className='bg-tate-platinum lg:min-h-[90vh] tall:max-h-[90vh] w-[92vw] md:w-[85vw] mt-4 mx-auto p-5 md:p-10 flex flex-col'>
      <SectionHeader />

      <div className='flex mb-6'>
        <h1 className='text-2xl md:text-4xl lg:text-5xl font-bold font-tate-primary w-full lg:w-10/12 xl:w-8/12 mx-auto leading-tight' data-reveal='words'>
          <SplitWords text='Tate is a Photographer, Painter and Creative from Miami, Florida. This website is a compilation of creative pieces spanning from Photography to Painting and more.' />
        </h1>
      </div>

      <div className='bio-section mx-auto flex flex-col md:flex-row gap-6 w-full flex-1 tall:overflow-hidden'>
        <figure className='image-gallery-container relative m-0 flex flex-col w-full md:w-1/2 h-[42svh] sm:h-[50svh] md:h-auto md:min-h-[420px] overflow-hidden shadow-lg' data-reveal='clip-left'>
          <div className='absolute inset-0' data-zoom>
            <img
              key={mainImage.src}
              src={mainImage.src}
              alt={mainImage.alt}
              loading='lazy'
              decoding='async'
              className='w-full h-full object-cover'
              style={{ animation: 'fadeIn 0.4s ease-out both' }}
            />
          </div>
          <figcaption key={mainImage.title} className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 pt-10 text-white' style={{ animation: 'captionIn 0.5s ease-out both' }}>
            <p className='text-lg md:text-xl font-semibold font-tate-primary'>{mainImage.title}</p>
            <p className='text-sm text-white/85 font-tate-secondary line-clamp-2'>{mainImage.description}</p>
          </figcaption>
        </figure>

        <div className='bio-text flex flex-col w-full md:w-1/2'>
          <h1 className='text-3xl md:text-4xl font-semibold mb-4' data-reveal='words'><SplitWords text='About Tate.' /></h1>
          <p className='font-tate-secondary text-lg md:text-base mb-3 lg:w-2/3' data-reveal='fade-right'>
            Hyedia Tate is a Photographer, Painter, Model and Creative from North Miami, Florida. Her journey as a creator has spanned over 5 years and has made her a go-to name in the Miami scene.
          </p>
          <p className='font-tate-secondary text-lg md:text-base mb-3 lg:w-2/3' data-reveal='fade-right'>
            Her style of Photography includes film and other analog sources. Her experience shooting and developing film while modeling gives her a special eye that she brings into every creative endeavor.
          </p>
          <p className='font-tate-secondary text-lg md:text-base mb-4 lg:w-2/3' data-reveal='fade-right'>
            In addition to film, she also paints and has made a range of creative pieces that show her creativity. If you would like to work with Tate or connect, share your information in the Contact Me section and she will get in touch.
          </p>

          <div className='thumbnail-gallery grid grid-cols-4 md:grid-cols-2 gap-2 md:gap-3 mt-auto' data-reveal='stagger' data-reveal-child='pop'>
            {galleryImages.map((img, index) => (
              <div key={index}>
              <button
                type='button'
                onMouseEnter={() => setMainImage(img)}
                onFocus={() => setMainImage(img)}
                onClick={() => setMainImage(img)}
                className={`block w-full overflow-hidden shadow-md border-2 transition-all duration-300 ${
                  mainImage === img ? 'border-gray-800 opacity-100' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
                aria-label={`Show ${img.title}`}
                aria-pressed={mainImage === img}
              >
                <img
                  src={img.src}
                  alt=''
                  loading='lazy'
                  decoding='async'
                  className='w-full aspect-square md:aspect-auto md:h-[15vh] object-cover transition-transform duration-500 hover:scale-110'
                />
              </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutMe
