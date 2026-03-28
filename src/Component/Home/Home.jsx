import { useState } from 'react';
import './Home.css';
import Home_first from '../Home_first/Home_first';
import Home_second from '../Home_second/Home_second';
import Home_third from '../Home_third/Home_third';
import Home_fourth from '../Home_fourth/Home_fourth';
import Home_five from '../Home_five/Home_five';

const Home = () => {
  let [subPage, setSubPage] = useState('Home');

  if (subPage === 'Home_first') {
    return <Home_first />
  }

  if (subPage === 'Home_second') {
    return <Home_second />
  }

  if (subPage === 'Home_third') {
    return <Home_third />
  }

  if (subPage === 'Home_fourth') {
    return <Home_fourth />
  }

  if (subPage === 'Home_five') {
    return <Home_five />
  }
  return (
    <div className='home'>


      <div className='home-section'>

        <div className="home-section-header">
          <p className='home-section-para'>Automate & Hire</p>
          <h1 className='home-section-title'>We’re <span className='special-text'>Cybil</span> Best Digital Partner</h1>
          <p className='home-section-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          <button className='home-btn' onClick={() => {
            document.getElementById('special-section').scrollIntoView({ behavior: 'smooth' });
          }}>
            LET'S GET STARTED
            <svg
              viewBox='0 0 20 20'
              className='home-icon-svg'
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                fill='currentColor'
              />
            </svg>
          </button>
        </div>

        <img className='home-img' src="https://www.datocms-assets.com/84378/1674127693-saly.png" alt="" />
      </div>

      {/* <div className='icon-container'>
        icons from ........
      </div> */}

      <div className='section'>

        <div className='section-header'>
          <h2 className='section-title'>A part from <span className='special-text'>Our Story</span></h2>
          <p className='section-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className='story-content'>
          <img className='story-img' src="https://www.datocms-assets.com/84378/1666857273-our-story-images.png" alt="" />

          <div className='story-info'>
            <h3 className='story-info-title'>All the info you need - in one place</h3>
            <p className='story-info-text'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>

            <div className='story-items'>

              <div className='story-item'>
                <div className='story-icon'>
                  <i className="fa-solid fa-lightbulb"></i>
                </div>
                <div className='story-item-content'>
                  <h5 className='story-item-title'>A part from our story</h5>
                  <p className='story-item-text'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>

              <div className='story-item'>
                <div className='story-icon'>
                  <i className="fa-solid fa-users"></i>
                </div>
                <div className='story-item-content'>
                  <h5 className='story-item-title'>Some words about our team</h5>
                  <p className='story-item-text'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>

              <div className='story-item'>
                <div className='story-icon'>
                  <i className="fa-solid fa-gem"></i>
                </div>
                <div className='story-item-content'>
                  <h5 className='story-item-title'>No need to define our values</h5>
                  <p className='story-item-text'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>

              <button className="story-btn">
                Read more
                <svg
                  viewBox='0 0 20 20'
                  className='card-icon-svg'
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    fill='currentColor'
                  />
                </svg>
              </button>

            </div>
          </div>
        </div>
      </div>

      <div className='section'>

        <div className="section-header">
          <h2 className='section-title'>Screens from <span className='special-text'>Our work</span></h2>
          <p className='section-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className="work-content">

          <div className="work-info">
            <p className='work-info-para'>Our Showcase</p>
            <h3 className='work-info-title'>Experience a better website design</h3>
            <p className='work-info-text'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dum</p>
            <button className='work-btn'>
              EXPLORE MORE
              <svg
                viewBox='0 0 20 20'
                className='card-icon-svg'
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  fill='currentColor'
                />
              </svg>
            </button>
          </div>

          <img className='work-img' src="https://www.datocms-assets.com/84378/1666859585-our-work.jpg" alt="" />

        </div>
      </div>

      <div className='section'>
        <div className='section-header'>
          <h2 className='section-title'>What we <span className='special-text'>Offer</span></h2>
          <p className='section-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className="card-items">

          <div className='card-item'>
            <div className='card-icon'>
              <i className="fa-solid fa-code"></i>
            </div>
            <h5 className='card-title'>Customer Software Development</h5>
            <p className='card-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
            <button className='card-btn' onClick={() => { setSubPage('Home_first') }}>
              FIND OUT MORE
              <svg
                viewBox='0 0 20 20'
                className='card-icon-svg'
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  fill='currentColor'
                />
              </svg>
            </button>
          </div>

          <div className='card-item'>
            <div className='card-icon'>
              <i className="fa-solid fa-globe"></i>
            </div>
            <h5 className='card-title'>Website Design and Development</h5>
            <p className='card-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
            <button className='card-btn' onClick={() => { setSubPage('Home_second') }}>
              FIND OUT MORE
              <svg
                viewBox='0 0 20 20'
                className='card-icon-svg'
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  fill='currentColor'
                />
              </svg>
            </button>
          </div>

          <div className='card-item'>
            <div className='card-icon'>
              <i className="fa-brands fa-shopify"></i>
            </div>
            <h5 className='card-title'>Shopify Store Development</h5>
            <p className='card-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
            <button className='card-btn' onClick={() => { setSubPage('Home_third') }}>
              FIND OUT MORE
              <svg
                viewBox='0 0 20 20'
                className='card-icon-svg'
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  fill='currentColor'
                />
              </svg>
            </button>
          </div>

          <div className='card-item'>
            <div className='card-icon'>
              <i className="fa-brands fa-wordpress"></i>
            </div>
            <h5 className='card-title'>Wordpress Web Development</h5>
            <p className='card-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
            <button className='card-btn' onClick={() => { setSubPage('Home_fourth') }}>
              FIND OUT MORE
              <svg
                viewBox='0 0 20 20'
                className='card-icon-svg'
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  fill='currentColor'
                />
              </svg>
            </button>
          </div>

          <div className='card-item'>
            <div className='card-icon'>
              <i className="fa-brands fa-react"></i>
            </div>
            <h5 className='card-title'>e-Commerce Website with React Js</h5>
            <p className='card-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
            <button className='card-btn' onClick={() => { setSubPage('Home_five') }}>
              FIND OUT MORE
              <svg
                viewBox='0 0 20 20'
                className='card-icon-svg'
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  fill='currentColor'
                />
              </svg>
            </button>
          </div>
        </div>

      </div>

      <div className='section'>

        <div className='section-header'>
          <h2 className='section-title'>Why <span className='special-text'>Us</span></h2>
          <p className='section-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className='img-content'>
          <img src="https://www.datocms-assets.com/84378/1666859752-why-us-group.png" alt="" />

          <div className="img-content-info">

            <ol className='img-list'>

              <li className='img-info'>
                <div className="circle">
                  <div className="inner-circle"></div>
                </div>
                <div className="img-header">
                  <h5 className="img-title">A part from our story</h5>
                  <p className="img-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </li>

              <li className='img-info'>
                <div className="circle">
                  <div className="inner-circle"></div>
                </div>
                <div className="img-header">
                  <h5 className="img-title">A part from our story</h5>
                  <p className="img-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </li>

              <li className='img-info'>
                <div className="circle">
                  <div className="inner-circle"></div>
                </div>
                <div className="img-header">
                  <h5 className="img-title">A part from our story</h5>
                  <p className="img-subtitle">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </li>

            </ol>

            {/* <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OTYiIGhlaWdodD0iMTc3MCI+PC9zdmc+" alt="" /> */}

          </div>
        </div>
      </div>

      <div className='section'>

        <div className="section-header">
          <h2 className='section-title'>Let's work together</h2>
          <p className='section-subtitle'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className="form-content">
          <form action="" className='signup-form'>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input type="email" name="" id="input-email" placeholder='Enter Your Email' />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <input type="text" name="" id="input-text" placeholder='Message' />
              </div>
            </div>
            <button className='form-btn'>SEND</button>
          </form>
          <img className='form-img' src="https://www.datocms-assets.com/84378/1674127693-saly.png" alt="" />
        </div>

      </div>
    </div >
  )
}

export default Home
