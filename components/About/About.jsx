import React from 'react'
import rimi from '../../assets/rishika_pic.jpeg'
import theme from '../../assets/theme_pattern.svg'
import './About.css'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About Me</h1>
            <img src={theme} alt="lalala" />
        </div>
      <div className="about-section">
        <div className="about-left">
            <img src={rimi} alt="" />
        </div>
        <div className="about-right">
            <div className="about-para">
                <p>Hi, I'm a passionate Frontend Developer with a strong foundation in crafting seamless, responsive, and visually appealing web interfaces.</p>
                <p>I'm skilled in HTML, CSS, JavaScript, and React.js. I’m also well-versed in Git and GitHub, ensuring clean version control and collaborative development</p>
            </div>
            <div className="skills">
                <div className="skill">
                    <p>HTML & CSS</p><hr style={{width:"50%"}}/>
                </div>               
                <div className="skill">
                    <p>React JS</p><hr style={{width:"70%"}}/>
                </div>                
                <div className="skill">
                    <p>Tailwind CSS</p><hr style={{width:"60%"}}/>
                </div>                
                <div className="skill">
                    <p>JavaScript</p><hr style={{width:"50%"}}/>
                </div>
            </div>
            </div>

        </div>
            <div className="achievements">
            <div className="achievment">
            <h1>3+</h1>
            <p>certificates</p>
            </div>
            <hr />
             <div className="achievment">
            <h1>12+</h1>
            <p>Projects completed</p>
            </div>
            <hr />
             <div className="achievment">
            <h1>5+</h1>
            <p>Happy clients</p>
            </div>
            </div>        
    </div>
  )
}

export default About
