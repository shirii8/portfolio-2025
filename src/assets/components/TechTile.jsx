import React from "react";
import { motion } from "motion/react";

// One tool in the tech grid. The hovered tile zooms forward with a deep
// shadow while the rest blur slightly, so it reads as raised off the page.
// On touch it gives a springy press instead, since there is no hover.
const TechTile = ({ tech, variants, canHover, dimmed, onHover }) => (
  <motion.li variants={variants} className="relative hover:z-20">
    <motion.div
      onMouseEnter={canHover ? onHover : undefined}
      animate={{
        filter: dimmed ? "blur(1px)" : "blur(0px)",
        opacity: dimmed ? 0.7 : 1,
      }}
      whileHover={canHover ? { scale: 1.15 } : undefined}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative h-full bg-white border border-gray-200 rounded-xl p-3 sm:p-4 flex flex-col items-center text-center cursor-default select-none transition-[border-color,box-shadow] duration-300 hover:border-gray-950 hover:shadow-[0_28px_45px_rgba(3,7,18,0.20),0_10px_18px_rgba(3,7,18,0.12)] active:border-gray-950"
    >
      <div className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16">
        <img
          src={tech.img}
          alt=""
          loading="lazy"
          draggable="false"
          className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="mt-2 min-w-0 w-full">
        <h3 className="font-bold text-sm sm:text-base text-gray-950 font-TurretRoad break-words">{tech.name}</h3>
        <p className="text-xs text-gray-400 mt-1 font-normal">{tech.category}</p>
      </div>
    </motion.div>
  </motion.li>
);

export default TechTile;
