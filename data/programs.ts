export type Program = {
  id: string;
  name: string;
  shortName: string;
  duration: string;
  seats: number;
  eligibility: string;
  description: string;
  icon: string;
  tag: "DAE" | "CERT" | "SHORT" | "JEC";
  category: "dae" | "certifications" | "short-courses" | "jec";
  subjects: { year: string; items: string[] }[];
  careers: string[];
};

const daePrograms: Program[] = [
  {
    id: "dae-civil",
    name: "Diploma of Associate Engineering — Civil Technology",
    shortName: "DAE Civil Technology",
    duration: "3 Years (6 Semesters)",
    seats: 60,
    eligibility: "Matriculation (Science) with minimum 45% marks",
    description: "Covers structural design, surveying, construction materials, road & building construction.",
    icon: "building",
    tag: "DAE",
    category: "dae",
    subjects: [
      { year: "1st Year", items: ["Applied Mathematics", "Applied Physics", "Communication Skills", "Engineering Drawing", "Building Materials", "Surveying-I"] },
      { year: "2nd Year", items: ["Structural Analysis", "Concrete Technology", "Surveying-II", "Soil Mechanics", "Hydraulics", "Estimation & Costing"] },
      { year: "3rd Year", items: ["Steel Structures", "Road Construction", "Water Supply & Sanitation", "Construction Management", "Professional Ethics", "Project Work"] },
    ],
    careers: ["Junior Civil Engineer", "Site Supervisor", "Surveyor", "CAD Draughtsman", "Construction Inspector"],
  },
  {
    id: "dae-electrical",
    name: "Diploma of Associate Engineering — Electrical Technology",
    shortName: "DAE Electrical Technology",
    duration: "3 Years (6 Semesters)",
    seats: 60,
    eligibility: "Matriculation (Science) with minimum 45% marks",
    description: "Covers electrical circuits, power systems, industrial electronics, and automation.",
    icon: "zap",
    tag: "DAE",
    category: "dae",
    subjects: [
      { year: "1st Year", items: ["Applied Mathematics", "Applied Physics", "Communication Skills", "Engineering Drawing", "Basic Electricity", "Electronic Components"] },
      { year: "2nd Year", items: ["AC/DC Circuits", "Digital Electronics", "Industrial Electronics", "Electric Machines-I", "Power Systems", "PLC Basics"] },
      { year: "3rd Year", items: ["Electric Machines-II", "Power Electronics", "Industrial Automation", "Electrical Installations", "Energy Management", "Project Work"] },
    ],
    careers: ["Electrical Engineer (Jr.)", "Industrial Electrician", "PLC Programmer", "Power Plant Technician", "Maintenance Engineer"],
  },
  {
    id: "dae-mechanical",
    name: "Diploma of Associate Engineering — Mechanical Technology",
    shortName: "DAE Mechanical Technology",
    duration: "3 Years (6 Semesters)",
    seats: 60,
    eligibility: "Matriculation (Science) with minimum 45% marks",
    description: "Covers machine design, manufacturing processes, thermodynamics, and CNC machining.",
    icon: "settings",
    tag: "DAE",
    category: "dae",
    subjects: [
      { year: "1st Year", items: ["Applied Mathematics", "Applied Physics", "Communication Skills", "Engineering Drawing", "Workshop Technology", "Material Science"] },
      { year: "2nd Year", items: ["Machine Design", "Manufacturing Processes", "Thermodynamics", "Fluid Mechanics", "Metrology", "CAD/CAM Basics"] },
      { year: "3rd Year", items: ["CNC Machining", "Heat Treatment", "Refrigeration & AC", "Industrial Management", "Quality Control", "Project Work"] },
    ],
    careers: ["Mechanical Engineer (Jr.)", "CNC Operator", "Maintenance Technician", "HVAC Technician", "Production Supervisor"],
  },
  {
    id: "dae-computer",
    name: "Diploma of Associate Engineering — Computer Technology",
    shortName: "DAE Computer Technology",
    duration: "3 Years (6 Semesters)",
    seats: 60,
    eligibility: "Matriculation (Science/Computer) with minimum 45% marks",
    description: "Covers programming, networking, web development, database management, and cybersecurity.",
    icon: "monitor",
    tag: "DAE",
    category: "dae",
    subjects: [
      { year: "1st Year", items: ["Applied Mathematics", "Communication Skills", "Computer Fundamentals", "C Programming", "Digital Logic", "Office Automation"] },
      { year: "2nd Year", items: ["Data Structures", "OOP with Java", "Database Management", "Computer Networks", "Web Development", "Operating Systems"] },
      { year: "3rd Year", items: ["Advanced Web Dev", "Cybersecurity", "Cloud Computing", "Software Engineering", "Mobile App Dev", "Project Work"] },
    ],
    careers: ["Web Developer", "Network Administrator", "Database Administrator", "IT Support Specialist", "Software Developer"],
  },
];

