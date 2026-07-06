import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, Calendar, Award, Compass, Zap, Users, Shield, Microscope, Sparkles, CheckCircle2, ChevronRight, Filter, Heart, Clock, Star 
} from 'lucide-react';
import { TESTS, PACKAGES, TESTIMONIALS, GALLERY } from '../data';

interface HomeSectionProps {
  onOpenBooking: (testId?: string, packageId?: string) => void;
  onNavigateToTab: (tab: 'home' | 'services' | 'about' | 'blog' | 'faq' | 'contact') => void;
}

export default function HomeSection({ onOpenBooking, onNavigateToTab }: HomeSectionProps) {
  const [activeGalleryFilter, setActiveGalleryFilter] = useState<'All' | 'Laboratory' | 'Equipment' | 'Reception' | 'Testing Rooms' | 'Staff'>('All');

  const filteredGallery = activeGalleryFilter === 'All' 
    ? GALLERY 
    : GALLERY.filter(item => item.category === activeGalleryFilter);

  const whyChooseUsData = [
    {
      icon: Users,
      title: 'Experienced Staff',
      desc: 'Our labs are led by board-certified MD Pathologists, Quality Managers, and Phlebotomists with over 15+ years of active clinical practice.',
      color: 'blue'
    },
    {
      icon: Shield,
      title: 'NABL Certified Quality',
      desc: '100% accredited by NABL (ISO 15189 standards). We participate in rigorous international external quality assurance programs.',
      color: 'teal'
    },
    {
      icon: Award,
      title: 'Affordable Pricing',
      desc: 'Up to 50% lower prices compared to hospital-attached diagnostic setups without any compromise on processing accuracy.',
      color: 'green'
    },
    {
      icon: Clock,
      title: 'Guaranteed Quick Reports',
      desc: 'Automated digital report dispatch via WhatsApp & Email within 6 to 12 hours of blood drawing. Speed combined with reliability.',
      color: 'blue'
    },
    {
      icon: Compass,
      title: 'Free Home Collection',
      desc: 'Hassle-free collection at your home or office. Safe cold-chain logistics ensures zero sample deterioration in transit.',
      color: 'teal'
    },
    {
      icon: Microscope,
      title: 'Latest High-End Equipment',
      desc: 'Equipped with Silent 3T MRI, 128-Slice Low-Dose CT, and fully automated diagnostic tracks from Roche & Beckman Coulter.',
      color: 'green'
    },
    {
      icon: CheckCircle2,
      title: '100% Accurate Results',
      desc: 'Triple-level patholology validation, barcoded vials, and calibrated instruments ensure zero margins of laboratory error.',
      color: 'blue'
    }
  ];

  return (
    <div id="home-section" className="space-y-24 pb-12">
      
      {/* 1. LUXURY HERO SECTION */}
      <section className="relative bg-gradient-to-b from-blue-50/50 via-white to-transparent pt-12 md:pt-16 pb-12 px-4" id="luxury-hero">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {/* Trusted by thousands badge */}
            <div className="inline-flex items-center space-x-2.5 px-3 py-1.5 rounded-full bg-[#0F6CBD]/10 border border-[#0F6CBD]/15 text-[#0F6CBD] text-xs font-bold uppercase tracking-wider mx-auto lg:mx-0">
              <Sparkles className="w-3.5 h-3.5 fill-blue-500 text-[#0F6CBD]" />
              <span>NABL Certified • 150k+ Happy Patients</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-gray-950 leading-none">
              Premium Medical Diagnostics <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F6CBD] to-teal-500">
                You Can Count On
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 font-medium">
              Experience gold-standard medical diagnostic precision. Offering ultra-silent 3T MRI, low-radiation 128-Slice CT, and NABL-certified pathology blood tests with fast, digital report delivery in 6 hours.
            </p>

            {/* CTA Controls */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 px-4 sm:px-0">
              <button
                onClick={() => onOpenBooking()}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0F6CBD] to-blue-600 hover:shadow-xl hover:shadow-[#0F6CBD]/10 text-sm font-bold text-white transition-all transform hover:translate-y-[-1px] flex items-center justify-center space-x-2 shadow-md"
                id="hero-book-btn"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>
              
              <a
                href="tel:+911140998800"
                className="px-7 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-bold text-slate-800 transition-all flex items-center justify-center space-x-2"
                id="hero-call-btn"
              >
                <Phone className="w-4 h-4 text-[#0F6CBD]" />
                <span>Call +91 11 4099 8800</span>
              </a>

              <a
                href="https://wa.me/919999088123"
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/15 text-sm font-bold text-[#128C7E] border border-[#25D366]/20 transition-all flex items-center justify-center space-x-2"
                id="hero-wa-btn"
              >
                <span className="w-2.5 h-2.5 bg-[#25D366] rounded-full animate-ping" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            {/* Micro value props list */}
            <div className="pt-4 border-t border-gray-100 flex flex-wrap justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-gray-500 font-semibold">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Free Home Sample Collection</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> WhatsApp PDF Reports in 6 hrs</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 100% Safe Sterile Phlebotomy</span>
            </div>
          </div>

          {/* Hero Image / Badge */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#0F6CBD] to-teal-400 opacity-20 blur-xl" />
            <div className="relative bg-white p-2.5 rounded-2xl shadow-xl border border-gray-100">
              <img 
                src="/src/assets/images/medical_diagnostics_hero_1783332835128.jpg" 
                alt="Apex NABL Accredited Automated Hematology Lab" 
                className="rounded-xl w-full object-cover h-[350px] sm:h-[400px] shadow-sm"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating trust badge */}
              <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-gray-100 shadow-xl flex items-center space-x-3.5 max-w-xs">
                <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Accredited Laboratory</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">Accredited by NABL (ISO 15189) & certified for diagnostic calibrations.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4" id="why-choose-us">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Clinical Integrity</span>
          <h2 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-gray-950">
            Why Hundreds of Physicians Trust Us
          </h2>
          <p className="text-sm text-gray-600 font-medium">
            We operate under rigid clinical calibrations to assure every hematology, biochemistry, and radiological scan meets premium international diagnostic standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUsData.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={index} 
                className={`p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg transition-all hover:translate-y-[-2px] duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                    item.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                    item.color === 'teal' ? 'bg-teal-50 text-teal-600' :
                    'bg-emerald-50 text-emerald-600'
                  }`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-gray-950 mb-2">{item.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. POPULAR TESTS */}
      <section className="max-w-7xl mx-auto px-4" id="popular-tests">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10 pb-5 border-b border-gray-100">
          <div>
            <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Diagnostic Panel</span>
            <h2 className="text-3xl font-sans font-extrabold tracking-tight text-gray-950 mt-1">
              Popular Blood Tests & Panels
            </h2>
          </div>
          <button 
            onClick={() => onNavigateToTab('services')}
            className="text-xs font-bold text-[#0F6CBD] hover:text-blue-800 flex items-center space-x-1 hover:underline"
            id="view-all-tests-btn"
          >
            <span>View All Services & Diagnostics</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTS.map(test => (
            <div 
              key={test.id}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              id={`test-card-${test.id}`}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[10px] font-mono bg-gray-50 border border-gray-200/50 text-gray-500 font-bold px-1.5 py-0.5 rounded uppercase">
                    {test.code}
                  </span>
                  <span className="text-[10px] text-[#0F6CBD] bg-blue-50 px-2 py-0.5 rounded-full font-bold">
                    {test.category.split('/')[1]?.trim() || test.category}
                  </span>
                </div>
                
                <h3 className="text-sm font-extrabold text-gray-900 leading-snug line-clamp-2 h-10 mb-2">
                  {test.name}
                </h3>
                
                <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-4 font-medium">
                  {test.description}
                </p>

                {/* Parameters & Time indicators */}
                <div className="grid grid-cols-2 gap-2 border-t border-b border-gray-50 py-2.5 mb-4 text-[11px] text-gray-500 font-semibold">
                  <div>🧪 Parameters: <span className="text-gray-900 font-bold">{test.parameters}</span></div>
                  <div>⏱️ Delivery: <span className="text-gray-900 font-bold">{test.duration}</span></div>
                </div>

                <div className="text-[11px] text-[#0F6CBD] bg-teal-50 px-2.5 py-1.5 rounded-xl border border-teal-100/50 mb-4 flex items-start gap-1">
                  <span className="font-bold">Prep:</span>
                  <span className="text-gray-600 leading-relaxed line-clamp-2">{test.preparation}</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline space-x-2 mb-3.5 justify-center sm:justify-start">
                  <span className="text-lg font-extrabold text-gray-950">₹{test.price}</span>
                  <span className="text-xs text-gray-400 line-through">₹{test.originalPrice}</span>
                  <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                    Save {Math.round(((test.originalPrice - test.price) / test.originalPrice) * 100)}%
                  </span>
                </div>

                <button
                  onClick={() => onOpenBooking(test.id)}
                  className="w-full py-2.5 text-xs font-bold bg-slate-50 hover:bg-[#0F6CBD] hover:text-white border border-gray-200 hover:border-transparent text-gray-700 rounded-xl transition-all shadow-sm"
                  id={`book-test-${test.id}-btn`}
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HEALTH PACKAGES */}
      <section className="bg-slate-900 py-16 text-white overflow-hidden rounded-3xl mx-4 px-6 relative" id="health-packages">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto space-y-3.5 mb-14">
            <span className="text-xs font-bold uppercase text-teal-400 tracking-widest block">Complete Screening Suites</span>
            <h2 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-white">
              Preventative Health Checkup Packages
            </h2>
            <p className="text-sm text-gray-400 font-medium">
              Maximize your clinical diagnostics accuracy. Our fully bundled packages cover vital biomarkers for kidney, liver, thyroid, lipid, and diabetes checks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {PACKAGES.map((pkg) => (
              <div 
                key={pkg.id}
                className={`bg-slate-800/80 border rounded-3xl p-6 flex flex-col justify-between relative backdrop-blur-md ${
                  pkg.isPopular 
                    ? 'border-[#0F6CBD] shadow-2xl ring-2 ring-[#0F6CBD]/20' 
                    : 'border-slate-700'
                }`}
                id={`pkg-card-${pkg.id}`}
              >
                {pkg.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#0F6CBD] to-teal-500 text-[10px] font-extrabold tracking-widest text-white uppercase px-3 py-1 rounded-full shadow-lg border border-white/10">
                    🔥 Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="mb-4">
                    <span className="text-[10px] font-bold text-teal-400 tracking-wider uppercase">{pkg.category} Checkup</span>
                    <h3 className="text-lg font-extrabold text-white mt-1">{pkg.name}</h3>
                    <p className="text-xs text-gray-400 mt-1.5 leading-relaxed font-medium">{pkg.tagline}</p>
                  </div>

                  <div className="flex items-baseline space-x-2 border-b border-slate-700/60 pb-4 mb-4">
                    <span className="text-3xl font-extrabold text-white">₹{pkg.price}</span>
                    <span className="text-sm text-gray-400 line-through">₹{pkg.originalPrice}</span>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/15 px-1.5 py-0.5 rounded">
                      Save {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}%
                    </span>
                  </div>

                  <div className="space-y-2 mb-6 text-xs text-gray-300 font-medium">
                    <div className="flex items-center gap-1.5 text-teal-400 font-bold">
                      <span>✓ Includes {pkg.testsCount} Lab Parameters</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      ⏱️ report in: <span className="text-white font-bold">{pkg.duration}</span>
                    </div>
                    <div className="p-2 bg-slate-900/50 rounded-xl text-[11px] text-gray-400 border border-slate-700 mt-2">
                      <strong className="text-gray-300">Fast Prep:</strong> {pkg.preparation}
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-slate-700/60 pt-4 mb-6">
                    <h4 className="text-[11px] uppercase tracking-wider text-teal-400 font-bold mb-2">Key Test Components:</h4>
                    {pkg.testsIncluded.slice(0, 4).map((testName, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-gray-300 font-medium">
                        <span className="text-emerald-500 font-bold mt-0.5">•</span>
                        <span>{testName}</span>
                      </div>
                    ))}
                    {pkg.testsIncluded.length > 4 && (
                      <div className="text-[11px] text-gray-500 italic pl-3">
                        + and {pkg.testsIncluded.length - 4} more test categories included
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => onOpenBooking(undefined, pkg.id)}
                    className={`w-full py-3 rounded-xl text-xs font-bold transition-all shadow-md ${
                      pkg.isPopular 
                        ? 'bg-[#0F6CBD] hover:bg-blue-600 text-white shadow-blue-500/10' 
                        : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                    id={`book-pkg-${pkg.id}-btn`}
                  >
                    Schedule Online Package Booking
                  </button>
                  <p className="text-[10px] text-gray-500 text-center">No upfront payment required. Pay upon phlebotomist visit.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ACCREDITED GALLERY */}
      <section className="max-w-7xl mx-auto px-4" id="clinic-gallery">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">World-Class Facility</span>
          <h2 className="text-3xl font-sans font-extrabold tracking-tight text-gray-950">
            A Peek Inside Our Sterile Diagnostics Center
          </h2>
          <p className="text-sm text-gray-600 font-medium">
            We maintain strict clinical hygiene standards inside our barcoding rooms, sample collection bays, and radiodiagnostic centers.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-8">
          {(['All', 'Laboratory', 'Equipment', 'Reception', 'Testing Rooms', 'Staff'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveGalleryFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeGalleryFilter === filter
                  ? 'bg-[#0F6CBD] text-white shadow-md'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
              }`}
              id={`gallery-filter-${filter.toLowerCase().replace(/\s/g, '-')}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div 
              key={item.id}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              id={`gallery-item-${item.id}`}
            >
              <div className="overflow-hidden relative h-52">
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-extrabold text-[#0F6CBD] shadow-sm uppercase tracking-wider">
                  {item.category}
                </div>
              </div>
              <div className="p-4 bg-white">
                <h3 className="text-sm font-extrabold text-gray-900">{item.title}</h3>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed font-medium">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. PATIENT TESTIMONIALS */}
      <section className="bg-slate-50 py-16 border-t border-b border-gray-100" id="patient-reviews">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Patient Stories</span>
            <h2 className="text-3xl font-sans font-extrabold tracking-tight text-gray-950">
              Verified Reviews From Real Patients
            </h2>
            <p className="text-sm text-gray-600 font-medium">
              We collect third-party verified patient experience reports to continually refine our diagnostic and hospitality services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((review) => (
              <div 
                key={review.id}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
                id={`review-card-${review.id}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={review.avatarUrl} 
                        alt={review.name}
                        className="w-10 h-10 rounded-full object-cover border border-[#0F6CBD]/10"
                      />
                      <div>
                        <h4 className="text-xs font-extrabold text-gray-900">{review.name}</h4>
                        <span className="text-[10px] text-gray-500 block font-medium">
                          Age {review.age} • {review.location}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed italic font-medium">
                    &ldquo;{review.review}&rdquo;
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-gray-50 flex justify-between items-center text-[10px] text-gray-400 font-semibold">
                  <span>🔬 Diagnostic Taken: <strong className="text-gray-600 font-bold">{review.testTaken}</strong></span>
                  <span>📅 {review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
