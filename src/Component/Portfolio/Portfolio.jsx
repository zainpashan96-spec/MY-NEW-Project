import React, { useState } from 'react'
import './Portfolio.css';
import Contact from '../Contact/Contact';

const Portfolio = () => {
  let [contact, setContact] = useState('Portfolio');

  if (contact === 'Contact') {
    return <Contact />
  }
  let images = [
    'https://www.datocms-assets.com/84378/1667379585-test.jpg',
    'https://www.datocms-assets.com/84378/1667379585-test.jpg',
    'https://www.datocms-assets.com/84378/1667379585-test.jpg',
    'https://www.datocms-assets.com/84378/1667379585-test.jpg',
    'https://www.datocms-assets.com/84378/1667379585-test.jpg',
  ]
  return (
    <div className='portfolio'>
      <div className='portfolio-header'>
        <h1>Portfolio</h1>
        <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        <button className='btn' onClick={() => { setContact('Contact') }}>CONTACT US</button>
      </div>

      <div className='my-img-container first-img-container'>
        {images.map((img, index) => {
          return <img key={index} src={img} alt="" />
        })}
      </div>

      <div className='my-img-container second-img-container'>
        {images.map((img, index) => {
          return <img key={index} src={img} alt="" />
        })}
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

export default Portfolio
