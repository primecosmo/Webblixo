import { useState } from "react";
import ParticlesBackground from "../components/ParticlesBackground";
import emailjs from "@emailjs/browser";
import { FaCheckCircle, FaTimesCircle, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, success: true, message: "" });

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      service: formData.get("service"),
      budget: formData.get("budget"),
      idea: formData.get("project") && formData.get("project").trim() !== "" 
        ? formData.get("project") 
        : "No project idea provided",
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, data, PUBLIC_KEY);
      e.target.reset();
      setToast({ show: true, success: true, message: "Message sent successfully!" });
    } catch (error) {
      console.error(error);
      setToast({ show: true, success: false, message: "Failed to send message!" });
    } finally {
      setLoading(false);
      setTimeout(() => setToast({ show: false, success: true, message: "" }), 4000);
    }
  };

  return (
    <section id="contact" className="relative min-h-screen bg-[#00161e] text-[#efefef] py-20 px-6 md:px-20 flex flex-col justify-start items-center overflow-hidden">

      {/* Background Neon Shapes */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-l-[250px] bg-gradient-to-br from-[#5535B2]/40 to-[#422D8F]/40 blur-[180px] z-0" />
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-r-[250px] bg-gradient-to-tl from-[#22BABA]/40 to-[#1A8E8D]/40 blur-[180px] z-0" />

      <ParticlesBackground />

      {/* Header */}
      <div className="relative z-10 text-center max-w-4xl mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#5535B2] to-[#22BABA] mb-4">
          Get In Touch
        </h1>
        <p className="text-white/70 text-lg sm:text-xl mb-2">
          Whether you have a project, a question, or just want to say hello, our team is ready to assist you.
        </p>
        <p className="text-white/50 text-md sm:text-lg">
          Fill out the form below and we’ll get back to you within 24 hours.
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row w-full max-w-7xl gap-12 z-10">

        {/* Left Info Section */}
        <div className="lg:w-1/2 flex flex-col gap-8">
          <div className="p-6 rounded-2xl bg-[#0f1e28]/80 border border-[#5535B2]/40 shadow-lg hover:shadow-[#22BABA]/40 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-2 text-[#5535B2]">Why Contact Us?</h2>
            <p className="text-white/70">
              We specialize in building scalable, high-performance digital solutions that transform ideas into reality.
              By contacting us, you gain access to our expert team and innovative approaches.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0f1e28]/80 border border-[#22BABA]/40 shadow-lg hover:shadow-[#5535B2]/40 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-2 text-[#22BABA]">What We Offer</h2>
            <p className="text-white/70">
              From web & app development to digital strategy and marketing, we offer end-to-end solutions for your business.
              Get expert guidance, timely delivery, and a partner invested in your growth.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:w-1/2">
          <div className="bg-[#0f1e28]/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-[#5535B2]/50">
            <h2 className="text-3xl font-bold mb-6 text-[#22BABA] text-center lg:text-left">
              Send Us a Message
            </h2>
            <form onSubmit={sendEmail} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full p-3 rounded-lg bg-[#0f1e28]/80 border border-[#5535B2]/50 focus:outline-none focus:ring-2 focus:ring-[#22BABA] text-[#efefef]"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full p-3 rounded-lg bg-[#0f1e28]/80 border border-[#5535B2]/50 focus:outline-none focus:ring-2 focus:ring-[#22BABA] text-[#efefef]"
              />
              <input
                type="text"
                name="service"
                placeholder="Service Needed"
                required
                className="w-full p-3 rounded-lg bg-[#0f1e28]/80 border border-[#5535B2]/50 focus:outline-none focus:ring-2 focus:ring-[#22BABA] text-[#efefef]"
              />
              <input
                type="text"
                name="budget"
                placeholder="Your Budget"
                required
                className="w-full p-3 rounded-lg bg-[#0f1e28]/80 border border-[#5535B2]/50 focus:outline-none focus:ring-2 focus:ring-[#22BABA] text-[#efefef]"
              />
              <textarea
                name="project"
                placeholder="Your Project Idea"
                rows="5"
                className="w-full p-3 rounded-lg bg-[#0f1e28]/80 border border-[#5535B2]/50 focus:outline-none focus:ring-2 focus:ring-[#22BABA] text-[#efefef]"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#5535B2] to-[#22BABA] hover:from-[#422D8F] hover:to-[#1A8E8D] py-3 rounded-lg text-black text-lg font-semibold transition-all duration-300"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>

            {/* Contact Info */}
            <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center lg:justify-start text-white/90">
              <div className="flex items-center gap-3 bg-[#5535B2]/20 p-4 rounded-xl hover:bg-[#5535B2]/40 transition-all duration-300">
                <FaPhoneAlt className="text-[#22BABA]" />
                <span>0319 4697821</span>
              </div>
              <div className="flex items-center gap-3 bg-[#22BABA]/20 p-4 rounded-xl hover:bg-[#22BABA]/40 transition-all duration-300">
                <FaEnvelope className="text-[#5535B2]" />
                <span>rohailabbas292@gmail.com</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Toast Popup */}
      {toast.show && (
        <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 z-50
          ${toast.success ? "bg-[#22BABA] text-black" : "bg-[#5535B2] text-white"}`}>
          {toast.success ? <FaCheckCircle className="text-xl" /> : <FaTimesCircle className="text-xl" />}
          <span className="font-semibold">{toast.message}</span>
        </div>
      )}
    </section>
  );
}
