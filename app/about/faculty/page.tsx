import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/shared/PageHero";
import { facultyMembers } from "@/data/faculty";

export const metadata: Metadata = {
  title: "Faculty & Staff",
  description: "Meet the qualified and experienced faculty and staff of Jinnah Polytechnic Institute.",
};

export default function FacultyPage() {
  const hods = facultyMembers.filter((f) => f.isHOD);
  const others = facultyMembers.filter((f) => !f.isHOD);

  return (
    <>
      <PageHero
        title="Faculty & Staff"
        subtitle="Our team of qualified educators and support staff dedicated to your success."
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Faculty & Staff" }]}
        imageUrl="https://picsum.photos/1600/500?random=41"
      />

      {/* HODs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">Leadership</span>
            <h2 className="text-3xl font-bold text-[var(--color-primary-dark)]" style={{ fontFamily: "'Playfair Display', serif" }}>Heads of Department</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {hods.map((member) => (
              <div key={member.id} className="bg-[var(--color-surface)] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center">
                <div className="relative h-48">
                  <Image src={member.photo} alt={member.name} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--color-gold)] text-white">HOD</span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[var(--color-primary-dark)] text-sm mb-0.5" style={{ fontFamily: "'Playfair Display', serif" }}>{member.name}</h3>
                  <p className="text-xs text-[var(--color-primary)] mb-0.5">{member.designation}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{member.qualification}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Exp: {member.experience}</p>
                </div>
              </div>
            ))}
          </div>

          {/* All Faculty */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--color-primary-dark)]" style={{ fontFamily: "'Playfair Display', serif" }}>Teaching Faculty</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {others.map((member) => (
              <div key={member.id} className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4 hover:shadow-sm transition-shadow">
                <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
                  <Image src={member.photo} alt={member.name} fill className="object-cover" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-[var(--color-primary-dark)] text-sm leading-tight">{member.name}</h3>
                  <p className="text-xs text-[var(--color-primary)] mt-0.5">{member.designation}</p>
                  <p className="text-xs text-[var(--color-text-muted)] truncate">{member.department}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
