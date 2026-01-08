
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { motion, AnimatePresence } from "framer-motion";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="absolute top-0 right-0 z-50">

      {/* Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="m-4 p-1 text-[1.5rem] text-black   top-0 right-0"
      >
        <FontAwesomeIcon icon={faBars} />
      </button>

      {/* AnimatePresence handles mounting/unmounting */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed top-0 right-0 h-full w-[50%] bg-[#051014] text-white z-50"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {/* Close Button */}
            <div className="flex border-b-2 border-white justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="p-4 text-[1.5rem] text-white"
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>
            </div>

            {/* Inside Content Animation */}
            <motion.div
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <ul className="pl-6 mt-[2vw] font-semibold text-[3.3vw] space-y-3">
                <li><a className="hover:text-white/70" href="#home">Home</a></li>
                <li><a className="hover:text-white/70" href="#about">About</a></li>
                 <li><a className="hover:text-white/70" href="#work">Work</a></li>
                <li><a className="hover:text-white/70" href="#contact">Contact</a></li>
              </ul>
            </motion.div>

            {/* Bottom */}
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="flex p-6 justify-between text-[1.2vw] opacity-75 mt-[9vw]"
            >
              <div className="hover:text-white/80">
                <p>Email:</p>
                <p>yuktatiwari0@gmail.com</p>
              </div>

              <div className="flex mt-[2vw] cursor-pointer">
                <a href="#" className="hover:text-white/80">LinkedIn ||</a>
                <a href="#" className="ml-1 hover:text-white/80">GitHub ||</a>
                <a href="#" className="ml-1 hover:text-white/80">YouTube</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
