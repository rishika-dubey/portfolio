import React from 'react'
import './Hero.css'
import rishika from '../../assets/rishika.jpg'

const Hero = () => {
  return (
    <div id='hero' className='hero'>      
        <img src={rishika} alt="" />
      <h1> <span> I'm Rishika Dubey, </span>frontend developer based in India.</h1>
      <p>I am a frontend developer from bhopal, India with 6 month of experince</p>
      <div className="hero-action">
        <div className="hero-connect">Connect with me</div>
        <div className="know-more">Know More</div>
      </div>
    </div>
  )
}

export default Hero
