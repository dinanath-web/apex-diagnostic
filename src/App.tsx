/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Components
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import BlogSection from './components/BlogSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'about' | 'blog' | 'faq' | 'contact'>('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedTest, setPreselectedTest] = useState<string | undefined>(undefined);
  const [preselectedPackage, setPreselectedPackage] = useState<string | undefined>(undefined);

  const handleOpenBooking = (testId?: string, packageId?: string) => {
    setPreselectedTest(testId);
    setPreselectedPackage(packageId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setPreselectedTest(undefined);
    setPreselectedPackage(undefined);
  };

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeSection 
            onOpenBooking={handleOpenBooking} 
            onNavigateToTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} 
          />
        );
      case 'services':
        return <ServicesSection onOpenBooking={handleOpenBooking} />;
      case 'about':
        return <AboutSection />;
      case 'blog':
        return <BlogSection />;
      case 'faq':
        return <FaqSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <HomeSection onOpenBooking={handleOpenBooking} onNavigateToTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFD] selection:bg-[#0F6CBD]/10 selection:text-[#0F6CBD] text-slate-800 antialiased overflow-x-hidden">
      
      {/* Sticky Header */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenBooking={() => handleOpenBooking()} 
      />

      {/* Main Content with Page-by-Page Animations */}
      <main className="flex-grow pt-10" id="main-content-flow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {renderActiveSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Directory Footer */}
      <Footer 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenBooking={() => handleOpenBooking()} 
      />

      {/* Full-Suite Scheduler Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={handleCloseBooking} 
        preselectedTestId={preselectedTest} 
        preselectedPackageId={preselectedPackage} 
      />

    </div>
  );
}

