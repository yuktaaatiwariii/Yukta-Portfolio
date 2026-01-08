// ContactSection.jsx (React + JavaScript + Tailwind CSS)
import React from "react";
import Model from "../components/Model.jsx";

export default function Contacts() {
  return (
    <section 
    data-scroll
    data-scroll-section
    data-scroll-speed="0.4"
className="autoDisplay"
     id="contact">
    <div
    className="min-h-screen flex items-center justify-center px-6 pt-[7vw] bg-black rounded-3xl ">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block mb-3 px-4 py-1 text-[2vw] rounded-full bg-neutral-800 text-neutral-300">
            Contact Information
          </span>
          <h1 className="text-[3vw] font-bold text-white">
            Get In Touch With Me
          </h1>
        </div>


        {/* Layout */}
        <div className="flex  border-4gap-8 md:flex-wrap">
          

 <div className=" hero-3d-layout">
            <Model />
          </div>

          {/* Left Form */}
          <div className="bg-neutral-900 md:mx-[20%]  md:my-10 rounded-2xl w-[50%] md:w-[80%] p-6 flex flex-col gap-4">
             <form action="https://formspree.io/f/xzzeoevn"
    method="POST" className="md:w-full"
  >
            <div>
              <label className="block text-sm text-neutral-400 mb-1">Name</label>
              <input
                type="text"
                placeholder="Your name"
                name="name"
                className="w-full rounded-md bg-neutral-800 text-white px-4 py-2 outline-none focus:ring-2 focus:ring-neutral-600"
              />
            </div>

            <div>
              <label className="block text-sm text-neutral-400 mb-1">Email</label>
              <input
                type="email"
                name="email"
               required
                placeholder="Your email address"
                className="w-full rounded-md bg-neutral-800 text-white px-4 py-2 outline-none focus:ring-2 focus:ring-neutral-600"
              />
            </div>

            <div className="flex-1">
              <label className="block text-sm text-neutral-400 mb-1">Message</label>
              <textarea
                placeholder="Your message"
                className="w-full min-h-[120px] rounded-md bg-neutral-800 text-white px-4 py-2 outline-none resize-none focus:ring-2 focus:ring-neutral-600"
              />
            </div>

            <button className="mt-2 w-full bg-sky-100 text-black font-semibold py-3 rounded-md hover:bg-sky-200 transition">
              SEND MESSAGE
            </button>
            </form>
          </div>

         
        </div>
      </div>
    </div>
    </section>
  );
}

