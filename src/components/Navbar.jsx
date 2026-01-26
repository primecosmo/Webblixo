import { Link } from "react-router-dom";
import Logoo from "../assets/logoo.png";

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-8 px-8 py-3 
        bg-black/70 backdrop-blur-md
        rounded-full shadow-lg border border-white/10">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src={Logoo} alt="logo" className="w-24 object-contain" />
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-6 text-white font-medium">
          <a href="#home" className="hover:text-pink-400 transition">Home</a>
          <a href="#about" className="hover:text-pink-400 transition">About</a>
          <a href="#projects" className="hover:text-pink-400 transition">Projects</a>
          <a href="#contact" className="hover:text-pink-400 transition">Contact</a>
        </div>

        {/* CTA Button */}
        <a
          href="#contact"
          className="bg-linear-to-r from-pink-500 to-blue-500
          text-white px-5 py-2 rounded-full text-sm
          hover:opacity-70 transition"
        >
          Reach Out
        </a>
      </div>
    </nav>
  );
}
