import { motion } from "motion/react";
import close from "../assets/close.svg";
import arrow from "../assets/arrow-up.svg";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  closeModal,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center h-full  overflow-hidden backdrop-blur-sm ">
      <motion.div
        className="relative max-w-2xl  shadow-sm w-[70%] h-auto mb-3 rounded-2xl bg-gray-950 border border-white/10 "
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <button
          onClick={closeModal}
          className="absolute p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500"
        >
          <img src={close} className="w-6 h-6" />
        </button>
        <img src={image} alt={title} className="h-[30%] md:h-[20%] w-[80%] m-5" />
        <div className="p-5">
          <h5 className="mb-2 text-[2vw] md:text-[2.3vw] font-bold text-white">{title}</h5>
          <p className="mb-3 text-[1.5vw]  md:text-[2vw] text-neutral-400">{description}</p>
          {subDescription.map((subDesc) => (
            <p className="mb-3 text-[1vw]  md:text-[1.7vw] text-neutral-500">{subDesc}</p>
          ))}
          <div className="flex items-center justify-between mt-4">
            <a className="flex items-center gap-1 font-medium cursor-pointer hover-animation" href={href} target="_blank" rel="noopener noreferrer">
              View Project 
              <img src={arrow} className="size-4 "  />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;