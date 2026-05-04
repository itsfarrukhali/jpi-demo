import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import { CheckCircle2, FileText, Calendar, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Admissions",
  description: "How to apply for admission to JPI Karachi — eligibility, process, documents required and key dates.",
};

const eligibility = [
  { program: "DAE (All Streams)", qualification: "Matriculation (Science)", minMarks: "45%", age: "14–25 years" },
  { program: "DAE Computer Technology", qualification: "Matriculation (Science/Computer)", minMarks: "45%", age: "14–25 years" },
  { program: "Certifications", qualification: "Matriculation (any group)", minMarks: "33%", age: "16+ years" },
  { program: "Short Courses", qualification: "Class 8 Pass", minMarks: "Pass", age: "14+ years" },
];

const documents = [
  "Matriculation Certificate & Mark Sheet (original + 2 copies)",
  "CNIC / B-Form (original + 2 copies)",
  "2 recent passport-size photographs",
  "Character Certificate from previous institution",
  "Domicile Certificate (Sindh)",
  "Affidavit of non-political/non-criminal activity",
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="Admissions"
        subtitle="How to apply — eligibility, process, and what to bring."
        breadcrumbs={[{ label: "Admissions" }]}
        imageUrl="https://picsum.photos/1600/500?random=60"
      />

      {/* Quick Links */}
      <section className="py-10 bg-[var(--color-surface)] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-3 justify-center">
          {[
            { label: "Fee Structure", href: "/admissions/fee-structure", icon: FileText },
            { label: "Merit Criteria", href: "/admissions/merit", icon: BookOpen },
            { label: "Apply Online", href: "/admissions/apply", icon: CheckCircle2 },
          ].map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-gray-200 text-sm font-medium text-[var(--color-primary-dark)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors shadow-sm">
              <Icon size={15} className="text-[var(--color-gold)]" />{label}
            </Link>
          ))}
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Eligibility Criteria</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-[var(--color-primary)] text-white">
                <tr>
                  {["Program", "Min. Qualification", "Min. Marks", "Age Limit"].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left font-semibold text-sm">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {eligibility.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-[var(--color-surface)]"}>
                    <td className="px-5 py-3 font-medium text-[var(--color-primary-dark)]">{row.program}</td>
                    <td className="px-5 py-3 text-[var(--color-text-muted)]">{row.qualification}</td>
                    <td className="px-5 py-3 text-[var(--color-text-muted)]">{row.minMarks}</td>
                    <td className="px-5 py-3 text-[var(--color-text-muted)]">{row.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-16 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Required Documents</h2>
            <ul className="space-y-3">
              {documents.map((doc, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[var(--color-text-muted)]">
                  <CheckCircle2 size={16} className="text-[var(--color-gold)] shrink-0 mt-0.5" />{doc}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Key Dates 2025–26</h2>
            <div className="space-y-3">
              {[
                { label: "Application Opens", date: "March 1, 2025", icon: "📅" },
                { label: "Application Deadline", date: "April 30, 2025", icon: "⏰" },
                { label: "Entry Test", date: "May 15, 2025", icon: "📝" },
                { label: "Merit List Published", date: "May 25, 2025", icon: "📋" },
                { label: "Fee Submission Deadline", date: "June 5, 2025", icon: "💳" },
                { label: "Classes Begin", date: "July 1, 2025", icon: "🎓" },
              ].map((d) => (
                <div key={d.label} className="flex items-center gap-4 bg-white rounded-xl px-5 py-3.5 border border-gray-100 shadow-sm">
                  <span className="text-xl">{d.icon}</span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-[var(--color-primary-dark)]">{d.label}</div>
                    <div className="text-xs text-[var(--color-text-muted)]">{d.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="py-12 bg-white text-center">
        <Link href="/admissions/apply" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[var(--color-gold)] text-white font-semibold hover:bg-[var(--color-gold-light)] transition-colors shadow-md">
          Apply Online Now →
        </Link>
      </div>
    </>
  );
}
