import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Droplet, Building, Map, Flame, Truck, Navigation, Sprout, Target } from 'lucide-react';

const ProjectSection = () => {
  const projectCategories = [
    {
      title: "Farm Pond Work (Shet Tale)",
      icon: <Droplet size={32} />,
      desc: "More than 300+ farm ponds dug and optimized for rain-water harvesting. We ensure clean walls, flat beds, and exact leveling for tarpaulin lining.",
      stat: "300+ Completed"
    },
    {
      title: "Well Digging Services",
      icon: <Layers size={32} />,
      desc: "Deep well excavations reaching 50 to 70 feet in both soft soil and hard rocky ground. We use heavy breakers and compressors for safety and speed.",
      stat: "600+ Wells Dug"
    },
    {
      title: "Government Projects",
      icon: <Building size={32} />,
      desc: "Authorized infrastructure work for state and local bodies including irrigation canals, public drainage clearing, and school layout preparations.",
      stat: "200+ Projects"
    },
    {
      title: "Road Projects",
      icon: <Map size={32} />,
      desc: "Rural sub-base leveling, stone crushing spread, soil compaction, and shoulder alignment for long-lasting farm and village connection roads.",
      stat: "30+ KM Roads"
    },
    {
      title: "Blasting Projects",
      icon: <Flame size={32} />,
      desc: "Controlled stone blasting and hard rock pulverizing for construction sites, deep-well digging, and canal pathways in dry regions.",
      stat: "250+ Quarry Sites"
    },
    {
      title: "Machine Shifting",
      icon: <Truck size={32} />,
      desc: "Transporting heavy tracked excavators and loading machines securely using standard industrial trailers across rural and state boundaries.",
      stat: "400+ Transfers"
    },
    {
      title: "Earth Transportation",
      icon: <Navigation size={32} />,
      desc: "Hauling large capacities of high-grade construction soil, murum, gravel, sand, and rubble using a fleet of efficient heavy-duty Hyva tippers.",
      stat: "10,000+ Tons Shifted"
    },
    {
      title: "Agricultural Projects",
      icon: <Sprout size={32} />,
      desc: "Farming soil turning, landscape modeling for fruit orchards, trench layouts, and land leveling to support automated drip irrigation grids.",
      stat: "300+ Farmers Served"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-construction-gray relative overflow-hidden">
      {/* Decorative Light Ring */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-construction-yellow/3 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
            <Target size={16} />
            <span>Our Proud Legacy</span>
          </h2>
          <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
            PROJECT PORTFOLIO
          </h3>
          <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
          <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Review our diverse portfolio of completed construction, excavation, and agricultural projects that stand as testimonies to our hard work.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectCategories.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-construction-lightGray p-6 sm:p-8 rounded-2xl border border-gray-800/80 hover:border-construction-yellow/30 hover:bg-construction-lightGray/90 shadow-lg flex flex-col justify-between group transition-all duration-300"
            >
              <div>
                {/* Icon Container */}
                <div className="bg-construction-dark border border-gray-800 text-construction-yellow w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:bg-construction-yellow group-hover:text-construction-dark transition-all duration-300">
                  {proj.icon}
                </div>

                <h4 className="text-lg sm:text-xl font-black text-white uppercase mt-6 group-hover:text-construction-yellow transition-colors leading-tight">
                  {proj.title}
                </h4>

                <p className="text-gray-400 text-xs sm:text-sm mt-3 leading-relaxed">
                  {proj.desc}
                </p>
              </div>

              {/* Stats Highlight Bar */}
              <div className="mt-6 pt-4 border-t border-gray-800/80 flex items-center justify-between">
                <span className="text-xs font-black uppercase text-construction-yellow bg-construction-yellow/10 border border-construction-yellow/20 px-2.5 py-1 rounded">
                  {proj.stat}
                </span>
                <span className="text-xs text-gray-500 font-extrabold group-hover:text-gray-300 transition-colors uppercase">
                  Verified Work
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectSection;