const certificationPrograms: Program[] = [
  {
    id: "cert-autocad",
    name: "AutoCAD Professional",
    shortName: "AutoCAD Pro",
    duration: "3 Months",
    seats: 30,
    eligibility: "Matric pass",
    description: "2D and 3D drafting, architectural and mechanical drawings using AutoCAD.",
    icon: "pencil-ruler",
    tag: "CERT",
    category: "certifications",
    subjects: [{ year: "Curriculum", items: ["AutoCAD Interface", "2D Drawing", "3D Modeling", "Architectural Drafting", "Mechanical Drafting", "Project"] }],
    careers: ["CAD Operator", "Draughtsman", "Architectural Assistant"],
  },
  {
    id: "cert-plc",
    name: "PLC & Industrial Automation",
    shortName: "PLC Automation",
    duration: "3 Months",
    seats: 25,
    eligibility: "Matric Science / DAE",
    description: "Programmable Logic Controllers, SCADA, and industrial automation systems.",
    icon: "cpu",
    tag: "CERT",
    category: "certifications",
    subjects: [{ year: "Curriculum", items: ["PLC Basics", "Ladder Logic", "SCADA Systems", "HMI Programming", "Industrial Networks", "Project"] }],
    careers: ["PLC Programmer", "Automation Technician", "Control Systems Engineer"],
  },
  {
    id: "cert-web",
    name: "Full Stack Web Development",
    shortName: "Web Development",
    duration: "6 Months",
    seats: 30,
    eligibility: "Matric pass (computer knowledge preferred)",
    description: "HTML, CSS, JavaScript, React, Node.js, and deployment — from zero to employable.",
    icon: "code",
    tag: "CERT",
    category: "certifications",
    subjects: [{ year: "Curriculum", items: ["HTML & CSS", "JavaScript ES6+", "React.js", "Node.js & Express", "MongoDB", "Deployment & DevOps"] }],
    careers: ["Frontend Developer", "Backend Developer", "Full Stack Developer"],
  },
  {
    id: "cert-networking",
    name: "Cisco Networking (CCNA Prep)",
    shortName: "Networking",
    duration: "4 Months",
    seats: 25,
    eligibility: "Matric pass",
    description: "Networking fundamentals, routing, switching, and security aligned with CCNA objectives.",
    icon: "network",
    tag: "CERT",
    category: "certifications",
    subjects: [{ year: "Curriculum", items: ["Network Fundamentals", "IP Addressing", "Routing Protocols", "Switching", "Network Security", "Troubleshooting"] }],
    careers: ["Network Administrator", "IT Support", "Systems Engineer"],
  },
];

const shortCourses: Program[] = [
  {
    id: "sc-welding",
    name: "Welding & Fabrication",
    shortName: "Welding",
    duration: "3 Months",
    seats: 20,
    eligibility: "8th Class pass",
    description: "MIG, TIG, Arc welding and metal fabrication techniques.",
    icon: "flame",
    tag: "SHORT",
    category: "short-courses",
    subjects: [{ year: "Curriculum", items: ["Arc Welding", "MIG Welding", "TIG Welding", "Metal Cutting", "Fabrication", "Safety"] }],
    careers: ["Welder", "Fabricator", "Pipeline Welder"],
  },
  {
    id: "sc-electrician",
    name: "Domestic Electrician",
    shortName: "Electrician",
    duration: "3 Months",
    seats: 25,
    eligibility: "8th Class pass",
    description: "Domestic wiring, safety, and electrical installations for homes and offices.",
    icon: "lightbulb",
    tag: "SHORT",
    category: "short-courses",
    subjects: [{ year: "Curriculum", items: ["Basic Electricity", "House Wiring", "Safety Standards", "Meters & Testing", "Fault Finding", "Practical"] }],
    careers: ["Electrician", "Wiring Contractor", "Maintenance Worker"],
  },
  {
    id: "sc-plumbing",
    name: "Plumbing & Sanitation",
    shortName: "Plumbing",
    duration: "3 Months",
    seats: 20,
    eligibility: "8th Class pass",
    description: "Pipe fitting, sanitation systems, and water supply installation.",
    icon: "droplets",
    tag: "SHORT",
    category: "short-courses",
    subjects: [{ year: "Curriculum", items: ["Pipe Types & Fittings", "Water Supply", "Drainage Systems", "Sanitary Fixtures", "Maintenance", "Practical"] }],
    careers: ["Plumber", "Sanitation Worker", "Pipe Fitter"],
  },
  {
    id: "sc-it",
    name: "IT Fundamentals",
    shortName: "IT Basics",
    duration: "2 Months",
    seats: 30,
    eligibility: "Matric pass",
    description: "Computer basics, MS Office, internet use, and digital literacy.",
    icon: "laptop",
    tag: "SHORT",
    category: "short-courses",
    subjects: [{ year: "Curriculum", items: ["Computer Basics", "Windows OS", "MS Word", "MS Excel", "Internet & Email", "Digital Safety"] }],
    careers: ["Office Assistant", "Data Entry Operator", "Receptionist"],
  },
];

const jecPrograms: Program[] = [
  {
    id: "jec-academic",
    name: "JEC — Academic Excellence",
    shortName: "Academic Excellence",
    duration: "Annual Award",
    seats: 10,
    eligibility: "Top 10% students by GPA",
    description: "Recognising outstanding academic performance across all DAE programs.",
    icon: "award",
    tag: "JEC",
    category: "jec",
    subjects: [{ year: "Criteria", items: ["GPA above 3.5", "No failing grades", "Full attendance", "Character certificate", "Faculty recommendation"] }],
    careers: ["Merit scholarships", "Industry internships", "Letter of distinction"],
  },
  {
    id: "jec-cocurricular",
    name: "JEC — Co-curricular Achievement",
    shortName: "Co-curricular Achievement",
    duration: "Annual Award",
    seats: 5,
    eligibility: "Students with outstanding co-curricular participation",
    description: "Honouring students who excel in sports, arts, community service, and leadership.",
    icon: "trophy",
    tag: "JEC",
    category: "jec",
    subjects: [{ year: "Criteria", items: ["National/provincial level participation", "Club leadership", "Community service hours", "Sports achievement", "Arts contribution"] }],
    careers: ["Certificate of merit", "Scholarship consideration", "Alumni recognition"],
  },
];

export const allPrograms: Program[] = [...daePrograms, ...certificationPrograms, ...shortCourses, ...jecPrograms];

export { daePrograms, certificationPrograms, shortCourses, jecPrograms };
