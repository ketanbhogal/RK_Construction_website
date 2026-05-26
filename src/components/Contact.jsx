import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

const Contact = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('JCB Booking');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone) return;
    
    // Format message for direct WhatsApp sending
    const textMessage = `Hello RK Construction,\nMy Name: ${name}\nPhone: ${phone}\nRequested Work: ${service}\nMessage: ${message}`;
    const whatsappUrl = `https://wa.me/919657750560?text=${encodeURIComponent(textMessage)}`;
    
    // Open in new tab
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
    
    // Reset Form
    setName('');
    setPhone('');
    setMessage('');
    
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  const serviceAreas = [
    "Jamkhed Town",
    "Ahilyanagar",
    "Shrigonda",
    "Karjat",
    "Beed",
    "Pune",
    "Tulajapur",
    "Jalana",
    "Solapur",
    "Kolhapur",
    "Chatrapati Sambhaji Nagar","Nashik","Nanded","Amaravati",
    "All Over Maharashtra"
  ];

  return (
    <section id="contact" className="py-20 bg-construction-gray relative overflow-hidden">
      
      {/* Decorative Lights */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-construction-yellow/3 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-extrabold text-construction-yellow uppercase tracking-widest flex items-center justify-center gap-2">
            <Mail size={16} />
            <span>Get in Touch</span>
          </h2>
          <h3 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2 tracking-tight">
            CONTACT RK CONSTRUCTION
          </h3>
          <div className="w-20 h-1 bg-construction-yellow mx-auto mt-4 rounded-full" />
          <p className="text-sm sm:text-base text-gray-400 mt-4 leading-relaxed max-w-xl mx-auto">
            Ready to start your excavation, well-digging, or blasting project? Contact Rohit Karle directly for immediate bookings and inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8"
          >
            {/* Info Cards */}
            <div className="bg-construction-lightGray p-6 sm:p-8 rounded-2xl border border-gray-800 space-y-6 flex-grow">
              <h4 className="text-lg sm:text-xl font-black text-white uppercase tracking-wider mb-2">
                Business Details
              </h4>

              {/* Owner */}
              <div className="flex gap-4 items-start">
                <div className="bg-construction-dark p-3 rounded-xl border border-gray-800 text-construction-yellow shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-widest block">Owner & Director</span>
                  <span className="font-extrabold text-white text-base sm:text-lg block mt-0.5">Rohit Karle</span>
                </div>
              </div>

              {/* Phones */}
              <div className="flex gap-4 items-start">
                <div className="bg-construction-dark p-3 rounded-xl border border-gray-800 text-construction-yellow shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-widest block">Call / WhatsApp</span>
                  <a href="tel:9657750560" className="font-extrabold text-white text-base sm:text-lg block mt-0.5 hover:text-construction-yellow transition-colors">
                    9657750560
                  </a>
                </div>
              </div>

              {/* Office Address */}
              <div className="flex gap-4 items-start">
                <div className="bg-construction-dark p-3 rounded-xl border border-gray-800 text-construction-yellow shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-widest block">Office Address</span>
                  <span className="font-semibold text-gray-300 text-xs sm:text-sm block mt-0.5 leading-relaxed">
                    Infront of Krushi Utpann Bajar Samiti,<br />
                    Jamkhed Tal. Jamkhed,<br />
                    Dist. Ahilyanagar, Maharashtra
                  </span>
                </div>
              </div>

              {/* Availability */}
              <div className="flex gap-4 items-start">
                <div className="bg-construction-dark p-3 rounded-xl border border-gray-800 text-construction-yellow shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 font-extrabold uppercase tracking-widest block">Working Hours</span>
                  <span className="font-extrabold text-construction-yellow text-xs sm:text-sm block mt-0.5">
                    Monday–Sunday (24×7 Available)
                  </span>
                </div>
              </div>
            </div>

            {/* Service Areas Badge Box */}
            <div className="bg-construction-lightGray p-6 sm:p-8 rounded-2xl border border-gray-800">
              <h4 className="text-sm font-black text-white uppercase tracking-wider mb-4">
                Service Locations Covered
              </h4>
              <div className="flex flex-wrap gap-2">
                {serviceAreas.map((area, i) => (
                  <span
                    key={i}
                    className="bg-construction-dark text-gray-300 border border-gray-800 font-bold text-[10px] sm:text-xs px-3 py-1.5 rounded-full"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Center/Right Form & Google Maps */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between space-y-6"
          >
            {/* Contact Inquiry Form */}
            <div className="bg-construction-lightGray p-6 sm:p-8 rounded-2xl border border-gray-800">
              <h4 className="text-lg sm:text-xl font-black text-white uppercase tracking-wider mb-4">
                Quick Booking Inquiry
              </h4>

              {submitted && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-center gap-2 text-sm font-bold mb-6">
                  <CheckCircle2 size={18} />
                  <span>Redirecting to WhatsApp to send booking details...</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-black mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ketan Bhogal"
                      className="w-full bg-construction-dark border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-black mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9657750560"
                      className="w-full bg-construction-dark border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-black mb-1">
                    Select Equipment/Service Required
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-construction-dark border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all"
                  >
                    <option value="JCB Backhoe Booking">JCB Backhoe Digging</option>
                    <option value="Poclain 210 Excavation">Poclain 210 Heavy Excavation</option>
                    <option value="Poclain 350 Excavation">Poclain 350 Extra Heavy excavation</option>
                    <option value="Farm Pond Shet Tale Digging">Farm Pond (Shet Tale) excavation</option>
                    <option value="Deep Well Digging 50/70 ft">Deep Well Digging (with RAM setup)</option>
                    <option value="Hard Rock Blasting Work">Controlled Rock Blasting</option>
                    <option value="Hydraulic Breaker demolition">Hydraulic Breaker Concrete/Rock demolishing</option>
                    <option value="Hyva Tipper Earth Hauling">Hyva Tipper Earth transport</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 font-black mb-1">
                    Work description/location details
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. Need to excavate a 40x40 feet farm pond (shet tale) in Jamkhed."
                    className="w-full bg-construction-dark border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-construction-yellow hover:bg-construction-yellowHover text-construction-dark font-black py-3 rounded-lg shadow-lg tracking-wider uppercase text-xs sm:text-sm transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  <span>Send WhatsApp Inquiry</span>
                </button>
              </form>
            </div>

            {/* Responsive Google Map Iframe */}
            <div className="bg-construction-lightGray p-2 rounded-2xl border border-gray-800 overflow-hidden shadow-lg h-60 sm:h-72">
              <iframe
                title="RK Construction Jamkhed Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3765.2678848604313!2d75.3117498!3d18.7237937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc4dfefd758bc67%3A0xe54e60b2401f1eb5!2sJamkhed%2C%20Maharashtra%20413201!5e0!3m2!1sen!2sin!4v1716300000000!5m2!1sen!2sin"
                className="w-full h-full rounded-xl border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
