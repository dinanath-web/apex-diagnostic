import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Heart, Users, GraduationCap, Calendar, Compass, ShieldAlert } from 'lucide-react';
import { TEAM } from '../data';

export default function AboutSection() {
  const stats = [
    { number: '15+', label: 'Years of Trust' },
    { number: '150k+', label: 'Successful Patients' },
    { number: '1,200+', label: 'Daily Sample Calibrations' },
    { number: '100%', label: 'NABL ISO Accreditations' }
  ];

  const awards = [
    {
      year: '2025',
      title: 'Best Diagnostics Quality Control',
      body: 'Awarded by National Healthcare Quality Consortium for maintaining 100% calibration compliance across all blood sciences.'
    },
    {
      year: '2024',
      title: 'Excellence in Radiodiagnosis',
      body: 'Recognized for pioneering the Silent 3T Wide-Bore MRI software and patient comfort initiatives in the capital region.'
    },
    {
      year: '2023',
      title: 'Pioneering Healthcare Logistics Award',
      body: 'Awarded for developing secure barcoding and automated temperature control containers for home phlebotomy.'
    }
  ];

  return (
    <div id="about-section" className="space-y-20 pb-12">
      
      {/* 1. HERO STORY BRANDING */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Our Pedigree</span>
          <h1 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-gray-950">
            A Legacy of Clinical Precision & Uncompromising Accuracy
          </h1>
          <p className="text-sm text-gray-700 leading-relaxed font-semibold">
            Founded in 2011, Apex Diagnostic Center has pioneered automated clinical lab testing by integrating world-class technology with compassionate diagnostics. We believe that clinical accuracy is not an option; it is a sacred patient right.
          </p>
          <p className="text-xs text-gray-500 leading-relaxed font-medium">
            Over the last 15 years, our laboratory infrastructure has expanded from a routine pathology center into an elite multi-division institution supporting advanced genetics, molecular oncology, quiet high-tesla radiological scans, and a comprehensive home care phlebotomy network. Under the rigorous audit oversight of NABL, we calibrated more than 1,200 patient biomarkers daily.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {stats.map((st, i) => (
              <div key={i} className="bg-slate-50 border border-gray-100 rounded-2xl p-4 text-center">
                <span className="text-2xl font-extrabold text-[#0F6CBD] block">{st.number}</span>
                <span className="text-[10px] text-gray-500 font-bold block mt-1 leading-tight">{st.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#0F6CBD] to-teal-400 opacity-20 blur-xl" />
          <div className="relative bg-white p-2.5 rounded-2xl border border-gray-100 shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600" 
              alt="Apex Clinical Lab Director Reviewing Samples" 
              className="rounded-xl w-full object-cover h-[350px]"
            />
          </div>
        </div>
      </section>

      {/* 2. MISSION & VISION BENTO */}
      <section className="bg-slate-900 py-16 text-white rounded-3xl mx-4 px-6 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          
          <div className="p-8 rounded-2xl bg-slate-800/60 border border-slate-700/50 space-y-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold tracking-tight">Our Mission</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-semibold">
              To deliver pristine, 100% accurate, and NABL-calibrated diagnostic testing with unmatched clinical integrity, while offering a compassionate, transparent, and affordable hospitality experience to every patient.
            </p>
            <ul className="space-y-1.5 pt-3 text-[11px] text-gray-300 font-medium">
              <li className="flex items-center gap-1.5"><span className="text-blue-400 font-bold">•</span> Zero human-transcription error policies</li>
              <li className="flex items-center gap-1.5"><span className="text-blue-400 font-bold">•</span> Fully automated Roche processing streams</li>
              <li className="flex items-center gap-1.5"><span className="text-blue-400 font-bold">•</span> Transparent pricing with zero hidden charges</li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-slate-800/60 border border-slate-700/50 space-y-3.5">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold tracking-tight">Our Vision</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-semibold">
              To build India\'s most trusted, digitally-fluent diagnostics ecosystem where state-of-the-art biochemistry sciences and humane preventative tracking combine to lengthen healthy lifespans.
            </p>
            <ul className="space-y-1.5 pt-3 text-[11px] text-gray-300 font-medium">
              <li className="flex items-center gap-1.5"><span className="text-teal-400 font-bold">•</span> AI-guided tumor marker micro-patterning</li>
              <li className="flex items-center gap-1.5"><span className="text-teal-400 font-bold">•</span> 100% bio-degradable green laboratory waste cycles</li>
              <li className="flex items-center gap-1.5"><span className="text-teal-400 font-bold">•</span> National phlebotomy networks reaching rural areas</li>
            </ul>
          </div>

        </div>
      </section>

      {/* 3. EXPERIENCED MEDICAL TEAM */}
      <section className="max-w-7xl mx-auto px-4" id="clinical-consultants">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Medical Board</span>
          <h2 className="text-3xl font-sans font-extrabold tracking-tight text-gray-950">
            Meet Our Senior Diagnostic Specialists
          </h2>
          <p className="text-sm text-gray-600 font-medium">
            Every complex blood parameter, biopsy report, and MRI scan is strictly cross-validated by full-time consultant radiologists and pathologists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:translate-y-[-2px] transition-all duration-300"
              id={`team-member-${index}`}
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[9px] font-bold uppercase bg-[#0F6CBD] text-white px-2 py-0.5 rounded shadow">
                    {member.experience}
                  </span>
                  <h4 className="text-sm font-extrabold mt-1">{member.name}</h4>
                </div>
              </div>
              
              <div className="p-4 space-y-2">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Qualification:</span>
                  <p className="text-xs text-gray-700 font-semibold">{member.qualification}</p>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-bold">Clinical Speciality:</span>
                  <p className="text-xs text-gray-500 font-semibold">{member.specialty}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. AWARDS & ACCREDITATIONS */}
      <section className="max-w-7xl mx-auto px-4" id="clinical-awards">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase text-[#0F6CBD] tracking-widest block">Quality Benchmarks</span>
          <h2 className="text-3xl font-sans font-extrabold tracking-tight text-gray-950">
            National Awards & Quality Certifications
          </h2>
          <p className="text-sm text-gray-600 font-medium">
            We are audited yearly by NABL quality councils to verify laboratory instrument calibrations and clinical accuracy metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {awards.map((aw, idx) => (
            <div 
              key={idx} 
              className="p-6 bg-slate-50 border border-gray-200/60 rounded-2xl relative overflow-hidden"
              id={`award-card-${idx}`}
            >
              <div className="text-sm font-extrabold text-[#0F6CBD] bg-blue-100/60 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                {aw.year}
              </div>
              <h3 className="text-sm font-extrabold text-gray-950 mb-2">{aw.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">{aw.body}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
