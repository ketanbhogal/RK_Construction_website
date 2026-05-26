import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '../data/services';
import * as Icons from 'lucide-react';
import { Briefcase, ArrowRight } from 'lucide-react';

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Excavation', 'Well Digging', 'Agriculture', 'Govt Projects', 'Transportation'];

  const filteredServices = activeCategory === 'All'
    ? services
    : services.filter(service => service.category === activeCategory);

  return (
    <section id="services" className="py-20 bg-construction-dark relative overflow-hidden">
      {/* Decorative BG Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:30px_30px]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
            <Briefcase size={16} />
            <span>Professional Capabilities</span>
          </h2>
          <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
            OUR PROFESSIONAL SERVICES
          </h3>
          <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
          <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
            From specialized agricultural farm pond digging to large-scale government infrastructure operations, we deliver quality work.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all duration-350 border ${
                activeCategory === cat
                  ? 'bg-construction-yellow text-construction-dark border-construction-yellow shadow-lg shadow-construction-yellow/15'
                  : 'bg-construction-lightGray hover:bg-gray-800 text-gray-400 border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Card Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              // Dynamically lookup the Lucide icon
              const IconComp = Icons[service.icon] || Icons.HardHat;
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={service.id}
                  className="bg-construction-lightGray/70 hover:bg-construction-lightGray border border-gray-800 hover:border-construction-yellow/30 p-6 sm:p-8 rounded-2xl flex flex-col justify-between group transition-all duration-300 hover:shadow-xl hover:shadow-construction-dark/20"
                >
                  <div>
                    {/* Icon Circle */}
                    <div className="bg-construction-dark border border-gray-800 group-hover:border-construction-yellow/20 p-4 rounded-xl text-construction-yellow w-14 h-14 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                      <IconComp size={28} strokeWidth={2} />
                    </div>

                    <h4 className="text-lg sm:text-xl font-black text-white uppercase tracking-wide mt-6 group-hover:text-construction-yellow transition-colors leading-tight">
                      {service.title}
                    </h4>

                    <p className="text-gray-400 text-xs sm:text-sm mt-3 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-800/80 flex items-center justify-between">
                    <span className="text-xs font-black text-gray-500 uppercase tracking-widest">
                      {service.category}
                    </span>
                    <a
                      href="#contact"
                      className="text-xs text-construction-yellow font-extrabold uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                    >
                      <span>Inquire</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Services;
