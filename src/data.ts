import { Test, HealthPackage, Service, TeamMember, Testimonial, GalleryItem, BlogArticle, FAQItem, Branch } from './types';

export const TESTS: Test[] = [
  {
    id: 't-cbc',
    name: 'Complete Blood Count (CBC)',
    code: 'TEST-101',
    category: 'Pathology / Hematology',
    price: 350,
    originalPrice: 700,
    duration: '6 Hours',
    preparation: 'No specific preparation needed. Can be done anytime.',
    description: 'A complete blood count measures several components and features of your blood, including red blood cells, white blood cells, and platelets. Crucial for detecting anemia, infections, and various immunological disorders.',
    parameters: 24
  },
  {
    id: 't-sugar',
    name: 'HbA1c & Fasting Blood Sugar',
    code: 'TEST-102',
    category: 'Pathology / Diabetology',
    price: 290,
    originalPrice: 500,
    duration: '4 Hours',
    preparation: 'Mandatory 8-10 hours overnight fasting. Avoid tea/coffee in the morning before the test.',
    description: 'This screen combines Fasting Blood Glucose with HbA1c (Glycated Hemoglobin) to provide both your immediate blood sugar level and your average glucose level over the past 3 months. Essential for diabetes diagnosis and monitoring.',
    parameters: 2
  },
  {
    id: 't-thyroid',
    name: 'Thyroid Profile (T3, T4, Ultra-TSH)',
    code: 'TEST-103',
    category: 'Pathology / Endocrinology',
    price: 490,
    originalPrice: 980,
    duration: '6 Hours',
    preparation: 'Fasting preferred but not mandatory. Take early morning prior to taking any thyroid medication.',
    description: 'Evaluates the function of your thyroid gland. Measures Total Triiodothyronine (T3), Total Thyroxine (T4), and Thyroid Stimulating Hormone (TSH). Helps detect hyperthyroidism, hypothyroidism, and endocrine imbalances.',
    parameters: 3
  },
  {
    id: 't-vitd',
    name: 'Vitamin D (25-Hydroxy)',
    code: 'TEST-104',
    category: 'Pathology / Vitamins',
    price: 850,
    originalPrice: 1600,
    duration: 'Same Day',
    preparation: 'Fasting not required.',
    description: 'Measures the concentration of 25-hydroxyvitamin D in your blood. Crucial for assessing bone health, immunity, cardiovascular integrity, and general systemic well-being.',
    parameters: 1
  },
  {
    id: 't-lft',
    name: 'Liver Function Test (LFT) with GGT',
    code: 'TEST-105',
    category: 'Pathology / Biochemistry',
    price: 590,
    originalPrice: 1200,
    duration: '6 Hours',
    preparation: '8-12 hours fasting required. Avoid alcohol for 24 hours prior to sample collection.',
    description: 'A comprehensive panel of blood tests that measures enzymes, proteins, and substances produced by the liver. Includes Bilirubin, SGOT/AST, SGPT/ALT, Alkaline Phosphatase, Total Protein, Albumin, and Gamma-Glutamyl Transferase.',
    parameters: 11
  },
  {
    id: 't-kft',
    name: 'Kidney Function Test (KFT) with Electrolytes',
    code: 'TEST-106',
    category: 'Pathology / Biochemistry',
    price: 590,
    originalPrice: 1200,
    duration: '6 Hours',
    preparation: 'Fasting preferred but not mandatory. Stay well-hydrated before the test.',
    description: 'Evaluates kidney filtration efficacy and metabolic balance. Measures Urea, Creatinine, Uric Acid, Calcium, and critical electrolytes including Sodium, Potassium, and Chloride.',
    parameters: 9
  },
  {
    id: 't-lipid',
    name: 'Lipid Profile (Advanced Cardiovascular)',
    code: 'TEST-107',
    category: 'Pathology / Cardiology',
    price: 450,
    originalPrice: 900,
    duration: '6 Hours',
    preparation: 'Strictly 10-12 hours overnight fasting. Light dinner on the previous night.',
    description: 'A complete panel measuring blood fats to evaluate cardiovascular risk. Includes Total Cholesterol, HDL (good cholesterol), LDL (bad cholesterol), VLDL, Triglycerides, and Cholesterol ratios.',
    parameters: 6
  },
  {
    id: 't-urine',
    name: 'Urine Routine & Microscopic',
    code: 'TEST-108',
    category: 'Pathology / Urinalysis',
    price: 180,
    originalPrice: 350,
    duration: '3 Hours',
    preparation: 'First-morning mid-stream urine sample is highly recommended. Clean catch kit provided.',
    description: 'An physical, chemical, and microscopic analysis of urine to screen for early signs of urinary tract infections, kidney disease, diabetes, or systemic toxicity.',
    parameters: 18
  }
];

