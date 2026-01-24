import React from "react";
import m1 from "../assets/m1.png";
import w1 from "../assets/w1.png";
import m2 from "../assets/m2.png";
import w2 from "../assets/w2.png";

const testimonials = [
  {
    name: "Yash Sahu",
    role: "Software Engineer at HCL Technologies",
    review:
      "Absolutely impressed with their work! The team delivered a seamless web application on time and exceeded our expectations. Highly recommended.",
    image: m1,
  },
  {
    name: "Heather Foster",
    role: "UI/UX Designer at PixelWorks",
    review:
      "I loved working with them! The app they developed is fast, intuitive, and exactly what we needed to grow our brand online.",
    image: w1,
  },
  {
    name: "James Harrison",
    role: "Tech Manager at CodeEmpire",
    review:
      "Their professionalism and attention to detail are unmatched. The digital solutions they provided truly transformed our business operations.",
    image: m2,
  },
  {
    name: "Carrie Smith",
    role: "CTO at Innovate Labs",
    review:
      "A team that combines creativity with technical expertise. They made a complex project look effortless and delivered outstanding results",
    image: w2,
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-[#00161e] text-white px-6 sm:px-16 py-24 overflow-hidden"
    >
      {/* Background Shape Accents */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-l-[250px] bg-gradient-to-br from-[#5535B2]/60 to-[#422D8F]/60 blur-[180px] z-0" />
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-r-[250px] bg-gradient-to-tl from-[#22BABA]/60 to-[#1A8E8D]/60 blur-[180px] z-0" />

      {/* Section Heading */}
      <div className="relative z-10 text-center mb-16 max-w-3xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#5535B2] via-[#22BABA] to-[#22BABA]">
          What People Say About Us
        </h2>
        <p className="text-white/70 mt-4 text-lg sm:text-xl">
          Trusted by global brands and visionary businesses. Real feedback from our valued clients.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className={`relative bg-gradient-to-br from-[#5535B2]/20 to-[#22BABA]/20 border border-white/10 p-8 rounded-3xl shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_#5535B2]`}
          >
            {/* Left Decorative D Shape */}
            <div className="absolute -top-10 -left-10 w-20 h-20 rounded-l-[50%] bg-[#5535B2]/40 shadow-lg" />
            {/* Right Decorative X Dot */}
            <div className="absolute -bottom-6 -right-6 w-6 h-6 rounded-full bg-[#22BABA]/70 shadow-md" />

            <img
              src={t.image}
              alt={t.name}
              className="w-16 h-16 rounded-full border-2 border-[#5535B2]/50 mb-4 object-cover mx-auto"
            />
            <p className="text-white/80 italic mb-4 text-center">{t.review}</p>
            <h3 className="text-xl font-semibold text-[#fae10a] text-center">{t.name}</h3>
            <p className="text-sm text-white/60 text-center">{t.role}</p>
          </div>
        ))}
      </div>

      {/* Decorative Bottom Gradient Blur */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-t from-[#5535B2]/30 to-[#22BABA]/30 blur-[200px] z-0" />
    </section>
  );
}
