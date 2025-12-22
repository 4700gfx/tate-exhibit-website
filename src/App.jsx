import './App.css'
import './index.css'
import BlendSection from './components/section/BlendSection'
import Navbar from './components/section/Navbar'
import Hero from './components/section/Hero'
import AboutMe from './components/section/AboutMe'
import Works from './components/section/Works'
import Gallery from './components/section/Gallery'
import ContactMe from './components/section/ContactMe'
import BlendingAnimations from './components/section/BlendingAnimations'

function App() {
  return (
    <div className='main-container'>
    <Navbar />
    <Hero />
    <AboutMe />
    <Works />
    <Gallery />
    <ContactMe />
    </div>
  )
}

export default App