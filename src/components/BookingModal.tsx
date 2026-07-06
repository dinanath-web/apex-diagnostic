import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Calendar, MapPin, User, ChevronRight, ChevronLeft, Phone, Mail, Clock } from 'lucide-react';
import { TESTS, PACKAGES, BRANCHES } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTestId?: string;
  preselectedPackageId?: string;
}

export default function BookingModal({ isOpen, onClose, preselectedTestId, preselectedPackageId }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [bookingType, setBookingType] = useState<'center' | 'home'>('center');
  
  // Form States
  const [selectedBranch, setSelectedBranch] = useState(BRANCHES[0].id);
  const [homeAddress, setHomeAddress] = useState('');
  const [homePincode, setHomePincode] = useState('');
  const [testSelection, setTestSelection] = useState<string>('');
  const [packageSelection, setPackageSelection] = useState<string>('');
  const [selectedServiceType, setSelectedServiceType] = useState<'test' | 'package' | 'radiology'>('test');
  
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('07:00 AM - 09:00 AM');
  
  // Errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // Handle pre-selection
  useEffect(() => {
    if (preselectedTestId) {
      setTestSelection(preselectedTestId);
      setSelectedServiceType('test');
      setStep(1);
    } else if (preselectedPackageId) {
      setPackageSelection(preselectedPackageId);
      setSelectedServiceType('package');
      setStep(1);
    }
  }, [preselectedTestId, preselectedPackageId, isOpen]);

  if (!isOpen) return null;

  // Time Slots
  const TIME_SLOTS = [
    '06:30 AM - 08:30 AM (Highly Recommended for Fasting)',
    '08:30 AM - 10:30 AM (Recommended for Fasting)',
    '10:30 AM - 12:30 PM',
    '12:30 PM - 02:30 PM',
    '03:00 PM - 05:00 PM',
    '05:00 PM - 07:00 PM'
  ];

  const handleNext = () => {
    const currentErrors: Record<string, string> = {};
    
    if (step === 1) {
      if (selectedServiceType === 'test' && !testSelection) {
        currentErrors.testSelection = 'Please select a blood test to continue.';
      }
      if (selectedServiceType === 'package' && !packageSelection) {
        currentErrors.packageSelection = 'Please select a health package to continue.';
      }
    } else if (step === 2) {
      if (bookingType === 'home') {
        if (!homeAddress.trim()) currentErrors.homeAddress = 'Home address is required.';
        if (!homePincode.trim() || !/^\d{6}$/.test(homePincode)) {
          currentErrors.homePincode = 'Please enter a valid 6-digit PIN code.';
        }
      }
    } else if (step === 3) {
      if (!patientName.trim()) currentErrors.patientName = 'Patient full name is required.';
      if (!patientAge || isNaN(Number(patientAge)) || Number(patientAge) <= 0 || Number(patientAge) > 120) {
        currentErrors.patientAge = 'Please enter a valid age.';
      }
      if (!patientPhone || !/^\+?[6-9]\d{9}$/.test(patientPhone.replace(/[\s-]/g, ''))) {
        currentErrors.patientPhone = 'Please enter a valid 10-digit mobile number.';
      }
      if (!patientEmail.trim() || !/\S+@\S+\.\S+/.test(patientEmail)) {
        currentErrors.patientEmail = 'Please enter a valid email address.';
      }
      if (!preferredDate) {
        currentErrors.preferredDate = 'Please select an appointment date.';
      } else {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selDate = new Date(preferredDate);
        if (selDate < today) {
          currentErrors.preferredDate = 'Appointment date cannot be in the past.';
        }
      }
    }

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
    } else {
      setErrors({});
      if (step < 3) {
        setStep(step + 1);
      } else {
        // Trigger Submit!
        const refNum = 'APX-' + Math.floor(100000 + Math.random() * 900000);
        setBookingRef(refNum);
        setIsSuccess(true);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    }
  };

  const getSelectedDetails = () => {
    if (selectedServiceType === 'test') {
      const t = TESTS.find(x => x.id === testSelection);
      return t ? { name: t.name, price: t.price } : null;
    } else {
      const p = PACKAGES.find(x => x.id === packageSelection);
      return p ? { name: p.name, price: p.price } : null;
    }
  };

  const selectedItem = getSelectedDetails();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden my-8"
        id="booking-modal-container"
      >
        {/* Banner header */}
        <div className="bg-gradient-to-r from-[#0F6CBD] to-[#128C7E] px-6 py-5 text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-sans font-semibold tracking-tight">Schedule Diagnostic Checkup</h3>
            <p className="text-xs text-white/80 mt-0.5 font-sans font-medium">NABL Accredited Lab Testing • Free Report Consultation</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close modal"
            id="close-booking-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal content body */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key="booking-form-steps"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Step Indicators */}
                <div className="flex items-center justify-between mb-8 px-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${step >= 1 ? 'bg-[#0F6CBD] text-white' : 'bg-gray-100 text-gray-500'}`}>1</div>
                    <span className="text-xs font-semibold text-gray-700 hidden sm:inline">Diagnostic Selection</span>
                  </div>
                  <div className="w-8 sm:w-16 h-0.5 bg-gray-200">
                    <div className={`h-full bg-[#0F6CBD] transition-all duration-300 ${step >= 2 ? 'w-full' : 'w-0'}`} />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${step >= 2 ? 'bg-[#0F6CBD] text-white' : 'bg-gray-100 text-gray-500'}`}>2</div>
                    <span className="text-xs font-semibold text-gray-700 hidden sm:inline">Collection Details</span>
                  </div>
                  <div className="w-8 sm:w-16 h-0.5 bg-gray-200">
                    <div className={`h-full bg-[#0F6CBD] transition-all duration-300 ${step >= 3 ? 'w-full' : 'w-0'}`} />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${step >= 3 ? 'bg-[#0F6CBD] text-white' : 'bg-gray-100 text-gray-500'}`}>3</div>
                    <span className="text-xs font-semibold text-gray-700 hidden sm:inline">Patient Registration</span>
                  </div>
                </div>

                {/* STEP 1: TEST OR PACKAGE SELECTION */}
                {step === 1 && (
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="text-sm font-semibold text-gray-800 mb-2.5 block">What would you like to schedule?</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => { setSelectedServiceType('test'); setErrors({}); }}
                          className={`p-3.5 rounded-xl border text-left transition-all ${selectedServiceType === 'test' ? 'border-[#0F6CBD] bg-blue-50/40 text-[#0F6CBD]' : 'border-gray-200 hover:border-gray-300 text-gray-700'}`}
                        >
                          <span className="block font-bold text-sm">Individual Blood Test</span>
                          <span className="block text-xs text-gray-500 mt-1">CBC, Thyroid, Lipids, Vitamins etc.</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setSelectedServiceType('package'); setErrors({}); }}
                          className={`p-3.5 rounded-xl border text-left transition-all ${selectedServiceType === 'package' ? 'border-[#0F6CBD] bg-blue-50/40 text-[#0F6CBD]' : 'border-gray-200 hover:border-gray-300 text-gray-700'}`}
                        >
                          <span className="block font-bold text-sm">Comprehensive Package</span>
                          <span className="block text-xs text-gray-500 mt-1">Executive Full Body, Diabetes, etc.</span>
                        </button>
                      </div>
                    </div>

                    {selectedServiceType === 'test' ? (
                      <div>
                        <label className="text-sm font-semibold text-gray-800 mb-2 block">Choose Popular Blood Test</label>
                        <select
                          value={testSelection}
                          onChange={(e) => { setTestSelection(e.target.value); setErrors({}); }}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] bg-white transition-all text-gray-800"
                        >
                          <option value="">-- Choose Test --</option>
                          {TESTS.map(t => (
                            <option key={t.id} value={t.id}>{t.name} (₹{t.price}) - {t.duration} Reports</option>
                          ))}
                        </select>
                        {errors.testSelection && (
                          <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.testSelection}</p>
                        )}
                        {testSelection && (
                          <div className="p-3 bg-blue-50/50 rounded-xl mt-3 text-xs text-[#0F6CBD] border border-blue-100">
                            <strong>Preparation Tip:</strong> {TESTS.find(x => x.id === testSelection)?.preparation}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <label className="text-sm font-semibold text-gray-800 mb-2 block">Choose Wellness Health Package</label>
                        <select
                          value={packageSelection}
                          onChange={(e) => { setPackageSelection(e.target.value); setErrors({}); }}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] bg-white transition-all text-gray-800"
                        >
                          <option value="">-- Choose Health Package --</option>
                          {PACKAGES.map(p => (
                            <option key={p.id} value={p.id}>{p.name} (₹{p.price}) - {p.testsCount} Markers</option>
                          ))}
                        </select>
                        {errors.packageSelection && (
                          <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.packageSelection}</p>
                        )}
                        {packageSelection && (
                          <div className="p-3 bg-blue-50/50 rounded-xl mt-3 text-xs text-[#0F6CBD] border border-blue-100">
                            <strong>Preparation Tip:</strong> {PACKAGES.find(x => x.id === packageSelection)?.preparation}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                      <span>🔒 NABL Accredited Sample Processing</span>
                      <span>💡 Fast Digital PDF Reports via WhatsApp</span>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2: COLLECTION DETAILS */}
                {step === 2 && (
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="text-sm font-semibold text-gray-800 mb-2.5 block">Select Sample Collection Mode</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setBookingType('center')}
                          className={`p-4 rounded-xl border text-center transition-all ${bookingType === 'center' ? 'border-[#0F6CBD] bg-blue-50/40 text-[#0F6CBD]' : 'border-gray-200 hover:border-gray-300 text-gray-700'}`}
                        >
                          <MapPin className="w-5 h-5 mx-auto mb-2 text-blue-600" />
                          <span className="block font-bold text-xs sm:text-sm">Visit Apex Center</span>
                          <span className="block text-[11px] text-gray-500 mt-0.5">At our accredited clinic</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingType('home')}
                          className={`p-4 rounded-xl border text-center transition-all ${bookingType === 'home' ? 'border-[#0F6CBD] bg-teal-50/40 text-[#0F6CBD] border-teal-600/50' : 'border-gray-200 hover:border-gray-300 text-gray-700'}`}
                        >
                          <Calendar className="w-5 h-5 mx-auto mb-2 text-teal-600" />
                          <span className="block font-bold text-xs sm:text-sm">Home Collection (FREE)</span>
                          <span className="block text-[11px] text-gray-500 mt-0.5">Certified phlebotomist visit</span>
                        </button>
                      </div>
                    </div>

                    {bookingType === 'center' ? (
                      <div>
                        <label className="text-sm font-semibold text-gray-800 mb-2 block">Choose Apex Clinic Branch</label>
                        <select
                          value={selectedBranch}
                          onChange={(e) => setSelectedBranch(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] bg-white text-gray-800"
                        >
                          {BRANCHES.map(br => (
                            <option key={br.id} value={br.id}>{br.name} ({br.workingHours.weekdays})</option>
                          ))}
                        </select>
                        <div className="p-3.5 bg-gray-50 border border-gray-100 rounded-xl mt-3 text-xs text-gray-600 space-y-1">
                          <p><strong>Address:</strong> {BRANCHES.find(b => b.id === selectedBranch)?.address}</p>
                          <p><strong>Branch Manager:</strong> {BRANCHES.find(b => b.id === selectedBranch)?.manager}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3.5">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          <div className="sm:col-span-2">
                            <label className="text-xs font-semibold text-gray-700 mb-1.5 block">Complete Home Address</label>
                            <input
                              type="text"
                              value={homeAddress}
                              onChange={(e) => { setHomeAddress(e.target.value); setErrors({}); }}
                              placeholder="House No, Building, Street Name"
                              className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800"
                            />
                            {errors.homeAddress && (
                              <p className="text-red-500 text-xs mt-1 font-medium">{errors.homeAddress}</p>
                            )}
                          </div>
                          <div>
                            <label className="text-xs font-semibold text-gray-700 mb-1.5 block">Postal PIN Code</label>
                            <input
                              type="text"
                              maxLength={6}
                              value={homePincode}
                              onChange={(e) => { setHomePincode(e.target.value); setErrors({}); }}
                              placeholder="e.g. 110029"
                              className="w-full px-4 py-3 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800"
                            />
                            {errors.homePincode && (
                              <p className="text-red-500 text-xs mt-1 font-medium">{errors.homePincode}</p>
                            )}
                          </div>
                        </div>
                        <div className="p-3 bg-teal-50/50 border border-teal-100 text-xs text-teal-700 rounded-xl">
                          ✨ <strong>Hygiene Standard:</strong> Our home phlebotomists carry ice-sealed boxes to maintain complete temperature-chain safety for your blood parameters.
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* STEP 3: PATIENT REGISTRATION */}
                {step === 3 && (
                  <motion.div 
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1 block">Patient Full Name</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                          <input
                            type="text"
                            value={patientName}
                            onChange={(e) => { setPatientName(e.target.value); setErrors({}); }}
                            placeholder="John Doe"
                            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800"
                          />
                        </div>
                        {errors.patientName && (
                          <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.patientName}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-xs font-semibold text-gray-700 mb-1 block">Age</label>
                          <input
                            type="number"
                            value={patientAge}
                            onChange={(e) => { setPatientAge(e.target.value); setErrors({}); }}
                            placeholder="Age"
                            className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800"
                          />
                          {errors.patientAge && (
                            <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.patientAge}</p>
                          )}
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-700 mb-1 block">Gender</label>
                          <select
                            value={patientGender}
                            onChange={(e) => setPatientGender(e.target.value as any)}
                            className="w-full px-3 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] bg-white text-gray-800"
                          >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1 block">Mobile Number</label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                          <input
                            type="tel"
                            value={patientPhone}
                            onChange={(e) => { setPatientPhone(e.target.value); setErrors({}); }}
                            placeholder="99999 88888"
                            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800"
                          />
                        </div>
                        {errors.patientPhone && (
                          <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.patientPhone}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1 block">Email Address (For PDF Reports)</label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                          <input
                            type="email"
                            value={patientEmail}
                            onChange={(e) => { setPatientEmail(e.target.value); setErrors({}); }}
                            placeholder="john@example.com"
                            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800"
                          />
                        </div>
                        {errors.patientEmail && (
                          <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.patientEmail}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1 block">Preferred Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400 pointer-events-none" />
                          <input
                            type="date"
                            value={preferredDate}
                            onChange={(e) => { setPreferredDate(e.target.value); setErrors({}); }}
                            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] text-gray-800"
                          />
                        </div>
                        {errors.preferredDate && (
                          <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.preferredDate}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-gray-700 mb-1 block">Preferred Time Slot</label>
                        <div className="relative">
                          <Clock className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                          <select
                            value={preferredTime}
                            onChange={(e) => setPreferredTime(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0F6CBD]/20 focus:border-[#0F6CBD] bg-white text-gray-800"
                          >
                            {TIME_SLOTS.map((slot, idx) => (
                              <option key={idx} value={slot}>{slot}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Sub-Footer Pricing & Buttons */}
                <div className="mt-8 pt-5 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="text-center sm:text-left">
                    {selectedItem ? (
                      <div>
                        <span className="text-xs text-gray-500 font-medium block">Total Estimate Amount:</span>
                        <div className="flex items-baseline space-x-1.5 justify-center sm:justify-start">
                          <span className="text-2xl font-bold text-gray-950">₹{selectedItem.price}</span>
                          <span className="text-xs text-green-600 font-semibold bg-green-50 px-1.5 py-0.5 rounded">Pre-discounted</span>
                        </div>
                        <span className="text-[11px] text-gray-400 block mt-0.5">Pay at Home/Center upon collection</span>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">Please select a test/package</span>
                    )}
                  </div>

                  <div className="flex space-x-3 w-full sm:w-auto">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="px-4 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 flex items-center justify-center space-x-1 flex-1 sm:flex-initial transition-all"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0F6CBD] to-[#147eb8] hover:shadow-lg text-sm font-semibold text-white flex items-center justify-center space-x-1.5 flex-1 sm:flex-initial shadow-md hover:translate-y-[-1px] active:translate-y-[0px] transition-all"
                    >
                      <span>{step === 3 ? 'Confirm & Book' : 'Continue'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              // SUCCESS SCREEN
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5 text-green-600 border border-green-200">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                
                <h3 className="text-2xl font-sans font-extrabold text-gray-900 tracking-tight">Booking Confirmed!</h3>
                <p className="text-sm text-gray-600 mt-2 max-w-md mx-auto">
                  Thank you, <strong className="text-gray-900">{patientName}</strong>. Your diagnostic appointment has been successfully scheduled.
                </p>

                {/* Info Card */}
                <div className="my-6 bg-slate-50 border border-slate-100 rounded-2xl p-5 max-w-md mx-auto text-left space-y-2.5 text-sm">
                  <div className="flex justify-between pb-2 border-b border-gray-200/60">
                    <span className="text-xs text-gray-500 font-medium">Booking Reference ID:</span>
                    <strong className="font-mono text-[#0F6CBD]">{bookingRef}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500 font-medium">Test/Package:</span>
                    <span className="font-semibold text-gray-800">{selectedItem?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500 font-medium">Mode:</span>
                    <span className="font-semibold text-gray-800 capitalize">{bookingType} Collection</span>
                  </div>
                  {bookingType === 'center' ? (
                    <div className="flex justify-between">
                      <span className="text-xs text-gray-500 font-medium">Branch Location:</span>
                      <span className="font-semibold text-gray-800 text-right truncate max-w-[200px]" title={BRANCHES.find(b => b.id === selectedBranch)?.name}>
                        {BRANCHES.find(b => b.id === selectedBranch)?.name}
                      </span>
                    </div>
                  ) : (
                    <div className="flex justify-between">
                      <span className="text-xs text-gray-500 font-medium">Address:</span>
                      <span className="font-semibold text-gray-800 truncate max-w-[200px]" title={homeAddress}>
                        {homeAddress}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-xs text-gray-500 font-medium">Scheduled Slot:</span>
                    <span className="font-semibold text-gray-800 text-right">
                      {preferredDate} <br />
                      <span className="text-xs text-gray-500 font-normal">{preferredTime}</span>
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200/60">
                    <span className="text-xs text-gray-500 font-medium">Estimated Payable:</span>
                    <strong className="text-lg text-[#0F6CBD]">₹{selectedItem?.price}</strong>
                  </div>
                </div>

                <p className="text-xs text-gray-400 px-4 max-w-md mx-auto">
                  A verification SMS, email, and digital invoice has been sent to your contacts. Our phlebotomist/technician will contact you 1 hour before scheduled arrival.
                </p>

                <div className="mt-8 flex justify-center space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSuccess(false);
                      setStep(1);
                      onClose();
                    }}
                    className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-black text-sm font-semibold text-white shadow-md transition-all"
                  >
                    Done & Close
                  </button>
                  <a
                    href={`https://wa.me/919999088123?text=Hi,%20I%20just%20booked%20my%20test%20online%20with%20reference%20${bookingRef}.%20Can%20you%20please%20confirm?`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-sm font-semibold text-white shadow-md flex items-center space-x-1.5 transition-all"
                  >
                    <span>Connect on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
