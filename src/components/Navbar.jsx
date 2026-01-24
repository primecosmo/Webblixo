import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import Logo from "../assets/dev.png";
import { Link } from "react-router-dom";
import OverlayMenu from "./OverlayMenu";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 80) {
        setVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY > lastScrollY.current) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{
          y: visible ? 0 : -120,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="
        fixed top-6 left-1/2 -translate-x-1/2 z-50
        w-[94%] max-w-7xl h-20
        rounded-2xl
        bg-black/50 backdrop-blur-xl
        border border-white/10
        shadow-[0_0_80px_rgba(168,85,247,0.35)]
        "
      >
        <div className="h-full px-6 flex items-center justify-between">
          
          {/* LOGO + TEXT */}
          <Link to="/" className="flex items-center gap-3">
            <img src={Logo} alt="DEVLEX Logo" className="w-10 sm:w-12" />
            <div className="flex flex-col leading-tight">
              <span className="
                text-xl sm:text-2xl font-extrabold
                bg-gradient-to-r from-purple-400 via-fuchsia-500 to-blue-400
                bg-clip-text text-transparent
                drop-shadow-[0_0_12px_rgba(168,85,247,0.8)]
              ">
                DEVLEX
              </span>
              <span className="text-xs sm:text-sm font-light text-purple-400 tracking-wide">
                SOLUTIONS
              </span>
            </div>
          </Link>

          {/* DESKTOP LINKS */}
          <ul className="hidden lg:flex items-center gap-10 text-sm font-medium">
            {["Home", "About", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="
                  text-white/80 hover:text-white
                  relative after:absolute after:left-0 after:-bottom-1
                  after:h-[2px] after:w-0 after:bg-purple-500
                  hover:after:w-full after:transition-all
                  "
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* RIGHT */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="
              hidden lg:inline-block
              px-6 py-2 rounded-full
              bg-gradient-to-r from-purple-600 to-blue-600
              text-white text-sm font-medium
              shadow-[0_0_25px_rgba(168,85,247,0.6)]
              hover:scale-105 transition
              "
            >
              Contact Us
            </a>

            {/* MOBILE MENU */}
            <button
              onClick={() => setMenuOpen(true)}
              className="
              lg:hidden w-11 h-11 rounded-full
              flex items-center justify-center
              bg-white/10 border border-white/20
              text-white text-2xl
              hover:scale-110 transition
              "
            >
              <HiOutlineMenuAlt4 />
            </button>
          </div>
        </div>
      </motion.nav>

      <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
