import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar, ArrowDown, Image, Sparkles } from 'lucide-react';

const StatCounter = ({ value, label, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value);
    if (start === end) return;

    let duration = 2; // in seconds
    let totalMiliseconds = duration * 1000;
    let stepTime = Math.abs(Math.floor(totalMiliseconds / end));
    
    // Cap stepTime so it doesn't lag
    stepTime = Math.max(stepTime, 15);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="bg-construction-dark/65 backdrop-blur-sm border-l-4 border-construction-yellow p-4 sm:p-5 rounded-r-xl">
      <div className="text-3xl sm:text-4xl font-black text-construction-yellow tracking-tight">
        {count}
        {suffix}
      </div>
      <div className="text-xs sm:text-sm font-bold text-gray-300 uppercase tracking-widest mt-1">
        {label}
      </div>
    </div>
  );
};

const Hero = () => {
  const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-excavator-moving-earth-at-a-construction-site-41584-large.mp4";
  const fallbackImg = "https://wallpaperaccess.com/full/2961161.png";

  return (
    <div id="home" className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-20">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-construction-dark/95 via-construction-dark/85 to-construction-dark/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-construction-dark via-transparent to-transparent z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover select-none"
          poster={fallbackImg}
        >
          <source src={videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 flex-grow flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-construction-yellow/10 border border-construction-yellow/30 text-construction-yellow font-extrabold text-xs sm:text-sm uppercase tracking-widest px-3 py-1.5 rounded-full">
              <Sparkles size={14} className="animate-spin-slow" />
              <span>ROHIT KARLE ENTERPRISE</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight uppercase leading-none">
              RK <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-construction-yellow via-yellow-400 to-white">
                CONSTRUCTION
              </span>
            </h1>

            {/* Subheading */}
            <h2 className="text-lg sm:text-2xl font-bold text-gray-200 tracking-wide">
              Professional JCB, Poclain, Blasting & Earth Moving Services
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
              Trusted excavation, trenching, well-digging, and heavy earth-moving services with 15+ years of industry experience, top-tier machinery, and skilled operators in Jamkhed and surrounding regions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="tel:9657750560"
                className="bg-construction-yellow hover:bg-construction-yellowHover text-construction-dark font-extrabold text-sm sm:text-base px-8 py-3.5 rounded-md flex items-center justify-center gap-2 shadow-lg shadow-construction-yellow/20 hover:scale-105 transition-all duration-200"
              >
                <Phone size={18} strokeWidth={2.5} />
                <span>Call Now</span>
              </a>

              <a
                href="https://wa.me/919657750560?text=Hello%20RK%20Construction,%20I%20want%20to%20inquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm sm:text-base px-8 py-3.5 rounded-md flex items-center justify-center gap-2 hover:scale-105 transition-all duration-200"
              >
                {/* Custom WhatsApp Icon or simple text */}
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.387 1.948 13.92 .922 11.297.92 5.858.92 1.438 5.292 1.435 10.722c-.001 1.705.452 3.37 1.31 4.846l-1.001 3.656 3.75-1.002z" />
                </svg>
                <span>WhatsApp Inquiry</span>
              </a>

              <a
                href="#contact"
                className="bg-construction-lightGray hover:bg-gray-800 text-white font-bold text-sm sm:text-base px-8 py-3.5 border border-gray-700 rounded-md flex items-center justify-center gap-2 hover:scale-105 transition-all duration-200"
              >
                <Calendar size={18} />
                <span>Book Work</span>
              </a>

              <a
                href="#gallery"
                className="bg-transparent border border-white/30 hover:border-construction-yellow hover:text-construction-yellow text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-md flex items-center justify-center gap-2 hover:scale-105 transition-all duration-200"
              >
                <Image size={18} />
                <span>View Gallery</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Counters Section */}
      <div className="relative z-20 w-full bg-gradient-to-t from-construction-dark to-construction-dark/80 py-8 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <StatCounter value="15" label="Years Experience" suffix="+" />
            <StatCounter value="500" label="Projects Done" suffix="+" />
            <StatCounter value="1000" label="Happy Customers" suffix="+" />
            <StatCounter value="50" label="Govt Projects" suffix="+" />
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-20 hidden md:flex flex-col items-center">
        <span className="text-xs uppercase font-extrabold tracking-widest text-gray-500 mb-2">
          Discover
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="bg-construction-yellow text-construction-dark p-2 rounded-full shadow-md"
        >
          <ArrowDown size={14} strokeWidth={3} />
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
