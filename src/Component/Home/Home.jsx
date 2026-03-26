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
    <div className='container'>
      <div className='header-container' id='my-heading'>
        <div className="container-title">
          <p className='para'>Automate & Hire</p>
          <h1>We’re <span>Cybil</span> Best Digital Partner</h1>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
          <button className='btn' onClick={() => {
            document.getElementById('special-section').scrollIntoView({ behavior: 'smooth' });
          }}>LET'S GET STARTED</button>
        </div>
        <img src="https://www.datocms-assets.com/84378/1674127693-saly.png" alt="" />
      </div>

      <div className='icon-container'>
        {/* icons from ........ */}
      </div>


      <div className='story-section'>
        <div className='container-title'>
          <h2>A part from <span>Our Story</span></h2>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>
        <div className='story-second-section'>
          <img src="https://www.datocms-assets.com/84378/1666857273-our-story-images.png" alt="" />

          <div className='stroy-another-header'>
            <h2>All the info you need - in one place</h2>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>

            <div className='story-parts'>

              <div className='story-item'>
                <div className='icon-container' style={{ background: '#e9e51e' }}>
                  <i className="fa-solid fa-lightbulb"></i>
                </div>
                <div className='item'>
                  <h3>A part from our story</h3>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>

              <div className='story-item'>
                <div className='icon-container' style={{ background: '#B00020' }}>
                  <i className="fa-solid fa-users"></i>
                </div>
                <div className='item'>
                  <h3>Some words about our team</h3>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>

              <div className='story-item'>
                <div className='icon-container' style={{ background: 'rgb(5 0 255)' }}>
                  <i className="fa-solid fa-gem"></i>
                </div>
                <div className='item'>
                  <h3>No need to define our values</h3>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className='work-container'>
        <div className="container-title">
          <h2>Screens from <span>Our work</span></h2>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className="work-another-container">

          <div className="my-box">
            <p className='para'>Our Showcase</p>
            <h2>Experience a better website design</h2>
            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dum</p>
            <button className='card-btn'>
              EXPLORE MORE
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>

          <div className='work-img-container'>
            <img src="https://www.datocms-assets.com/84378/1666859585-our-work.jpg" alt="" />
          </div>

        </div>
      </div>


      <div className='card-container'>
        <div className='container-title'>
          <h2>What we <span>Offer</span></h2>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>

        <div className='card'>
          <div className='icon-container' style={{ background: 'rgb(5 0 255)' }}>
            <i className="fa-solid fa-code"></i>
          </div>
          <h3>Customer Software Development</h3>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
          <button className='card-btn' onClick={() => { setSubPage('Home_first') }}>
            FIND OUT MORE
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className='card'>
          <div className='icon-container' style={{ background: '#B00020' }}>
            <i className="fa-solid fa-globe"></i>
          </div>
          <h3>Website Design and Development</h3>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
          <button className='card-btn' onClick={() => { setSubPage('Home_second') }}>
            FIND OUT MORE
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className='card'>
          <div className='icon-container' style={{ background: '#000000' }}>
            <i className="fa-brands fa-shopify"></i>
          </div>
          <h3>Shopify Store Development</h3>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
          <button className='card-btn' onClick={() => { setSubPage('Home_third') }}>
            FIND OUT MORE
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className='card'>
          <div className='icon-container' style={{ background: 'green' }}>
            <i className="fa-brands fa-wordpress"></i>
          </div>
          <h3>Wordpress Web Development</h3>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
          <button className='card-btn' onClick={() => { setSubPage('Home_fourth') }}>
            FIND OUT MORE
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div className='card'>
          <div className='icon-container' style={{ background: '#e9e51e' }}>
            <i className="fa-brands fa-react"></i>
          </div>
          <h3>e-Commerce Website with React Js</h3>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem Ipsum has been the industry's standard</p>
          <button className='card-btn' onClick={() => { setSubPage('Home_five') }}>
            FIND OUT MORE
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>


      <div className='image-box'>
        <div className='container-title'>
          <h2>Why <span>Us</span></h2>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
        </div>
        <div className='images-box'>
          <img src="https://www.datocms-assets.com/84378/1666859752-why-us-group.png" alt="" />
        </div>
      </div>

      <div className='service-final-section' id='special-section'>
        <div className='final-section'>
          <div className="container-title">
            <h1>Let's work together</h1>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
          </div>
          <form action="" className='signup-form'>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input type="text" name="" id="email" placeholder='Enter Your Name' />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <input type="text" name="" id="message" placeholder='Message' />
              </div>
            </div>
            <button className='service-btn'>SEND</button>
          </form>
        </div>
        <img src="https://www.datocms-assets.com/84378/1674127693-saly.png" alt="" />
      </div>


    </div>
  )
}

export default Home
