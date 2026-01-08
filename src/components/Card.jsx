import React from 'react'
import { motion } from 'framer-motion'




const Card = ({style,text,containerRef,image }) => {
  return image && !text ?(
    <motion.img className="absolute w-[3.5vw] md:w-[5.5vw] rounded-full bg-cover" 
    style={style} src={image}
    whileHover={{scale:1.05}}
    drag
    dragConstraints={containerRef}
    /> 
  ):(
    <motion.div className="absolute text-[1.2vw] p-2 md:text-[2vw] text-center rounded-full ring ring-gray-700  font-extralight bg-[#131b3e] w-[7vw] md:w-[10vw] cursor-grab" style={style}
    whileHover={{scale:1.05}}
    drag
    dragConstraints={containerRef}
    >
      {text}
    </motion.div>
    );
  
};

export default Card
