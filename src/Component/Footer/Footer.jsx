import React from 'react'
import './Footer.css';
import images from '../../assets/assets';

const Footer = () => {
  return (
    <div className='main-footer'>
      <div className='footer-header-container'>
        <i>Icon here...</i>
        <h3 className='main-header'>CYBIL TECH</h3>
      </div>
      <div className="footer-info">
        <div className="footer-info-container">
          <p className='footer-para'>2105 Vista Weste NW STE E 3100</p>
          <p className='footer-para'>Albuquerque NM 87120-3693.</p>
        </div>
        <div className="footer-info-container">
          <p className='footer-para'>2105 Vista Weste NW STE E 3100</p>
          <p className='footer-para'>Albuquerque NM 87120-3693.</p>
        </div>
        <div className="footer-info-container footer-contact-info">
          <img src={images.USA_flag} alt="" />
          <i className="fa-solid fa-phone"></i>
          <img src={images.Pakistan_flag} alt="" />
          <i className="fa-solid fa-phone"></i>
        </div>
        <div className="footer-info-container">
          <p>Privacy & Policy</p>
        </div>
        <div className='footer-info-container'>
          <p>vectors</p>
        </div>
        <div className="footer-info-container">
          <p>Terms & Conditions</p>
        </div>
        <div className="footer-info-container">
          <p>Cybil Tech 2026</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
