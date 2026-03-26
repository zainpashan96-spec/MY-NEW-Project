import React, { useState } from 'react'
import './Blog.css'
import Blog_first from '../Blog_first/Blog_first';
import Blog_second from '../Blog_second/Blog_second';
import Blog_third from '../Blog_third/Blog_third';

const Blog = () => {
  let [blog, setBlog] = useState('Blog');

  if (blog === 'Blog_first') {
    return <Blog_first />
  }

  if (blog === 'Blog_second') {
    return <Blog_second />
  }

  if (blog === 'Blog_third') {
    return <Blog_third />
  }
  return (
    <div className='container'>
      <div className='blog-header'>
        <h1>Blog</h1>
        <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
      </div>

      <div className="blog-container">
        <div className='blog-container-header'>
          <h2>Read Our Latest <span>Blogs</span></h2>
          <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took.</p>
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

export default Blog
