import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Facilities",
  description: "World-class facilities at JPI Karachi — library, labs, cafeteria, sports, mosque, transport and more.",
};

const facilities = [
  {
    icon: "📚",
    name: "Library",
    desc: "A well-stocked library with over 10,000 books, technical journals, and digital resources. Open Mon–Sat, 8 AM–6 PM.",
    image: "https://picsum.photos/600/400?random=80",
  },
  {
    icon: "🔬",
    name: "Engineering Labs",
    desc: "Fully equipped labs for Civil, Electrical, Mechanical, and Computer Technology with modern instruments and machinery.",
    image: "https://picsum.photos/600/400?random=81",
  },
  {
    icon: "☕",
    name: "Cafeteria",
    desc: "A spacious canteen offering nutritious, affordable meals and snacks throughout the day for students and staff.",
    image: "https://picsum.photos/600/400?random=82",
  },
  {
    icon: "⚽",
    name: "Sports Grounds",
    desc: "Cricket ground, basketball court, and indoor sports facilities. Inter-department tournaments held annually.",
    image: "https://picsum.photos/600/400?random=83",
  },
  {
    icon: "🕌",
    name: "Mosque",
    desc: "An on-campus mosque for prayers. Open for Juma prayers every Friday with a capacity of 200 worshippers.",
    image: "https://picsum.photos/600/400?random=84",
  },
  {
    icon: "🚌",
    name: "Transport",
    desc: "College bus service on major routes across Karachi. Monthly passes available at subsidized rates for students.",
    image: "https://picsum.photos/600/400?random=85",
  },
  {
    icon: "🏠",
    name: "Student Hostel",
    desc: "On-campus hostel for outstation students with 24/7 security, Wi-Fi, and meals included in the hostel fee.",
    image: "https://picsum.photos/600/400?random=86",
  },
  {
    icon: "💻",
    name: "Computer Centre",
    desc: "50+ networked workstations with high-speed internet, licensed software, and printer access for all students.",
    image: "https://picsum.photos/600/400?random=87",
  },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        title="Our Facilities"
        subtitle="Everything you need for a complete college experience."
        breadcrumbs={[{ label: "Facilities" }]}
        imageUrl="https://picsum.photos/1600/500?random=79"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">Campus Life</span>
            <h2 className="text-3xl font-bold text-[var(--color-primary-dark)]" style={{ fontFamily: "'Playfair Display', serif" }}>World-Class Facilities</h2>
            <p className="mt-3 text-[var(--color-text-muted)] max-w-xl mx-auto">JPI provides everything students need to learn, grow, and thrive — on campus and beyond.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((f) => (
              <div key={f.name} className="group bg-[var(--color-surface)] rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-40 overflow-hidden">
                  <Image src={f.image} alt={f.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-3 right-3 text-3xl">{f.icon}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[var(--color-primary-dark)] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{f.name}</h3>
                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
