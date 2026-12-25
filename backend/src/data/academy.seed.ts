import type {
  AcademyInfo,
  CourseDomain,
  Division,
  StoredReview,
} from '../types/academy.js';

export const ACADEMY_INFO: AcademyInfo = {
  name: 'SAI ACADEMY',
  tagline: 'Sun Software College • Since 2001',
  pillars: ['Knowledge', 'Innovation', 'Focus', 'Success'],
  tamilSubtitle: 'பயிற்சி மையம்',
  certification: 'ISO 9001:2015 Certified Institution',
  foundedYear: 2001,
  founder: 'R. Satheesh Babu',
  addressLine1: 'No. 15, Razack Tower, 2nd Floor',
  addressLine2: 'Cutcherry Road, Mayiladuthurai - 609001',
  districtLine: 'Mayiladuthurai Taluk, Mayiladuthurai District',
  state: 'Tamil Nadu, India',
  fullAddress:
    'No. 15, Razack Tower, 2nd Floor, Cutcherry Road, Mayiladuthurai, Mayiladuthurai Taluk, Mayiladuthurai District, Tamil Nadu 609001, India',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Razack+Tower+Cutcherry+Road+Mayiladuthurai+609001',
  mobile: '9443187730',
  mobileDisplay: '+91 94431 87730',
  landline: '04364453978',
  landlineDisplay: '04364 453 978',
  whatsappNumber: '919443187730',
  emails: [
    {
      label: 'Sun Software College',
      address: 'SunSoftwareCollege2001@gmail.com',
    },
    {
      label: 'SAI Fire & Safety College',
      address: 'Saifiresafetycollege@gmail.com',
    },
  ],
  offers: [
    '35% Fee Discount on Fire & Industrial Safety Diplomas',
    '50% Discount + Free Study Material on Spoken English Classes',
    'Exclusive Summer Offers on CAD, Computer & Design Courses',
    'Free Spoken English Material with CAD Course Admissions',
  ],
  siteContent: {
    announcementText:
      'Since 2001 • 35% Off Safety Diplomas • 50% Off Spoken English + Free Material',
    heroTitle: 'Empowering minds for',
    heroHighlight: 'lasting careers.',
    heroSubtitle:
      'SAI Academy — unit of Sun Software College (Est. 2001). Job-oriented Fire & Safety Management, Civil/Mechanical/Electrical CAD, Computer Education, Tally Prime/ERP 9, Animation, Mobile & CCTV Service, Aviation & Logistics, and Spoken English.',
    heroOfferTitle: '35% Off Safety • 50% Off Spoken English',
    heroOfferSubtitle: 'Plus free study materials on select courses',
    offerBandEyebrow: 'Exclusive Offers • Limited Seats',
    offerBandHeadline:
      '35% discount on Safety diplomas & 50% off Spoken English with free study materials.',
    offerBandSubtext:
      'Be a Safety Professional. Be a Life Saver. Build a Better Future at SAI Academy.',
    enquiryModalTitle: 'Admission Enquiry Form',
    enquiryModalOffer: '35% Off Safety Diplomas • 50% Off Spoken English',
    contactEyebrow: 'Enroll Now · Admissions Open',
    contactHeadline: 'Visit our Mayiladuthurai campus or send an enquiry.',
    contactSubtext:
      'Get complete syllabus details, current fee discounts, summer offers, and flexible batch timings directly from our faculty desk.',
  },
  about: {
    headline: 'Empowering minds and transforming futures since 2001.',
    unitOf: 'SAI Academy — Unit of Sun Software College',
    foundedYear: 2001,
    founder: 'R. Satheesh Babu',
    englishSummary:
      'Proudly promoted by R. Satheesh Babu in the heart of Mayiladuthurai, SAI Academy (unit of Sun Software College, established in 2001) delivers practical, job-oriented training across Fire & Safety Management, Engineering CAD, Computer Education, Accounting, Animation, Technical Skills, and Spoken English.',
    englishHighlights: [
      'Experienced and qualified faculty dedicated to practical, hands-on coaching',
      'Established track record serving Mayiladuthurai students since 2001',
      'Wide pathway from foundational skills to career diplomas and PG diplomas',
      'Flexible weekday and Saturday batches from 9:00 AM to 9:00 PM',
    ],
    tamilSummary:
      'மயிலாடுதுறையில் சாய் அகாடமி (சன் மென்பொருள் கல்லூரி) 2001 முதல் அனுபவம் வாய்ந்த பயிற்சியாளர்கள் மூலம் கம்ப்யூட்டர் படிப்புகள், CAD & 3D டிசைனிங், தீ & பாதுகாப்பு மேலாண்மை, அனிமேஷன், மொபைல் & சிசிடிவி சர்வீஸ், கணித ஷார்ட்கட்ஸ் மற்றும் ஸ்போக்கன் இங்கிலீஸ் ஆகிய கோர்ஸ்களை சிறந்த முறையில் வழங்கி வருகிறது.',
    viewsCount: 3847,
  },
  schedule: [
    { day: 'Monday', open: '09:00 am', close: '09:00 pm', lunch: '01:00 pm - 02:00 pm' },
    { day: 'Tuesday', open: '09:00 am', close: '09:00 pm', lunch: '01:00 pm - 02:00 pm' },
    { day: 'Wednesday', open: '09:00 am', close: '09:00 pm', lunch: '01:00 pm - 02:00 pm' },
    { day: 'Thursday', open: '09:00 am', close: '09:00 pm', lunch: '01:00 pm - 02:00 pm' },
    { day: 'Friday', open: '09:00 am', close: '09:00 pm', lunch: '01:00 pm - 02:00 pm' },
    { day: 'Saturday', open: '09:00 am', close: '09:00 pm', lunch: '01:00 pm - 02:00 pm' },
    { day: 'Sunday', open: 'Closed', close: 'Closed', lunch: '—', isClosed: true },
  ],
};

