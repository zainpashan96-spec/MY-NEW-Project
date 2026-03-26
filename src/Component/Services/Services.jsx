import React, { useState } from 'react'
import './Services.css';
import Contact from '../Contact/Contact';

const Services = () => {
  let [contact, setContact] = useState('Services');

  if (contact === 'Contact') {
    return <Contact />
  }
  return (
    <div className='services-container'>
      <div className='services-container-header'>
        <h1>Our Services</h1>
        <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        <button className='btn' onClick={() => { setContact('Contact') }}>CONTACT US</button>

        {/* {contact === 'Services' && <Contact />} */}
      </div>

      <div className='services-container'>
        <div className='service-container'>
          <div className='service-container-header'>
            <h2>Customer Software Development</h2>
            <div>
              <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              <p>Lorem Ipsum has been the industry's standard dummy.</p>
            </div>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.

              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          </div>
          <img src="https://www.datocms-assets.com/84378/1667197448-customerservice.png" alt="" />
        </div>

        <div className='service-container'>
          <div className='service-container-header'>
            <h2>Shopify Store Development</h2>
            <div>
              <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              <p>Lorem Ipsum has been the industry's standard dummy.</p>
            </div>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.

              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          </div>
          <img src="https://www.datocms-assets.com/84378/1667197448-customerservice.png" alt="" />
        </div>

        <div className='service-container'>
          <div className='service-container-header'>
            <h2>Wordpress Web Development</h2>
            <div>
              <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              <p>Lorem Ipsum has been the industry's standard dummy.</p>
            </div>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.

              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          </div>
          <img src="https://www.datocms-assets.com/84378/1668670969-webdev-service.png" alt="" />
        </div>

        <div className='service-container'>
          <div className='service-container-header'>
            <h2>e-Commerce Website with React Js</h2>
            <div>
              <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              <p>Lorem Ipsum has been the industry's standard dummy.</p>
            </div>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.

              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          </div>
          <img src="https://www.datocms-assets.com/84378/1668671015-ecommerce.png" alt="" />
        </div>

        <div className='service-container'>
          <div className='service-container-header'>
            <h2>Website Design and Development</h2>
            <div>
              <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              <p>Lorem Ipsum has been the industry's standard dummy.</p>
            </div>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.

              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          </div>
          <img src="https://www.datocms-assets.com/84378/1668670969-webdev-service.png" alt="" />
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

export default Services
