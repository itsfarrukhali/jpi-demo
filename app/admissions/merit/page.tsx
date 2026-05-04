import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Merit Criteria",
  description: "Merit and selection criteria for admission to JPI programs.",
};

const meritFactors = [
  { factor: "Matriculation Marks", weight: "70%", detail: "Total marks obtained in SSC / Matric examination" },
  { factor: "Entry Test Score", weight: "20%", detail: "Written test conducted at JPI campus" },
  { factor: "Interview Performance", weight: "10%", detail: "Brief interview with the department HOD" },
];

export default function MeritPage() {
  return (
    <>
      <PageHero
        title="Merit Criteria"
        subtitle="How we select students — transparent and fair."
        breadcrumbs={[{ label: "Admissions", href: "/admissions" }, { label: "Merit Criteria" }]}
        imageUrl="https://picsum.photos/1600/500?random=62"
      />
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Merit Formula</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {meritFactors.map((f) => (
              <div key={f.factor} className="bg-[var(--color-surface)] rounded-2xl p-6 border border-gray-100 shadow-sm text-center">
                <div className="text-4xl font-bold text-[var(--color-primary)]" style={{ fontFamily: "'Playfair Display', serif" }}>{f.weight}</div>
                <h3 className="font-bold text-[var(--color-primary-dark)] mt-2 mb-1 text-sm">{f.factor}</h3>
                <p className="text-xs text-[var(--color-text-muted)]">{f.detail}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Merit List Process</h2>
          <div className="space-y-4 mb-12">
            {[
              { step: "1", title: "Applications Reviewed", desc: "All applications are reviewed for completeness and eligibility after the deadline." },
              { step: "2", title: "Entry Test Held", desc: "Qualifying candidates sit for a written test at JPI campus covering Math, English and subject knowledge." },
              { step: "3", title: "Merit Score Calculated", desc: "Final merit score = (Matric % × 0.7) + (Test % × 0.2) + (Interview % × 0.1)" },
              { step: "4", title: "Merit List Published", desc: "The final ranked merit list is displayed on the JPI notice board and website within 10 days of the test." },
              { step: "5", title: "Admission Confirmation", desc: "Shortlisted students must pay the first installment within 10 days to confirm their seat." },
            ].map((s) => (
              <div key={s.step} className="flex gap-5 items-start bg-[var(--color-surface)] rounded-xl px-5 py-4 border border-gray-100">
                <div className="w-9 h-9 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center font-bold shrink-0">{s.step}</div>
                <div>
                  <h4 className="font-semibold text-sm text-[var(--color-primary-dark)]">{s.title}</h4>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[var(--color-primary)] text-white rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Ready to Apply?</h3>
            <p className="text-white/80 mb-5 text-sm">Secure your place in JPI's next intake by submitting your application before the deadline.</p>
            <Link href="/admissions/apply" className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[var(--color-gold)] text-white font-semibold hover:bg-[var(--color-gold-light)] transition-colors">
              Apply Now →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
