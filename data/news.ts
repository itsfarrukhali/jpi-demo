export type NewsItem = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: "news" | "event" | "announcement";
  image: string;
  slug: string;
};

export const newsItems: NewsItem[] = [
  {
    id: "news-1",
    title: "Admissions Open for 2025-26 Academic Session",
    excerpt:
      "JPI announces admissions for DAE programs in Civil, Electrical, Mechanical, and Computer Technology. Limited seats available.",
    content:
      "Jinnah Polytechnic Institute is pleased to announce that admissions for the academic session 2025-26 are now open. Students who have passed Matriculation (Science) with minimum 45% marks are eligible to apply for the 3-year Diploma of Associate Engineering programs.",
    date: "2025-03-01",
    category: "announcement",
    image: "https://picsum.photos/800/500?random=10",
    slug: "admissions-open-2025-26",
  },
  {
    id: "news-2",
    title: "JPI Wins Best Technical Institute Award 2024",
    excerpt:
      "Anjuman-e-Islamia Trust honours JPI with the Best Technical Institute Award at the annual education gala in Karachi.",
    content:
      "Jinnah Polytechnic Institute was honoured with the Best Technical Institute Award 2024 at the Annual Education Excellence Gala organized by the Anjuman-e-Islamia Trust. The award recognizes JPI's outstanding contribution to technical education in Karachi.",
    date: "2025-02-15",
    category: "news",
    image: "https://picsum.photos/800/500?random=11",
    slug: "jpi-wins-best-technical-institute-2024",
  },
  {
    id: "news-3",
    title: "Annual Science & Technology Exhibition 2025",
    excerpt:
      "Students from all departments showcase innovative projects at JPI's annual exhibition. Over 500 visitors attended the event.",
    content:
      "The Annual Science & Technology Exhibition 2025 was held at the JPI campus on February 28, 2025. Students from Civil, Electrical, Mechanical, and Computer Technology departments presented their final-year projects to industry professionals and the general public.",
    date: "2025-02-28",
    category: "event",
    image: "https://picsum.photos/800/500?random=12",
    slug: "annual-science-tech-exhibition-2025",
  },
  {
    id: "news-4",
    title: "New Computer Lab Inaugurated with 50 Workstations",
    excerpt:
      "JPI upgrades its Computer Technology department with a brand-new lab featuring the latest hardware and software.",
    content:
      "JPI has inaugurated a state-of-the-art computer lab featuring 50 modern workstations with the latest processors and software tools. The lab will support DAE Computer Technology students as well as short course participants.",
    date: "2025-01-20",
    category: "news",
    image: "https://picsum.photos/800/500?random=13",
    slug: "new-computer-lab-inaugurated",
  },
  {
    id: "news-5",
    title: "Merit Scholarships Awarded to 30 Students",
    excerpt:
      "Anjuman-e-Islamia Trust grants merit-based scholarships to 30 outstanding students across all DAE programs.",
    content:
      "In a ceremony held at the JPI auditorium, the Anjuman-e-Islamia Trust awarded merit-based scholarships to 30 outstanding students from across all DAE programs. The scholarships cover full tuition fees for the remaining academic years.",
    date: "2025-01-10",
    category: "announcement",
    image: "https://picsum.photos/800/500?random=14",
    slug: "merit-scholarships-awarded-30-students",
  },
  {
    id: "news-6",
    title: "Industry Partnership with Leading Engineering Firms",
    excerpt:
      "JPI signs MoUs with 5 leading engineering companies for internships, guest lectures, and industry-integrated projects.",
    content:
      "Jinnah Polytechnic Institute has signed Memoranda of Understanding (MoUs) with five leading engineering and technology firms in Karachi. These partnerships will provide JPI students with internship opportunities, industry mentorship, and real-world project experience.",
    date: "2024-12-20",
    category: "news",
    image: "https://picsum.photos/800/500?random=15",
    slug: "industry-partnership-engineering-firms",
  },
];
