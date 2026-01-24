import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";

export default function OverlayMenu({ isOpen, onClose }) {
  const navLinks = ["Home", "About", "Contact"];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black via-[#0b0820] to-[#05010f]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Background Glow */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 1 }}
            className="absolute w-[500px] h-[500px] bg-purple-600/30 blur-[180px]"
          />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-8 right-8 text-white text-3xl hover:rotate-90 transition"
          >
            <FiX />
          </button>

          {/* Menu Links */}
          <motion.ul
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 text-center space-y-8"
          >
            {navLinks.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={onClose}
                  className="text-3xl font-semibold text-white/90 hover:text-purple-400 transition"
                >
                  {item}
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
