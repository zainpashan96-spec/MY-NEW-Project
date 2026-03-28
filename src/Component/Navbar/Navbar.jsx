import React, { useEffect } from 'react'
import './Navbar.css'

const Navbar = () => {
  const navItems = ['Home', 'About', 'Services', 'Portfolio', 'Contact', 'Blog'];

  return (
    <nav className='nav'>

      <button className="nav-logo-btn">
        <svg
          viewBox='0 0 345 56'
          className='nav-logo-svg'
          xmlns='http://www.w3.org/2000/svg'
        >

          <defs>
            <linearGradient id="paint0" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#0050ff" />
              <stop offset="100%" stopColor="#000" />
            </linearGradient>

            <linearGradient id="paint1" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#0050ff" />
              <stop offset="100%" stopColor="#000" />
            </linearGradient>
          </defs>

          <path d='M41.8467 52.0604C37.7393 54.4342 33.0892 55.7089 28.3454 55.7615C12.5054 55.9591 -0.265227 42.9032 0.273003 27.0731C0.77743 12.1998 12.9955 0.299597 27.9905 0.299597C32.8421 0.291729 37.6101 1.56246 41.8142 3.9838C42.4048 4.32456 42.9091 4.79663 43.2881 5.3635C43.6671 5.93037 43.9106 6.57682 43.9997 7.25284C44.0888 7.92886 44.0211 8.61631 43.802 9.26201C43.5829 9.90771 43.2181 10.4943 42.7359 10.9765L37.4836 16.2246C34.3522 19.3559 32.593 23.6029 32.593 28.0312C32.593 32.4595 34.3522 36.7065 37.4836 39.8378L42.732 45.0859C44.7926 47.1425 44.3649 50.6057 41.8467 52.0604Z'
            fill="url(#paint0)"
          />
          <path d='M48.6029 40.3422C55.4025 40.3422 60.9146 34.8304 60.9146 28.0312C60.9146 21.232 55.4025 15.7202 48.6029 15.7202C41.8034 15.7202 36.2913 21.232 36.2913 28.0312C36.2913 34.8304 41.8034 40.3422 48.6029 40.3422Z'
            fill="url(#paint1)"
          />
        </svg>
        <h1 className='nav-logo-text'>CYBIL TECH</h1>
      </button>


      <ul className='nav-list'>
        {navItems.map(item => (
          <li className="nav-item" key={item}>
            <a href="" className="nav-link">{item}</a>
          </li>
        ))}
      </ul>

      <div className="nav-contact-container">
        <span className='nav-contact-number'>(+1) 21X-XXX-8272</span>
        <svg
          viewBox='0 0 20 20'
          className='contact-logo-svg'
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"
            fill="rgb(5, 0, 255)"
          />
        </svg>
      </div>

    </nav >
  )
}

export default Navbar
