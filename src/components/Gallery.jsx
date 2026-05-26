import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Video, MapPin, Calendar, Maximize2, Play, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '../supabaseClient';

const Gallery = ({ updateTrigger }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [mediaList, setMediaList] = useState([]);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Default seeded high-quality media
  const seedMedia = [
    {
      id: 'seed-1',
      title: "Deep Hard Rock Well Excavation",
      type: "image",
      url: "https://desimachines.com/wp-content/uploads/2024/12/desi-machines-jcb-excavator-nxt-205-featured1.jpg ",
      category: "Well Digging",
      location: "Jamkhed City",
      date: "2026-04-12"
    },
    {
      id: 'seed-2',
      title: "Poclain 210 Excavator working on Site",
      type: "image",
      url: "https://thf.bing.com/th/id/OIP.PtQH2vurePrrtmbYkutFkAHaHa?r=0&o=7&cb=thfc1falconrm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      category: "Poclain",
      location: "Bajar Samiti Road",
      date: "2026-04-20"
    },
    {
      id: 'seed-3',
      title: "Shet Tale / Farm Pond Flat Leveling",
      type: "image",
      url: "https://i.ytimg.com/vi/_8gfdP8ZzjM/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGUgVChNMA8=&rs=AOn4CLDJw4mby5yd63ZdpBndO9BrdrjOnA",
      category: "Farm Pond",
      location: "Kharda Village",
      date: "2026-05-01"
    },
    {
      id: 'seed-4',
      title: "Government Drainage and Canal Construction",
      type: "image",
      url: "https://images.bhaskarassets.com/thumb/730x0/web2images/521/2023/10/23/app_169797987365351de189303_img-20231022-wa0042.jpg",
      category: "Government Work",
      location: "Jamkhed Bypass",
      date: "2026-05-05"
    },
    {
      id: 'seed-5',
      title: "Controlled Rock Blasting Preparation",
      type: "image",
      url: "https://www.tri-statedrillingandblasting.com/uploads/tssubpic2-04.jpg",
      category: "Blasting",
      location: "Rajuri Hills",
      date: "2026-05-10"
    },
    {
      id: 'seed-6',
      title: "Hyva Dumper Truck Sand Transport",
      type: "image",
      url: "https://www.pngplay.com/wp-content/uploads/13/Tata-Motors-No-Background.png",
      category: "Transport",
      location: "Ahilyanagar Road",
      date: "2026-05-14"
    },
    {
      id: 'seed-7',
      title: "JCB Multi-purpose Loading Dumper",
      type: "image",
      url: "https://5.imimg.com/data5/SELLER/Default/2025/7/526240314/LT/GF/HF/88067394/jcb-loading-dumper-rental-service-1000x1000.jpg",
      category: "JCB",
      location: "Sina River Canal",
      date: "2026-05-18"
    },
    {
      id: 'seed-8',
      title: "Premium Shet Tale Final finishing",
      type: "image",
      url: "https://i.ytimg.com/vi/7U_jM5iPc84/maxresdefault.jpg",
      category: "Farm Pond",
      location: "Arangaon Shivar",
      date: "2026-05-20"
    }
  ];

  const filters = [
    'All',
    'JCB',
    'Poclain',
    'Farm Pond',
    'Blasting',
    'Government Work',
    'Transport',
    'Well Digging'
  ];

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        const { data, error } = await supabase
          .from('media')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error) {
          console.error('Error fetching from Supabase:', error);
          // fallback to local storage if DB fails or doesn't exist
          fallbackLoad();
        } else if (data) {
          setMediaList([...data, ...seedMedia]);
        }
      } catch (err) {
        fallbackLoad();
      }
    };

    const fallbackLoad = () => {
      const savedMedia = localStorage.getItem('kaloba_media');
      if (savedMedia) {
        try {
          const parsed = JSON.parse(savedMedia);
          setMediaList([...parsed, ...seedMedia]);
        } catch (e) {
          setMediaList(seedMedia);
        }
      } else {
        setMediaList(seedMedia);
      }
    };

    fetchMedia();
  }, [updateTrigger]); // Re-run when owner dashboard updates uploads

  const filteredMedia = activeFilter === 'All'
    ? mediaList
    : mediaList.filter(item => item.category.toLowerCase().trim() === activeFilter.toLowerCase().trim());

  const openLightbox = (item, index) => {
    setLightboxItem(item);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxItem(null);
    setLightboxIndex(null);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    const nextIdx = (lightboxIndex + 1) % filteredMedia.length;
    setLightboxItem(filteredMedia[nextIdx]);
    setLightboxIndex(nextIdx);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    const prevIdx = (lightboxIndex - 1 + filteredMedia.length) % filteredMedia.length;
    setLightboxItem(filteredMedia[prevIdx]);
    setLightboxIndex(prevIdx);
  };

  return (
    <section id="gallery" className="py-20 bg-construction-dark relative overflow-hidden">
      
      {/* Visual Accents */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,#FFC10705,transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
            <ImageIcon size={16} />
            <span>Real Working Footage</span>
          </h2>
          <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
            WORK GALLERY & VIDEOS
          </h3>
          <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
          <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Take a look at our heavy equipment operating in real time. Filter through images and work videos representing our quality.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-4xl mx-auto">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 sm:px-5 py-2.5 rounded-md text-xs font-black uppercase tracking-wider transition-all duration-200 border ${
                activeFilter === filter
                  ? 'bg-construction-yellow text-construction-dark border-construction-yellow'
                  : 'bg-construction-lightGray hover:bg-gray-800 text-gray-400 border-gray-800'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredMedia.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => openLightbox(item, index)}
                className="bg-construction-lightGray rounded-xl overflow-hidden border border-gray-800 hover:border-construction-yellow/30 shadow-lg cursor-pointer group relative flex flex-col justify-between"
              >
                {/* Media Preview Box */}
                <div className="relative aspect-video overflow-hidden bg-construction-dark">
                  {item.type === 'video' ? (
                    <video
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      muted
                      loop
                      autoPlay
                      loading="lazy"
                    />
                  ) : (
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  )}
                  
                  {/* Media Type Icon overlays */}
                  <div className="absolute top-3 right-3 bg-construction-dark/80 backdrop-blur-sm p-1.5 rounded-lg border border-white/10 z-10 text-construction-yellow text-xs flex items-center gap-1.5 font-bold uppercase tracking-wider">
                    {item.type === 'video' ? (
                      <>
                        <Video size={14} />
                        <span>Video</span>
                      </>
                    ) : (
                      <>
                        <ImageIcon size={14} />
                        <span>Photo</span>
                      </>
                    )}
                  </div>

                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="bg-construction-yellow text-construction-dark p-3.5 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-transform">
                        <Play size={20} fill="currentColor" />
                      </div>
                    </div>
                  )}

                  {/* Glass Hover Detail Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-construction-dark/95 via-construction-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="text-white w-full flex items-center justify-between">
                      <span className="text-xs font-bold text-construction-yellow uppercase tracking-widest">
                        Preview Work
                      </span>
                      <Maximize2 size={16} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Footer Text Details */}
                <div className="p-4 bg-construction-lightGray">
                  <h4 className="text-sm sm:text-base font-black text-white uppercase truncate tracking-wide">
                    {item.title}
                  </h4>
                  
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-800/80 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <MapPin size={12} className="text-construction-yellow shrink-0" />
                      <span className="truncate max-w-[120px]">{item.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={12} className="text-construction-yellow shrink-0" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredMedia.length === 0 && (
          <div className="text-center py-16 bg-construction-lightGray/40 rounded-2xl border border-dashed border-gray-800">
            <ImageIcon className="mx-auto text-gray-600 mb-4" size={48} />
            <p className="text-gray-400 font-semibold">No media items found in this category.</p>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-construction-dark/95 backdrop-blur-md"
            onClick={closeLightbox}
          >
            {/* Prev Button */}
            {filteredMedia.length > 1 && (
              <button
                onClick={handlePrev}
                className="fixed left-4 top-1/2 -translate-y-1/2 bg-construction-lightGray/80 hover:bg-construction-yellow hover:text-construction-dark text-white p-3 rounded-full transition-colors z-[110]"
              >
                <ChevronLeft size={28} />
              </button>
            )}

            {/* Next Button */}
            {filteredMedia.length > 1 && (
              <button
                onClick={handleNext}
                className="fixed right-4 top-1/2 -translate-y-1/2 bg-construction-lightGray/80 hover:bg-construction-yellow hover:text-construction-dark text-white p-3 rounded-full transition-colors z-[110]"
              >
                <ChevronRight size={28} />
              </button>
            )}

            {/* Center Content Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-construction-lightGray rounded-2xl border border-gray-800 shadow-2xl flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="fixed top-4 right-4 md:absolute md:top-4 md:right-4 bg-construction-dark hover:bg-construction-yellow hover:text-construction-dark text-white p-2.5 rounded-full transition-colors z-[120]"
              >
                <X size={20} />
              </button>

              {/* Media viewer */}
              <div className="w-full aspect-video bg-black flex items-center justify-center">
                {lightboxItem.type === 'video' ? (
                  <video
                    src={lightboxItem.url}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <img
                    src={lightboxItem.url}
                    alt={lightboxItem.title}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>

              {/* Media Info Footer */}
              <div className="p-6 bg-construction-lightGray border-t border-gray-800">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="bg-construction-yellow text-construction-dark text-xs font-black uppercase px-2.5 py-1 rounded tracking-wider">
                      {lightboxItem.category}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight mt-2">
                      {lightboxItem.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-gray-300 font-semibold border-l border-gray-800 pl-6">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={16} className="text-construction-yellow" />
                      <span>{lightboxItem.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar size={16} className="text-construction-yellow" />
                      <span>{lightboxItem.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
