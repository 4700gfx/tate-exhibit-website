import { useEffect } from 'react'
import './App.css'
import { ScrollTrigger } from './lib/motion'
import Navbar from './components/section/Navbar'
import Hero from './components/section/Hero'
import AboutMe from './components/section/AboutMe'
import Works from './components/section/Works'
import Gallery from './components/section/Gallery'
import ContactMe from './components/section/ContactMe'
import BlendingAnimations from './components/section/BlendingAnimations'
import ScrollNavigationButtons from './components/common/ScrollNavigationButtons'

function App() {
  // Photos and fonts change section heights as they load, so re-measure the
  // scroll animations once they're in
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    if (document.readyState === 'complete') refresh()
    else window.addEventListener('load', refresh, { once: true })
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <div className='main-container'>
      <Navbar />

      <main>
        <BlendingAnimations index={0} id='home'>
          <Hero />
        </BlendingAnimations>

        <BlendingAnimations index={1} id='about-us'>
          <AboutMe />
        </BlendingAnimations>

        <BlendingAnimations index={2} id='works'>
          <Works />
        </BlendingAnimations>

        <BlendingAnimations index={3} id='gallery'>
          <Gallery />
        </BlendingAnimations>

        <BlendingAnimations index={4} id='contact-me' isLast={true}>
          <ContactMe />
        </BlendingAnimations>
      </main>

      <ScrollNavigationButtons />
    </div>
  )
}

export default App
