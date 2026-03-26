import React from 'react'
import './Contact.css';

const Contact = () => {
  return (
    <div className='contact-container'>
      <div className='contact-container-header'>
        <h1>Contact</h1>
        <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
      </div>

      <div className='contact-info-container'>
        <div className="contact-title">
          <h2>Send Us Just A <span>Text</span></h2>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>
        <form action="" className='contact-form'>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="text">Name *</label>
              <input type="text" name="" id="txt" placeholder='Enter Your Name' />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input type="email" name="" id="eml" placeholder='Enter Your Email' />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <input type="number" name="" id="" placeholder='+92 3039227107' />
            </div>
            <div className="form-group">
              <input type="week" name="" id="" />
            </div>
          </div>
          <input type="text" name="" id="" placeholder='Website' />
          <textarea name="" id="" cols="30" rows="10" placeholder='Typing start here..'></textarea>
        </form>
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

export default Contact