export const DIVISIONS: Division[] = [
  {
    number: '01',
    name: 'SAI Fire & Safety Academy',
    subtitle: 'பயிற்சி மையம் · Safety & Management',
    description:
      'Diplomas & PG diplomas in Fire & Industrial Safety, plus Hotel Management, Business Administration, Aviation & Logistics.',
  },
  {
    number: '02',
    name: 'Sun Software College',
    subtitle: 'Since 2001 · ISO 9001:2015 Certified',
    description:
      'PGDCA/HDCA/DCA diplomas, programming, Tally Prime/ERP 9, hardware, mobile & CCTV service, and creative design studio.',
  },
  {
    number: '03',
    name: 'CADD World Computer Education',
    subtitle: 'Civil · Mechanical · Electrical CAD',
    description:
      'AutoCAD, Revit Architecture, SolidWorks, SolidEdge, Pro-E, STAAD Pro, 3DS Max V-Ray, SketchUp & Interior Designing.',
  },
  {
    number: '04',
    name: 'Data Click Skill Center',
    subtitle: 'Computer & Career Skills',
    description:
      'Basic computer, MS Office, Advance Excel, CCC, DTP graphics, typing, Mathematical Shortcuts & Spoken English.',
  },
];

export const COURSE_DOMAINS: CourseDomain[] = [
  {
    id: 'fire-safety',
    slug: 'fire-safety',
    number: '01',
    name: 'Fire & Safety Management',
    shortName: 'Fire & Safety',
    wing: 'SAI Fire & Safety Academy',
    tagline: 'Learn Today. Protect Tomorrow.',
    description:
      'Practical fire prevention drills, industrial hazard control, environmental compliance, and job-oriented diplomas led by experienced faculty.',
    bannerOffer: '35% Fee Discount on Safety Diplomas',
    imageKey: 'safety',
    subdomains: [
      {
        id: 'safety-diplomas',
        name: 'Diploma & PG Diploma Programs',
        description:
          'Job-oriented certifications combining classroom regulations with outdoor fire extinguisher and rescue drills.',
        courses: [
          {
            id: 'dfis-1yr',
            name: 'Diploma in Fire & Industrial Safety',
            duration: '1 Year',
            badge: 'Flagship Course',
            offer: '35% Off',
            summary:
              'Comprehensive practical training in fire prevention, rescue drills, hazard control, and industrial site safety.',
          },
          {
            id: 'dis',
            name: 'Diploma in Industrial Safety',
            duration: 'Job Oriented',
            offer: '35% Off',
            summary:
              'Occupational risk assessment, factory safety regulations, PPE standards, and safe plant operations.',
          },
          {
            id: 'dfs',
            name: 'Diploma in Fire & Safety',
            duration: 'Job Oriented',
            offer: '35% Off',
            summary:
              'Firefighting systems, emergency evacuation planning, fire detection alarms, and life-safety protocols.',
          },
          {
            id: 'dhse',
            name: 'Diploma in Health, Safety & Environment',
            duration: 'Job Oriented',
            offer: '35% Off',
            summary:
              'Integrated HSE leadership covering workplace health, industrial safety, and environmental stewardship.',
          },
          {
            id: 'pgdie',
            name: 'PG Diploma in Industrial Environment',
            duration: 'Postgraduate',
            offer: '35% Off',
            summary:
              'Industrial pollution control, workplace environmental auditing, and sustainable manufacturing compliance.',
          },
          {
            id: 'pgde',
            name: 'PG Diploma in Environment',
            duration: 'Postgraduate',
            offer: '35% Off',
            summary:
              'Environmental management systems, waste treatment frameworks, and regulatory compliance training.',
          },
        ],
      },
    ],
  },
  {
    id: 'cad-engineering',
    slug: 'cad-engineering',
    number: '02',
    name: 'Engineering CAD & 3D Modeling',
    shortName: 'CAD & 3D',
    wing: 'CADD World Computer Education',
    tagline: 'Civil, Mechanical & Electrical CAD Labs',
    description:
      'Industry-standard 2D drafting, BIM architecture, parametric 3D modeling, structural analysis, and photorealistic interior rendering.',
    bannerOffer: 'Summer Offer · Free Spoken English Material',
    imageKey: 'cad',
    subdomains: [
      {
        id: 'cad-drafting',
        name: 'Civil, Mechanical & Electrical CAD',
        description:
          'Core engineering design tools for drawings, structural analysis, manufacturing assemblies, and site execution.',
        courses: [
          {
            id: 'autocad',
            name: 'AutoCAD (Civil / Mechanical / Electrical)',
            badge: 'Most Popular',
            summary:
              '2D precision drafting, technical layouts, dimensioning, and shop-floor or construction drawing standards.',
          },
          {
            id: 'revit',
            name: 'Revit Architecture',
            summary:
              'Building Information Modeling for architectural plans, structural schedules, sections, and 3D walkthroughs.',
          },
          {
            id: 'staad-pro',
            name: 'STAAD Pro',
            badge: 'Civil Engineering',
            summary:
              'Structural analysis and steel/concrete design workflows for buildings, bridges, and industrial frames.',
          },
          {
            id: 'creo-solidworks',
            name: 'Creo / SolidWorks',
            summary:
              'Parametric 3D part modeling, mechanical assemblies, sheet metal, and production-ready blueprints.',
          },
          {
            id: 'solidedge',
            name: 'SolidEdge',
            summary:
              'Synchronous technology CAD modeling for mechanical component design and assembly drawings.',
          },
          {
            id: 'pro-e',
            name: 'Pro-E (PTC Creo Parametric)',
            summary:
              'Feature-based solid modeling, tooling design, and engineering drawing preparation.',
          },
          {
            id: 'unigraphics',
            name: 'Unigraphics (NX)',
            summary:
              'Advanced CAD/CAM surfacing, mold design, and high-precision industrial product engineering.',
          },
        ],
      },
      {
        id: 'cad-visualization',
        name: '3D Visualization & Interior Designing',
        description:
          'Architectural rendering, lighting, modular spaces, and client-ready presentation modeling.',
        courses: [
          {
            id: '3dsmax-vray',
            name: '3DS Max with V-Ray',
            badge: 'Rendering Pro',
            summary:
              'Photorealistic architectural exterior/interior modeling, lighting setups, materials, and V-Ray renders.',
          },
          {
            id: 'sketchup',
            name: 'Google SketchUp',
            summary:
              'Fast, intuitive 3D architectural massing, residential elevations, and furniture layout visualization.',
          },
          {
            id: 'interior-design',
            name: 'Interior Designing & Revit Architecture',
            badge: 'Career Track',
            summary:
              'Space planning, lighting concepts, color coordination, modular kitchen layouts, and BIM documentation.',
          },
        ],
      },
    ],
  },
  {
    id: 'computer-software',
    slug: 'computer-software',
    number: '03',
    name: 'Computer & Software Education',
    shortName: 'Computer & IT',
    wing: 'Sun Software College · Data Click Skill Center',
    tagline: 'Foundations to Software Development',
    description:
      'Structured career diplomas, modern programming languages, web development, office productivity, and cloud tools.',
    bannerOffer: 'Exclusive Summer Offers · Admissions Open',
    imageKey: 'computer',
    subdomains: [
      {
        id: 'cs-diplomas',
        name: 'Career Computer Diplomas',
        description:
          'Comprehensive diploma tracks recognized by local employers for office, IT, and administrative roles.',
        courses: [
          {
            id: 'pgdca',
            name: 'PGDCA (Post Graduate Diploma in Computer Applications)',
            badge: 'Diploma',
            summary:
              'In-depth programming, database management, office automation, and software project skills for graduates.',
          },
          {
            id: 'hdca',
            name: 'HDCA (Honours Diploma in Computer Applications)',
            badge: 'Popular',
            summary:
              'Balanced career track combining office suites, accounting software, programming, and web fundamentals.',
          },
          {
            id: 'dca-adca',
            name: 'DCA / ADCA Computer Diplomas',
            summary:
              'Foundation and advanced diploma courses covering operating systems, office productivity, and internet tools.',
          },
          {
            id: 'dma-doa',
            name: 'DMA / DOA (Diploma in Office & Multimedia Applications)',
            summary:
              'Practical office automation, documentation, and foundational multimedia layout workflows.',
          },
        ],
      },
      {
        id: 'cs-programming',
        name: 'Programming & Web Development',
        description:
          'Hands-on coding foundations and full-stack web design tailored for students and aspiring developers.',
        courses: [
          {
            id: 'python',
            name: 'Python Programming',
            badge: 'High Demand',
            summary:
              'Core syntax, logic building, automation scripts, and beginner-friendly real-world projects.',
          },
          {
            id: 'java-j2ee',
            name: 'Java & J2EE',
            badge: 'Enterprise',
            summary:
              'Object-oriented Java fundamentals through server-side J2EE enterprise web application architecture.',
          },
          {
            id: 'c-cpp',
            name: 'C & C++ Programming',
            summary:
              'Structured and object-oriented programming essentials for engineering and computer science students.',
          },
          {
            id: 'dotnet',
            name: '.NET (Dot Net) Framework',
            summary:
              'Application and web development fundamentals using the Microsoft .NET ecosystem.',
          },
          {
            id: 'wordpress',
            name: 'WordPress Web Design',
            summary:
              'Build responsive business websites, blogs, themes, and custom landing pages efficiently.',
          },
          {
            id: 'graphic-web-designer',
            name: 'Graphic & Web Designer Course',
            badge: 'Creative Tech',
            summary:
              'Integrated visual layout, UI aesthetics, responsive HTML/CSS design, and print-ready brand graphics.',
          },
        ],
      },
      {
        id: 'cs-office',
        name: 'Office, Excel & Cloud Productivity',
        description:
          'Practical daily workplace skills across Microsoft Office, Google Workspace, CCC certification, and typing.',
        courses: [
          {
            id: 'basic-computer',
            name: 'Basic Computer',
            summary:
              'Computer fundamentals, file handling, internet essentials, and everyday digital confidence.',
          },
          {
            id: 'ms-office',
            name: 'Microsoft Office (MS Word, Excel, PowerPoint)',
            summary:
              'End-to-end documentation, formatted reports, spreadsheets, and polished slide presentations.',
          },
          {
            id: 'ms-word-adv',
            name: 'MS Word (Advanced)',
            summary:
              'Mail merge, document styles, tables of contents, formal proposals, and print-ready layouts.',
          },
          {
            id: 'advance-excel',
            name: 'Advance Excel & Formulas',
            badge: 'Office Essential',
            summary:
              'Pivot tables, dashboards, VLOOKUP/XLOOKUP, INDEX-MATCH, nested IF, and reporting automation.',
          },
          {
            id: 'google-tools',
            name: 'Google Tools (Google Docs & Google Sheets)',
            summary:
              'Cloud collaboration, Drive organization, online forms, live formulas, and shared trackers.',
          },
          {
            id: 'ccc',
            name: 'CCC Computer Course',
            summary:
              'Structured Course on Computer Concepts ideal for government certification and office roles.',
          },
          {
            id: 'data-entry',
            name: 'Data Entry & Office Automation',
            summary:
              'Fast, accurate keyboard entry, spreadsheet verification, and clerical productivity workflows.',
          },
          {
            id: 'typing-hp',
            name: 'Typing H/P (Higher & Lower)',
            summary:
              'Speed and accuracy coaching for English & Tamil typewriting examinations.',
          },
        ],
      },
    ],
  },
  {
    id: 'accounting-business',
    slug: 'accounting-business',
    number: '04',
    name: 'Accounting & Business Software',
    shortName: 'Accounting',
    wing: 'Sun Software College',
    tagline: 'Bookkeeping to GST-Ready Accounting',
    description:
      'Step-by-step accounting training starting from core fundamentals through Tally Prime, Tally ERP 9, and Busy software.',
    imageKey: 'computer',
    subdomains: [
      {
        id: 'acct-core',
        name: 'Accounting Foundations & Software',
        description:
          'Real-world billing, GST compliance, inventory control, payroll, and business ledger management.',
        courses: [
          {
            id: 'acct-basic',
            name: 'Accounting from Basic Level',
            summary:
              'Double-entry bookkeeping, journal entries, ledgers, trial balance, GST concepts, and final accounts.',
          },
          {
            id: 'tally-prime',
            name: 'Tally Prime Software',
            badge: 'Job Ready',
            summary:
              'GST billing, vouchers, inventory management, e-invoicing, payroll, and statutory returns.',
          },
          {
            id: 'tally-erp9',
            name: 'Tally ERP 9',
            summary:
              'Legacy and business accounting workflows, ledger maintenance, tax computation, and reporting.',
          },
          {
            id: 'busy-software',
            name: 'Busy Accounting Software',
            summary:
              'Retail/wholesale billing, stock tracking, and GST compliance using Busy business software.',
          },
        ],
      },
    ],
  },
  {
    id: 'hardware-technical',
    slug: 'hardware-technical',
    number: '05',
    name: 'Hardware, Technical & Digital Skills',
    shortName: 'Tech & Skills',
    wing: 'Sun Software College',
    tagline: 'Hands-On Practical Vocations & Growth',
    description:
      'Self-employment and job-ready technical servicing tracks alongside digital marketing and student internships.',
    imageKey: 'hero',
    subdomains: [
      {
        id: 'tech-service',
        name: 'Electrical, Hardware & Technical Services',
        description:
          'Lab-based electrical/electronics fundamentals, technical trade workshops, PC hardware, networking, mobile repair, and CCTV installation.',
        courses: [
          {
            id: 'daee',
            name: 'Diploma in Applied Electrical and Electronics',
            duration: 'Diploma',
            badge: 'Job Oriented',
            summary:
              'Hands-on training in AC/DC circuits, electrical machines, electronic devices, digital electronics, measurements, industrial control, wiring, and fault diagnostics.',
          },
          {
            id: 'dttc',
            name: 'Diploma in Technical Training Course',
            duration: 'Diploma',
            badge: 'Practical Track',
            summary:
              'Skill-oriented vocational training covering workplace safety (OHS/PPE), tool handling, schematic reading, equipment maintenance, troubleshooting, and calibration.',
          },
          {
            id: 'hw-networking',
            name: 'Computer Hardware & Networking',
            summary:
              'PC assembly, OS installation, troubleshooting, LAN setup, router configuration, and maintenance.',
          },
          {
            id: 'mobile-service',
            name: 'Mobile Service',
            badge: 'Practical Track',
            summary:
              'Smartphone diagnostics, software flashing, component replacement, and repair bench fundamentals.',
          },
          {
            id: 'cctv-service',
            name: 'CCTV Camera Service & Installation',
            badge: 'High Demand',
            summary:
              'Analog and IP CCTV wiring, DVR/NVR setup, remote mobile viewing, and fault servicing.',
          },
        ],
      },
      {
        id: 'tech-digital',
        name: 'Digital Marketing & Internships',
        description:
          'Practical online promotion strategies and guided live project experience for college students.',
        courses: [
          {
            id: 'digital-marketing',
            name: 'Digital Marketing',
            offer: 'Summer Offer',
            summary:
              'SEO, social media campaigns, local business promotions, and online brand growth strategies.',
          },
          {
            id: 'internship',
            name: 'Student Internship Program',
            summary:
              'Guided hands-on practical exposure, documentation, and real-world project mentoring.',
          },
        ],
      },
    ],
  },
  {
    id: 'animation-multimedia',
    slug: 'animation-multimedia',
    number: '06',
    name: 'Animation & Multimedia',
    shortName: 'Animation',
    wing: 'Sun Software College',
    tagline: 'Visual Storytelling & Print Publishing',
    description:
      'Creative courses covering desktop publishing, multimedia composition, and dedicated animation classes.',
    imageKey: 'graphics',
    subdomains: [
      {
        id: 'anim-tracks',
        name: 'DTP, Multimedia & Animation',
        description:
          'From Tamil & English print publishing to dynamic animation and digital media production.',
        courses: [
          {
            id: 'dtp-graphics',
            name: 'DTP Graphics',
            summary:
              'Desktop publishing for Tamil & English print layouts, invitations, books, and posters.',
          },
          {
            id: 'multimedia',
            name: 'Multimedia',
            summary:
              'Visual editing, layout composition, audio-video media integration, and creative production.',
          },
          {
            id: 'multimedia-animation',
            name: 'Multimedia Animation Course',
            badge: 'Creative Track',
            summary:
              '2D/3D motion fundamentals, visual effects concepts, character timing, and storytelling.',
          },
          {
            id: 'gk-animation',
            name: 'GK Animation Classes',
            summary:
              'Structured animation training building sketching, sequencing, and digital animation skills.',
          },
        ],
      },
    ],
  },
  {
    id: 'management-aviation',
    slug: 'management-aviation',
    number: '07',
    name: 'Management, Hospitality & Aviation',
    shortName: 'Mgmt & Hospitality',
    wing: 'SAI Fire & Safety Academy',
    tagline: 'Business, Hotel, Aviation & Shipping Careers',
    description:
      'Career-focused programs preparing students for business administration, hotel management, airline ground operations, cargo, and shipping industries.',
    imageKey: 'hero',
    subdomains: [
      {
        id: 'mgmt-streams',
        name: 'Business, Hospitality, Aviation & Shipping',
        description:
          'Practical orientation into business leadership, hospitality operations, airport services, and global import-export logistics.',
        courses: [
          {
            id: 'daba',
            name: 'Diploma in Applied Business Administration',
            duration: 'Diploma',
            badge: 'Career Track',
            summary:
              'Principles of management, financial accounting, HR, marketing, business economics, operations, business law, and entrepreneurship fundamentals.',
          },
          {
            id: 'dhm',
            name: 'Diploma in Hotel Management',
            duration: 'Diploma',
            badge: 'Hospitality',
            summary:
              'Front office operations, housekeeping, food production, food & beverage service, guest relations, banquet planning, and hotel administration.',
          },
          {
            id: 'mgmt-studies',
            name: 'Management Studies',
            badge: 'New Intake',
            summary:
              'Leadership, HR, customer service, and operational fundamentals for business administration roles.',
          },
          {
            id: 'aviation',
            name: 'Aviation Courses',
            summary:
              'Airline operations, ground handling, airport passenger services, and cabin readiness orientation.',
          },
          {
            id: 'logistics-shipping',
            name: 'Logistics & Shipping',
            badge: 'Global Career',
            summary:
              'Supply chain coordination, cargo documentation, port operations, and export-import fundamentals.',
          },
        ],
      },
    ],
  },
  {
    id: 'languages-aptitude',
    slug: 'languages-aptitude',
    number: '08',
    name: 'Spoken English & Math Shortcuts',
    shortName: 'Languages & Math',
    wing: 'Data Click Skill Center · SAI Academy',
    tagline: 'Confidence, Communication & Speed',
    description:
      'Essential communication fluency and rapid mathematical problem-solving techniques for students and job seekers.',
    bannerOffer: '50% Discount + Free Study Material on Spoken English',
    imageKey: 'hero',
    subdomains: [
      {
        id: 'lang-comm',
        name: 'Communication & Spoken English',
        description:
          'Build clear, confident speaking habits for interviews, college presentations, and workplaces.',
        courses: [
          {
            id: 'spoken-english',
            name: 'Spoken English Class',
            badge: '50% Off',
            offer: 'Free Study Material',
            summary:
              'Everyday conversation practice, grammar basics, vocabulary building, and interview confidence.',
          },
        ],
      },
      {
        id: 'lang-math',
        name: 'Mathematical Shortcuts',
        description:
          'Improve calculation speed, accuracy, and analytical confidence for academic and placement tests.',
        courses: [
          {
            id: 'math-shortcuts',
            name: 'Mathematical Shortcuts Coaching',
            badge: 'Skill Booster',
            summary:
              'Rapid mental arithmetic tricks, logical problem-solving methods, and accuracy drills.',
          },
        ],
      },
    ],
  },
  {
    id: 'graphics-design',
    slug: 'graphics-design',
    number: '09',
    name: 'Creative Graphics Design Studio',
    shortName: 'Design Studio',
    wing: 'Sun Software College',
    tagline: 'Professional Print, Branding & Photography',
    description:
      'Alongside student training, our in-house design studio delivers crisp print-ready branding and photography services.',
    imageKey: 'graphics',
    subdomains: [
      {
        id: 'gd-print-brand',
        name: 'Brand Identity & Print Services',
        description:
          'Order custom logos, promotional print collateral, and business stationery directly via WhatsApp.',
        courses: [
          {
            id: 'srv-logo',
            name: 'Logo Design',
            isService: true,
            summary: 'Distinctive brand marks crafted for businesses, shops, schools, and startups.',
          },
          {
            id: 'srv-banner',
            name: 'Banner Design',
            isService: true,
            summary: 'High-impact flex, event, shopfront, and digital promotional banners.',
          },
          {
            id: 'srv-flyer',
            name: 'Flyer Design',
            isService: true,
            summary: 'Crisp single-sheet promotional flyers optimized for print and WhatsApp sharing.',
          },
          {
            id: 'srv-brochure',
            name: 'Brochure Design',
            isService: true,
            summary: 'Structured tri-fold and multi-page company, course, and product brochures.',
          },
          {
            id: 'srv-branding',
            name: 'Branding',
            isService: true,
            summary: 'Consistent color palettes, typography, stationery, and visual identity kits.',
          },
          {
            id: 'srv-posters',
            name: 'Posters',
            isService: true,
            summary: 'Attention-grabbing event, admission, festival, and campaign posters.',
          },
          {
            id: 'srv-certificates',
            name: 'Certificates',
            isService: true,
            summary: 'Formal completion, award, and institutional certificates ready for print.',
          },
          {
            id: 'srv-card',
            name: 'Business Card',
            isService: true,
            summary: 'Clean, memorable visiting cards with print-ready bleed and sharp layout.',
          },
        ],
      },
      {
        id: 'gd-photo',
        name: 'Studio Photography',
        description:
          'Clean lighting and sharp photography for businesses, institutions, and personal portfolios.',
        courses: [
          {
            id: 'srv-photoshoot',
            name: 'Photoshoot',
            isService: true,
            summary: 'Professional product, portrait, and promotional photography sessions.',
          },
        ],
      },
    ],
  },
];

export const SEED_REVIEWS: StoredReview[] = [
  {
    id: 'REV-001',
    name: 'kabilan',
    rating: 4,
    comment: 'super',
    postedOn: 'Jun 13, 2024',
    createdAt: '2024-06-13T10:00:00.000Z',
  },
  {
    id: 'REV-002',
    name: 'Rathikavelmurugan',
    rating: 4,
    comment: 'Teaching is good',
    postedOn: 'Jan 19, 2024',
    createdAt: '2024-01-19T12:00:00.000Z',
  },
  {
    id: 'REV-003',
    name: 'SARAVANAN',
    rating: 4,
    comment: 'well experience in Staff',
    postedOn: 'Jan 19, 2024',
    createdAt: '2024-01-19T09:00:00.000Z',
  },
  {
    id: 'REV-004',
    name: 'SaiSanjay',
    rating: 4,
    comment: 'best teaching institute for AutoCAD',
    postedOn: 'Jan 18, 2024',
    createdAt: '2024-01-18T11:00:00.000Z',
  },
];
