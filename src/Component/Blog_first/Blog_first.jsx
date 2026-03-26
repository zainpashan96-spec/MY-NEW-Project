import React from 'react'
import './Blog_first.css';

const Blog_first = () => {
  return (
    <div className='container'>
      <div className='blog-header'>
        <h1>Blog</h1>
        <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
      </div>
      <div className="blog_info_section">
        <h3>Customer Software Development</h3>
        <div className="blog_sub_section">
          <div className="blog_para_container">
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,.</p>
          </div>
          <div className="blog_img_container">
            <img src="https://www.datocms-assets.com/84378/1668596301-webdev-large.png" alt="" />
            <img src="https://www.datocms-assets.com/84378/1668596301-webdev-large.png" alt="" />
          </div>
        </div>
      </div>

      <div className="blg_img">
        <img src="https://www.datocms-assets.com/84378/1668596301-webdev-large.png" alt="" />
      </div>
      <div className="blog_para_container">
        <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
        <p>
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. orem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
      </div>

      <div className='blog-section'>
        <div className="blog">
          <img src="https://www.datocms-assets.com/84378/1668596301-webdev-large.png" alt="" />
          <p>John Doe 2022-11-01</p>
          <h3 onClick={() => { setBlog('Blog_first') }}>Customer Software Development</h3>
          <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          <div className='btns-container'>
            <button className='blog-btn'>Backened</button>
            <button className='blog-btn'>Security</button>
          </div>
        </div>

        <div className="blog">
          <img src="https://www.datocms-assets.com/84378/1668596301-webdev-large.png" alt="" />
          <p>John Son 2022-10-05</p>
          <h3 onClick={() => { setBlog('Blog_second') }}>New Blog</h3>
          <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          <div className='btns-container'>
            <button className='blog-btn'>Backened</button>
            <button className='blog-btn'>Security</button>
          </div>
        </div>

        <div className="blog">
          <img src="https://www.datocms-assets.com/84378/1668596301-webdev-large.png" alt="" />
          <p>Ami Doe 2022-10-06</p>
          <h3 onClick={() => { setBlog('Blog_third') }}>Cybil Tech</h3>
          <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          <div className='btns-container'>
            <button className='blog-btn'>Backened</button>
            <button className='blog-btn'>Security</button>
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

export default Blog_first
