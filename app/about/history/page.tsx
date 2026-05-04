import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "History & Mission",
  description: "The history, mission and vision of Jinnah Polytechnic Institute since 1961.",
};

const timeline = [
  { year: "1961", event: "JPI founded by Anjuman-e-Islamia Trust — the first polytechnic in this part of Karachi." },
  { year: "1965", event: "First batch of DAE Civil & Electrical graduates. 100% placement in government infrastructure projects." },
  { year: "1975", event: "DAE Mechanical Technology program launched. New workshops and machinery installed." },
  { year: "1990", event: "Expanded campus — new academic block, library, and student hostel inaugurated." },
  { year: "2001", event: "DAE Computer Technology program launched in response to Pakistan's IT boom." },
  { year: "2010", event: "Short courses and certification programs introduced. Partnerships with private sector." },
  { year: "2015", event: "New computer labs with 100+ workstations. Internet and e-learning infrastructure added." },
  { year: "2020", event: "Online classes launched during COVID-19. JPI remains fully operational with blended learning." },
  { year: "2025", event: "Jinnah Excellence Certificates (JEC) program launched. New PLC & Automation lab inaugurated." },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero
        title="History & Mission"
        subtitle="Six decades of shaping Pakistan's technical workforce."
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "History & Mission" }]}
        imageUrl="https://picsum.photos/1600/500?random=40"
      />

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
            <div className="bg-[var(--color-primary)] text-white rounded-2xl p-8">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Our Mission</h2>
              <p className="text-white/85 leading-relaxed">To provide high-quality, affordable, and industry-aligned technical education that equips students with practical skills, professional knowledge, and strong character — enabling them to contribute meaningfully to Pakistan's economic development and global workforce.</p>
            </div>
            <div className="bg-[var(--color-gold)] text-white rounded-2xl p-8">
              <div className="text-4xl mb-4">🔭</div>
              <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Our Vision</h2>
              <p className="text-white/85 leading-relaxed">To be recognized as Karachi's most trusted and impactful polytechnic institution — producing technically excellent, ethically grounded graduates who lead industries, innovate solutions, and inspire future generations.</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">Our Journey</span>
            <h2 className="text-3xl font-bold text-[var(--color-primary-dark)]" style={{ fontFamily: "'Playfair Display', serif" }}>Milestones Through the Decades</h2>
          </div>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[var(--color-primary)]/20 -translate-x-px" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div key={item.year} className={`relative flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="md:w-1/2 pl-14 md:pl-0 md:pr-12 md:text-right" style={i % 2 !== 0 ? { textAlign: "left", paddingLeft: "3rem", paddingRight: 0 } : {}}>
                    <div className="text-[var(--color-gold)] font-bold text-xl mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{item.year}</div>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{item.event}</p>
                  </div>
                  <div className="absolute left-4 md:left-1/2 w-5 h-5 rounded-full bg-[var(--color-primary)] border-4 border-white shadow -translate-x-1/2 top-1" />
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
