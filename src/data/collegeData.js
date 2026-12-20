export const COLLEGE_INFO = {
  name: 'Marvel College',
  subtitle: 'An Exclusive Commerce & Finance College',
  fullTitle: 'Marvel College of Commerce & Finance',
  established: 2014,
  address:
    'Setharam Nilayam, Sankara Matam Road, Opp. Bansal Classes, Visakhapatnam, Andhra Pradesh - 530016',
  phones: ['7569372766', '7382269287', '8328472009'],
  taglineTelugu: 'Mana daggara classes vinte, inka ekkadiki vellaru!',
  taglineSub: 'MARVEL - Ikkada classes vere LEVEL!',
};

export const STATS = [
  { value: '2014', label: 'Marvel Academy Established' },
  { value: '16+ Yrs', label: 'Senior Faculty Experience' },
  { value: '100%', label: 'Commerce & Finance Focus' },
  { value: '500+', label: 'CA & CMA Success Stories' },
];

export const VISION_PILLS = [
  'Stress-Free Education System',
  'Future-Ready Finance Professionals',
  'Holistic Student Development',
  'Experienced Academicians',
];

export const VISION_DETAILS = {
  vision:
    'Marvel College of Commerce & Finance is set up by a team of qualified and experienced academicians to create future-ready finance professionals. We focus on the holistic development of students through a stress-free education system.',
  mission: [
    {
      title: 'Conceptual Mastery Over Rote Learning',
      desc: 'Every Accountancy, Taxation, Costing, and Economics topic is taught from first principles so students understand the "why" behind every rule and standard.',
    },
    {
      title: 'Integrated Academic + Professional Pathway',
      desc: 'Students seamlessly pair Intermediate (MEC/CEC) or Regular B.Com/BBA degrees with CA, CMA, IPMAT, and CLAT preparation under one roof.',
    },
    {
      title: 'Safe, Supportive & Stress-Free Campus',
      desc: 'With well-ventilated classrooms, CCTV surveillance, comfortable seating, and separate own hostels for boys and girls, students focus purely on growth.',
    },
    {
      title: 'Beyond Textbooks: Leadership & Real-World Exposure',
      desc: 'Guest lectures by practicing CAs/CMAs, entrepreneurship programmes, industrial trips, sports, trekking, and college fests build well-rounded leaders.',
    },
  ],
  campusSpecs: [
    { label: 'Location', value: 'Setharam Nilayam, Sankara Matam Road, Visakhapatnam - 530016' },
    { label: 'Classrooms', value: 'Spacious, well-ventilated rooms with ergonomic seating' },
    { label: 'Security', value: '24/7 CCTV surveillance and dedicated administrative support' },
    { label: 'Hostels', value: 'Separate own hostel facilities for boys and girls' },
  ],
};

