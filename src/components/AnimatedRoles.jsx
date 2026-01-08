import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AnimatedRoles = () => {
  const roles = [
    "WEB DEVELOPER",
    "FRONTEND DEVELOPER",
    "BACKEND DEVELOPER",
    "YOUTUBER",
    "UI/UX DESIGNER",
  ];

  const [index, setIndex] = useState(0);

  // Change role every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-12">
      <AnimatePresence mode="wait">
        <motion.p
          key={roles[index]}
          className="text-[2vw] md:text-[4vw] leading-none font-semibold"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
        > {roles[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default AnimatedRoles;
