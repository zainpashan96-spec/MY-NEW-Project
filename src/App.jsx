import './App.css'
import Header from './Component/Header/Header';
import About from './Component/About/About.jsx';
import Home from './Component/Home/Home.jsx';
import Services from './Component/Services/Services.jsx';
import Portfolio from './Component/Portfolio/Portfolio.jsx';
import Footer from './Component/Footer/Footer.jsx';
import Blog from './Component/Blog/Blog.jsx';
import Contact from './Component/Contact/Contact.jsx';
import Navbar from './Component/Navbar/Navbar.jsx';
import { useState } from 'react';

function App() {
  let [page, setPage] = useState('Home');
  let [subPage, setSubPage] = useState('Home');
  return (
    <>
      {/* <Header setPage={setPage} /> */}
      <Navbar />

      {page === 'Home' && <Home />}
      {page === 'About' && <About />}
      {page === 'Services' && <Services />}
      {page === 'Portfolio' && <Portfolio />}
      {page === 'Contact' && <Contact />}
      {page === 'Blog' && <Blog />}

      <Footer />
    </>
  )
}

export default App