export const COURSES = [
  {
    slug: 'intermediate',
    category: 'Intermediate',
    title: 'Intermediate (MEC & CEC)',
    shortTitle: 'MEC & CEC Intermediate',
    badge: '2-Year Junior College + Integrated Coaching',
    tagline: 'Build an unshakeable commerce foundation right after 10th class.',
    description:
      'Strong academic foundation in Mathematics, Economics, Civics, and Commerce with optional integrated competitive coaching for CA, CMA, IPMAT & CLAT.',
    eligibility: '10th Class / SSC / CBSE / ICSE Pass',
    duration: '2 Years (Junior & Senior Intermediate)',
    items: [
      'MEC & CEC — Regular',
      'MEC & CEC — Integrated with CA / CMA / IPMAT / CLAT',
    ],
    tracks: [
      {
        name: 'MEC & CEC — Regular',
        details:
          'Focused board exam preparation with concept-oriented teaching, weekly assessments, and stress-free mentorship.',
      },
      {
        name: 'MEC & CEC — Integrated (CA / CMA / IPMAT / CLAT)',
        details:
          'Seamless dual preparation combining Intermediate board syllabus with Foundation-level CA, CMA, IIM IPMAT, and CLAT entrance coaching.',
      },
    ],
    subjects: [
      'Accountancy & Financial Basics',
      'Commerce & Business Studies',
      'Economics (Micro & Macro)',
      'Mathematics (MEC) / Civics (CEC)',
      'English & Second Language',
      'Foundation Aptitude & Legal/Logical Reasoning (Integrated)',
    ],
    highlights: [
      'Strong foundation in Accountancy and Business Studies from Day 1',
      'Regular tests, assessments, and individual performance analysis',
      'Separate own hostels for boys and girls with CCTV security',
      'Dedicated faculty mentorship and parent progress updates',
    ],
  },
  {
    slug: 'ca',
    category: 'Professional',
    title: 'Chartered Accountancy (CA)',
    shortTitle: 'Chartered Accountancy (CA)',
    badge: 'ICAI Professional Programme',
    tagline: 'Master Financial Accounting, Taxation, Audit & Corporate Law.',
    description:
      'Comprehensive, exam-oriented coaching for India’s premier Chartered Accountancy designation across Foundation, Intermediate, and Final levels.',
    eligibility: '10+2 / Intermediate (Foundation) or Graduate (Direct Entry)',
    duration: 'Foundation • Intermediate • Final',
    items: [
      'CA Foundation — Complete Concept & Mock Test Series',
      'CA Intermediate — Group 1 & Group 2 Coaching',
      'CA Final — Advanced Financial & Strategic Mentorship',
    ],
    tracks: [
      {
        name: 'CA Foundation',
        details:
          '4-paper intensive coaching covering Accounting, Business Laws, Quantitative Aptitude, and Business Economics.',
      },
      {
        name: 'CA Intermediate (Group I & II)',
        details:
          'Deep-dive classes in Advanced Accounting, Corporate & Other Laws, Taxation, Cost & Management Accounting, Auditing, and FM-SM.',
      },
      {
        name: 'CA Final',
        details:
          'Expert-led preparation with case-study discussions, RTP/MTP workshops, and professional exam strategy.',
      },
    ],
    subjects: [
      'Financial & Advanced Accounting',
      'Direct & Indirect Taxation (GST)',
      'Corporate & Business Laws',
      'Cost & Management Accounting',
      'Auditing & Assurance',
      'Financial Management & Strategic Management',
    ],
    highlights: [
      'Taught by Prof. Bhuvan Vijay Sir (16+ yrs) & Prof. Raghu Ram Sir (13+ yrs)',
      'Regular B.Com / BBA degree offered to CA students at very low fee + scholarships',
      'Revision marathons, mock exams, and one-on-one doubt clearing',
      'Proven track record of rankers and qualifiers since 2014',
    ],
  },
  {
    slug: 'cma',
    category: 'Professional',
    title: 'Cost & Management Accountancy (CMA)',
    shortTitle: 'Cost & Management Accountancy (CMA)',
    badge: 'ICMAI Professional Programme',
    tagline: 'Become a strategic Cost, Management & Finance specialist.',
    description:
      'Focused, rank-oriented coaching for Cost & Management Accountancy across Foundation, Intermediate, and Final levels led by practicing CMA faculty.',
    eligibility: '10+2 / Intermediate (Foundation) or Graduate (Intermediate)',
    duration: 'Foundation • Intermediate • Final',
    items: [
      'CMA Foundation — Core Fundamentals & Practice',
      'CMA Intermediate — Group 1 & Group 2',
      'CMA Final — Strategic Cost & Financial Management',
    ],
    tracks: [
      {
        name: 'CMA Foundation',
        details:
          'Structured grounding in Fundamentals of Business Laws, Financial & Cost Accounting, Business Mathematics & Statistics, and Economics.',
      },
      {
        name: 'CMA Intermediate (Group I & II)',
        details:
          'Comprehensive coverage of Cost Accounting, Financial Accounting, Direct & Indirect Taxation, Operations Management, and Corporate Accounting.',
      },
      {
        name: 'CMA Final',
        details:
          'Specialized training in Corporate Laws, Strategic Financial Management, Strategic Cost Management, and Cost & Management Audit.',
      },
    ],
    subjects: [
      'Cost & Management Accounting',
      'Financial Accounting & Corporate Reporting',
      'Direct & Indirect Taxation',
      'Operations & Strategic Management',
      'Corporate Laws & Compliance',
      'Cost & Management Audit',
    ],
    highlights: [
      'Learn directly from qualified CMA academicians (Prof. Bhuvan Vijay & Prof. Raghu Ram)',
      'Regular B.Com / BBA degree offered to CMA students at very low fee + scholarships',
      'Concept-oriented teaching with practical industry case studies',
      'Consistent top results across Foundation, Inter & Final',
    ],
  },
  {
    slug: 'degree',
    category: 'Degree & PG',
    title: 'B.Com, BBA & Specialized Accounting & Taxation',
    shortTitle: 'B.Com / M.Com / MBA & Taxation',
    badge: 'Degree & Practical Career Courses',
    tagline: 'Bridge university degrees with real-world accounting & taxation.',
    description:
      'Regular B.Com & BBA programmes at very low fee for CA/CMA students, plus specialized practical accounting and taxation training for B.Com, M.Com & MBA students.',
    eligibility: 'Intermediate Pass (for B.Com/BBA) or Pursuing/Completed Degree/PG',
    duration: '3 Years (Degree) / Short-Term Specialized Modules',
    items: [
      'Regular B.Com & BBA Programmes for CA/CMA Students at Low Fee',
      'Specialized Accounting & Taxation Courses for B.Com, M.Com & MBA Students',
    ],
    tracks: [
      {
        name: 'Regular B.Com & BBA (for CA/CMA Students)',
        details:
          'Offered at a very low fee with scholarships for eligible CA/CMA students so you earn a regular degree alongside your professional qualification.',
      },
      {
        name: 'Specialized Accounting & Taxation',
        details:
          'Hands-on practical training in GST, Income Tax, Tally/Accounting workflows, TDS, and corporate compliance for B.Com, M.Com & MBA students.',
      },
    ],
    subjects: [
      'Practical Financial Accounting',
      'GST & Indirect Tax Filing',
      'Income Tax & TDS Computation',
      'Corporate Law & ROC Compliance',
      'Financial Management & Analysis',
      'Personality Development & Interview Readiness',
    ],
    highlights: [
      'Very low fee & scholarships for eligible CA/CMA students',
      'Guest lectures by CA, CMA & industry professionals',
      'Placement-ready practical accounting & taxation skills',
      'Dedicated faculty & administrative support',
    ],
  },
];

