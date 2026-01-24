import React, { useEffect, useRef } from "react";
import {
  SiTypescript,
  SiTailwindcss,
  SiFastapi,
  SiNodedotjs,
  SiMongodb,
  SiReact,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { motion } from "framer-motion";

export default function MySkills() {
  const scrollRef = useRef(null);
  const speed = 2; // Scrolling speed

  useEffect(() => {
    const container = scrollRef.current;
    let x = 0;
    let animationFrame;

    const animate = () => {
      x -= speed;
      container.style.transform = `translateX(${x}px)`;

      if (Math.abs(x) >= container.scrollWidth / 2) {
        x = 0; // Reset for infinite scroll
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const icons = [
    { icon: <SiTypescript size={50} />, name: "TypeScript" },
    { icon: <SiTailwindcss size={50} />, name: "Tailwind CSS" },
    { icon: <SiFastapi size={50} />, name: "FastAPI" },
    { icon: <SiNodedotjs size={50} />, name: "Node.js" },
    { icon: <SiMongodb size={50} />, name: "MongoDB" },
    { icon: <FaJava size={50} />, name: "Java" },
    { icon: <SiReact size={50} />, name: "React" },
  ];

  const loopIcons = [...icons, ...icons]; // Duplicate for infinite scroll

  return (
    <section
      id="skills"
      className="relative w-full py-20 bg-[#050518] text-white overflow-hidden"
    >
      {/* Background Glows */}
      <motion.div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#5535B2] opacity-20 blur-[180px]"
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 90, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#22BABA] opacity-20 blur-[180px]"
        animate={{ rotate: [360, 0] }}
        transition={{ repeat: Infinity, duration: 110, ease: "linear" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-[#5535B2]/10 to-[#22BABA]/10 rounded-full blur-[220px] pointer-events-none"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      {/* Title */}
      <div className="text-center mb-14 relative z-10">
        <motion.h2
          className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text"
          style={{ backgroundImage: "linear-gradient(90deg, #5535B2, #22BABA)" }}
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Our Technology Stack
        </motion.h2>
        <p className="text-white/70 mt-2 max-w-2xl mx-auto">
          Building fast, scalable, and future-ready digital solutions with the latest technologies.
        </p>
      </div>

      {/* Scrolling Icons */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={scrollRef}
          className="flex sm:gap-20 gap-10 items-center whitespace-nowrap min-w-full will-change-transform relative z-10"
        >
          {loopIcons.map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-[#22BABA] cursor-pointer"
              whileHover={{ scale: 1.15, rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
            >
              {item.icon}
              <span className="text-sm mt-3 text-white/70">{item.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
