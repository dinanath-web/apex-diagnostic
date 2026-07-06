import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, AlertCircle, BookOpen, Clock, Calendar, CheckSquare, Sparkles, ChevronRight, Microscope 
} from 'lucide-react';
import { SERVICES } from '../data';

interface ServicesSectionProps {
  onOpenBooking: (testId?: string, packageId?: string) => void;
}

export default function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);

  const selectedService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];

  return (
    <div id="services-section" className="max-w-7xl mx-auto px-4 pb-12">
      {/* Services Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Accredited Specialities</span>
        <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-gray-950">
          Our Advanced Services & Diagnostics Scans
        </h1>
        <p className="text-sm text-gray-600 font-medium">
          We operate dual-division labs (blood sciences and radiology imaging) under the strict watch of full-time consultants. Select a diagnostic category below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Services Tab Navigation */}
        <div className="lg:col-span-4 bg-slate-50 border border-gray-100 rounded-2xl p-4 space-y-1.5 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-3.5 pb-2 block">
            Select Speciality Department:
          </span>
          {SERVICES.map((srv) => (
            <button
              key={srv.id}
              onClick={() => setSelectedServiceId(srv.id)}
              className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                selectedServiceId === srv.id
                  ? 'bg-[#0F6CBD] text-white shadow-md'
                  : 'text-gray-700 hover:bg-white hover:shadow-sm'
              }`}
              id={`service-tab-${srv.id}`}
            >
              <span>{srv.name}</span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${selectedServiceId === srv.id ? 'translate-x-1' : ''}`} />
            </button>
          ))}
        </div>

        {/* Right Side: Active Service Details Panel */}
        <div className="lg:col-span-8 bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedServiceId}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Banner Image */}
              <div className="relative rounded-2xl overflow-hidden h-60 sm:h-72">
                <img 
                  src={selectedService.bannerImage} 
                  alt={selectedService.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
                <div className="absolute bottom-5 left-5 text-white">
                  <span className="text-[10px] font-extrabold uppercase bg-teal-500 text-white px-2.5 py-1 rounded-full shadow-md tracking-wider">
                    ⏱️ Turnaround: {selectedService.duration}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-sans font-extrabold tracking-tight mt-2.5">
                    {selectedService.name}
                  </h2>
                </div>
              </div>

              {/* Descriptions */}
              <div className="space-y-3.5">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5 text-[#0F6CBD]">
                  <Microscope className="w-4 h-4" /> About the Diagnostic Speciality
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed font-semibold">
                  {selectedService.description}
                </p>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                  {selectedService.longDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Benefits List */}
                <div className="bg-emerald-50/20 border border-emerald-500/10 rounded-2xl p-5 space-y-3">
                  <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckSquare className="w-4 h-4" /> Patient Benefits & Value
                  </h4>
                  <ul className="space-y-2">
                    {selectedService.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start space-x-2 text-xs text-gray-600 font-semibold">
                        <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Preparation Guide */}
                <div className="bg-amber-50/20 border border-amber-500/10 rounded-2xl p-5 space-y-3">
                  <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" /> Preparation Guidelines
                  </h4>
                  <ul className="space-y-2">
                    {selectedService.preparationTips.map((tip, index) => (
                      <li key={index} className="flex items-start space-x-2 text-xs text-gray-600 font-medium">
                        <span className="text-amber-600 font-bold mt-0.5">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[10px] text-amber-700/80 leading-relaxed pt-1.5 border-t border-amber-500/10">
                    ⚠️ If you have questions about preparation, contact our support team.
                  </p>
                </div>
              </div>

              {/* Bottom Book Button */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-xs text-gray-400">
                  🔒 NABL Accredited Sample Processing • Digital Signature PDF Reports
                </div>
                <button
                  onClick={() => onOpenBooking()}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0F6CBD] to-blue-600 hover:shadow-lg text-xs font-bold text-white tracking-wide transition-all shadow-md transform hover:translate-y-[-1px] active:translate-y-0"
                  id={`book-service-${selectedService.id}-btn`}
                >
                  Book Appointment for {selectedService.name.split('&')[0].trim()}
                </button>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
