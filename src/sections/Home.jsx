import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const roles = useMemo(
    () => ["WEB DEVELOPMENT", "GRAPHIC DESIGN", "SEO OPTIMIZATION", "DIGITAL MEDIA"],
    []
  );

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    const timeout = setTimeout(() => {
      if (!deleting && subIndex < current.length) {
        setSubIndex((v) => v + 1);
      } else if (!deleting && subIndex === current.length) {
        setTimeout(() => setDeleting(true), 1000);
      } else if (deleting && subIndex > 0) {
        setSubIndex((v) => v - 1);
      } else {
        setDeleting(false);
        setIndex((p) => (p + 1) % roles.length);
      }
    }, deleting ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index, roles]);

  return (
    <section id="home" className="relative min-h-screen bg-[#0a0a0f] overflow-hidden px-6 sm:px-16 pt-32">

      {/* Subtle Neon Grid Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0"
             style={{
               backgroundImage: `
                 linear-gradient(rgba(85,53,178,0.05) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(34,186,186,0.05) 1px, transparent 1px)
               `,
               backgroundSize: "80px 80px"
             }}
        />
      </div>

      {/* Neon Blobs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#5535B2]/30 blur-[220px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#22BABA]/30 blur-[220px]" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT: Brand + Text */}
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-[#5535B2] tracking-[0.3em] mb-4 text-sm sm:text-base">DEVLEX SOLUTIONS</p>

          <h1 className="text-white font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Building <br/>
            <span className="bg-gradient-to-r from-[#5535B2] to-[#22BABA] bg-clip-text text-transparent">
              Future-Ready Tech
            </span>
          </h1>

          <div className="mt-4 text-white/80 text-sm sm:text-base tracking-widest h-7">
            {roles[index].substring(0, subIndex)}
            <span className="ml-1 animate-pulse text-[#5535B2]">|</span>
          </div>

          <p className="mt-6 text-white/70 leading-relaxed max-w-xl">
            DEVLEX crafts intelligent, scalable digital solutions with neon-inspired visuals,
            futuristic interactions, and modern engineering at heart.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-4 flex-wrap">
            <a href="#about"
               className="px-7 py-3 rounded-xl bg-gradient-to-r from-[#5535B2] to-[#22BABA] text-white font-medium shadow-[0_0_30px_rgba(85,53,178,0.6)] hover:scale-105 transition">
              Explore DEVLEX
            </a>
            <a href="#contact"
               className="px-7 py-3 rounded-xl border border-[#5535B2] text-[#5535B2] hover:bg-[#5535B2] hover:text-black transition">
              Start a Project
            </a>
          </div>
        </motion.div>

        {/* RIGHT: Floating DEVLEX Cards */}
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}
                    className="relative flex flex-col gap-6">

          {[ 
            { title: "Innovative Design", desc: "Creative solutions for modern brands" },
            { title: "Smart Development", desc: "High performance, scalable systems" },
            { title: "SEO & Marketing", desc: "Grow your brand presence" },
            { title: "Digital Strategy", desc: "Data-driven decisions & insights" },
          ].map((card, i) => (
            <motion.div key={i}
                        className="p-6 rounded-2xl bg-gradient-to-br from-[#5535B2]/20 to-[#22BABA]/20 border border-white/10 backdrop-blur-md
                                   shadow-[0_0_25px_rgba(85,53,178,0.4)] hover:shadow-[0_0_40px_rgba(34,186,186,0.8)] transition-all duration-300 cursor-pointer"
                        whileHover={{ scale: 1.05, y: -5 }}
                        transition={{ type: "spring", stiffness: 120 }}
            >
              <h3 className="text-white font-bold text-lg">{card.title}</h3>
              <p className="text-white/70 text-sm mt-1">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
