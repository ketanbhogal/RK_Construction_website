import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { machines } from '../data/machines';
import { Settings, Check, Clock, ChevronRight, X, Phone } from 'lucide-react';

const Machinery = () => {
  const [selectedMachine, setSelectedMachine] = useState(null);

  return (
    <section id="machinery" className="py-20 bg-construction-gray relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-construction-yellow/3 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
            <Settings size={16} className="animate-spin-slow" />
            <span>Heavy Earth Movers</span>
          </h2>
          <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
            OUR MACHINERY & EQUIPMENT
          </h3>
          <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
          <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Explore our state-of-the-art fleet. We maintain standard heavy-duty machinery with certified operators to deliver outstanding precision.
          </p>
        </div>

        {/* Machinery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {machines.map((machine) => (
            <motion.div
              key={machine.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: machine.id * 0.05 }}
              className="bg-construction-lightGray rounded-2xl overflow-hidden border border-gray-800/80 shadow-xl group hover:border-construction-yellow/40 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Section */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={machine.image}
                  alt={machine.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-lg ${
                    machine.availability.toLowerCase().includes('site')
                      ? 'bg-orange-500 text-white'
                      : 'bg-construction-yellow text-construction-dark'
                  }`}>
                    {machine.availability.toLowerCase().includes('site') ? (
                      <Clock size={12} strokeWidth={3} />
                    ) : (
                      <Check size={12} strokeWidth={3} />
                    )}
                    <span>{machine.availability}</span>
                  </span>
                </div>
                
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-construction-dark/80 via-transparent to-transparent opacity-60" />
              </div>

              {/* Info Section */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h4 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight group-hover:text-construction-yellow transition-colors">
                    {machine.name}
                  </h4>
                  
                  <p className="text-gray-400 text-sm sm:text-base mt-2 line-clamp-2 leading-relaxed">
                    {machine.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-4 space-y-1.5">
                    {machine.features.slice(0, 2).map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-gray-300 font-medium">
                        <div className="w-1.5 h-1.5 bg-construction-yellow rounded-full shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-800/80 flex items-center justify-between gap-4">
                  <button
                    onClick={() => setSelectedMachine(machine)}
                    className="text-xs sm:text-sm text-white font-extrabold uppercase tracking-widest hover:text-construction-yellow flex items-center gap-1 transition-colors"
                  >
                    <span>View Specifications</span>
                    <ChevronRight size={16} />
                  </button>

                  <a
                    href="tel:9657750560"
                    className="bg-construction-yellow/10 hover:bg-construction-yellow hover:text-construction-dark text-construction-yellow border border-construction-yellow/30 font-black text-xs px-3.5 py-2 rounded-md transition-all flex items-center gap-1.5"
                  >
                    <Phone size={12} />
                    <span>Book Now</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Machinery Specs Modal */}
      <AnimatePresence>
        {selectedMachine && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-construction-dark/90 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-construction-lightGray rounded-2xl max-w-2xl w-full border border-construction-yellow/20 overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMachine(null)}
                className="absolute top-4 right-4 bg-construction-dark/50 hover:bg-construction-yellow hover:text-construction-dark text-white p-2 rounded-full transition-colors z-20"
              >
                <X size={20} />
              </button>

              <div className="relative aspect-video">
                <img
                  src={selectedMachine.image}
                  alt={selectedMachine.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-construction-dark via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="bg-construction-yellow text-construction-dark text-xs font-black uppercase px-2.5 py-1 rounded-md tracking-wider">
                    {selectedMachine.availability}
                  </span>
                  <h4 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mt-2">
                    {selectedMachine.name}
                  </h4>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h5 className="text-xs uppercase tracking-widest text-construction-yellow font-black mb-1">
                    Description
                  </h5>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                    {selectedMachine.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h5 className="text-xs uppercase tracking-widest text-construction-yellow font-black mb-2">
                      Key Features
                    </h5>
                    <ul className="space-y-1.5">
                      {selectedMachine.features.map((feat, i) => (
                        <li key={i} className="text-xs sm:text-sm text-gray-300 flex items-center gap-2">
                          <Check className="text-construction-yellow shrink-0" size={14} strokeWidth={3} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-xs uppercase tracking-widest text-construction-yellow font-black mb-2">
                      Primary Usage
                    </h5>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {selectedMachine.usage}
                    </p>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="pt-4 border-t border-gray-800 flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:9657750560"
                    className="flex-1 text-center bg-construction-yellow hover:bg-construction-yellowHover text-construction-dark font-extrabold py-3 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    <Phone size={18} />
                    <span>Call Rohit Karle</span>
                  </a>
                  <a
                    href={`https://wa.me/919657750560?text=Hello%20Kaloba%20Construction,%20I%20want%20to%20book%20the%20${encodeURIComponent(selectedMachine.name)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.387 1.948 13.92 .922 11.297.92 5.858.92 1.438 5.292 1.435 10.722c-.001 1.705.452 3.37 1.31 4.846l-1.001 3.656 3.75-1.002z" />
                    </svg>
                    <span>Inquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Machinery;
