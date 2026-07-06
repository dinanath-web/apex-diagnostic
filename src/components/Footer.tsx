import React from 'react';
import { ArrowUp, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Heart, Shield } from 'lucide-react';

interface FooterProps {
  activeTab: 'home' | 'services' | 'about' | 'blog' | 'faq' | 'contact';
  setActiveTab: (tab: 'home' | 'services' | 'about' | 'blog' | 'faq' | 'contact') => void;
  onOpenBooking: () => void;
}

export default function Footer({ activeTab, setActiveTab, onOpenBooking }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: 'Home Page' },
    { id: 'services', label: 'Speciality Services' },
    { id: 'about', label: 'About Our Center' },
    { id: 'blog', label: 'Health Hub Blog' },
    { id: 'faq', label: 'Patient FAQs' },
    { id: 'contact', label: 'Clinic Branches' },
  ] as const;

  const handleNavClick = (id: typeof navItems[number]['id']) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-900 relative" id="main-footer">
      
      {/* Decorative Blur */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
        
        {/* Brand & Mission Statement */}
        <div className="space-y-4">
          <button 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2.5 text-left focus:outline-none"
            aria-label="Apex Diagnostics Footer Home"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#0F6CBD] to-teal-400 flex items-center justify-center text-white font-extrabold text-lg">
              A
            </div>
            <div>
              <span className="text-base font-sans font-extrabold tracking-tight text-white block leading-none">
                APEX
              </span>
              <span className="text-[9px] font-mono tracking-widest text-teal-400 font-bold uppercase block mt-1">
                DIAGNOSTICS
              </span>
            </div>
          </button>
          
          <p className="text-xs text-gray-400 leading-relaxed font-semibold">
            Pioneering digital laboratory sciences across India. Fully accredited by NABL under ISO 15189 regulations for hematology, biochemistry, and advanced radiodiagnostic scanning.
          </p>

          <div className="flex space-x-2">
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-gray-400 hover:text-[#0F6CBD] hover:border-[#0F6CBD]/40 transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-gray-400 hover:text-[#0F6CBD] hover:border-[#0F6CBD]/40 transition-all">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-gray-400 hover:text-[#0F6CBD] hover:border-[#0F6CBD]/40 transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Directory Links */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-teal-400">Quick Directory</h4>
          <ul className="space-y-2">
            {navItems.map(item => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                    activeTab === item.id ? 'text-[#0F6CBD]' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="text-[8px] opacity-40">•</span>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Clinical Services */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-teal-400">Featured Diagnostics</h4>
          <ul className="space-y-2 text-xs text-gray-400 font-semibold">
            <li>• Complete Blood Count (CBC)</li>
            <li>• HbA1c & Fasting Sugars</li>
            <li>• Thyroid Profile Ultra-sensitive</li>
            <li>• High-Resolution 3T MRI Scans</li>
            <li>• 128-Slice Low-Dose CT Scans</li>
            <li>• Free Home Sample Collections</li>
          </ul>
        </div>

        {/* Contact Coordinates */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-teal-400">HQ Support Desks</h4>
          <div className="space-y-3.5 text-xs text-gray-400 font-medium">
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-[#0F6CBD] mt-0.5 shrink-0" />
              <span>E-45, Medical Enclave, Safdarjung, New Delhi, India</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-[#0F6CBD] shrink-0" />
              <a href="tel:+911140998800" className="hover:text-white font-bold text-gray-300">
                +91 11 4099 8800
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-[#0F6CBD] shrink-0" />
              <a href="mailto:info@apexdiagnostics.com" className="hover:text-white font-bold text-gray-300">
                info@apexdiagnostics.com
              </a>
            </div>
          </div>
          
          <button
            onClick={onOpenBooking}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0F6CBD] to-blue-600 text-white text-xs font-bold shadow hover:shadow-lg transition-all"
            id="footer-action-book-btn"
          >
            Quick Appointment Booking
          </button>
        </div>

      </div>

      {/* Copyright, back-to-top and metadata */}
      <div className="max-w-7xl mx-auto px-4 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-[11px] text-gray-500 font-semibold">
        <div className="space-y-1">
          <p>© 2026 Apex Diagnostic Center. All Rights Reserved. Fully NABL ISO 15189 Accredited.</p>
          <p className="text-gray-600">Disclaimer: All medical reports represent clinical parameters and should always be reviewed by a registered practitioner.</p>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-gray-400 hover:text-white transition-all flex items-center space-x-1"
            aria-label="Back to top"
            id="back-to-top-btn"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Top</span>
          </button>
        </div>
      </div>

    </footer>
  );
}