export const WHY_FEATURES = [
  {
    title: 'Academic Excellence',
    points: [
      'Strong foundation in Accountancy and Business Studies',
      'Concept-oriented teaching methodology',
      'Regular tests, assessments and performance analysis',
      'Experienced faculty with professional examination expertise',
    ],
  },
  {
    title: 'Campus & Facilities',
    points: [
      'Spacious, well-ventilated classrooms',
      'Comfortable seating and student-friendly campus',
      'CCTV surveillance and secure campus',
      'Separate own hostel for boys and girls',
      'Dedicated faculty and administrative support',
    ],
  },
  {
    title: 'Holistic Growth',
    points: [
      'Personality development sessions',
      'Leadership and teamwork activities',
      'Entrepreneurship and business awareness programmes',
      'Guest lectures by CA, CMA and industry professionals',
      'Extra-curricular activities: Industrial Trips, Beach & Outdoor Activities, Sports, Trekking, College Fest etc.',
    ],
  },
];

export const FACULTY = [
  {
    initials: 'BV',
    photo: '/images/bhuvan-vijay-sir.jpg',
    name: 'Prof. Bhuvan Vijay Sir',
    qualifications: 'CMA, M.Com, UGC NET',
    experience: '16 years of teaching experience',
    bio: 'Co-founder of Marvel Academy (Est. 2014). Known for breaking down complex accounting standards, costing models, and financial management into crystal-clear, exam-ready frameworks.',
    subjects: [
      'Financial Accounting',
      'Cost & Management Accounting',
      'Financial Management',
    ],
  },
  {
    initials: 'RR',
    photo: '/images/raghu-ram-sir.jpg',
    name: 'Prof. Raghu Ram Sir',
    qualifications: 'CMA, M.Com',
    experience: '13 years of teaching experience',
    bio: 'Co-founder of Marvel Academy. Specializes in Direct & Indirect Taxation, Corporate Law, and Auditing with practical real-world case studies and structured revision techniques.',
    subjects: ['Taxation', 'Corporate Law', 'Audit'],
  },
];

export const CAREERS = [
  {
    title: 'Chartered Accountant (CA)',
    desc: 'Lead statutory audits, taxation, and financial advisory at top firms and corporates.',
    pathway: 'Intermediate (MEC/CEC) → CA Foundation → CA Inter → Articleship → CA Final',
  },
  {
    title: 'Cost Accountant (CMA)',
    desc: 'Drive strategic cost management, pricing, and operational efficiency.',
    pathway: 'Intermediate → CMA Foundation → CMA Inter → Practical Training → CMA Final',
  },
  {
    title: 'Corporate Finance',
    desc: 'Manage capital structure, treasury, M&A, and corporate financial planning.',
    pathway: 'B.Com / BBA / MBA / CA / CMA → Financial Analyst → CFO Track',
  },
  {
    title: 'Banking & Investment',
    desc: 'Build high-growth careers in investment banking, equity research, and wealth management.',
    pathway: 'MEC / BBA / B.Com + Finance Certifications → Banking & Capital Markets',
  },
  {
    title: 'Entrepreneurship',
    desc: 'Launch and scale ventures backed by deep financial literacy and business acumen.',
    pathway: 'Business Studies + Practical Taxation & Accounting + Leadership Mentorship',
  },
  {
    title: 'Business Management',
    desc: 'Step into leadership roles across global enterprises and consulting.',
    pathway: 'MEC / CEC Integrated (IPMAT / CLAT) → BBA / MBA → Management Leadership',
  },
];

