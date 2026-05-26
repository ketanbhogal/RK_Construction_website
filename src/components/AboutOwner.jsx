import React from 'react';
import { motion } from 'framer-motion';
import { User, Award, Eye, Target, MapPin, CheckCircle2 } from 'lucide-react';

const AboutOwner = () => {
  const profileImage = "https://thf.bing.com/th/id/OIP.dBYfKtBZ_SDHVLQuseaGsQHaFF?r=0&o=7&cb=thfc1falconrm=3&rs=1&pid=ImgDetMain&o=7&rm=3";

  const cards = [
    {
      icon: <Award className="text-construction-yellow" size={28} />,
      title: "15+ Years Experience",
      desc: "Delivering reliable heavy excavation, pond digging, and public infrastructure works since 2011."
    },
    {
      icon: <Target className="text-construction-yellow" size={28} />,
      title: "Our Mission",
      desc: "To provide top-tier earthmoving, blasting, and excavation services utilizing premium machinery and unmatched field expertise."
    },
    {
      icon: <Eye className="text-construction-yellow" size={28} />,
      title: "Our Vision",
      desc: "To be the leading and most trusted construction equipment and contracting service in Ahilyanagar and Maharashtra."
    },
    {
      icon: <MapPin className="text-construction-yellow" size={28} />,
      title: "Service Locations",
      desc: "Jamkhed, Ahilyanagar, Beed, Karjat, And All Over Maharashtra and Districts."
    }
  ];

  const coreValues = [
    "100% Quality & Flat Finishing",
    "Highly Experienced Operators",
    "Zero-Compromise On-Site Safety",
    "On-Time Project Completion",
    "Transparent & Fair Quotation",
    "24/7 Service Support Available"
  ];

  return (
    <section id="about" className="py-20 bg-construction-dark relative overflow-hidden">
      {/* Decorative gears/shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-construction-yellow/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-construction-yellow/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
            <User size={16} />
            <span>The Driving Force</span>
          </h2>
          <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
            ABOUT THE OWNER
          </h3>
          <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Owner Profile Frame */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative">
              {/* Decorative border box */}
              <div className="absolute -top-4 -left-4 w-full h-full border-4 border-construction-yellow rounded-2xl z-0" />
              
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-construction-lightGray">
                <img
                  src={profileImage}
                  alt="Rohit Karle - RK Construction"
                  className="w-full max-w-sm sm:max-w-md object-cover aspect-[4/5] hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-construction-dark via-construction-dark/85 to-transparent p-6 text-center">
                  <h4 className="text-2xl font-black text-white tracking-wide">
                    Rohit Karle
                  </h4>
                  <p className="text-construction-yellow font-extrabold text-sm uppercase tracking-widest mt-1">
                    Founder & Managing Director
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Description and Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
              Building Trust with Quality & Dedication
            </h4>
            
            <p className="text-gray-300 leading-relaxed text-base">
              RK Construction provides professional excavation and earth-moving services with experienced operators and reliable machinery. We focus on quality work, timely completion, and complete customer satisfaction. Under Rohit Karle's visionary leadership, we have grown from a single JCB operator into Jamkhed's premium machinery leasing and excavation contracting service.
            </p>

            {/* Core Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4">
              {coreValues.map((value, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-200">
                  <CheckCircle2 className="text-construction-yellow shrink-0" size={18} />
                  <span className="font-semibold text-sm sm:text-base">{value}</span>
                </div>
              ))}
            </div>

            {/* Vision, Mission, Experience Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {cards.map((card, i) => (
                <div
                  key={i}
                  className="bg-construction-lightGray/60 border border-gray-800 p-5 rounded-xl hover:border-construction-yellow/30 hover:bg-construction-lightGray/85 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-2">
                    {card.icon}
                    <h5 className="font-extrabold text-white text-base tracking-wide uppercase">
                      {card.title}
                    </h5>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default AboutOwner;
