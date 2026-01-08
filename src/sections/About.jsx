import React from 'react'
import pov from '../assets/pov.png'
import Card from '../components/Card.jsx'
import ui from '../assets/ui.png'
 import canva from '../assets/canva.png'
 import figma from '../assets/figma.png' //canva
import  {Globe} from '../components/Globe.jsx'
import CopyEmail from '../components/CopyEmail.jsx'
import {FrameWorks} from '../components/FrameWorks.jsx'

const About = () => {
  const grid2Container = React.useRef(null);
  return (
    <section data-scroll
      data-scroll-section
      data-scroll-speed="0.4" id='about' className='bg-[#766d83] autoDisplay'>
    <div
      
      className=" h-auto rounded-3xl text-white bg-black w-full pb-6  "
    >
      <div className="">
        <h1 className="uppercase opacity-70 text-1xl px-8 pt-[7%]">Behind the scene Beyond the screen </h1>
        <h1 className="text-6xl font-bold px-8 pt-2 leading-none border-b-2">About Me</h1>
       

       <div className=" flex flex-col gap-4 my-20 justify-center items-center ">
     <div className="flex  md:flex-col md:gap-4  ">   
      {/* box 1 */}
      <div className="flex relative overflow-hidden    md:h-[25vw] md:w-[68vw]  rounded-2xl grid-1">
      <img className=' absolute scale-[3]  -top-[1.5vw] right-[-11.5vw]' src= {pov} alt="pc" />
      <div className=" z-20 top-[65%] mx-3 absolute text-white">
         <h2 className="text-[1.75vw] md:text-[3vw] font-bold">Hey there, I'm Yukta</h2>
       <p className=" text-[1.25vw] md:text-[1.5vw] opacity-70">
        I'm a passionate developer with a love for creating dynamic and engaging web experiences
        </p> </div>
     </div>
     <div className="flex flex-col gap-2 md:gap-4 ml-3 md:ml-0"> 
      {/* box 2 */}       
        <div className="rounded-2xl md:h-[25vw] md:w-[68vw] grid-2">
          <div ref={grid2Container} className="flex items-center relative justify-center w-full h-full">
            <p className="text-gray-500 font-bold md:text-[4vw] text-[2vw] mx-4">CODE IS CRAFT</p>
            <Card containerRef={grid2Container} style={{rotate:"75deg",top:"30%",left:"20%"}} text='GRASP'/>
            <Card containerRef={grid2Container} style={{rotate:"-30deg",top:"60%",left:"45%"}} text='SOLID'/>
            <Card containerRef={grid2Container} style={{rotate:"90deg",bottom:"30%",left:"70%"}} text='Patterns'/>
            <Card containerRef={grid2Container} style={{rotate:"-45deg",top:"55%",left:"0%"}} text='Design'/>
            <Card containerRef={grid2Container} style={{rotate:"20deg",top:"10%",left:"38%"}} text='SRP'/>
            <Card containerRef={grid2Container} style={{rotate:"-20deg",top:"80%",left:"10%"}} image={ui}/>
            <Card containerRef={grid2Container} style={{rotate:"10deg",top:"50%",left:"60%"}} image={canva}/>
            <Card containerRef={grid2Container} style={{rotate:"0deg",top:"30%",left:"30%"}} image={figma}/>

          </div>
        </div>
        
          {/* box 3 */}
          <div className=" overflow-hidden md:h-[25vw] md:w-[68vw]  relative rounded-2xl grid-3">
            <div className="z-10  w-[50%] ">
              <h2 className="text-[2vw] p-2  md:text-[3.25vw] font-bold">Time Zone</h2>
              <p className="opacity-70 text-[1.25vw] md:text-[2.25vw]  px-3">Open to remote work worldwide</p>
            </div>
            <figure className='absolute left-[20%] md:left-[20%] sm:left-[0] sm:-top-[45%] -top-[5%]'>
              <Globe />
            </figure>
          </div>
          </div>
          </div>
          <div className="flex gap-3   md:flex-col md:gap-4  -mt-1"> 
            {/* box 4 */}
            <div className="rounded-2xl md:h-[25vw] md:w-[68vw] grid-4">
              <div className="flex flex-col items-center justify-center gap-4 size-full">
                <p className='text-center pt-2 md:text-[3.25vw] text-[1.3vw]'>Do you want to work together?</p>
                <CopyEmail />
              </div>
            </div>
            {/* box 5 */}
            <div className=" relative overflow-hidden rounded-2xl md: md:h-[25vw] md:w-[68vw] grid-5">
               <p className="headText font-semibold px-3 py-3 sm:py-1 md:text-[3.25vw]">Tech Stack</p>
            <p className="opacity-70 md:text-[2.25vw] text-[1.2vw] px-3">
              I specialize in a variety of languages,<br /> frameworks, and tools that
              allow <br /> me to build robust and <br />scalable applications
            </p>
              <div className="absolute inset-y-0 w-full h-full start-[50%] md:start-[30%]">
                
                <FrameWorks />
              </div>
            </div>
            </div>
       </div>

      </div>
    </div>
    </section>
  )
}

export default About
