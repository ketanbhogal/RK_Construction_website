import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, HardHat, UserCheck, Calendar, Zap, HeartHandshake, Compass, PhoneCall, Eye, FileText, Play, CheckCircle } from 'lucide-react';

const QualitySection = () => {
  const qualityItems = [
    {
      icon: <ShieldCheck className="text-construction-yellow" size={32} />,
      title: "Safety First Policy",
      desc: "Comprehensive safety audits at excavation sites. Safe distance blasting and reinforced operations."
    },
    {
      icon: <UserCheck className="text-construction-yellow" size={32} />,
      title: "Experienced Operators",
      desc: "Licensed heavy machinery drivers with over 10+ years of precise earthmoving and canal excavation experience."
    },
    {
      icon: <Calendar className="text-construction-yellow" size={32} />,
      title: "Timely Completion",
      desc: "We strictly adhere to deadlines. Our large machinery fleet ensures zero delays, even in hard rock terrains."
    },
    {
      icon: <Zap className="text-construction-yellow" size={32} />,
      title: "Reliable Machinery",
      desc: "Self-owned, fully serviced JCB & Poclain excavators, Hyva dumpers, and specialized blasting rigs."
    },
    {
      icon: <HeartHandshake className="text-construction-yellow" size={32} />,
      title: "High Customer Satisfaction",
      desc: "Serving thousands of farmers, developers, and local panchayats. Built on honesty and repeat referrals."
    },
    {
      icon: <Compass className="text-construction-yellow" size={32} />,
      title: "Accurate Work",
      desc: "Precision depth well-digging and perfectly flat farm pond leveling using standard alignments."
    }
  ];

  const processSteps = [
    {
      num: "01",
      icon: <PhoneCall size={24} />,
      title: "Contact Us",
      desc: "Call Rohit Karle or send a WhatsApp message to share your project scope, depth and location details."
    },
    {
      num: "02",
      icon: <Eye size={24} />,
      title: "Site Visit",
      desc: "Our expert team visits your farm or site to inspect soil type, water veins, rocks, and machine accessibility."
    },
    {
      num: "03",
      icon: <FileText size={24} />,
      title: "Quotation",
      desc: "Receive a transparent, best-in-market quote matching your exact machine requirements and time frames."
    },
    {
      num: "04",
      icon: <Play size={24} />,
      title: "Start Work",
      desc: "We deploy our heavy JCB or Poclain machinery with professional operators to initiate excavation on time."
    },
    {
      num: "05",
      icon: <CheckCircle size={24} />,
      title: "Work Completion",
      desc: "Final clean leveling and depth measurement checks are done, delivering 100% quality finished work."
    }
  ];

  return (
    <section className="py-20 bg-construction-gray relative overflow-hidden">
      
      {/* Decorative lines */}
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-construction-yellow/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* QUALITY & FINISHING SHOWCASE */}
        <div className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
              <HardHat size={16} />
              <span>Unmatched Work Standards</span>
            </h2>
            <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
              OUR QUALITY & FINISHING
            </h3>
            <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
            <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
              We stand apart through our commitment to quality finishing, heavy machinery standards, and safe operational guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {qualityItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-construction-lightGray p-8 rounded-2xl border border-gray-800/80 hover:border-construction-yellow/30 hover:bg-construction-lightGray/90 shadow-lg group transition-all duration-300"
              >
                <div className="bg-construction-dark border border-gray-800 w-16 h-16 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-construction-yellow group-hover:text-construction-dark transition-all duration-300">
                  {item.icon}
                </div>
                
                <h4 className="text-lg sm:text-xl font-black text-white uppercase mt-6 group-hover:text-construction-yellow transition-colors leading-tight">
                  {item.title}
                </h4>

                <p className="text-gray-400 text-xs sm:text-sm mt-3 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* WORK PROCESS TIMELINE */}
        <div className="border-t border-gray-800/80 pt-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
              <span>Step-by-Step Delivery</span>
            </h2>
            <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
              OUR WORK PROCESS
            </h3>
            <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
          </div>

          {/* Horizontal Process Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center relative flex flex-col items-center group"
              >
                {/* Step circle container */}
                <div className="bg-construction-lightGray border-2 border-gray-800 group-hover:border-construction-yellow text-construction-yellow w-16 h-16 rounded-full flex items-center justify-center relative shadow-lg group-hover:scale-110 transition-all duration-300">
                  {step.icon}
                  <span className="absolute -top-1 -right-1 bg-construction-yellow text-construction-dark text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-construction-lightGray">
                    {step.num}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-black text-white uppercase tracking-wide mt-6 group-hover:text-construction-yellow transition-colors leading-tight">
                  {step.title}
                </h4>

                <p className="text-gray-400 text-xs sm:text-sm mt-3 leading-relaxed">
                  {step.desc}
                </p>

                {/* Line separators for tablet/desktop */}
                {i < 4 && (
                  <div className="hidden md:block absolute top-8 left-[60%] right-[-40%] h-[2px] bg-gray-800 group-hover:bg-construction-yellow/30 z-0 transition-colors" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default QualitySection;
