export type FacultyMember = {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  department: string;
  experience: string;
  photo: string;
  isHOD?: boolean;
  message?: string;
};

export const facultyMembers: FacultyMember[] = [
  {
    id: "principal",
    name: "Mr. Muhammad Aslam Khan",
    designation: "Principal",
    qualification: "M.Sc. Civil Engineering, University of Karachi",
    department: "Administration",
    experience: "28 years",
    photo: "https://picsum.photos/200/200?random=10",
    message: "At JPI, we are committed to nurturing engineers and technicians who combine technical excellence with strong moral character. Our graduates do not merely find jobs — they build industries, solve problems, and uplift communities. As Principal of this great institution, I invite every aspiring student to join us on this transformative journey. Knowledge opens doors; skills keep them open; and attitude determines how far you go.",
  },
  {
    id: "hod-civil",
    name: "Mr. Tariq Mehmood",
    designation: "HOD — Civil Technology",
    qualification: "B.E. Civil, NED University",
    department: "civil",
    experience: "18 years",
    photo: "https://picsum.photos/200/200?random=11",
    isHOD: true,
    message: "The Civil Technology Department at JPI has produced hundreds of skilled engineers who contribute to Pakistan's infrastructure. Our state-of-the-art survey lab and construction workshop give students hands-on experience that sets them apart in the industry.",
  },
  {
    id: "hod-electrical",
    name: "Ms. Ayesha Siddiqui",
    designation: "HOD — Electrical Technology",
    qualification: "M.E. Electrical, MUET Jamshoro",
    department: "electrical",
    experience: "14 years",
    photo: "https://picsum.photos/200/200?random=12",
    isHOD: true,
    message: "In today's world, electrical engineers are the backbone of every industry. Our department is equipped with modern PLC labs, power electronics benches, and electrical machine test rigs, ensuring our graduates are industry-ready from day one.",
  },
  {
    id: "hod-mechanical",
    name: "Mr. Khalid Hussain",
    designation: "HOD — Mechanical Technology",
    qualification: "B.E. Mechanical, UET Lahore",
    department: "mechanical",
    experience: "20 years",
    photo: "https://picsum.photos/200/200?random=13",
    isHOD: true,
    message: "Mechanical technology is the foundation of manufacturing. Our department combines traditional machining skills with modern CNC and CAD/CAM technologies to produce technicians who can work in any industrial environment.",
  },
  {
    id: "hod-computer",
    name: "Mr. Imran Sheikh",
    designation: "HOD — Computer Technology",
    qualification: "M.S. Computer Science, IBA Karachi",
    department: "computer",
    experience: "12 years",
    photo: "https://picsum.photos/200/200?random=14",
    isHOD: true,
    message: "The digital revolution demands skilled technologists. Our Computer Technology program equips students with real-world programming, networking, and development skills — not just theory. We are proud of our graduates working in leading tech companies across Pakistan.",
  },
  {
    id: "lec-civil-1",
    name: "Mr. Rashid Ali",
    designation: "Senior Lecturer",
    qualification: "B.E. Civil, NED University",
    department: "civil",
    experience: "10 years",
    photo: "https://picsum.photos/200/200?random=20",
  },
  {
    id: "lec-civil-2",
    name: "Mr. Farhan Ahmed",
    designation: "Lecturer",
    qualification: "DAE Civil, B.Tech (Hons)",
    department: "civil",
    experience: "7 years",
    photo: "https://picsum.photos/200/200?random=21",
  },
  {
    id: "lec-electrical-1",
    name: "Mr. Asif Raza",
    designation: "Senior Lecturer",
    qualification: "B.E. Electrical, MUET",
    department: "electrical",
    experience: "9 years",
    photo: "https://picsum.photos/200/200?random=22",
  },
  {
    id: "lec-electrical-2",
    name: "Ms. Sana Fatima",
    designation: "Lecturer",
    qualification: "B.E. Electrical, NED University",
    department: "electrical",
    experience: "5 years",
    photo: "https://picsum.photos/200/200?random=23",
  },
  {
    id: "lec-mechanical-1",
    name: "Mr. Waseem Akram",
    designation: "Senior Lecturer",
    qualification: "B.E. Mechanical, UET",
    department: "mechanical",
    experience: "11 years",
    photo: "https://picsum.photos/200/200?random=24",
  },
  {
    id: "lec-computer-1",
    name: "Mr. Bilal Hassan",
    designation: "Lecturer",
    qualification: "BSCS, FAST-NUCES",
    department: "computer",
    experience: "4 years",
    photo: "https://picsum.photos/200/200?random=25",
  },
  {
    id: "lec-computer-2",
    name: "Ms. Mehwish Noor",
    designation: "Lecturer",
    qualification: "BSIT, University of Karachi",
    department: "computer",
    experience: "3 years",
    photo: "https://picsum.photos/200/200?random=26",
  },
];
