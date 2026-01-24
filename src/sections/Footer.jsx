import { FaLinkedin, FaFacebook, FaInstagram, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  const socialIcons = [
    { icon: <FaLinkedin />, link: "https://www.linkedin.com/company/britops-taxi-services/" },
    { icon: <FaFacebook />, link: "https://www.facebook.com/share/1AU6hDXScq/" },
    { icon: <FaInstagram />, link: "https://www.instagram.com/webblixo.tech.solutions?igsh=MWJpM2Ywc2JycWJidQ==" },
  ];

  return (
    <footer className="relative bg-[#00161e] text-[#efefef] py-28 px-6 sm:px-16 overflow-hidden">

      {/* Top Neon Shapes */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-l-[300px] bg-gradient-to-br from-[#5535B2]/40 to-[#422D8F]/50 animate-pulse"></div>
      <div className="absolute -bottom-28 -right-28 w-80 h-80 rounded-r-[300px] bg-gradient-to-tl from-[#22BABA]/40 to-[#1A8E8D]/50 animate-pulse"></div>

      {/* Top Lightning Bar */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-[#5535B2] via-[#22BABA] to-[#422D8F] rounded-full opacity-90 animate-pulse-fast"></div>

      {/* Main Content */}
      <motion.div 
        className="relative z-10 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mb-12 justify-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        {/* Branding + Contact */}
        <div className="space-y-6 flex flex-col items-center md:items-start">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#5535B2] to-[#22BABA] text-center md:text-left">
            DEVLEX
          </h2>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed text-center md:text-left">
            We craft futuristic digital experiences with neon aesthetics, premium design, and high-performance solutions.
          </p>

{/* Contact Cards */}
<div className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start">
  <div className="flex items-center gap-3 p-5 rounded-2xl bg-[#5535B2]/20 hover:bg-[#5535B2]/50 shadow-[0_0_20px_#5535B2aa] transition-all duration-300 min-w-[220px]">
    <FaPhoneAlt className="text-[#22BABA] text-2xl" />
    <span className="text-white font-medium">0319 4697821</span>
  </div>
  <div className="flex items-center gap-3 p-5 rounded-2xl bg-[#22BABA]/20 hover:bg-[#22BABA]/50 shadow-[0_0_20px_#22BABAaa] transition-all duration-300 min-w-[220px]">
    <FaEnvelope className="text-[#5535B2] text-2xl" />
    <span className="text-white font-medium">rohailabbas292@gmail.com</span>
  </div>
</div>

        </div>

        {/* Social Media */}
        <div className="flex flex-col items-center md:items-start sm:ml-20 justify-center gap-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#22BABA]">Follow Us</h3>
          <div className="flex gap-6 justify-center md:justify-start">
            {socialIcons.map((s, i) => (
              <motion.a
                key={i}
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.3, rotate: 10, textShadow: "0 0 12px #22BABA" }}
                whileTap={{ scale: 0.95 }}
                className="p-4 rounded-full border border-[#22BABA] bg-[#22BABA]/15 text-[#efefef] shadow-[0_0_15px_#22BABA70] hover:shadow-[0_0_25px_#22BABAaa,0_0_30px_#5535B2aa] transition-all duration-300 text-3xl"
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Bottom Lightning Bar */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-[#22BABA] via-[#5535B2] to-[#1A8E8D] rounded-full opacity-90 animate-pulse-fast"></div>

      {/* Bottom Info Section */}
      <div className="relative z-10 max-w-4xl mx-auto mt-24 text-center space-y-4">
        <p className="text-white/50 sm:text-base">
          DEVLEX – Transforming ideas into high-tech digital realities with innovation and neon brilliance.
        </p>
        <p className="text-white/40 text-sm sm:text-base">
          All rights reserved © {new Date().getFullYear()} DEVLEX
        </p>
      </div>
    </footer>
  );
}
