import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ShieldCheck, Heart, Award, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'services' | 'about' | 'blog' | 'faq' | 'contact';
  setActiveTab: (tab: 'home' | 'services' | 'about' | 'blog' | 'faq' | 'contact') => void;
  onOpenBooking: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenBooking }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services & Scans' },
    { id: 'about', label: 'About Center' },
    { id: 'blog', label: 'Health Blog' },
    { id: 'faq', label: 'Patient FAQs' },
    { id: 'contact', label: 'Contact & Branches' },
  ] as const;

  const handleNavClick = (id: typeof navItems[number]['id']) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 right-0 h-1 bg-[#0F6CBD] z-[100] transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Top micro bar for high credibility & quick actions */}
      <div className="bg-slate-900 text-white/90 text-xs py-2 px-4 border-b border-white/5 relative z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-teal-400 font-semibold gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> NABL Accredited Laboratory (ISO 15189)
            </span>
            <span className="hidden md:inline text-white/60">|</span>
            <span className="hidden md:inline text-white/85">
              📞 Emergency Support: <strong>+91 11 4099 8800</strong>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href="https://wa.me/919999088123" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-green-400 flex items-center gap-1 font-semibold transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping inline-block" />
              WhatsApp Booking: +91 9999 088 123
            </a>
          </div>
        </div>
      </div>

      {/* Primary Sticky Navigation */}
      <header 
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100 py-3' 
            : 'bg-white py-4 border-b border-gray-100'
        }`}
        id="main-header"
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          {/* LOGO */}
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2.5 text-left focus:outline-none"
            aria-label="Apex Diagnostics Home"
            id="logo-brand-btn"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0F6CBD] to-teal-500 flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-blue-500/20">
              A
            </div>
            <div>
              <span className="text-lg font-sans font-extrabold tracking-tight text-gray-900 block leading-none">
                APEX
              </span>
              <span className="text-[10px] font-mono tracking-widest text-teal-600 font-bold uppercase block mt-1">
                DIAGNOSTICS
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1.5" aria-label="Main Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === item.id
                    ? 'bg-[#0F6CBD]/10 text-[#0F6CBD]'
                    : 'text-gray-600 hover:text-gray-950 hover:bg-gray-50'
                }`}
                aria-current={activeTab === item.id ? 'page' : undefined}
                id={`nav-item-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Button Controls */}
          <div className="hidden lg:flex items-center space-x-3">
            <a 
              href="tel:+911140998800"
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 flex items-center gap-1.5 transition-all"
              id="header-call-btn"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F6CBD]" />
              <span>Call Helpline</span>
            </a>
            <button
              onClick={onOpenBooking}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0F6CBD] to-blue-600 hover:shadow-lg hover:shadow-blue-500/10 text-xs font-bold text-white transition-all transform hover:translate-y-[-1px] active:translate-y-0"
              id="header-booking-btn"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Toggle button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenBooking}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#0F6CBD] to-blue-600 text-xs font-bold text-white shadow-sm transition-all"
              id="mobile-quick-book-btn"
            >
              Book Test
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-[97px] bg-slate-950/45 backdrop-blur-sm z-30 lg:hidden">
            <div className="bg-white border-b border-gray-100 px-4 py-5 shadow-xl max-h-[85vh] overflow-y-auto">
              <div className="grid grid-cols-1 gap-1.5">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all flex justify-between items-center ${
                      activeTab === item.id
                        ? 'bg-[#0F6CBD] text-white'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                    id={`mobile-nav-item-${item.id}`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-gray-100 grid grid-cols-2 gap-3">
                <a
                  href="tel:+911140998800"
                  className="p-3.5 rounded-xl bg-slate-50 border border-gray-200 text-center text-xs font-bold text-gray-700 hover:bg-gray-100 transition-all flex flex-col items-center justify-center gap-1.5"
                >
                  <Phone className="w-4 h-4 text-[#0F6CBD]" />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/919999088123"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-100 text-center text-xs font-bold text-emerald-800 hover:bg-emerald-100 transition-all flex flex-col items-center justify-center gap-1.5"
                >
                  <span className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-[9px]">W</span>
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
