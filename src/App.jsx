
import React, { useEffect, useState } from 'react';
import Navbar from './sections/Navbar.jsx';
import Home from './sections/Home.jsx';
import About from './sections/About.jsx';
import Contacts from './sections/Contacts.jsx';
import Services from './sections/Services.jsx';
import Marquee from './components/Marqee.jsx';
import Footer from './sections/Footer.jsx';

import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

const App = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState([]);

  // -----------------------
  // 🟣 Cursor Trail Tracking
  // -----------------------
  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });

      const id = Math.random().toString(36).substr(2, 9);
      setTrail((prev) => [...prev, { x: e.clientX, y: e.clientY, id }]);

      setTimeout(() => {
        setTrail((prev) => prev.filter((dot) => dot.id !== id));
      }, 2000);
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // -----------------------
  // 🟢 Locomotive Scroll Init
  // -----------------------
  useEffect(() => {
    const scroll = new LocomotiveScroll({
      el: document.querySelector("[data-scroll-container]"),
      smooth: true,
    });

    return () => scroll.destroy();
  }, []);

  return (
    <div className=" h-screen bg-black ">

      {/* Scroll Container */}
     
       
      <div data-scroll-container>
          <Navbar /> 
         <Home />
        <About />
         <Marquee />
          <Services/>
        <Contacts />
        <Footer/>
      </div>

      {/* Trail Dots */}
      {trail.map((dot) => (
        <div
          key={dot.id}
          className="fixed pointer-events-none w-4 h-4 rounded-full bg-white opacity-100 animate-fadeGlow"
          style={{
            top: dot.y - 8 + 'px',
            left: dot.x - 8 + 'px',
          }}
        ></div>
      ))}

      {/* Cursor Circle */}
      <div
        className="fixed pointer-events-none w-6 h-6 border-2 border-purple-100 rounded-full"
        style={{
          top: pos.y - 12 + 'px',
          left: pos.x - 12 + 'px',
        }}
      ></div>

    </div>
  );
};

export default App;

