
import React from 'react'
import FloatingShape from '../components/FloatingShape.jsx'
import yukta from '../assets/mona1.png'
import AnimatedRoles from '../components/AnimatedRoles.jsx'

const Home = () => {

  // DOWNLOAD FUNCTION
 const handleDownloadCV = () => {
  const link = document.createElement("a");
  link.href = "/cv.pdf";  // the file inside public/cv.pdf
  link.download = "Yukta_Tiwari_CV.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


  return (
    <section id='home'>
    <div >
    <div className='w-full pt-[15vw] text-white h-screen  bg-[#766d83]'>

      <FloatingShape color=' bg-[white]' size='w-64 h-64 ' top='-5%' left='20%' delay={0} />
      <FloatingShape color=' bg-[white]' size='w-48 h-48 ' top='50%' left='80%' delay={1} />
      <FloatingShape color=' bg-[white]' size='w-32 h-32 ' top='60%' left='-5%' delay={0} />
      <FloatingShape color=' bg-[white]' size='w-32 h-32 ' top='-5%' left='90%' delay={2} />

      <div className=" w-[38vw] absolute top-[3vw] right-[9vw] md:top-[10vw] md:w-[50vw] md:right-[28vw] ">
        <img className="" src={yukta} alt="Yukta Tiwari" />
      </div>

      <div className="px-[5vw] text-left gap-2 md:gap-4 flex flex-col md:top-[55vw] md:left-[22vw]  relative">
        <p className="leading-none text-[1.5vw]">HI I'm</p>
        <p className="font-bold tracking-tight leading-none text-[6vw] md:tracking-normal w-full">YUKTA TIWARI</p>
       <div className="flex "><p className="text-[2vw] leading-none md:text-[3vw] pr-2">& I'm a </p><AnimatedRoles/></div> 
       <p className="text-[1.3vw] md:text-[2.5vw] md:mt-[-3vw] opacity-80">Crafting visually stunning and user-focused <br /> web solutions that bring ideas to life 🤍</p>

   
      </div>
     {/* ⭐ DOWNLOAD CV BUTTON ADDED HERE */}
        <button
          onClick={handleDownloadCV}
          className=" md:top-[55vw] md:left-[26vw] md:w-[20vw] relative
            mt-6 w-[18vw] ml-[3.8vw]
            p-2 text-[2vw]
            bg-white text-[#766d83]
            rounded-xl
            font-bold
            shadow-lg
            hover:bg-[#e2dce9]
            active:scale-95
            transition
          "
        >
          Download CV
        </button>
      <div className="p-4 mt-[12vw] md:top-[49vw] relative text-right">
         <p className="border-t-2 border-white text-[1.3vw] py-1">Providing the best project experience</p>
        <p>404 NO BUGS FOUND</p>
      </div>
    </div>
    </div>
    </section>
  )
}

export default Home