export const PACKAGES: HealthPackage[] = [
  {
    id: 'pkg-fullbody',
    name: 'Executive Full Body Checkup',
    tagline: 'The gold standard in preventative health screening',
    category: 'wellness',
    price: 2999,
    originalPrice: 6500,
    testsCount: 78,
    duration: 'Same Day',
    preparation: 'Strictly 10-12 hours overnight fasting. Water is allowed.',
    testsIncluded: [
      'Complete Blood Count (24 parameters)',
      'Liver Function Test (11 parameters)',
      'Kidney Function Test (9 parameters)',
      'Lipid Profile (6 parameters)',
      'Thyroid Profile (3 parameters)',
      'HbA1c & Fasting Sugar (2 parameters)',
      'Vitamin D & Vitamin B12',
      'Urine Routine & Microscopic (18 parameters)',
      'Cardiac Risk Markers & Iron Studies'
    ],
    features: [
      'Includes 78 vital clinical biomarkers',
      'Certified Digital Reports in 12 hours',
      'Free Physician Teleconsultation included',
      'Complimentary home sample collection',
      'Premium printed report file provided'
    ],
    isPopular: true
  },
  {
    id: 'pkg-diabetes',
    name: 'Comprehensive Diabetes Screening',
    tagline: 'Complete metabolic & diabetic organ impact evaluation',
    category: 'specialty',
    price: 1499,
    originalPrice: 3000,
    testsCount: 32,
    duration: '6 Hours',
    preparation: '10 hours overnight fasting. Continue normal diabetic medication unless instructed.',
    testsIncluded: [
      'HbA1c (Glycated Hemoglobin)',
      'Fasting & Post-Prandial Blood Sugar',
      'Kidney Function Test / Serum Creatinine',
      'Microalbuminuria (Urine Albumin Creatinine Ratio)',
      'Lipid Profile (Cardiovascular Impact)',
      'Hemoglobin (Anemia Screen)'
    ],
    features: [
      'Focuses on diabetic organ protection',
      'Includes kidney microalbumin check',
      'Recommended every 3-6 months',
      'Digital trends graphing with history tracker'
    ]
  },
  {
    id: 'pkg-women',
    name: "Women's Advanced Wellness Check",
    tagline: 'Tailored specifically for female health & hormonal balance',
    category: 'women',
    price: 2499,
    originalPrice: 5000,
    testsCount: 64,
    duration: 'Same Day',
    preparation: '10 hours overnight fasting. Avoid taking supplements 24 hours prior.',
    testsIncluded: [
      'Thyroid Profile (Ultra-sensitive)',
      'Vitamin D & Vitamin B12 Levels',
      'Anemia Profile (Ferritin, Iron, TIBC)',
      'Calcium, Phosphorus & Bone Minerals',
      'Rheumatoid Factor (RF) Arthritis Screen',
      'Complete Blood Count & Liver Check',
      'Urine Culture & Sensitivity Screen'
    ],
    features: [
      'Hormone & bone health-centric biomarkers',
      'Complete anemia and iron studies tracking',
      'Comprehensive report with medical summaries',
      'Free Gynaecologist Consultation voucher'
    ]
  },
  {
    id: 'pkg-senior',
    name: 'Senior Citizen Care Package',
    tagline: 'Proactive healthcare management for our beloved elders',
    category: 'senior',
    price: 1999,
    originalPrice: 4200,
    testsCount: 58,
    duration: '12 Hours',
    preparation: '8-10 hours fasting. Take routine medicines with small sips of water.',
    testsIncluded: [
      'Kidney Function Panel with Electrolytes',
      'Liver Function & Enzyme Panel',
      'Cardiac Risk Assessment Profile',
      'Uric Acid (Gout Assessment)',
      'Blood Sugar & HBA1c Panel',
      'Complete Urine Routine & Microscopy'
    ],
    features: [
      'Electrolyte balance assessment',
      'Designed for age 60+ individuals',
      'Includes gentle home visit by senior phlebotomist',
      'Highly legible extra-large font physical report'
    ]
  },
  {
    id: 'pkg-basic',
    name: 'Full Body Screening (Essential)',
    tagline: 'Fundamental yearly health snapshot for all age groups',
    category: 'wellness',
    price: 999,
    originalPrice: 2000,
    testsCount: 45,
    duration: '8 Hours',
    preparation: 'Overnight fasting of 10 hours.',
    testsIncluded: [
      'Complete Blood Count (CBC)',
      'Basic Kidney Function (Urea, Creatinine)',
      'Basic Liver Function (Bilirubin, SGOT, SGPT)',
      'Cholesterol & Lipid Screening',
      'Fasting Blood Glucose'
    ],
    features: [
      'Covers all primary organ screens',
      'Very affordable, highly recommended yearly',
      'NABL NABL-certified quality standards'
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 'srv-blood',
    name: 'Advanced Pathology & Blood Tests',
    description: 'NABL accredited molecular pathology, hematology, and biochemistry test panels.',
    longDescription: 'Our pathology department utilizes automated analyzers connected with state-of-the-art laboratory information management systems (LIMS) to ensure zero human-transcription errors. We offer thousands of pathology parameters spanning routine blood screens to high-end cancer markers and genetic studies.',
    bannerImage: '/src/assets/images/pathology_service_banner_1783333192954.jpg',
    benefits: [
      '100% automated processing for high accuracy',
      'Triple-level pathology validation',
      'Barcoded samples for absolute traceability',
      'Quick turnaround times with digital report dispatch'
    ],
    preparationTips: [
      'Verify if your blood test requires mandatory fasting (e.g. Lipids, Glucose require 10-12 hours).',
      'Avoid high-fat meals and alcohol 24 hours prior.',
      'Inform the sample collection staff if you take blood thinners or diabetic medications.'
    ],
    duration: '3 - 24 Hours'
  },
  {
    id: 'srv-mri',
    name: 'High-Resolution 3T MRI Scan',
    description: 'Quiet, premium 3 Tesla Magnetic Resonance Imaging for high definition neurological and musculoskeletal imaging.',
    longDescription: 'Experience superior detail and elevated patient comfort with our state-of-the-art 3 Tesla Silent MRI system. This class-leading equipment offers ultra-high resolution imaging of the brain, spine, joints, and soft tissues with significantly reduced scan times and an extra-wide bore to minimize claustrophobia.',
    bannerImage: '/src/assets/images/mri_service_banner_1783333208527.jpg',
    benefits: [
      'Silent scan software reduces acoustic noise by 90%',
      'Exceptional diagnostic clarity for delicate neurological and spine structures',
      'Comfortable wide-bore gantry ideal for all body types and pediatric patients',
      'Specialized musculoskeletal software for athletic cartilage evaluation'
    ],
    preparationTips: [
      'Remove all metallic objects, jewelry, hairpins, watches, and credit cards before entering the room.',
      'Inform our clinicians if you have an artificial pacemaker, metallic implants, or orthopedic pins.',
      'Wear comfortable, loose-fitting cotton clothing without metal zippers or buttons.'
    ],
    duration: 'Same Day (Within 4 Hours)'
  },
  {
    id: 'srv-ct',
    name: '128-Slice Low-Dose CT Scan',
    description: 'Ultra-fast computed tomography with up to 80% reduced radiation dosage and multi-planar medical reconstructions.',
    longDescription: 'Our advanced 128-slice CT scanner delivers stunning multi-dimensional views of internal organs and vascular structures in seconds. Armed with AI-powered iterative reconstruction algorithms, it ensures pristine diagnostic image quality while reducing radiation exposure to the absolute minimum necessary.',
    bannerImage: '/src/assets/images/ct_service_banner_1783333224642.jpg',
    benefits: [
      'Ultra-rapid scanning: Full thorax/abdomen scan in less than 5 seconds',
      'Low-dose software reduces radiation exposure by up to 80%',
      'Cardiology packages for non-invasive coronary calcium scoring',
      'High-definition multi-planar joint and lung reconstructions'
    ],
    preparationTips: [
      'For contrast CT scans, please bring your recent Serum Creatinine report (not older than 15 days).',
      'For abdominal scans, you may be requested to fast for 4-6 hours prior.',
      'Be prepared to arrive 30-45 minutes earlier to consume oral contrast if requested by the radiologist.'
    ],
    duration: 'Within 4 Hours'
  },
  {
    id: 'srv-usg',
    name: 'Premium 4D Color Ultrasound',
    description: 'High-definition abdominal, pelvic, cardiac, and obstetric ultrasound with color Doppler flow mapping.',
    longDescription: 'Our ultrasound division is equipped with high-end premium color Doppler scanners. We perform a wide suite of general abdominal, pelvic, musculoskeletal, vascular doppler, and high-risk pregnancy 3D/4D obstetric evaluations under the strict guidance of board-certified radiologists.',
    bannerImage: '/src/assets/images/ultrasound_service_banner_1783333236486.jpg',
    benefits: [
      'Real-time vascular color flow analysis',
      'Radiologist-performed scan for immediate expert judgment',
      'High-frequency probes for exquisite superficial soft-tissue detail',
      'Warm gel application for a comfortable patient experience'
    ],
    preparationTips: [
      'For upper abdominal scans (liver, gallbladder), fast for 6-8 hours.',
      'For pelvic scans (uterus, bladder, prostate), drink 4-6 glasses of water and do NOT empty your bladder; a full bladder is necessary.',
      'Wear comfortable two-piece clothing for easy access to the scan area.'
    ],
    duration: 'Immediate (1 Hour)'
  },
  {
    id: 'srv-xray',
    name: 'Low-Exposure Digital X-Ray',
    description: 'Instant, crisp digital radiography with minimal radiation and high-definition bone structural detail.',
    longDescription: 'Our fully digital X-Ray imaging utilizes advanced flat-panel detectors which drastically reduce the radiation dose compared to conventional analog film radiography. Radiographs are available instantly on our PACs system, allowing immediate clinical consultation and digital delivery.',
    bannerImage: 'https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=1200',
    benefits: [
      'Minimal radiation exposure with maximum clarity',
      'No physical film waiting times; digital image available within 10 minutes',
      'Adjustable exposure settings optimized for pediatric and geriatric patients',
      'Digital contrast enhancement for subtle hairline fracture detection'
    ],
    preparationTips: [
      'No fasting is needed for routine chest or extremity X-Rays.',
      'Wear clothing that does not contain metallic snaps, decorative sequins, or heavy metal screen prints.',
      'Always inform the technician if there is any chance of pregnancy.'
    ],
    duration: '30 Minutes'
  },
  {
    id: 'srv-ecg',
    name: 'Advanced Cardiodiagnostics (ECG & TMT)',
    description: '12-lead Electrocardiograms, stress tests, and Holter monitoring overseen by cardiologists.',
    longDescription: 'Get precise indicators of heart health through our cardiology suite. We feature computer-analyzed high-fidelity 12-Lead ECGs, advanced Treadmill Stress Testing (TMT), Echocardiograms, and continuous ambulatory 24/48-Hour Holter monitoring to identify transient arrhythmias and ischemic heart conditions.',
    bannerImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200',
    benefits: [
      'High-precision 12-lead digital cardiographs',
      'Certified cardiologists validating stress test and echo results',
      'Safe, monitored environments for exercise stress testing',
      'Immediate diagnostic printouts for rapid clinical decision making'
    ],
    preparationTips: [
      'Avoid drinking cold water or exercising immediately prior to a resting ECG.',
      'For a Treadmill Test (TMT), wear comfortable athletic shoes and light clothes.',
      'Men may need to shave their chest to ensure optimal electrode adhesive contact.'
    ],
    duration: '1 Hour'
  },
  {
    id: 'srv-home',
    name: 'Premium Home Sample Collection',
    description: 'Safe, hygienic blood and urine collection at your doorstep by certified phlebotomists.',
    longDescription: 'Enjoy diagnostic convenience without compromising on clinical quality. Our Home Sample Collection service deploys trained, NABL-certified phlebotomists directly to your residence or office. Samples are safely sealed in temperature-controlled transport bags with live barcode tagging to guarantee sample integrity.',
    bannerImage: '/src/assets/images/home_collection_banner_1783333249935.jpg',
    benefits: [
      'Highly professional, gentle, and certified collection experts',
      'Strict cold-chain logistics ensures sample preservation',
      'Convenient early morning slots from 6:00 AM onwards',
      'Zero travel stress, ideal for bedridden, elderly, or busy individuals'
    ],
    preparationTips: [
      'Schedule your slot at least 12 hours in advance to secure your preferred morning time.',
      'Adhere to the prescribed fasting requirements prior to the technician\'s arrival.',
      'Ensure a clean, well-lit desk space with a comfortable chair is available for the procedure.'
    ],
    duration: 'Dependent on scheduled test'
  }
];

export const TEAM: TeamMember[] = [
  {
    name: 'Dr. Ananya Sharma',
    role: 'Chief Pathologist & Lab Director',
    qualification: 'MD, FRCPath (London), MBBS',
    experience: '18+ Years Experience',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
    specialty: 'Histopathology & Molecular Onco-pathology'
  },
  {
    name: 'Dr. Rajesh Mehta',
    role: 'Head of Radiology & Imaging',
    qualification: 'MD Radiology, DNB, Fellow in Cardiac Imaging (US)',
    experience: '15+ Years Experience',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300',
    specialty: 'High-Resolution 3T MRI & Cardiac CT'
  },
  {
    name: 'Dr. Sarah Mathews',
    role: 'Senior Consultant Radiologist',
    qualification: 'MD Radiology, MBBS',
    experience: '12+ Years Experience',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300',
    specialty: '3D/4D Obstetric & Fetal Medicine Ultrasound'
  },
  {
    name: 'Mr. David Vance',
    role: 'Senior Laboratory Quality Manager',
    qualification: 'M.Sc Medical Laboratory Technology, Lead Auditor ISO 15189',
    experience: '20+ Years Experience',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=300',
    specialty: 'NABL Accreditation & Laboratory Process Automation'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'r-1',
    name: 'Sandeep Malhotra',
    age: 52,
    gender: 'Male',
    location: 'Connaught Place',
    rating: 5,
    review: 'Extremely professional home collection. The phlebotomist, Vinay, was so gentle that I didn\'t feel the prick at all. Received my Comprehensive Diabetes package report by 6 PM on WhatsApp, with clean historical charts showing my progress. Highly recommended!',
    testTaken: 'Comprehensive Diabetes Screening',
    date: 'June 24, 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'r-2',
    name: 'Meenakshi Iyer',
    age: 38,
    gender: 'Female',
    location: 'Saket Metro Area',
    rating: 5,
    review: 'I had my first 3T MRI scan here. I was extremely nervous due to claustrophobia, but the staff was so patient. They explained the noise reduction and gave me panic buttons. The scanner had an extra-wide bore and played relaxing music. The report was extremely detailed.',
    testTaken: 'High-Resolution 3T MRI Scan',
    date: 'June 18, 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'r-3',
    name: 'Dr. Amit Verma',
    age: 45,
    gender: 'Male',
    location: 'Defense Colony',
    rating: 5,
    review: 'As a practicing cardiologist, I send all my patients here. Their blood report quality standards and calibration controls are truly world-class, matching NABL criteria perfectly. The digital dashboards make it very easy to track patient trends over months.',
    testTaken: 'Lipid Profile & Cardiac Markers',
    date: 'July 01, 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100'
  },
  {
    id: 'r-4',
    name: 'Priyanjali Sen',
    age: 65,
    gender: 'Female',
    location: 'Noida Sector 62',
    rating: 5,
    review: 'I booked the Senior Citizen health checkup for my mother. The home visit was seamless. The person arrived at exactly 6:30 AM as scheduled, fully masked and sanitized. They also printed the report in large bold font because I requested it. Wonderful customer focus.',
    testTaken: 'Senior Citizen Care Package',
    date: 'June 29, 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'NABL Certified Hematology Lab',
    category: 'Laboratory',
    imageUrl: '/src/assets/images/hematology_lab_g1_1783332848897.jpg',
    description: 'Fully automated diagnostic pipelines utilizing Roche and Beckman Coulter processing nodes.'
  },
  {
    id: 'g-2',
    title: 'Silent 3T Wide-Bore MRI Room',
    category: 'Equipment',
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
    description: 'Our premium quiet imaging suite designed for stress-free neurological and skeletal scans.'
  },
  {
    id: 'g-3',
    title: 'Executive Lounge & Reception',
    category: 'Reception',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    description: 'Comfortable waiting area with complimentary hot tea, coffee, Wi-Fi, and personalized billing.'
  },
  {
    id: 'g-4',
    title: 'Sterile Sample Collection Bay',
    category: 'Testing Rooms',
    imageUrl: '/src/assets/images/phlebotomy_bay_g4_1783332861632.jpg',
    description: 'Individually partitioned blood drawing units designed for maximum hygiene and patient privacy.'
  },
  {
    id: 'g-5',
    title: 'Radiologist Consultation Room',
    category: 'Staff',
    imageUrl: '/src/assets/images/radiology_consultation_g5_1783332875664.jpg',
    description: 'Our senior radiologists reviewing ultra-high-resolution CT reconstructions in real-time.'
  },
  {
    id: 'g-6',
    title: '128-Slice Low-Dose CT System',
    category: 'Equipment',
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600',
    description: 'Advanced helical scanner delivering multi-planar views with up to 80% dosage reduction.'
  }
];

export const ARTICLES: BlogArticle[] = [
  {
    id: 'art-1',
    title: 'Understanding Your Complete Blood Count (CBC) Report',
    category: 'Diagnostics',
    summary: 'A simple, comprehensive medical guide on how to read and understand CBC markers like RBC, Hemoglobin, WBC, and Platelets.',
    content: 'A Complete Blood Count (CBC) is one of the most common medical blood tests. It measures the cells that make up your blood: red blood cells, white blood cells, and platelets.\n\n### Why is a CBC Performed?\nYour doctor may order a CBC as part of a routine checkup, or to: \n- Diagnose anemia (low red blood cells)\n- Screen for infections (high white blood cells)\n- Evaluate bleeding or clotting disorders (abnormal platelet counts)\n\n### Key Parameters Explained:\n1. **Hemoglobin (Hb):** The iron-rich protein in red blood cells that carries oxygen. Low levels indicate anemia.\n2. **White Blood Cell (WBC) Count:** The defenders of your immune system. High levels often point to an active infection or inflammation.\n3. **Platelet Count:** Essential for blood clotting. Low levels can lead to easy bruising or bleeding, while high levels can increase clotting risks.\n\nRegular checkups are crucial to mapping your base levels and maintaining longevity.',
    author: 'Dr. Ananya Sharma',
    authorRole: 'Chief Pathologist',
    date: 'June 28, 2026',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1584515901367-f1c2a123c004?auto=format&fit=crop&q=80&w=600',
    tags: ['Blood Test', 'Pathology', 'Anemia', 'Prevention']
  },
  {
    id: 'art-2',
    title: 'HbA1c vs. Blood Sugar: What is the Real Difference?',
    category: 'Prevention',
    summary: 'Understand why the HbA1c test is the gold standard for tracking diabetic trends over basic daily finger-prick testing.',
    content: 'When managing diabetes, you\'ll hear about two main tests: fasting blood glucose and HbA1c. But what\'s the actual clinical difference?\n\n### Fasting Blood Sugar (FBS)\nFBS measures the amount of glucose in your blood after fasting for at least 8 hours. It is a "snapshot" of your sugar levels at that precise moment. It can fluctuate heavily based on stress, your last meal, or poor sleep.\n\n### HbA1c (Glycated Hemoglobin)\nHbA1c, on the other hand, measures the percentage of your hemoglobin that is coated with sugar. Since red blood cells live for about 120 days, HbA1c reflects your average blood glucose levels over the **past 3 months**.\n\n### Why both are important:\n- FBS shows how you are doing today.\n- HbA1c tells the real story of your overall metabolic control. It is unaffected by daily fluctuations and is highly reliable for detecting pre-diabetes early.',
    author: 'Dr. Ananya Sharma',
    authorRole: 'Chief Pathologist',
    date: 'June 15, 2026',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=600',
    tags: ['Diabetes', 'HbA1c', 'Sugar Test', 'Metabolic Health']
  },
  {
    id: 'art-3',
    title: 'The Silent Epidemic: Vitamin D Deficiency & Bone Loss',
    category: 'Wellness',
    summary: 'Over 70% of urban populations suffer from Vitamin D deficiency. Learn about the risks, diagnostic markers, and solutions.',
    content: 'Despite living in sunny environments, Vitamin D deficiency has emerged as a global silent epidemic. Since Vitamin D behaves more like a hormone than a simple vitamin, its deficiency affects almost every organ system.\n\n### Primary Symptoms:\n- Persistent fatigue and muscle weakness\n- Chronic bone and joint pain\n- Frequent hair fall\n- Recurrent colds due to weakened immunity\n\n### Long-Term Risks:\nUnmanaged Vitamin D deficiency impairs calcium absorption, leading to osteopenia, osteoporosis, and increased risk of fractures. It has also been linked to high blood pressure and depressive disorders.\n\n### Action Plan:\nGet a simple **25-Hydroxy Vitamin D blood test** to evaluate your levels. Safe ranges are between 30-100 ng/mL. Supplementation should always be directed by a doctor based on your exact test values.',
    author: 'Dr. Amit Verma',
    authorRole: 'Consultant Cardiologist',
    date: 'May 24, 2026',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    tags: ['Vitamin D', 'Bone Health', 'Immunity', 'Prevention']
  },
  {
    id: 'art-4',
    title: 'Demystifying the 3T MRI: Quiet, Comfortable, and Precise',
    category: 'Diagnostics',
    summary: 'A complete overview of how 3 Tesla MRI scanners work, what to expect during your appointment, and why tesla strength matters.',
    content: 'Magnetic Resonance Imaging (MRI) is a critical non-invasive scanning technology. If your doctor has requested an MRI, they may have specified a **3T MRI**. Here is why that choice matters.\n\n### What does "3T" mean?\nThe "T" stands for Tesla, which is the unit of measurement for magnetic field strength. A 3T MRI is twice as powerful as standard 1.5T scanners and 15 times more powerful than open MRI scanners. \n\n### Key Benefits:\n1. **Extreme Resolution:** Detects micro-tears in ligaments, early stroke tissues, and microscopic brain lesions.\n2. **Quiet Scans:** Modern 3T machines feature acoustic noise-reduction hardware that drops scanning clatter by up to 90%.\n3. **Shorter Scan Times:** Stronger magnetic fields align protons faster, reducing your time in the scanner tube.\n\nIf you suffer from claustrophobia, our wide-bore design and calming headwear system ensure an extremely serene experience.',
    author: 'Dr. Rajesh Mehta',
    authorRole: 'Head of Radiology',
    date: 'May 10, 2026',
    readTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600',
    tags: ['MRI Scan', 'Radiology', '3T MRI', 'Neurology']
  },
  {
    id: 'art-5',
    title: 'Fatty Liver Disease: The Warning Signs and LFT Markers',
    category: 'Nutrition',
    summary: 'Non-Alcoholic Fatty Liver Disease (NAFLD) is rising rapidly. Learn the critical Liver Function Test enzyme markers to watch.',
    content: 'Fatty liver disease occurs when excess fat accumulates inside liver cells. Often presenting with absolutely no symptoms in its early stages, it is usually discovered through routine biochemistry blood tests.\n\n### The Critical LFT Indicators:\n- **SGPT (ALT):** Alanine Aminotransferase is a liver-specific enzyme. Elevating values are the first indicator of liver cell inflammation.\n- **SGOT (AST):** Aspartate Aminotransferase. While present in muscle too, high AST combined with high ALT signals liver stress.\n- **GGT:** Gamma-Glutamyl Transferase. An extremely sensitive marker of bile duct health and liver injury.\n\n### Prevention Tips:\nReduce refined sugars, perform moderate cardiovascular exercise for 150 minutes weekly, and monitor your metabolic markers yearly with an Executive Full Body screen.',
    author: 'Dr. Ananya Sharma',
    authorRole: 'Chief Pathologist',
    date: 'April 22, 2026',
    readTime: '5 min read',
    imageUrl: 'https://images.unsplash.com/photo-1581091919816-7da08479a34a?auto=format&fit=crop&q=80&w=600',
    tags: ['Liver Health', 'LFT Test', 'Fatty Liver', 'Biochemistry']
  },
  {
    id: 'art-6',
    title: 'Low-Dose CT Scans: Maximizing Detail, Minimizing Dose',
    category: 'Diagnostics',
    summary: 'How modern AI algorithms and 128-slice configurations allow high-fidelity chest scans with minimal radiation.',
    content: 'Computed Tomography (CT) combines a series of X-ray images taken from different angles to create cross-sectional views. A common concern is radiation. However, modern medical engineering has solved this.\n\n### AI Iterative Reconstruction\nOur 128-Slice scanner utilizes artificial intelligence to reconstruct crisp images from minimal raw scanner data. This enables the machine to reduce overall X-Ray output while delivering outstanding high-definition diagnostic views.\n\n### When is a CT scan crucial?\n- Evaluating lung nodules and airway passages\n- Spotting blood clots in pulmonary vessels\n- Multi-planar bone reconstructions for joint surgery\n\nOur clinic strictly adheres to the ALARA (As Low As Reasonably Achievable) radiation safety guidelines.',
    author: 'Dr. Rajesh Mehta',
    authorRole: 'Head of Radiology',
    date: 'April 05, 2026',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600',
    tags: ['CT Scan', 'Radiology', 'Radiation Safety', 'Lung Health']
  },
  {
    id: 'art-7',
    title: 'Cardiac Markers: Spotting Heart Health Risk Long Before a Crisis',
    category: 'Heart Health',
    summary: 'Beyond simple cholesterol: learn about advanced biomarkers like hs-CRP, Apolipoproteins, and Homocysteine.',
    content: 'Many cardiovascular events occur in patients who have seemingly normal cholesterol levels. That\'s why advanced cardiology has moved beyond basic Lipids.\n\n### The Advanced Cardiac Biomarkers:\n1. **hs-CRP (High-Sensitivity C-Reactive Protein):** Measures low-level systemic inflammation within your blood vessels. Highly predictive of plaque rupture.\n2. **Apolipoprotein A1 & B (Apo A / Apo B):** Evaluates the exact count of atherogenic (plaque-forming) particles versus cardioprotective ones. Much more reliable than standard LDL.\n3. **Homocysteine:** An amino acid. High levels damage blood vessel linings, accelerating arterial hardening.\n\nEvaluating these markers allows proactive preventative cardiology to reverse cardiovascular plaque before an incident.',
    author: 'Dr. Amit Verma',
    authorRole: 'Consultant Cardiologist',
    date: 'March 18, 2026',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
    tags: ['Cardiology', 'Heart Health', 'hs-CRP', 'Lipid Profile']
  },
  {
    id: 'art-8',
    title: 'The Ultimate Checklist for Medical Test Preparation',
    category: 'Lifestyle',
    summary: 'A simple cheat sheet on how to prepare for common tests (fasting, water consumption, medication logs) to get 100% accurate results.',
    content: 'Did you know that drinking morning tea or taking a multi-vitamin before a blood test can skew your diagnostic results? To guarantee clinical accuracy, follow these simple preparation rules.\n\n### Fasting Rules:\n- **10-12 Hours Fasting:** Crucial for Lipids and Fasting Sugar. Water is permitted and actually encouraged to prevent dehydration, which concentrates blood parameters.\n- **No fasting:** Required for CBC, HbA1c, Thyroid, or Vitamin D.\n\n### Medication Guidelines:\n- Always discuss with your doctor whether to skip morning blood pressure, heart, or thyroid medications. Typically, thyroid tablets should be swallowed **after** the blood drawing.\n\n### Hydration:\n- Drink plenty of water before a blood test. It plumps up your veins, making the blood draw much faster and completely painless.',
    author: 'Mr. David Vance',
    authorRole: 'Lab Quality Manager',
    date: 'March 01, 2026',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1584515901367-f1c2a123c004?auto=format&fit=crop&q=80&w=600',
    tags: ['Testing Tips', 'Fasting', 'Diagnostics', 'Lab Quality']
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I book a home sample collection appointment?',
    answer: 'Booking a home collection is extremely simple. You can click any "Book Appointment" button on this website, select the "Home Sample Collection" option, input your address, preferred date and morning time slot, and our NABL-certified phlebotomist will arrive right at your doorstep. Alternatively, you can WhatsApp us or Call us directly using the fast-actions in the top menu.',
    category: 'Home Collection'
  },
  {
    id: 'faq-2',
    question: 'What is the required fasting duration for blood tests?',
    answer: 'Standard metabolic tests (such as Fasting Blood Sugar, Lipid Profile, GTT, and certain advanced hormonal profiles) require a strict 10 to 12 hours of overnight fasting. You should not consume any food, milk, tea, coffee, juice, or alcohol during this time. Drinking plain water is permitted and highly recommended to maintain vascular hydration.',
    category: 'Preparations'
  },
  {
    id: 'faq-3',
    question: 'How and when will I receive my diagnostic reports?',
    answer: 'Most pathology and blood test reports are delivered within 6 to 12 hours of sample collection. Imaging reports (such as CT, MRI, and Ultrasound scans) are finalized and reviewed by senior radiologists within 4 hours. All reports are immediately sent to your registered Email and WhatsApp, and are also available via a secure digital download on our cloud portal. Physical copies can be collected from our branches at any time.',
    category: 'Booking & Reports'
  },
  {
    id: 'faq-4',
    question: 'Is Apex Diagnostic Center NABL accredited?',
    answer: 'Yes, Apex Diagnostic Center and laboratories are fully accredited by the National Accreditation Board for Testing and Calibration Laboratories (NABL) in accordance with the stringent ISO 15189 standards. This represents the gold-standard accreditation for quality, precision, and reliable calibration in medical testing.',
    category: 'General'
  },
  {
    id: 'faq-5',
    question: 'Can I drink tea or coffee before a fasting blood test?',
    answer: 'No. Tea, coffee, green tea, herbal infusions, and energy drinks contain active compounds like caffeine and sugars that alter blood sugar readings, kidney metabolic rates, and gastric enzymes. Only plain water is allowed during your fasting period.',
    category: 'Preparations'
  },
  {
    id: 'faq-6',
    question: 'Are there any additional charges for Home Sample Collection?',
    answer: 'Our Home Sample Collection is completely FREE of cost for all bookings above ₹999, and for all pre-booked Health Packages (like Executive Full Body, Diabetes Check, etc.). For small routine individual tests below ₹999, a nominal travel convenience fee of ₹150 is charged.',
    category: 'Home Collection'
  },
  {
    id: 'faq-7',
    question: 'Do I need a doctor\'s prescription to get tested?',
    answer: 'For routine wellness panels, basic blood checks, vitamin tests, and health packages, a prescription is NOT required. You can self-book these to proactively monitor your health. However, for specialized advanced radiological imaging (such as Contrast CT, Contrast MRI, or prenatal ultrasounds), a formal registered physician\'s prescription is legally mandatory.',
    category: 'General'
  },
  {
    id: 'faq-8',
    question: 'How do I cancel or reschedule my booked appointment?',
    answer: 'You can reschedule or cancel your scheduled appointment up to 2 hours before the slot free of charge. Simply call our customer support helpline at +91 11 4099 8800 or send a quick message to our automated WhatsApp assistance at +91 9999 088 123 with your booking ID.',
    category: 'Booking & Reports'
  },
  {
    id: 'faq-9',
    question: 'What safety and hygiene measures do your home phlebotomists follow?',
    answer: 'Our home care phlebotomists adhere to strict medical sanitization protocols. They wear fresh surgical masks, utilize hand sanitizers immediately before setting up the kit, use 100% single-use sterile vacuum needles (Vacutainers), and safely seal your barcoded blood tubes in biohazard transport containers right in front of you.',
    category: 'Home Collection'
  },
  {
    id: 'faq-10',
    question: 'Should I stop taking my daily routine medications before a blood test?',
    answer: 'Generally, you should continue taking your routine medications (like blood pressure or cholesterol pills) unless your doctor advises otherwise. However, if you are getting thyroid tests, do NOT take your morning thyroid pill until after your blood is drawn. For diabetic tests, discuss insulin dosages with your physician prior to fasting.',
    category: 'Preparations'
  },
  {
    id: 'faq-11',
    question: 'Is parking available at your diagnostic centers?',
    answer: 'Yes, all of our branches feature ample dedicated ground parking and complimentary valet parking services for patients to ensure a highly stress-free clinic experience.',
    category: 'General'
  },
  {
    id: 'faq-12',
    question: 'How does a 3T MRI compare to standard MRI scans?',
    answer: 'Our 3 Tesla (3T) MRI scanner uses a magnetic field that is twice as strong as standard 1.5T scanners. This delivers ultra-high-definition structural detail (critical for spine, joints, brain lesions), drastically cuts down overall scan times by 50%, and includes Silent Scan software that eliminates loud banging noises.',
    category: 'General'
  },
  {
    id: 'faq-13',
    question: 'Can I pay online or in-cash during Home Sample Collection?',
    answer: 'Yes! We support multiple convenient payment options. You can pay securely online via UPI, Credit/Debit cards, Net Banking at the time of booking, or you can pay cash or scan a UPI QR code carried by our phlebotomist at your home.',
    category: 'Home Collection'
  },
  {
    id: 'faq-14',
    question: 'What is the preparation required for an Ultrasound of the Abdomen?',
    answer: 'For Ultrasound Abdomen (Upper), you must fast for 6-8 hours to reduce bowel gas and allow gallbladder expansion. For Ultrasound Pelvis (Lower), you must drink 4-6 glasses of water and hold your urine to fully inflate the bladder, which acts as an acoustic window for high-resolution imaging.',
    category: 'Preparations'
  },
  {
    id: 'faq-15',
    question: 'Do you offer Corporate or Employee Health Wellness screenings?',
    answer: 'Yes! We partner with over 250+ leading enterprises to offer bespoke, tax-saving corporate health screening programs, annual employee physical checks, and pre-employment health checks. Please contact our corporate desk at corporate@apexdiagnostics.com for custom pricing quotes.',
    category: 'General'
  }
];

export const BRANCHES: Branch[] = [
  {
    id: 'br-head',
    name: 'Apex Headquarter & Imaging Center',
    address: 'E-45, Medical Enclave, near AIIMS Outer Ring Road, Safdarjung Development Area, New Delhi - 110029',
    phone: '+91 11 4099 8800',
    email: 'info@apexdiagnostics.com',
    workingHours: {
      weekdays: '6:30 AM - 9:00 PM',
      saturday: '6:30 AM - 8:00 PM',
      sunday: '7:00 AM - 2:00 PM'
    },
    manager: 'Dr. Vivek Khurana (Medical Superintendent)',
    mapsUrl: 'https://maps.google.com/?q=AIIMS+New+Delhi'
  },
  {
    id: 'br-west',
    name: 'Apex Diagnostic Clinic - West Delhi',
    address: 'B-12, Main Pusa Road, Metro Pillar 118, Rajouri Garden, New Delhi - 110027',
    phone: '+91 11 4099 8811',
    email: 'west@apexdiagnostics.com',
    workingHours: {
      weekdays: '6:30 AM - 8:30 PM',
      saturday: '6:30 AM - 8:00 PM',
      sunday: '7:00 AM - 1:00 PM'
    },
    manager: 'Mrs. Shweta Rastogi (Branch Admin)',
    mapsUrl: 'https://maps.google.com/?q=Rajouri+Garden+Metro'
  },
  {
    id: 'br-north',
    name: 'Apex Laboratories - North Delhi',
    address: 'D-4, Model Town Phase II, Main Vyapar Marg, near Model Town Metro Station, Delhi - 110009',
    phone: '+91 11 4099 8822',
    email: 'north@apexdiagnostics.com',
    workingHours: {
      weekdays: '7:00 AM - 8:30 PM',
      saturday: '7:00 AM - 7:30 PM',
      sunday: '7:00 AM - 12:30 PM'
    },
    manager: 'Mr. Ramanuj Prasad (Lab In-charge)',
    mapsUrl: 'https://maps.google.com/?q=Model+Town+Metro'
  }
];
