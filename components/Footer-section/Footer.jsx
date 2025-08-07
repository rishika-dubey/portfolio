import React from 'react'
import './Footer.css'
import usericon  from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="top">
        <div className="top-left">
            <h1>Wellcome.</h1>
            <p>I am a frontend developer, and I am Exited to contribute My Skills with You</p>
        </div>
        <div className="top-right">
            <div className="email-input">
                <img src={usericon} alt="" />
                <input type="email" placeholder='Enter your email' />
            </div>
            <div className="Subscribe">Subscribe</div>
        </div>
      </div>
      <hr />
      <div className="bottom">
        <p>@ 2025 Rishika Dubey. All rights reseved</p>
        <div className="bottom-right">
            <p>Term of Services</p>
            <p>Privercy policy</p>
            <p>Connect with me</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
