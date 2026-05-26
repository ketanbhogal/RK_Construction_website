import React from 'react';
import { HardHat, Phone, Code, ArrowRight } from 'lucide-react';

const Footer = ({ onOpenAdmin }) => {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Owner', href: '#about' },
    { name: 'Machinery', href: '#machinery' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const primaryServices = [
    'Well Digging up to 50/70 ft',
    'Farm Pond (Shet Tale)',
    'Government Projects',
    'Controlled Rock Blasting',
    'Hydraulic Breaker breaking',
    'Hyva Earth Transportation'
  ];

  return (
    <footer className="bg-construction-dark text-gray-400 pt-16 pb-8 border-t border-gray-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Foot Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-gray-850">
          
          {/* Box 1: Company Logo / Info */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#home" className="flex items-center space-x-2">
              <div className="bg-construction-yellow p-1.5 rounded-lg text-construction-dark font-black">
                <HardHat size={22} strokeWidth={2.5} />
              </div>
              <div>
                <span className="text-lg font-black tracking-wider text-white block leading-none">
                  RK
                </span>
                <span className="text-[10px] font-extrabold text-construction-yellow tracking-widest block uppercase">
                  CONSTRUCTION
                </span>
              </div>
            </a>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              Professional JCB, Poclain, Blasting, and heavy machinery services with experienced operators and flat quality finishing. Fulfilling agricultural, commercial, and government works across Ahilyanagar and Maharashtra.
            </p>
            <div>
              <button
                onClick={onOpenAdmin}
                className="text-[11px] font-black uppercase text-construction-yellow tracking-widest border border-construction-yellow/30 hover:border-construction-yellow px-4 py-2 rounded transition-all hover:bg-construction-yellow/10"
              >
                Owner Administration LogIn
              </button>
            </div>
          </div>

          {/* Box 2: Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-widest border-l-2 border-construction-yellow pl-3">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs sm:text-sm font-semibold">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="hover:text-construction-yellow transition-colors flex items-center gap-1 group">
                    <ArrowRight size={10} className="text-construction-yellow shrink-0 scale-0 group-hover:scale-100 transition-transform" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Box 3: Services */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white font-extrabold text-sm uppercase tracking-widest border-l-2 border-construction-yellow pl-3">
              Core Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-semibold">
              {primaryServices.map((srv, i) => (
                <li key={i} className="flex items-center gap-2">
                  <div className="w-1 h-1 bg-construction-yellow rounded-full shrink-0" />
                  <span>{srv}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Foot Meta Details: Copyright & Developer Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-500 font-extrabold uppercase tracking-widest">
          
          {/* Copyright */}
          <div className="text-center md:text-left">
            <span>© {new Date().getFullYear()} RK CONSTRUCTION – JAMKHED. All Rights Reserved.</span>
          </div>

          {/* Developer details: Ketan Bhogal */}
          <div className="bg-construction-lightGray/60 border border-gray-800 p-4 rounded-xl flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left max-w-md">
            <div>
              <div className="flex items-center gap-1 justify-center sm:justify-start">
                <Code size={14} className="text-construction-yellow" />
                <span className="text-[10px] text-gray-400">DESIGNED & DEVELOPED BY</span>
              </div>
              <span className="text-white font-black text-sm block mt-0.5">Ketan Bhogal</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href="tel:7558346874"
                className="bg-construction-dark hover:bg-construction-yellow hover:text-construction-dark text-white p-2 rounded-lg border border-gray-800 transition-colors flex items-center justify-center gap-1.5 text-[10px] px-3 py-1.5"
                title="Call Developer"
              >
                <Phone size={12} />
                <span>Call Ketan</span>
              </a>
              <a
                href="https://wa.me/917558346874?text=Hello%20Ketan,%20I%20saw%20your%20design%20credits%20on%20RK%20Construction%20website%20and%20want%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-650 hover:bg-emerald-700 text-white p-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 text-[10px] px-3 py-1.5"
                title="WhatsApp Developer"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.387 1.948 13.92 .922 11.297.92 5.858.92 1.438 5.292 1.435 10.722c-.001 1.705.452 3.37 1.31 4.846l-1.001 3.656 3.75-1.002z" />
                </svg>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
