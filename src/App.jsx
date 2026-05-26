import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutOwner from './components/AboutOwner';
import Machinery from './components/Machinery';
import Services from './components/Services';
import ProjectSection from './components/ProjectSection';
import Gallery from './components/Gallery';
import BeforeAfter from './components/BeforeAfter';
import QualitySection from './components/QualitySection';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import MediaUploadPanel from './components/MediaUploadPanel';

const App = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [galleryUpdateTrigger, setGalleryUpdateTrigger] = useState(0);

  const handleGalleryUpdate = () => {
    // Toggle the counter state to trigger useEffect refresh inside Gallery
    setGalleryUpdateTrigger((prev) => prev + 1);
  };

  return (
    <div className="bg-construction-dark min-h-screen font-sans antialiased text-white selection:bg-construction-yellow selection:text-construction-dark overflow-x-hidden">
      {/* Navbar */}
      <Navbar onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Hero Section */}
      <Hero />

      {/* About Owner Section */}
      <AboutOwner />

      {/* Machinery Catalog Section */}
      <Machinery />

      {/* Services Grid Section */}
      <Services />

      {/* Before / After Drag Comparison Section */}
      <BeforeAfter />

      {/* Completed Project Categories Section */}
      <ProjectSection />

      {/* Work Quality & 5-Step Process Section */}
      <QualitySection />

      {/* Dynamically Populated Media Gallery Section */}
      <Gallery updateTrigger={galleryUpdateTrigger} />

      {/* Client Reviews Section */}
      <Reviews />

      {/* Contact & Map Section */}
      <Contact />

      {/* Footer & Dev Credits */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* Floating Sticky Actions (Call, WhatsApp, ScrollTop) */}
      <FloatingButtons />

      {/* Secure Owner Media Panel Modal Popup */}
      <MediaUploadPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onGalleryUpdate={handleGalleryUpdate}
      />
    </div>
  );
};

export default App;
