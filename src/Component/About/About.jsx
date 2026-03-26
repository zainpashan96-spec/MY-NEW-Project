import React from 'react'
import './About.css';

const About = () => {
  return (
    <div className='about-container'>
      <div className='about-container-header'>
        <h1>Our Story</h1>
        <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        <img src="https://www.datocms-assets.com/84378/1667207363-city.png" alt="" />
      </div>

      <div className="team-info-container">

        <div className='info-container-header'>
          <h2>Our Team</h2>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className='team-info'>

          <div className="team-member-info">
            <img src="https://www.datocms-assets.com/84378/1667193426-leejons.png" alt="" />
            <p className='member-name'>Lee Jons</p>
            <p>CEO</p>
            <p>Lorem lpsum is simply dummy text of the and typesetting industry printing an industry.</p>
          </div>

          <div className="team-member-info">
            <img src="https://www.datocms-assets.com/84378/1667193657-johnjons.png" alt="" />
            <p className='member-name'>John Jons</p>
            <p>Developer</p>
            <p>Lorem lpsum is simply dummy text of the and typesetting industry printing an industry.</p>
          </div>

          <div className="team-member-info">
            <img src="https://www.datocms-assets.com/84378/1667194121-jackjons.png" alt="" />
            <p className='member-name'>Jack Jons</p>
            <p>Manager</p>
            <p>Lorem lpsum is simply dummy text of the and typesetting industry printing an industry.</p>
          </div>

          <div className="team-member-info">
            <img src="https://www.datocms-assets.com/84378/1667194363-anijons.png" alt="" />
            <p className='member-name'>Ani Jons</p>
            <p>Designer</p>
            <p>Lorem lpsum is simply dummy text of the and typesetting industry printing an industry.</p>
          </div>

        </div>
      </div>

      <div className="values-info-container">

        <div className="info-container-header">
          <h2>Our Values</h2>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className="values-main-container">

          <img src="https://www.datocms-assets.com/84378/1667194537-our-value.png" alt="" />

          <div className='values-container'>

            <div className="value-item">
              <div className='icon-container' style={{ background: '#e9e51e' }}>
                <i className="fa-solid fa-hands-holding-child"></i>
              </div>
              <div>
                <p className="value-para">SELFLESS</p>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dum</p>
              </div>
            </div>

            <div className="value-item">
              <div className='icon-container' style={{ background: 'green' }}>
                <i className="fa-solid fa-hands-holding-child"></i>
              </div>
              <div>
                <p className="value-para">SELFLESS</p>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dum</p>
              </div>
            </div>

            <div className="value-item">
              <div className='icon-container' style={{ background: '#B00020' }}>
                <i className="fa-solid fa-hands-holding-child"></i>
              </div>
              <div>
                <p className="value-para">SELFLESS</p>
                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dum</p>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className='service-final-section'>
        <div className='final-section'>
          <div className="container-title">
            <h1>Let's work together</h1>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
          </div>
          <form action="" className='signup-form'>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input type="text" name="" id="email" placeholder='Enter Your Name' />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <input type="text" name="" id="message" placeholder='Message' />
            </div>
            <button className='service-btn'>SEND</button>
          </form>
        </div>
        <img src="https://www.datocms-assets.com/84378/1674127693-saly.png" alt="" />
      </div>

    </div>
  )
}

export default About
