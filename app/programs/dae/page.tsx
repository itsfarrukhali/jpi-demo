import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import ProgramCard from "@/components/shared/ProgramCard";
import { daePrograms } from "@/data/programs";
import { ChevronDown } from "lucide-react";

export const metadata: Metadata = {
  title: "DAE Programs",
  description: "3-year Diploma of Associate Engineering programs at JPI — Civil, Electrical, Mechanical & Computer Technology. SBTE Sindh affiliated.",
};

export default function DAEPage() {
  return (
    <>
      <PageHero
        title="DAE Programs"
        subtitle="3-Year Diploma of Associate Engineering — SBTE Sindh Affiliated"
        breadcrumbs={[{ label: "Programs" }, { label: "DAE" }]}
        imageUrl="https://picsum.photos/1600/500?random=50"
      />

      {/* Overview */}
      <section className="py-14 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl mx-auto">
          <p className="text-[var(--color-text-muted)] leading-relaxed">The Diploma of Associate Engineering (DAE) is a 3-year (6 semesters) technical qualification recognized across Pakistan. Graduates can work as Junior Engineers, Technicians, and Supervisors — or pursue B.Tech / BE degrees for further advancement. All programs are affiliated with SBTE Sindh.</p>
        </div>
      </section>

      {/* Program Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Available DAE Programs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {daePrograms.map((program) => (
              <ProgramCard key={program.id} program={program} href="/admissions/apply" />
            ))}
          </div>

          {/* Curriculum Accordions */}
          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Curriculum Overview</h2>
          <div className="space-y-6">
            {daePrograms.map((program) => (
              <details key={program.id} className="group bg-[var(--color-surface)] rounded-2xl border border-gray-200 overflow-hidden">
                <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-semibold text-[var(--color-primary-dark)] list-none hover:bg-gray-50">
                  <span style={{ fontFamily: "'Playfair Display', serif" }}>{program.shortName}</span>
                  <ChevronDown size={18} className="text-[var(--color-primary)] group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {program.subjects.map((yr) => (
                    <div key={yr.year}>
                      <h4 className="font-semibold text-sm text-[var(--color-primary)] mb-2">{yr.year}</h4>
                      <ul className="space-y-1">
                        {yr.items.map((subj) => (
                          <li key={subj} className="text-xs text-[var(--color-text-muted)] flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] shrink-0" />{subj}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>

          {/* Career Prospects */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Career Prospects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {daePrograms.map((program) => (
                <div key={program.id} className="bg-[var(--color-surface)] rounded-xl p-5 border border-gray-100">
                  <h4 className="font-bold text-sm text-[var(--color-primary-dark)] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{program.shortName}</h4>
                  <ul className="space-y-1.5">
                    {program.careers.map((career) => (
                      <li key={career} className="text-xs text-[var(--color-text-muted)] flex items-center gap-2">
                        <span className="text-[var(--color-gold)]">✓</span>{career}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/admissions/apply" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[var(--color-gold)] text-white font-semibold hover:bg-[var(--color-gold-light)] transition-colors shadow-md">
              Apply for DAE →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
