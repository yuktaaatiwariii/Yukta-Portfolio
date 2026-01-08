import React from 'react'
import Projectstitle from '../components/Projectstitle'
import myProjects from "../components/myProjects.jsx";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useState } from 'react';

const Services = () => {

   const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });
  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };
  const [preview, setPreview] = useState(null);

  return ( 
    <section 
    data-scroll
    data-scroll-section
    data-scroll-speed="0.2"
className='autoDisplay'
    onMouseMove={handleMouseMove} id='work'>
      <div className='bg-black text-white w-full h-auto md:h-auto rounded-3xl pb-[5vw] '>
         <h1 className="uppercase opacity-70 text-1xl px-8 pt-[7%]">CODE WITH PURPOSE , BUILT TO SCALE </h1>
          <h1 className="text-6xl font-bold px-8 pt-2 pb-2 leading-none border-white border-b-2  mb-20 ">Projects</h1>

{myProjects.map((project)=>(
  <Projectstitle 
    key={project.id}
  {...project} setPreview={setPreview}
  />
))}
       {preview && (
        <motion.img
          className="fixed top-0 left-0 z-50 object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80"
          src={preview}
          style={{ x: springX, y: springY }}
        />
      )} 
       
    </div>
    </section>
  )
}

export default Services

