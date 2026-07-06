import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, Check, ShieldAlert } from 'lucide-react';
import { BRANCHES } from '../data';

export default function ContactSection() {
  // Form States
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [branch, setBranch] = useState(BRANCHES[0].id);
  const [message, setMessage] = useState('');
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentErrors: Record<string, string> = {};

    if (!name.trim()) currentErrors.name = 'Patient name is required.';
    if (!phone || !/^\+?[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ''))) {
      currentErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      currentErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) currentErrors.message = 'Please type your inquiry message.';

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
    } else {
      setErrors({});
      setShowToast(true);
      // Reset Form
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      
      // Auto-dismiss toast
      setTimeout(() => {
        setShowToast(false);
      }, 5000);
    }
  };

  return (
    <div id="contact-section" className="max-w-7xl mx-auto px-4 pb-12 space-y-20">
      
      {/* Toast Alert Success Feedback */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 p-4 rounded-xl bg-slate-900 text-white shadow-2xl border border-slate-800 flex items-center space-x-3 max-w-sm"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <div>
              <h5 className="text-xs font-extrabold text-white">Inquiry Sent Successfully</h5>
              <p className="text-[10px] text-gray-400 mt-0.5 leading-snug">Our clinical coordination desk will call you back within 15 minutes.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Geographic Footprint</span>
        <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-gray-950">
          Our Accredited Branches & Help Desks
        </h1>
        <p className="text-sm text-gray-600 font-medium">
          Whether you prefer immediate walk-in services or free doorstep phlebotomy collection, our interconnected clinics across the region are ready to serve.
        </p>
      </div>

      {/* Branches Cards Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {BRANCHES.map((br) => (
          <div 
            key={br.id}
            className="bg-white border border-gray-150 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-gray-250 transition-all duration-300 flex flex-col justify-between"
            id={`branch-card-${br.id}`}
          >
            <div className="space-y-4">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0F6CBD] flex items-center justify-center shadow-inner">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-gray-950 leading-tight">
                  {br.name}
                </h3>
              </div>

              <div className="space-y-3 pt-2 text-xs text-gray-600 font-medium leading-relaxed">
                <p>📍 {br.address}</p>
                <p>📞 Phone: <strong className="text-gray-900">{br.phone}</strong></p>
                <p>✉️ Email: <strong className="text-gray-900">{br.email}</strong></p>
                
                <div className="bg-slate-50 rounded-xl p-3 border border-gray-100 space-y-1 mt-1 text-[11px] text-gray-500">
                  <span className="font-extrabold text-[#0F6CBD] uppercase block mb-1">⏱️ Clinic Working Hours:</span>
                  <p>• Mon-Fri: {br.workingHours.weekdays}</p>
                  <p>• Saturday: {br.workingHours.saturday}</p>
                  <p>• Sunday: {br.workingHours.sunday}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between text-[10px] text-gray-400 font-bold">
              <span>Superintendent: {br.manager.split('(')[0]}</span>
              <a 
                href={br.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#0F6CBD] hover:underline uppercase tracking-wider"
              >
                Directions ↗
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Form & Map Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Contact Form */}
        <div className="lg:col-span-5 bg-slate-50 border border-gray-150/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-1.5 mb-6">
            <h3 className="text-lg font-extrabold text-gray-900 tracking-tight">Rapid Callback Desk</h3>
            <p className="text-xs text-gray-500 leading-normal font-medium">Leave your contact coordinate and details, our team will phone back instantly.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" id="contact-form-node">
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">Patient Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setErrors({}); }}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800 font-semibold"
              />
              {errors.name && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Mobile Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); setErrors({}); }}
                  placeholder="99999 88888"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800 font-semibold"
                />
                {errors.phone && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.phone}</p>}
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors({}); }}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800 font-semibold"
                />
                {errors.email && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">Preferred Branch</label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800 font-bold"
              >
                {BRANCHES.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">Inquiry Details</label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => { setMessage(e.target.value); setErrors({}); }}
                placeholder="Briefly state requested diagnostic tests or queries..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800 font-semibold leading-relaxed"
              />
              {errors.message && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0F6CBD] to-blue-600 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-md hover:shadow-lg"
              id="submit-contact-form-btn"
            >
              <Send className="w-4 h-4" />
              <span>Submit Callback Request</span>
            </button>
          </form>
        </div>

        {/* Dynamic Vector Map Mockup */}
        <div className="lg:col-span-7 bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider text-[#0F6CBD]">📍 Interactive Regional Cover</h3>
            <h2 className="text-lg font-extrabold text-gray-950 mt-1 leading-tight">Accredited Laboratory Coordinate Map</h2>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed font-medium">All processing branches are fully networked with online real-time LIMS data synchronizations.</p>
          </div>

          {/* SVG map visual */}
          <div className="relative bg-slate-900 rounded-2xl p-4 flex items-center justify-center border border-slate-800 h-64 sm:h-72">
            <svg viewBox="0 0 400 240" className="w-full h-full text-slate-800" aria-label="Coverage Map Visual">
              {/* Background grid */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.04" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Highway routes (Styled paths) */}
              <path d="M 20,40 L 380,200" stroke="#128C7E" strokeWidth="1.5" strokeDasharray="3" strokeOpacity="0.25" />
              <path d="M 380,40 L 20,200" stroke="#0F6CBD" strokeWidth="1.5" strokeDasharray="3" strokeOpacity="0.25" />
              
              {/* Central Ring Road */}
              <circle cx="200" cy="120" r="70" fill="none" stroke="#1e293b" strokeWidth="2" strokeOpacity="0.8" />
              <circle cx="200" cy="120" r="70" fill="none" stroke="#0F6CBD" strokeWidth="1.5" strokeDasharray="5" strokeOpacity="0.4" />

              {/* Branch Markers */}
              {/* 1. Headquarter near AIIMS (Central-South) */}
              <circle cx="200" cy="140" r="5" className="fill-blue-500 animate-pulse" />
              <circle cx="200" cy="140" r="2" className="fill-white" />
              <text x="210" y="144" className="fill-blue-400 font-sans font-extrabold text-[9px]">Apex HQ (AIIMS)</text>

              {/* 2. West Clinic (Rajouri Garden) */}
              <circle cx="110" cy="90" r="5" className="fill-teal-500 animate-pulse" />
              <circle cx="110" cy="90" r="2" className="fill-white" />
              <text x="120" y="94" className="fill-teal-400 font-sans font-extrabold text-[9px]">West Branch</text>

              {/* 3. North Branch (Model Town) */}
              <circle cx="270" cy="70" r="5" className="fill-emerald-500 animate-pulse" />
              <circle cx="270" cy="70" r="2" className="fill-white" />
              <text x="280" y="74" className="fill-emerald-400 font-sans font-extrabold text-[9px]">North Branch</text>

              {/* Coverage radius visual */}
              <circle cx="200" cy="120" r="110" fill="none" stroke="#0F6CBD" strokeWidth="1" strokeOpacity="0.1" />
            </svg>
            
            {/* Map Overlay Badge */}
            <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md border border-slate-800 px-2.5 py-1.5 rounded-lg text-[9px] text-teal-400 font-bold">
              ⚡ LIVE COVERAGE VALID: NEW DELHI NCR
            </div>
          </div>

          <div className="text-[10px] text-gray-400 font-bold leading-normal pt-4 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-ping" />
            <span>Phlebotomy teams on dispatch across all marked nodes. Average doorstep arrival in 45 minutes of booking approval.</span>
          </div>
        </div>

      </div>

    </div>
  );
}
