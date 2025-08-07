import React from 'react'
import './Work.css'
import theme from '../../assets/theme_pattern.svg'
import img1 from '../../assets/image3.png'
import img2 from '../../assets/image2.png'
import img3 from '../../assets/image1.png' 
import img4 from '../../assets/image4.png'
import img5 from '../../assets/image5.png'
import img6 from '../../assets/image6.png'


const Work = () => {
  return (
    <div id='work' className='work'>
      <div className="title">
        <h1>My latest work</h1>
        <img src={theme} alt="" />
      </div>
      <div className="container">
        <img src={img5} alt="" />
        <img src={img3} alt="" />
        <img src={img4} alt="" />
        <img src={img2} alt="" />
        <img src={img1} alt="" />
        <img src={img6} alt="" />
      </div>
    <div className="know-more">show more</div>
    </div>
  )
}

export default Work
