import React, { useState } from 'react'
import './Header.css'

const Header = ({ setPage }) => {
  let [menu, showmenu] = useState(false);
  return (
    <div className='header'>
      <div className="menu-bar" onClick={() => { showmenu(!menu) }}>
        <i className="fa-solid fa-bars"></i>
      </div>

      {
        menu === true && <div className="menu-container">
          <div className='menu-header'>
            <i>Icon here</i>
            <h3 className='main-header'>CYBIL TECH</h3>
          </div>
          <ul className='menu-list'>
            <li onClick={() => { setPage('Home') }}>Home</li>
            <li onClick={() => { setPage('About') }}>About</li>
            <li onClick={() => { setPage('Services') }}>Services</li>
            <li onClick={() => { setPage('Portfolio') }}>Portfolio</li>
            <li onClick={() => { setPage('Contact') }}>Contact</li>
            <li onClick={() => { setPage('Blog') }}>Blog</li>
          </ul>
          <div className='menu-contact-box'>
            <p>(+1) 21X-XXX-8272</p>
            <i className="fa-solid fa-phone"></i>
          </div>
        </div>

      }


      <div className='main-header-container'>
        <i>Icon here</i>
        <h3 className='main-header'>CYBIL TECH</h3>
      </div>
      <div>
        <ul className='nav-list'>
          <li onClick={() => { setPage('Home') }}>Home</li>
          <li onClick={() => { setPage('About') }}>About</li>
          <li onClick={() => { setPage('Services') }}>Services</li>
          <li onClick={() => { setPage('Portfolio') }}>Portfolio</li>
          <li onClick={() => { setPage('Contact') }}>Contact</li>
          <li onClick={() => { setPage('Blog') }}>Blog</li>
        </ul>
      </div>
      <div className='contact-box'>
        <p>(+1) 21X-XXX-8272</p>
        <i className="fa-solid fa-phone"></i>
      </div>
    </div>
  )
}

export default Header