export const RESULTS_DATA = [
  {
    title: 'CMA Foundation & Intermediate Qualifiers',
    count: '300+ Qualifiers',
    desc: 'Consistent batch-after-batch selections in ICMAI Foundation and Intermediate examinations with subject exemptions in Costing, Accounting & Taxation.',
  },
  {
    title: 'CA Foundation & Intermediate Achievers',
    count: '200+ Achievers',
    desc: 'Strong conceptual grounding leading to high first-attempt clearance rates in ICAI Foundation and Intermediate Group I & II.',
  },
  {
    title: 'Board & Degree Toppers',
    count: '95%+ Distinctions',
    desc: 'Intermediate MEC & CEC students achieving state-level distinctions in Accountancy, Commerce, Economics, and Mathematics.',
  },
];

export const BLOG_POSTS = [
  {
    id: 'mec-vs-cec',
    category: 'Intermediate',
    date: 'Academic Guide',
    title: 'MEC vs CEC After 10th: Which Stream Should Commerce Aspirants Choose?',
    summary:
      'A clear breakdown of subjects, career pathways (CA, CMA, IPMAT, CLAT, B.Com), and how to pick the right Intermediate combination.',
    content:
      'Choosing between MEC (Mathematics, Economics, Commerce) and CEC (Civics, Economics, Commerce) depends on your analytical comfort and target entrance exams. MEC keeps quantitative doors like IIM IPMAT, Actuarial Science, and CA Foundation Quantitative Aptitude effortless, while CEC is ideal for students targeting CLAT, Civil Services, Corporate Law, and Management. At Marvel College, both streams are available in Regular and Integrated modes.',
  },
  {
    id: 'ca-cma-with-degree',
    category: 'CA & CMA',
    date: 'Career Strategy',
    title: 'How to Pursue CA or CMA Alongside a Regular B.Com / BBA Degree',
    summary:
      'Why earning a regular university degree alongside CA/CMA protects your timeline and boosts corporate placement opportunities.',
    content:
      'Many professional students focus solely on CA or CMA and miss out on having a formal undergraduate degree early in their career. Marvel College solves this by offering regular B.Com and BBA programmes to CA/CMA students at a very low fee, plus scholarships for eligible students — with synchronized timetables so neither exam suffers.',
  },
  {
    id: 'stress-free-prep',
    category: 'Study Tips',
    date: 'Student Wellness',
    title: 'Concept-Oriented Learning: Cracking Professional Exams Without Burnout',
    summary:
      'How Marvel’s stress-free education system replaces last-minute cramming with weekly assessments and clarity.',
    content:
      'Professional exams like CA and CMA test application, not memorization. Our faculty focus on building foundational clarity in Financial Accounting, Costing, Taxation, and Law from Day 1, supported by regular tests, performance analysis, and approachable mentorship.',
  },
  {
    id: 'taxation-skills',
    category: 'Degree & PG',
    date: 'Industry Skills',
    title: 'Why Practical GST & Income Tax Skills Matter for B.Com, M.Com & MBA Graduates',
    summary:
      'Bridging the gap between university theory and real-world corporate accounting & tax compliance.',
    content:
      'Employers expect commerce graduates to know how GST returns, TDS computations, and financial statements work in practice. Our Specialized Accounting & Taxation courses equip B.Com, M.Com, and MBA students with hands-on industry readiness.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    category: 'Campus',
    title: 'Setharam Nilayam Academic Block',
    desc: 'Our dedicated commerce & finance campus on Sankara Matam Road, Visakhapatnam.',
  },
  {
    id: 2,
    category: 'Campus',
    title: 'Spacious & Well-Ventilated Classrooms',
    desc: 'Comfortable seating and focused learning environment with 24/7 CCTV security.',
  },
  {
    id: 3,
    category: 'Academics',
    title: 'Concept-Oriented Faculty Sessions',
    desc: 'Interactive Accountancy, Costing, and Taxation lectures by Prof. Bhuvan Vijay & Prof. Raghu Ram.',
  },
  {
    id: 4,
    category: 'Academics',
    title: 'CA / CMA Guest Lectures & Workshops',
    desc: 'Industry professionals sharing real-world audit, corporate finance, and career insights.',
  },
  {
    id: 5,
    category: 'Student Life',
    title: 'Industrial Trips & Corporate Visits',
    desc: 'Hands-on exposure to business operations, manufacturing units, and finance departments.',
  },
  {
    id: 6,
    category: 'Student Life',
    title: 'Beach & Outdoor Activities, Sports & Trekking',
    desc: 'Stress-free holistic growth through Visakhapatnam beach outings, sports, trekking, and College Fest.',
  },
];
