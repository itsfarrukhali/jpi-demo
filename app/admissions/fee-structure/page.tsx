import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fee Structure",
  description: "Fee structure for all programs at Jinnah Polytechnic Institute — DAE, certifications and short courses.",
};

const feeData = [
  { program: "DAE Civil Technology", type: "DAE", annual: 28000, monthly: 2500, admission: 5000, exam: 3000 },
  { program: "DAE Electrical Technology", type: "DAE", annual: 28000, monthly: 2500, admission: 5000, exam: 3000 },
  { program: "DAE Mechanical Technology", type: "DAE", annual: 28000, monthly: 2500, admission: 5000, exam: 3000 },
  { program: "DAE Computer Technology", type: "DAE", annual: 30000, monthly: 2700, admission: 5000, exam: 3000 },
  { program: "AutoCAD Professional", type: "CERT", annual: 15000, monthly: null, admission: 2000, exam: 1000 },
  { program: "PLC & Industrial Automation", type: "CERT", annual: 18000, monthly: null, admission: 2000, exam: 1000 },
  { program: "Full Stack Web Development", type: "CERT", annual: 22000, monthly: null, admission: 2000, exam: 1000 },
  { program: "Cisco Networking (CCNA Prep)", type: "CERT", annual: 18000, monthly: null, admission: 2000, exam: 1000 },
  { program: "Welding & Fabrication", type: "SHORT", annual: 9000, monthly: null, admission: 1000, exam: 500 },
  { program: "Domestic Electrician", type: "SHORT", annual: 9000, monthly: null, admission: 1000, exam: 500 },
  { program: "Plumbing & Sanitation", type: "SHORT", annual: 8000, monthly: null, admission: 1000, exam: 500 },
  { program: "IT Fundamentals", type: "SHORT", annual: 7000, monthly: null, admission: 1000, exam: 500 },
];

const tagColors: Record<string, string> = {
  DAE: "bg-blue-100 text-blue-700",
  CERT: "bg-amber-100 text-amber-700",
  SHORT: "bg-green-100 text-green-700",
};

export default function FeeStructurePage() {
  return (
    <>
      <PageHero
        title="Fee Structure"
        subtitle="Transparent, affordable fees with installment options available."
        breadcrumbs={[{ label: "Admissions", href: "/admissions" }, { label: "Fee Structure" }]}
        imageUrl="https://picsum.photos/1600/500?random=61"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-primary-dark)]" style={{ fontFamily: "'Playfair Display', serif" }}>Program Fee Schedule 2025–26</h2>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">All fees in Pakistani Rupees (PKR). Subject to change — confirm at the time of admission.</p>
            </div>
            <Link href="/admissions/apply" className="px-5 py-2.5 rounded-xl bg-[var(--color-gold)] text-white text-sm font-semibold hover:bg-[var(--color-gold-light)] transition-colors">
              Apply Now →
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-10">
            <table className="w-full text-sm">
              <thead className="bg-[var(--color-primary)] text-white">
                <tr>
                  {["Program", "Type", "Annual Fee", "Monthly Installment", "Admission Fee", "Exam Fee"].map((h) => (
                    <th key={h} className="px-4 py-3.5 text-left font-semibold text-xs whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {feeData.map((row, i) => (
                  <tr key={i} className={`border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-surface)]"}`}>
                    <td className="px-4 py-3 font-medium text-[var(--color-primary-dark)] whitespace-nowrap">{row.program}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tagColors[row.type]}`}>{row.type}</span>
                    </td>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">Rs. {row.annual.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">{row.monthly ? `Rs. ${row.monthly.toLocaleString()}` : "N/A"}</td>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">Rs. {row.admission.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[var(--color-text-muted)]">Rs. {row.exam.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "💳", title: "Easy Installments", desc: "DAE programs can be paid monthly. No extra charges or interest." },
              { icon: "🎓", title: "Scholarships Available", desc: "Merit and need-based scholarships cover up to 100% of tuition fees." },
              { icon: "🏦", title: "Bank Transfer Accepted", desc: "Pay via cash, bank deposit, or online transfer to JPI's designated account." },
            ].map((f) => (
              <div key={f.title} className="bg-[var(--color-surface)] rounded-xl p-6 border border-gray-100 flex gap-4">
                <span className="text-3xl">{f.icon}</span>
                <div>
                  <h4 className="font-semibold text-sm text-[var(--color-primary-dark)] mb-1">{f.title}</h4>
                  <p className="text-xs text-[var(--color-text-muted)]">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
