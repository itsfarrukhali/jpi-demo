import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Student Affairs",
  description: "Student Affairs at JPI — student clubs, welfare, counseling, and co-curricular activities.",
};

const clubs = [
  { icon: "💻", name: "Computer Club", desc: "Programming competitions, hackathons, and technology workshops." },
  { icon: "🏗️", name: "Civil Engineering Society", desc: "Field visits, AutoCAD training, and construction project simulations." },
  { icon: "⚡", name: "Electrical Engineering Club", desc: "Circuit design competitions and renewable energy projects." },
  { icon: "⚙️", name: "Mechanical Students Club", desc: "Robotics, CNC machining, and industrial tours." },
  { icon: "🎨", name: "Arts & Culture Society", desc: "Annual cultural events, Urdu debates, and art exhibitions." },
  { icon: "🤝", name: "Student Council", desc: "Elected body representing student interests and organizing campus events." },
];

const services = [
  { title: "Academic Counseling", desc: "One-on-one academic support sessions with experienced faculty mentors." },
  { title: "Psychological Support", desc: "Confidential counseling services for students facing personal challenges." },
  { title: "Career Guidance", desc: "Resume writing workshops, mock interviews, and job placement assistance." },
  { title: "Financial Aid", desc: "Guidance on scholarships, grants, and fee concession applications." },
  { title: "Health Services", desc: "First aid facility on campus. Tie-up with nearby clinic for student healthcare." },
  { title: "Anti-Harassment Committee", desc: "Safe reporting mechanism and zero-tolerance policy for harassment." },
];

export default function StudentAffairsPage() {
  return (
    <>
      <PageHero
        title="Student Affairs"
        subtitle="Your welfare, growth, and campus life are our priority."
        breadcrumbs={[{ label: "Student Affairs" }]}
        imageUrl="https://picsum.photos/1600/500?random=91"
      />

      {/* Student Clubs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">Campus Life</span>
            <h2 className="text-3xl font-bold text-[var(--color-primary-dark)]" style={{ fontFamily: "'Playfair Display', serif" }}>Student Clubs & Societies</h2>
            <p className="mt-3 text-[var(--color-text-muted)] max-w-xl mx-auto">Join a club to explore your interests, build leadership skills, and make lasting friendships.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {clubs.map((club) => (
              <div key={club.name} className="bg-[var(--color-surface)] rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow flex gap-4">
                <span className="text-4xl">{club.icon}</span>
                <div>
                  <h3 className="font-bold text-[var(--color-primary-dark)] mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{club.name}</h3>
                  <p className="text-sm text-[var(--color-text-muted)]">{club.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Student Services */}
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">Support</span>
            <h2 className="text-3xl font-bold text-[var(--color-primary-dark)]" style={{ fontFamily: "'Playfair Display', serif" }}>Student Services</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {services.map((s) => (
              <div key={s.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-bold text-[var(--color-primary-dark)] mb-2 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{s.title}</h3>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-[var(--color-primary)] text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Talk to Student Affairs Office</h3>
            <p className="text-white/80 mb-5">Our team is here to help. Visit us on campus or reach out via email.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="tel:+922134567890" className="px-6 py-2.5 rounded-xl bg-white text-[var(--color-primary)] font-semibold text-sm hover:bg-gray-100 transition-colors">Call Us</a>
              <a href="mailto:studentaffairs@jpikhi.edu.pk" className="px-6 py-2.5 rounded-xl border border-white text-white font-semibold text-sm hover:bg-white/10 transition-colors">Email Us</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
