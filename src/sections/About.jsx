import React from "react";
import { FaLightbulb, FaCogs, FaShieldAlt, FaRocket, FaUsers, FaAward, FaBullseye, FaProjectDiagram, FaMedal } from "react-icons/fa";
import Logo from "../assets/dev.png";
import { Link } from "react-router-dom";

export default function AboutUs() {
  const features = [
    {
      icon: <FaLightbulb />,
      title: "Innovative Solutions",
      desc: "We design intelligent, scalable digital systems that solve real business challenges.",
      color: "#5535B2",
    },
    {
      icon: <FaCogs />,
      title: "Smart Development",
      desc: "High-performance web and mobile solutions built with modern technology stacks.",
      color: "#22BABA",
    },
    {
      icon: <FaRocket />,
      title: "Digital Growth",
      desc: "SEO, marketing, and strategy to grow your brand and reach new audiences.",
      color: "#5535B2",
    },
    {
      icon: <FaShieldAlt />,
      title: "Reliable Security",
      desc: "Robust infrastructure and best practices to safeguard your digital assets.",
      color: "#22BABA",
    },
  ];

  const infoCards = [
    { icon: <FaAward />, label: "Experience", value: "12+ Years", bg: "#5535B2", color: "#22BABA" },
    { icon: <FaUsers />, label: "Clients", value: "Global Brands", bg: "#22BABA", color: "#5535B2" },
    { icon: <FaCogs />, label: "Specialty", value: "Web & UI/UX", bg: "#5535B2", color: "#22BABA" },
    { icon: <FaBullseye />, label: "Focus", value: "Performance & Scalability", bg: "#22BABA", color: "#5535B2" },
    { icon: <FaMedal />, label: "Awards", value: "10+ Awards", bg: "#5535B2", color: "#22BABA" },
    { icon: <FaProjectDiagram />, label: "Projects", value: "50+ Completed", bg: "#22BABA", color: "#5535B2" },
  ];

  return (
    <section id="about" className="relative bg-[#0a0a0f] px-6 sm:px-16 pt-32 pb-32 overflow-hidden">

      {/* Neon Background Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#5535B2] opacity-30 blur-[200px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#22BABA] opacity-30 blur-[200px]" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">

        {/* Left Column: Logo + Intro + Info Cards */}
        <div className="lg:sticky top-36 flex flex-col items-center lg:items-start mb-12 lg:mb-0">

          {/* Logo */}
          <div className="relative w-60 h-60 rounded-full flex items-center justify-center border-4 border-[#5535B2] shadow-[0_0_100px_#5535B2] bg-[#0a0a0f] mb-8 cursor-pointer">
            <img src={Logo} alt="Devlex Logo" className="w-36 h-36 object-contain" />
            <div className="absolute bottom-4 right-4 w-6 h-6 rounded-full bg-[#22BABA] shadow-[0_0_15px_#22BABA] animate-pulse" />
          </div>

          {/* Heading & Intro */}
          <h1 className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#5535B2] to-[#22BABA] mb-3 text-center lg:text-left">
            About DEVLEX
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-md text-center lg:text-left mb-6">
            DEVLEX transforms visionary ideas into robust digital experiences, combining creativity, technology, and strategy to build scalable, high-performance solutions for global brands.
          </p>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {infoCards.map((card, i) => (
              <div
                key={i}
                className="p-4 rounded-xl shadow-lg flex items-center gap-4 cursor-pointer"
                style={{ backgroundColor: card.bg, color: card.color }}
              >
                <div className="text-2xl">{card.icon}</div>
                <div>
                  <p className="text-sm opacity-80">{card.label}</p>
                  <p className="font-semibold text-lg">{card.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Feature Timeline */}
        <div className="space-y-20">
          {features.map((feature, i) => (
            <div key={i} className="relative pl-12 border-l border-white/10 hover:translate-x-3 transition-transform duration-300">
              {/* Timeline Dot */}
              <span
                className="absolute -left-2 top-2 w-4 h-4 rounded-full"
                style={{ backgroundColor: feature.color }}
              />

              {/* Icon */}
              <div className="text-3xl mb-3" style={{ color: feature.color }}>
                {feature.icon}
              </div>

              <h3 className="text-white text-xl font-semibold">{feature.title}</h3>
              <p className="text-white/70 mt-2 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 max-w-4xl mx-auto text-center mt-32">
        <p className="text-white/60 text-sm tracking-wide mb-4">
          Trusted by global brands and forward-thinking businesses
        </p>
        <h3 className="text-white text-2xl sm:text-3xl font-semibold">
          Ready to elevate your digital presence?
        </h3>
        <div className="flex justify-center gap-6 mt-8">
          <Link to="#contact">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-[#5535B2] to-[#22BABA] text-black font-semibold hover:scale-105 transition">
              Contact DEVLEX
            </button>
          </Link>
          <a
            href="mailto:contact@devlex.com"
            className="px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white/10 transition"
          >
            Email Us
          </a>
        </div>
      </div>
    </section>
  );
}
