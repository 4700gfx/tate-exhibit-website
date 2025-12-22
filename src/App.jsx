import './App.css'
import './index.css'
import Navbar from './components/section/Navbar'
import Hero from './components/section/Hero'
import AboutMe from './components/section/AboutMe'
import Works from './components/section/Works'
import Gallery from './components/section/Gallery'
import ContactMe from './components/section/ContactMe'
import BlendingAnimations from './components/section/BlendingAnimations'
import ScrollNavigationButtons from './components/common/ScrollNavigationButtons'

function App() {
  return (
    <div className='main-container'>
      <Navbar />
      
      <BlendingAnimations index={0}>
        <Hero />
      </BlendingAnimations>
      
      <BlendingAnimations index={1}>
        <AboutMe />
      </BlendingAnimations>
      
      <BlendingAnimations index={2}>
        <Works />
      </BlendingAnimations>
      
      <BlendingAnimations index={3}>
        <Gallery />
      </BlendingAnimations>
      
      <BlendingAnimations index={4} isLast={true}>
        <ContactMe />
      </BlendingAnimations>

      <ScrollNavigationButtons />
    </div>
  )
}

export default App