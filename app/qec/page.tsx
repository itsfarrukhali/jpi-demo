import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import { Download, Users, FileText, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Quality Enhancement Cell (QEC)",
  description: "JPI's Quality Enhancement Cell — quality policy, self-assessment reports and committee members.",
};

const committeeMembers = [
  { name: "Prof. Dr. Naseem Ahmed", designation: "Chairperson, QEC / Principal", role: "Chairman" },
  { name: "Mr. Tariq Mehmood", designation: "HOD Civil Technology", role: "Member" },
  { name: "Ms. Saima Iqbal", designation: "HOD Computer Technology", role: "Member" },
  { name: "Mr. Amir Raza", designation: "HOD Electrical Technology", role: "Member" },
  { name: "Mr. Farrukh Siddiqui", designation: "HOD Mechanical Technology", role: "Member" },
  { name: "Mr. Karim Baig", designation: "Admin Officer", role: "Secretary" },
];

const reports = [
  { year: "2024–25", title: "Self-Assessment Report — DAE Programs", size: "2.4 MB" },
  { year: "2023–24", title: "Self-Assessment Report — DAE Programs", size: "2.1 MB" },
  { year: "2022–23", title: "Self-Assessment Report — All Programs", size: "1.8 MB" },
  { year: "2021–22", title: "Annual Quality Report", size: "1.5 MB" },
  { year: "2020–21", title: "Annual Quality Report", size: "1.2 MB" },
];

export default function QECPage() {
  return (
    <>
      <PageHero
        title="Quality Enhancement Cell"
        subtitle="Committed to continuous improvement in education quality."
        breadcrumbs={[{ label: "QEC" }]}
        imageUrl="https://picsum.photos/1600/500?random=70"
      />

      {/* What is QEC */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">What is QEC?</span>
              <h2 className="text-3xl font-bold text-[var(--color-primary-dark)] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Quality Enhancement Cell</h2>
              <div className="space-y-3 text-sm text-[var(--color-text-muted)] leading-relaxed">
                <p>The Quality Enhancement Cell (QEC) at Jinnah Polytechnic Institute is the internal quality assurance mechanism responsible for monitoring, evaluating, and continuously improving the educational standards of all academic programs.</p>
                <p>Established in alignment with the Higher Education Commission (HEC) and SBTE quality frameworks, the QEC ensures that JPI's programs meet national and international benchmarks for technical education.</p>
                <p>The QEC conducts annual Self-Assessment Reports (SARs), student feedback surveys, faculty performance evaluations, and curriculum reviews to drive evidence-based improvements across all departments.</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { icon: Shield, title: "Quality Assurance", desc: "Systematic monitoring of academic standards and processes." },
                { icon: Users, title: "Stakeholder Feedback", desc: "Regular surveys of students, faculty, and employers." },
                { icon: FileText, title: "Annual Reports", desc: "Transparent reporting of performance and improvement plans." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="bg-[var(--color-surface)] rounded-xl p-5 border border-gray-100 flex gap-4">
                  <Icon size={22} className="text-[var(--color-gold)] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-sm text-[var(--color-primary-dark)] mb-0.5">{title}</h4>
                    <p className="text-xs text-[var(--color-text-muted)]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quality Policy */}
          <div className="bg-[var(--color-primary)] text-white rounded-2xl p-8 mb-16">
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Quality Policy Statement</h3>
            <p className="text-white/85 leading-relaxed italic text-base">
              "Jinnah Polytechnic Institute is committed to delivering technical education of the highest quality — one that is relevant, inclusive, and responsive to the needs of industry and society. We pledge to continuously improve our programs, faculty, facilities, and systems to ensure every graduate is a competent, ethical, and confident professional."
            </p>
            <p className="mt-4 text-white/60 text-sm">— QEC, Jinnah Polytechnic Institute</p>
          </div>

          {/* Reports */}
          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Self-Assessment Reports</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-16">
            <table className="w-full text-sm">
              <thead className="bg-[var(--color-surface)]">
                <tr>
                  {["Academic Year", "Report Title", "File Size", "Download"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-[var(--color-primary-dark)] uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reports.map((r, i) => (
                  <tr key={i} className="border-t border-gray-100 hover:bg-[var(--color-surface)] transition-colors">
                    <td className="px-5 py-3.5 font-medium text-[var(--color-primary-dark)]">{r.year}</td>
                    <td className="px-5 py-3.5 text-[var(--color-text-muted)]">{r.title}</td>
                    <td className="px-5 py-3.5 text-[var(--color-text-muted)]">{r.size}</td>
                    <td className="px-5 py-3.5">
                      <button className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)] hover:text-[var(--color-gold)] transition-colors">
                        <Download size={13} /> Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Committee */}
          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>QEC Committee Members</h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-[var(--color-primary)] text-white">
                <tr>
                  {["Name", "Designation", "Role in QEC"].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left font-semibold text-sm">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {committeeMembers.map((m, i) => (
                  <tr key={i} className={`border-t border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-[var(--color-surface)]"}`}>
                    <td className="px-5 py-3.5 font-medium text-[var(--color-primary-dark)]">{m.name}</td>
                    <td className="px-5 py-3.5 text-[var(--color-text-muted)]">{m.designation}</td>
                    <td className="px-5 py-3.5">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${m.role === "Chairman" ? "bg-[var(--color-gold)]/15 text-[var(--color-gold)]" : m.role === "Secretary" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>{m.role}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
