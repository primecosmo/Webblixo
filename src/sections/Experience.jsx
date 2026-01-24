import React from "react";
import { FaLaptopCode, FaChartLine, FaShieldAlt, FaRocket, FaUsers, FaBullhorn, FaCogs, FaAward, FaLightbulb } from "react-icons/fa";

export default function ServicesPremium() {
  const stats = [
    { icon: <FaAward />, label: "Experience", value: "12+ Years", sub: "Delivering consistent high-quality results across industries.", color: "#FFD700" },
    { icon: <FaUsers />, label: "Clients", value: "Global Brands", sub: "Trusted by renowned companies worldwide.", color: "#22BABA" },
    { icon: <FaCogs />, label: "Specialty", value: "Web & UI/UX", sub: "Expertise in scalable web apps & seamless user experiences.", color: "#5535B2" },
    { icon: <FaLightbulb />, label: "Innovations", value: "100+ Projects", sub: "Creative solutions that drive measurable business impact.", color: "#FF6F61" },
  ];

  const services = [
    { 
      icon: <FaLaptopCode />, 
      title: "MERN Stack Development", 
      desc: "We build scalable, secure, and high-performance web applications using MongoDB, Express, React, and Node.js.", 
      benefits: ["Custom web apps tailored to your business", "High performance and secure architecture", "Future-ready and scalable"], 
      color: "#5535B2" 
    },
    { 
      icon: <FaChartLine />, 
      title: "SEO Optimization", 
      desc: "Improve your online presence with expert SEO strategies that boost rankings and drive organic traffic.", 
      benefits: ["Keyword research & optimization", "Technical SEO & on-page fixes", "Analytics & performance tracking"], 
      color: "#22BABA" 
    },
    { 
      icon: <FaShieldAlt />, 
      title: "Cybersecurity", 
      desc: "Protect your digital assets with cutting-edge cybersecurity practices and risk management.", 
      benefits: ["Threat assessment & vulnerability checks", "Data encryption & secure architecture", "Continuous monitoring & support"], 
      color: "#FFD700" 
    },
    { 
      icon: <FaRocket />, 
      title: "Digital Marketing", 
      desc: "Grow your brand with strategic marketing across social media, paid campaigns, and content.", 
      benefits: ["Targeted ad campaigns", "Content strategy & creation", "Social media management & analytics"], 
      color: "#FF6F61" 
    },
    { 
      icon: <FaUsers />, 
      title: "BPO & Support", 
      desc: "Enhance customer satisfaction and operational efficiency with optimized support models.", 
      benefits: ["24/7 customer support solutions", "Automated and scalable processes", "Cost-efficient operations"], 
      color: "#5535B2" 
    },
    { 
      icon: <FaBullhorn />, 
      title: "Branding & Design", 
      desc: "Strengthen your brand identity with creative logos, UI/UX design, and marketing materials.", 
      benefits: ["Visual identity & brand guidelines", "User-centered UI/UX design", "Marketing collateral design"], 
      color: "#22BABA" 
    },
    { 
      icon: <FaCogs />, 
      title: "Process Automation", 
      desc: "Automate repetitive workflows and improve operational efficiency across your business.", 
      benefits: ["Workflow automation", "Productivity optimization", "Error reduction & consistency"], 
      color: "#FFD700" 
    },
  ];

  return (
    <section className="relative bg-[#0B0C1A] py-32 px-6 sm:px-16 overflow-hidden">
      {/* Heading */}
      <div className="text-center max-w-4xl mx-auto mb-24">
        <h2 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#5535B2] to-[#22BABA] mb-6">
          Our Premium Experience
        </h2>
        <p className="text-white/70 text-lg sm:text-xl">
          Delivering high-end solutions with innovation, technology, and design that set industry benchmarks. We empower businesses to scale efficiently and securely.
        </p>
      </div>

      {/* Stats */}
      <div className="relative max-w-6xl mx-auto mb-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 flex flex-col items-center shadow-xl">
            <div className="text-4xl mb-4" style={{ color: stat.color }}>{stat.icon}</div>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
            <p className="text-white/60 mt-2 text-center text-sm">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Services */}
      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
        {services.map((service, idx) => (
          <div key={idx} className="flex flex-col lg:flex-row gap-6 bg-gradient-to-r from-[#00161e]/80 to-[#00161e]/50 border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="text-4xl p-6 rounded-full bg-white/10 shadow-md flex items-center justify-center self-start" style={{ color: service.color }}>
              {service.icon}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-white/70 text-sm mb-4">{service.desc}</p>
              <ul className="list-disc list-inside text-white/60 text-sm space-y-1">
                {service.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
