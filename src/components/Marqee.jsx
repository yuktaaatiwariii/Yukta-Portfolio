import React from 'react'
import { motion } from 'framer-motion'
import { useEffect, useState } from "react";

const Marqee = () => {
  const roles = [
   "◆", "Innovation    ", "◆",
    "Precision","◆",
    "Trust ", "◆",
    "Collaboration", "◆",
    "Excellence ", "◆",
  ];

 const role = [
   "◆", "Creativity", "◆",
    "Patience","◆",
    "Honesty ", "◆",
    "Passion", "◆",
    " Talent ", "◆",
  ];

  const [index, setIndex] = useState(0);

   useEffect(() => {
      const interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % roles.length);
      }, 3000);
  
      return () => clearInterval(interval);
    }, []);

  return (
    <div 
      className=' h-screen flex flex-col justify-center'>
          <div className="w-full bg-[#584462] p-2  rotate-[-5deg]">
    <div className="relative overflow-hidden w-full ">
      <motion.div
        className="flex gap-[12vw] whitespace-nowrap"
        initial={{ x: "-100%" }}
        animate={{ x: "0%" }}
        transition={{
          ease: "linear",
          duration: 20,
          repeat: Infinity,
        }}
      >
        {roles.map((rolee, i) => (
          <p
            key={i}
            className="text-[2vw] font-semibold"
          >
            {rolee}
          </p>
        ))}
      </motion.div>
    </div>
</div>
  





    <p className=' text-center text-[4vw] my-[10vw] font-semibold font-sans'>"Let's Build a <br /><b>Memorable</b> & inspiring <br />web Application <span className='text-[#f4dbbb]'>together</span> "</p>
     
  
          <div className="w-full bg-[#584462] rotate-[5deg] p-2">
    <div className="relative overflow-hidden w-full">
      <motion.div
        className="flex gap-[12vw] whitespace-nowrap"
        initial={{ x: "0%" }}
        animate={{ x: "-100%" }}
        transition={{
          ease: "linear",
          duration: 20,
          repeat: Infinity,
        }}
      >
        {role.map((role, i) => (
          <p
            key={i}
            className="text-[2vw] font-semibold"
          >
            {role}
          </p>
        ))}
      </motion.div>
    </div>
</div>


    </div>
  )
}

export default Marqee
