// careers.js
// Expanded seed data covering major Nigerian undergraduate degree fields.
// The `jobSearchSlug` field builds live deep-links to job boards (always
// current — no scraping needed).

export const careers = [
  // ---------------- TECHNOLOGY ----------------
  {
    id: 'c001', title: 'Software Developer', sector: 'Technology', demandLevel: 'Very High',
    salary: { entry: '150,000–350,000', mid: '400,000–1,200,000' },
    requiredSkills: ['Programming (JavaScript/Python/Java)', 'Git', 'Problem Solving', 'Databases'],
    educationLevel: ['BSc Computer Science', 'BSc Engineering', 'Non-CS with bootcamp/certification'],
    matchingInterests: ['technology', 'problem-solving', 'building things', 'logic'],
    courses: [
      { name: '3MTT Software Development Track', provider: 'Federal Govt (3MTT)', cost: 'Free', link: 'https://3mtt.nitda.gov.ng' },
      { name: 'ALX Software Engineering Programme', provider: 'ALX Africa', cost: 'Scholarship-based', link: 'https://www.alxafrica.com' },
      { name: 'Meta Front-End Developer Certificate', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Moniepoint', 'Flutterwave', 'Paystack', 'Branch International', 'Andela', 'Bradfield Consulting', 'Field Intelligence', 'eHealth4everyone', 'ByteWorks', 'Gate84'],
    growthNote: 'High demand across fintech, telecoms, and remote international roles. Lagos and Abuja have the most openings.',
    jobSearchSlug: 'software-developer',
  },
  {
    id: 'c002', title: 'Data Analyst', sector: 'Technology / Finance', demandLevel: 'Very High',
    salary: { entry: '150,000–300,000', mid: '350,000–900,000' },
    requiredSkills: ['Excel', 'SQL', 'Data Visualization', 'Statistics', 'Power BI/Tableau'],
    educationLevel: ['Any numerate degree (Statistics, Economics, Engineering, Sciences)'],
    matchingInterests: ['numbers', 'research', 'patterns', 'business', 'technology'],
    courses: [
      { name: '3MTT Data Science/Analysis Track', provider: 'Federal Govt (3MTT)', cost: 'Free', link: 'https://3mtt.nitda.gov.ng' },
      { name: 'Google Data Analytics Certificate', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Flutterwave', 'Paystack', 'Moniepoint', 'Kuda Bank', 'PiggyVest', 'GTBank', 'Access Bank', 'Zenith Bank', 'Fidelity Bank', 'MTN Nigeria'],
    growthNote: 'Banks, fintechs, and telcos (MTN, GTBank, Flutterwave) hire heavily for this role.',
    jobSearchSlug: 'data-analyst',
  },
  {
    id: 'c008', title: 'Graphic/UI-UX Designer', sector: 'Technology / Creative', demandLevel: 'High',
    salary: { entry: '120,000–280,000', mid: '300,000–800,000' },
    requiredSkills: ['Figma/Adobe XD', 'Visual Design Principles', 'User Research', 'Prototyping'],
    educationLevel: ['Any degree', 'Self-taught/bootcamp acceptable'],
    matchingInterests: ['creativity', 'design', 'technology', 'visual arts'],
    courses: [
      { name: '3MTT UI/UX Design Track', provider: 'Federal Govt (3MTT)', cost: 'Free', link: 'https://3mtt.nitda.gov.ng' },
      { name: 'Google UX Design Certificate', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Reliance HMO', 'Helium Health', 'Zenith Bank', 'Nigerian Breweries', 'Maliyo Games', 'Big Cabal Media', 'uLesson', 'Jumia'],
    growthNote: 'Startups and digital agencies across Lagos, Abuja, and remote-first companies hire heavily.',
    jobSearchSlug: 'ui-ux-designer',
  },
  {
    id: 'c009', title: 'Cybersecurity Analyst', sector: 'Technology', demandLevel: 'High',
    salary: { entry: '180,000–400,000', mid: '450,000–1,200,000' },
    requiredSkills: ['Network Security', 'Risk Assessment', 'SIEM Tools', 'Ethical Hacking Basics'],
    educationLevel: ['BSc Computer Science', 'BSc Engineering', 'Cybersecurity certifications'],
    matchingInterests: ['technology', 'problem-solving', 'security', 'logic'],
    courses: [
      { name: '3MTT Cybersecurity Track', provider: 'Federal Govt (3MTT)', cost: 'Free', link: 'https://3mtt.nitda.gov.ng' },
      { name: 'Google Cybersecurity Certificate', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
      { name: 'CompTIA Security+', provider: 'CompTIA', cost: 'Exam fee', link: 'https://www.comptia.org' },
    ],
    hiringCompanies: ['MTN Nigeria', 'GTBank', 'Interswitch', 'NITDA', 'Deloitte Nigeria', 'KPMG Nigeria'],
    growthNote: 'Banks and telcos are investing heavily in security teams following increased fraud and regulatory pressure (CBN/NDPC compliance).',
    jobSearchSlug: 'cybersecurity',
  },
  {
    id: 'c010', title: 'Network/IT Support Engineer', sector: 'Technology', demandLevel: 'High',
    salary: { entry: '100,000–220,000', mid: '250,000–500,000' },
    requiredSkills: ['Networking (CCNA-level)', 'Hardware Troubleshooting', 'Windows/Linux Admin', 'Customer Support'],
    educationLevel: ['BSc/HND Computer Science, Electrical/Electronic Engineering, or related'],
    matchingInterests: ['technology', 'problem-solving', 'hands-on work'],
    courses: [
      { name: 'CCNA Certification', provider: 'Cisco', cost: 'Exam fee', link: 'https://www.cisco.com' },
      { name: '3MTT IT Support Track', provider: 'Federal Govt (3MTT)', cost: 'Free', link: 'https://3mtt.nitda.gov.ng' },
    ],
    hiringCompanies: ['MTN Nigeria', 'Airtel Nigeria', 'Various banks (IT departments)', 'System integrators (e.g. Computer Warehouse Group)'],
    growthNote: 'Every mid-to-large organization needs IT support; steady, recession-resistant demand.',
    jobSearchSlug: 'it-support',
  },

  // ---------------- ENGINEERING ----------------
  {
    id: 'c011', title: 'Civil Engineer', sector: 'Engineering / Construction', demandLevel: 'High',
    salary: { entry: '150,000–300,000', mid: '350,000–900,000' },
    requiredSkills: ['AutoCAD', 'Structural Analysis', 'Project Supervision', 'Building Codes'],
    educationLevel: ['BEng/BSc Civil Engineering', 'COREN registration (for full licensure)'],
    matchingInterests: ['engineering', 'building things', 'fieldwork', 'design'],
    courses: [
      { name: 'AutoCAD Certification', provider: 'Autodesk/Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
      { name: 'COREN Registration Prep', provider: 'COREN', cost: 'Varies', link: '' },
    ],
    hiringCompanies: ['Dangote Group', 'Julius Berger Nigeria', 'China Civil Engineering Construction Corp (CCECC)', 'Lagos State Public Works Corporation', 'Setraco Nigeria'],
    growthNote: 'Infrastructure and real estate development across Lagos, Abuja, and state capitals keeps demand steady; government road/rail projects are major employers.',
    jobSearchSlug: 'civil-engineer',
  },
  {
    id: 'c012', title: 'Electrical/Electronic Engineer', sector: 'Engineering', demandLevel: 'High',
    salary: { entry: '150,000–320,000', mid: '350,000–950,000' },
    requiredSkills: ['Circuit Design', 'Power Systems', 'AutoCAD Electrical', 'Maintenance'],
    educationLevel: ['BEng/BSc Electrical/Electronic Engineering'],
    matchingInterests: ['engineering', 'technology', 'problem-solving', 'hands-on work'],
    courses: [
      { name: 'Power Systems Analysis', provider: 'Coursera/Udemy', cost: 'Varies', link: 'https://www.coursera.org' },
      { name: 'COREN Registration Prep', provider: 'COREN', cost: 'Varies', link: '' },
    ],
    hiringCompanies: ['MTN Nigeria', 'TotalEnergies', 'Nigerian National Petroleum Company (NNPC)', 'Power distribution companies (DisCos)', 'Dangote Group'],
    growthNote: 'Power sector reforms and telecom infrastructure expansion drive consistent demand, especially in Lagos, Port Harcourt, and Abuja.',
    jobSearchSlug: 'electrical-engineer',
  },
  {
    id: 'c013', title: 'Mechanical Engineer', sector: 'Engineering / Oil & Gas', demandLevel: 'High',
    salary: { entry: '150,000–320,000', mid: '400,000–1,000,000' },
    requiredSkills: ['SolidWorks/AutoCAD', 'Thermodynamics', 'Maintenance Planning', 'HSE Standards'],
    educationLevel: ['BEng/BSc Mechanical Engineering'],
    matchingInterests: ['engineering', 'building things', 'hands-on work', 'problem-solving'],
    courses: [
      { name: 'SolidWorks Essentials', provider: 'Coursera/Udemy', cost: 'Varies', link: 'https://www.coursera.org' },
      { name: 'COREN Registration Prep', provider: 'COREN', cost: 'Varies', link: '' },
    ],
    hiringCompanies: ['Shell Nigeria', 'Chevron Nigeria', 'NLNG', 'Dangote Group', 'Lafarge Africa'],
    growthNote: 'Oil & gas and manufacturing remain core employers, concentrated in Lagos, Port Harcourt, and the Niger Delta.',
    jobSearchSlug: 'mechanical-engineer',
  },
  {
    id: 'c014', title: 'Petroleum Engineer', sector: 'Oil & Gas', demandLevel: 'Moderate',
    salary: { entry: '300,000–600,000', mid: '700,000–2,000,000' },
    requiredSkills: ['Reservoir Engineering', 'Drilling Operations', 'Petrophysics', 'HSE Compliance'],
    educationLevel: ['BEng/BSc Petroleum Engineering or related'],
    matchingInterests: ['engineering', 'science', 'problem-solving', 'fieldwork'],
    courses: [
      { name: 'Petroleum Engineering Fundamentals', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Shell Nigeria', 'Chevron Nigeria', 'NNPC', 'Seplat Energy', 'TotalEnergies'],
    growthNote: 'Highly competitive; openings are fewer than graduates but salaries are among the highest in Nigeria. Concentrated in Lagos and Port Harcourt.',
    jobSearchSlug: 'petroleum-engineer',
  },

  // ---------------- FINANCE / BUSINESS ----------------
  {
    id: 'c003', title: 'Digital Marketer', sector: 'Media / Marketing', demandLevel: 'High',
    salary: { entry: '100,000–250,000', mid: '300,000–700,000' },
    requiredSkills: ['Social Media Management', 'SEO', 'Content Creation', 'Analytics (Meta/Google Ads)', 'Copywriting'],
    educationLevel: ['Any degree', 'Mass Communication preferred but not required'],
    matchingInterests: ['creativity', 'communication', 'social media', 'marketing'],
    courses: [
      { name: 'Google Digital Marketing & E-commerce Certificate', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
      { name: 'Meta Social Media Marketing Certificate', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Jumia', 'Konga', 'Big Cabal Media', 'Wild Fusion', 'Nigerian Breweries', 'Bolt Nigeria', 'Gokada', 'TechCabal', 'Stears'],
    growthNote: 'Every SME and startup in Nigeria needs this skill — high freelance demand too.',
    jobSearchSlug: 'digital-marketing',
  },
  {
    id: 'c004', title: 'Customer Service / Operations (Fintech)', sector: 'Finance / Technology', demandLevel: 'High',
    salary: { entry: '100,000–200,000', mid: '250,000–500,000' },
    requiredSkills: ['Communication', 'Problem Solving', 'Basic Computer Literacy', 'CRM Tools'],
    educationLevel: ['Any degree or HND'],
    matchingInterests: ['people', 'communication', 'support', 'finance'],
    courses: [
      { name: 'Customer Service Fundamentals', provider: 'Coursera', cost: 'Free trial', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['OPay', 'Moniepoint', 'PalmPay', 'Kuda Bank', 'PiggyVest', 'Paga', 'Carbon'],
    growthNote: 'Fintechs like OPay, Moniepoint, PalmPay are rapidly hiring for support roles in Lagos and regional offices.',
    jobSearchSlug: 'customer-service',
  },
  {
    id: 'c007', title: 'Project Management Professional', sector: 'Cross-sector', demandLevel: 'High',
    salary: { entry: '180,000–350,000', mid: '400,000–900,000' },
    requiredSkills: ['Planning & Scheduling', 'Communication', 'Risk Management', 'Tools (Trello, MS Project, Asana)'],
    educationLevel: ['Any degree, often combined with experience or PM certification'],
    matchingInterests: ['organization', 'leadership', 'business', 'coordination'],
    courses: [
      { name: 'Google Project Management Certificate', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
      { name: 'CAPM Certification', provider: 'PMI', cost: 'Exam fee', link: 'https://www.pmi.org' },
    ],
    hiringCompanies: ['MTN Nigeria', 'TotalEnergies', 'Dangote Group', 'Fosad Consulting', 'Andela', 'Various NGOs (Abuja-based)'],
    growthNote: 'NGOs, construction, telecoms and tech firms all need PM talent, especially in Abuja and Lagos.',
    jobSearchSlug: 'project-management',
  },
  {
    id: 'c015', title: 'Accountant', sector: 'Finance / Accounting', demandLevel: 'Very High',
    salary: { entry: '120,000–250,000', mid: '300,000–800,000' },
    requiredSkills: ['Bookkeeping', 'Financial Reporting', 'Excel', 'Tax Compliance', 'ERP Software (SAP/QuickBooks)'],
    educationLevel: ['BSc Accounting', 'HND Accounting', 'ICAN/ACCA in progress or qualified'],
    matchingInterests: ['numbers', 'business', 'organization', 'finance'],
    courses: [
      { name: 'ICAN Professional Examination', provider: 'Institute of Chartered Accountants of Nigeria', cost: 'Exam fees', link: 'https://www.icanig.org' },
      { name: 'ACCA Qualification', provider: 'ACCA Global', cost: 'Exam fees', link: 'https://www.accaglobal.com' },
    ],
    hiringCompanies: ['KPMG Nigeria', 'PwC Nigeria', 'Deloitte Nigeria', 'GTBank', 'Dangote Group', 'Andersen Nigeria'],
    growthNote: 'Every registered business needs accountants; ICAN/ACCA qualification dramatically increases salary and mobility (including international roles).',
    jobSearchSlug: 'accountant',
  },
  {
    id: 'c016', title: 'Banking Officer (Operations/Teller)', sector: 'Finance / Banking', demandLevel: 'High',
    salary: { entry: '120,000–220,000', mid: '250,000–500,000' },
    requiredSkills: ['Customer Service', 'Numeracy', 'Compliance Awareness', 'Basic IT Literacy'],
    educationLevel: ['Any degree, often with NYSC completed'],
    matchingInterests: ['business', 'finance', 'people', 'organization'],
    courses: [
      { name: 'Banking Operations Fundamentals', provider: 'Chartered Institute of Bankers of Nigeria (CIBN)', cost: 'Varies', link: 'https://www.cibng.org' },
    ],
    hiringCompanies: ['GTBank', 'Zenith Bank', 'Access Bank', 'UBA', 'First Bank Nigeria', 'Fidelity Bank'],
    growthNote: 'Commercial banks run regular graduate trainee intakes; competitive but high volume of openings annually.',
    jobSearchSlug: 'banking-officer',
  },
  {
    id: 'c017', title: 'Human Resources Officer', sector: 'Business / HR', demandLevel: 'Moderate',
    salary: { entry: '120,000–250,000', mid: '280,000–650,000' },
    requiredSkills: ['Recruitment', 'Employee Relations', 'HRIS Software', 'Labour Law Basics'],
    educationLevel: ['Any degree', 'CIPM certification advantageous'],
    matchingInterests: ['people', 'organization', 'business', 'communication'],
    courses: [
      { name: 'CIPM Certification', provider: 'Chartered Institute of Personnel Management of Nigeria', cost: 'Exam fees', link: 'https://www.cipmnigeria.org' },
      { name: 'HR Fundamentals', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Fosad Consulting', 'Workforce Group', 'MTN Nigeria', 'Dangote Group', 'Andela'],
    growthNote: 'Mid-size and large companies across all sectors maintain HR teams; CIPM certification is the key differentiator for advancement.',
    jobSearchSlug: 'human-resources',
  },
  {
    id: 'c018', title: 'Sales Representative / Business Development', sector: 'Business / Sales', demandLevel: 'Very High',
    salary: { entry: '100,000–200,000 + commission', mid: '250,000–600,000 + commission' },
    requiredSkills: ['Negotiation', 'Communication', 'CRM Tools', 'Target-driven mindset'],
    educationLevel: ['Any degree or HND'],
    matchingInterests: ['people', 'communication', 'business', 'persuasion'],
    courses: [
      { name: 'Sales Fundamentals', provider: 'HubSpot Academy (free)', cost: 'Free', link: 'https://academy.hubspot.com' },
    ],
    hiringCompanies: ['Jumia', 'Nigerian Breweries', 'Coca-Cola Nigeria', 'MTN Nigeria', 'Various FMCG and insurance companies'],
    growthNote: 'FMCG, telecoms, insurance, and real estate constantly hire — often the easiest entry point for fresh graduates, with commission-based upside.',
    jobSearchSlug: 'sales-representative',
  },

  // ---------------- LAW ----------------
  {
    id: 'c019', title: 'Lawyer (Associate)', sector: 'Legal', demandLevel: 'Moderate',
    salary: { entry: '100,000–250,000', mid: '300,000–1,000,000' },
    requiredSkills: ['Legal Research', 'Drafting', 'Litigation/Advisory', 'Call to Bar (BL)'],
    educationLevel: ['LLB + Called to the Nigerian Bar (Law School)'],
    matchingInterests: ['law', 'research', 'communication', 'business'],
    courses: [
      { name: 'Nigerian Law School Bar Part II', provider: 'Council of Legal Education', cost: 'Mandatory fees', link: '' },
      { name: 'Legal Tech & Compliance Certifications', provider: 'Various (Coursera)', cost: 'Varies', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Templars', 'Aluko & Oyebode', 'Banwo & Ighodalo', 'Bloomfield Law Practice', 'In-house legal teams (banks, telcos)'],
    growthNote: 'Top commercial law firms in Lagos pay significantly above entry averages; in-house corporate roles are growing alongside fintech expansion.',
    jobSearchSlug: 'lawyer',
  },
  {
    id: 'c020', title: 'Compliance Officer', sector: 'Legal / Finance', demandLevel: 'High',
    salary: { entry: '150,000–300,000', mid: '350,000–900,000' },
    requiredSkills: ['Regulatory Knowledge (CBN/SEC/NDPR)', 'Risk Assessment', 'Documentation', 'Attention to Detail'],
    educationLevel: ['LLB, Accounting, or related degree'],
    matchingInterests: ['law', 'business', 'organization', 'research'],
    courses: [
      { name: 'Certified Compliance Professional', provider: 'Various professional bodies', cost: 'Varies', link: '' },
    ],
    hiringCompanies: ['GTBank', 'Flutterwave', 'MTN Nigeria', 'Stanbic IBTC', 'NDIC'],
    growthNote: 'Fintech regulatory scrutiny (CBN, NDPC) has made compliance one of the fastest-growing roles in finance and tech.',
    jobSearchSlug: 'compliance-officer',
  },

  // ---------------- AGRICULTURE / ENVIRONMENT ----------------
  {
    id: 'c005', title: 'Agricultural Extension Officer / Agritech Specialist', sector: 'Agriculture', demandLevel: 'High',
    salary: { entry: '100,000–200,000', mid: '250,000–450,000' },
    requiredSkills: ['Agronomy Knowledge', 'Data Collection', 'Community Engagement', 'Basic Tech Literacy'],
    educationLevel: ['BSc/HND Agriculture, Agric Economics, Crop Science, or related'],
    matchingInterests: ['agriculture', 'fieldwork', 'sustainability', 'rural development'],
    courses: [
      { name: 'IITA Youth Agripreneurs Programme', provider: 'IITA', cost: 'Free', link: 'https://www.iita.org' },
    ],
    hiringCompanies: ['Thrive Agric', 'AFEX', 'Babban Gona', 'IITA', 'Ministry of Agriculture (Federal/State)'],
    growthNote: 'Government and agritech startups (Thrive Agric, AFEX, Babban Gona) actively recruit graduates for field and tech-support roles.',
    jobSearchSlug: 'agriculture',
  },
  {
    id: 'c021', title: 'Environmental/Sustainability Officer', sector: 'Environment', demandLevel: 'Moderate',
    salary: { entry: '120,000–220,000', mid: '250,000–550,000' },
    requiredSkills: ['Environmental Impact Assessment', 'Regulatory Compliance', 'Report Writing', 'Field Surveys'],
    educationLevel: ['BSc Environmental Science, Geography, Biology, or related'],
    matchingInterests: ['agriculture', 'sustainability', 'science', 'fieldwork'],
    courses: [
      { name: 'Environmental Impact Assessment Training', provider: 'NESREA / professional bodies', cost: 'Varies', link: '' },
    ],
    hiringCompanies: ['Shell Nigeria', 'NNPC', 'NESREA', 'Various NGOs (e.g. WaterAid Nigeria)'],
    growthNote: 'Oil & gas companies and NGOs hire for environmental compliance roles, concentrated in the Niger Delta and Abuja.',
    jobSearchSlug: 'environmental-officer',
  },

  // ---------------- HEALTHCARE ----------------
  {
    id: 'c006', title: 'Healthcare Professional (Nursing/Lab Science)', sector: 'Healthcare', demandLevel: 'Very High',
    salary: { entry: '150,000–300,000', mid: '300,000–700,000' },
    requiredSkills: ['Clinical Skills', 'Patient Care', 'Lab Techniques', 'Licensing (NMCN/MLSCN)'],
    educationLevel: ['BSc/BNSc Nursing, Medical Lab Science, or related'],
    matchingInterests: ['healthcare', 'helping people', 'science'],
    courses: [
      { name: 'Professional licensing exam prep (NMCN/MLSCN)', provider: 'Professional bodies', cost: 'Varies', link: '' },
    ],
    hiringCompanies: ['Lagos University Teaching Hospital (LUTH)', 'National Hospital Abuja', 'Reliance HMO', 'LifeBank', 'Helium Health', 'HealthPlus', 'MDaaS Global'],
    growthNote: 'Severe domestic shortage and high international demand (UK, Canada, Saudi) for licensed Nigerian healthcare workers.',
    jobSearchSlug: 'nursing',
  },
  {
    id: 'c022', title: 'Pharmacist', sector: 'Healthcare', demandLevel: 'High',
    salary: { entry: '180,000–320,000', mid: '350,000–800,000' },
    requiredSkills: ['Pharmacology', 'Dispensing', 'Patient Counseling', 'Regulatory Compliance (PCN)'],
    educationLevel: ['BPharm + PCN licensing', 'Internship year (NYSC)'],
    matchingInterests: ['healthcare', 'science', 'helping people'],
    courses: [
      { name: 'PCN Licensing Exam Prep', provider: 'Pharmacists Council of Nigeria', cost: 'Exam fees', link: '' },
    ],
    hiringCompanies: ['HealthPlus', 'MedPlus Pharmacy', 'Emzor Pharmaceuticals', 'May & Baker Nigeria', 'Hospital pharmacies'],
    growthNote: 'Community and hospital pharmacy roles are steady; pharma manufacturing (Emzor, May & Baker) offers higher-paying production/QA roles.',
    jobSearchSlug: 'pharmacist',
  },
  {
    id: 'c023', title: 'Public Health Officer', sector: 'Healthcare / NGO', demandLevel: 'High',
    salary: { entry: '150,000–280,000', mid: '300,000–700,000' },
    requiredSkills: ['Community Health Programs', 'Data Collection', 'Health Education', 'Report Writing'],
    educationLevel: ['BSc Public Health, Nursing, or related', 'MPH advantageous for senior roles'],
    matchingInterests: ['healthcare', 'helping people', 'research', 'community'],
    courses: [
      { name: 'Public Health Fundamentals', provider: 'Coursera (Johns Hopkins)', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['eHealth Africa', 'Society for Family Health', 'WHO Nigeria', 'UNICEF Nigeria', 'Various health NGOs (Abuja/Kano)'],
    growthNote: 'International NGOs and donor-funded health programs (often based in Abuja and northern states) regularly hire for field and programme roles.',
    jobSearchSlug: 'public-health',
  },

  // ---------------- EDUCATION ----------------
  {
    id: 'c024', title: 'Secondary School Teacher', sector: 'Education', demandLevel: 'High',
    salary: { entry: '70,000–150,000 (private); 80,000–180,000 (public, varies by state)', mid: '150,000–350,000' },
    requiredSkills: ['Subject Mastery', 'Classroom Management', 'Lesson Planning', 'Communication'],
    educationLevel: ['BSc/BA/BEd in relevant subject', 'PGDE/TRCN registration advantageous'],
    matchingInterests: ['helping people', 'communication', 'education', 'research'],
    courses: [
      { name: 'TRCN Registration', provider: 'Teachers Registration Council of Nigeria', cost: 'Registration fee', link: '' },
      { name: 'PGDE (Postgraduate Diploma in Education)', provider: 'Various universities', cost: 'Tuition', link: '' },
    ],
    hiringCompanies: ['Lagos State Ministry of Education', 'British International School', 'Greenwood House School', 'Various private secondary schools'],
    growthNote: 'Private schools in Lagos/Abuja pay above state averages for STEM and English teachers; public sector hiring varies by state budget cycles.',
    jobSearchSlug: 'teacher',
  },
  {
    id: 'c025', title: 'EdTech Content Developer/Tutor', sector: 'Education / Technology', demandLevel: 'Moderate',
    salary: { entry: '100,000–220,000', mid: '250,000–550,000' },
    requiredSkills: ['Curriculum Development', 'Subject Expertise', 'Video/Content Creation', 'Online Teaching Tools'],
    educationLevel: ['Any degree with strong subject knowledge (Maths, English, Sciences)'],
    matchingInterests: ['education', 'creativity', 'technology', 'communication'],
    courses: [
      { name: 'Instructional Design Basics', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['uLesson', 'Edves', 'Tuteria', 'PrepClass Nigeria'],
    growthNote: 'EdTech platforms targeting WAEC/JAMB prep continue to hire content creators and online tutors, often remote.',
    jobSearchSlug: 'edtech-tutor',
  },

  // ---------------- MEDIA / CREATIVE ----------------
  {
    id: 'c026', title: 'Content Writer / Copywriter', sector: 'Media / Creative', demandLevel: 'High',
    salary: { entry: '80,000–200,000', mid: '200,000–500,000' },
    requiredSkills: ['Writing & Editing', 'SEO Basics', 'Research', 'Brand Voice Adaptation'],
    educationLevel: ['Any degree', 'English/Mass Communication preferred but not required'],
    matchingInterests: ['creativity', 'communication', 'research', 'writing'],
    courses: [
      { name: 'Content Strategy Certificate', provider: 'Coursera', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Big Cabal Media', 'Stears', 'Paystack', 'Various digital marketing agencies'],
    growthNote: 'High freelance/remote demand, including international clients paying in USD — a strong remote-income path for strong writers.',
    jobSearchSlug: 'content-writer',
  },
  {
    id: 'c027', title: 'Video Editor / Content Creator', sector: 'Media / Creative', demandLevel: 'High',
    salary: { entry: '80,000–200,000', mid: '200,000–600,000' },
    requiredSkills: ['Premiere Pro/CapCut/DaVinci Resolve', 'Storytelling', 'Social Media Trends', 'Motion Graphics basics'],
    educationLevel: ['Any degree', 'Self-taught/portfolio-based hiring common'],
    matchingInterests: ['creativity', 'design', 'social media', 'visual arts'],
    courses: [
      { name: 'Video Editing with Premiere Pro', provider: 'Coursera/Udemy', cost: 'Varies', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Multichoice Nigeria (DSTV/GOtv)', 'Pulse Nigeria', 'Native Inc.', 'Various influencer/brand agencies'],
    growthNote: 'Booming creator economy — brands and media houses increasingly hire in-house video editors; freelance/contract work is abundant.',
    jobSearchSlug: 'video-editor',
  },
  {
    id: 'c028', title: 'Broadcast Journalist / Presenter', sector: 'Media', demandLevel: 'Moderate',
    salary: { entry: '80,000–180,000', mid: '200,000–500,000' },
    requiredSkills: ['On-air Presentation', 'News Writing', 'Research', 'Public Speaking'],
    educationLevel: ['BSc/BA Mass Communication, Journalism, or related'],
    matchingInterests: ['communication', 'creativity', 'research', 'social media'],
    courses: [
      { name: 'Broadcast Journalism Training', provider: 'Nigerian Institute of Journalism (NIJ)', cost: 'Tuition', link: '' },
    ],
    hiringCompanies: ['Channels TV', 'Arise News', 'TVC Communications', 'Various radio stations (e.g. Cool FM, Beat FM)'],
    growthNote: 'Traditional media is competitive with limited openings; digital-first outlets and podcasting offer growing alternative entry points.',
    jobSearchSlug: 'broadcast-journalist',
  },

  // ---------------- SCIENCES ----------------
  {
    id: 'c029', title: 'Laboratory Technologist (Industrial)', sector: 'Manufacturing / Science', demandLevel: 'Moderate',
    salary: { entry: '120,000–220,000', mid: '250,000–550,000' },
    requiredSkills: ['Lab Techniques', 'Quality Control', 'Chemical Analysis', 'Documentation/GMP'],
    educationLevel: ['BSc Chemistry, Biochemistry, Microbiology, or related'],
    matchingInterests: ['science', 'research', 'fieldwork'],
    courses: [
      { name: 'Good Manufacturing Practice (GMP) Training', provider: 'Various professional bodies', cost: 'Varies', link: '' },
    ],
    hiringCompanies: ['Nigerian Breweries', 'Dangote Group', 'Nestle Nigeria', 'Unilever Nigeria', 'Emzor Pharmaceuticals'],
    growthNote: 'FMCG and pharmaceutical manufacturers maintain steady QA/QC lab roles, mostly in Lagos and Ogun State industrial clusters.',
    jobSearchSlug: 'laboratory-technologist',
  },
  {
    id: 'c030', title: 'Research Assistant (Academic/NGO)', sector: 'Research / Academia', demandLevel: 'Moderate',
    salary: { entry: '100,000–200,000', mid: '220,000–500,000' },
    requiredSkills: ['Data Collection', 'Statistical Software (SPSS/R)', 'Report Writing', 'Literature Review'],
    educationLevel: ['Any degree in relevant field (Social Sciences, Sciences, Economics)'],
    matchingInterests: ['research', 'science', 'numbers'],
    courses: [
      { name: 'SPSS for Research', provider: 'Coursera/Udemy', cost: 'Varies', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Nigerian universities (research centres)', 'NESG (Nigerian Economic Summit Group)', 'Various international NGOs'],
    growthNote: 'Donor-funded research projects regularly need short-term research assistants; good stepping stone toward postgraduate study or NGO careers.',
    jobSearchSlug: 'research-assistant',
  },

  // ---------------- LOGISTICS / TRADES ----------------
  {
    id: 'c031', title: 'Supply Chain / Logistics Officer', sector: 'Logistics', demandLevel: 'High',
    salary: { entry: '120,000–250,000', mid: '280,000–650,000' },
    requiredSkills: ['Inventory Management', 'Logistics Software', 'Vendor Coordination', 'Excel'],
    educationLevel: ['Any degree', 'Logistics/Supply Chain Management preferred'],
    matchingInterests: ['organization', 'business', 'logistics', 'coordination'],
    courses: [
      { name: 'Supply Chain Management Certificate', provider: 'Coursera (Rutgers)', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Jumia', 'Kobo360', 'Dangote Group', 'DHL Nigeria', 'Nestle Nigeria'],
    growthNote: 'E-commerce growth (Jumia, Konga) and manufacturing have made logistics one of the faster-growing operational roles.',
    jobSearchSlug: 'logistics-officer',
  },
  {
    id: 'c032', title: 'Vocational/Skilled Trade (Electrician, Plumber, Welder, etc.)', sector: 'Trades / Construction', demandLevel: 'Very High',
    salary: { entry: '80,000–200,000', mid: '200,000–500,000+' },
    requiredSkills: ['Trade-specific technical skills', 'Safety practices', 'Tools handling', 'Customer dealing'],
    educationLevel: ['Vocational/technical college certificate', 'Apprenticeship (formal or informal)'],
    matchingInterests: ['hands-on work', 'building things', 'fieldwork'],
    courses: [
      { name: 'NABTEB Trade Certification', provider: 'National Business and Technical Examinations Board', cost: 'Exam fees', link: 'https://www.nabteb.gov.ng' },
      { name: 'Industrial Training Fund (ITF) Skills Programmes', provider: 'ITF', cost: 'Often subsidized/free', link: 'https://www.itf.gov.ng' },
    ],
    hiringCompanies: ['Construction firms (Julius Berger, CCECC)', 'Facility management companies', 'Self-employment/contract work'],
    growthNote: 'Consistently high demand and often underrated — skilled tradespeople frequently out-earn graduates in entry-level office jobs, especially with self-employment.',
    jobSearchSlug: 'skilled-trade',
  },

  // ---------------- GOVERNMENT / SOCIAL SCIENCES ----------------
  {
    id: 'c033', title: 'Civil Servant (Federal/State)', sector: 'Government', demandLevel: 'Moderate',
    salary: { entry: '70,000–150,000', mid: '150,000–400,000' },
    requiredSkills: ['Administration', 'Report Writing', 'Policy Awareness', 'Computer Literacy'],
    educationLevel: ['Any degree (varies by ministry/department)'],
    matchingInterests: ['organization', 'business', 'people', 'research'],
    courses: [
      { name: 'Federal Civil Service Examination Prep', provider: 'Various', cost: 'Varies', link: '' },
    ],
    hiringCompanies: ['Federal Ministries (via Federal Civil Service Commission)', 'State Civil Service Commissions'],
    growthNote: 'Recruitment is periodic and competitive (often announced via Federal Character Commission); job security is a major draw despite modest pay.',
    jobSearchSlug: 'civil-service',
  },
  {
    id: 'c034', title: 'NGO Programme Officer', sector: 'NGO / Development', demandLevel: 'Moderate',
    salary: { entry: '150,000–300,000', mid: '300,000–700,000' },
    requiredSkills: ['Project Coordination', 'Report Writing', 'Monitoring & Evaluation', 'Stakeholder Engagement'],
    educationLevel: ['Any degree, often Social Sciences, Development Studies, or related'],
    matchingInterests: ['community', 'organization', 'helping people', 'research'],
    courses: [
      { name: 'Monitoring & Evaluation (M&E) Certificate', provider: 'Coursera/Various', cost: 'Varies', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['UNICEF Nigeria', 'Save the Children Nigeria', 'Action Against Hunger', 'Various Abuja/Maiduguri-based NGOs'],
    growthNote: 'Humanitarian response in the North-East and donor-funded development programs drive steady hiring, especially around Abuja and Maiduguri.',
    jobSearchSlug: 'ngo-programme-officer',
  },

  // ---------------- HOSPITALITY / SERVICES ----------------
  {
    id: 'c035', title: 'Hospitality/Hotel Management', sector: 'Hospitality', demandLevel: 'Moderate',
    salary: { entry: '90,000–180,000', mid: '200,000–500,000' },
    requiredSkills: ['Customer Service', 'Operations Management', 'Front Desk/Reservations Systems', 'Communication'],
    educationLevel: ['BSc/HND Hospitality Management or related', 'Any degree with hospitality training'],
    matchingInterests: ['people', 'communication', 'organization', 'hospitality'],
    courses: [
      { name: 'Hospitality Management Certificate', provider: 'Coursera (EHL)', cost: '~$49/month', link: 'https://www.coursera.org' },
    ],
    hiringCompanies: ['Eko Hotels & Suites', 'Transcorp Hilton Abuja', 'Radisson Blu Lagos', 'Various boutique hotels'],
    growthNote: 'Lagos and Abuja hotel sectors are recovering with new openings; tourism push in some states (e.g. Lagos, Cross River) creates additional roles.',
    jobSearchSlug: 'hospitality',
  },
];
