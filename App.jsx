import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero-Section/Hero'
import About from './components/About/About'
import Work from './components/My-Work/Work'
import Contact from './components/contact/Contact'
import Footer from './components/Footer-section/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Contact />
      <Footer />
    </div>
  )
}

export default App