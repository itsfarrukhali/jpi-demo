import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import { CheckCircle2, Award, Users, BookOpen, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Jinnah Polytechnic Institute — established in 1961 under Anjuman-e-Islamia Trust, serving Karachi with quality technical education for over 60 years.",
};

const highlights = [
  { icon: Award, label: "SBTE Sindh Affiliated", value: "Since 1961" },
  { icon: Users, label: "Total Alumni", value: "5,000+" },
  { icon: BookOpen, label: "Programs Offered", value: "12+" },
  { icon: Building2, label: "Campus Area", value: "4 Acres" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Jinnah Polytechnic Institute"
        subtitle="Empowering generations through quality technical education since 1961."
        breadcrumbs={[{ label: "About" }]}
        imageUrl="https://picsum.photos/1600/500?random=30"
        imageAlt="JPI Campus"
      />

      {/* Highlights */}
      <section className="py-12 bg-[var(--color-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div key={h.label} className="text-white">
                  <Icon size={28} className="mx-auto mb-2 text-[var(--color-gold)]" />
                  <div className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>{h.value}</div>
                  <div className="text-xs text-white/70 mt-0.5">{h.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">Our Story</span>
            <h2 className="text-3xl font-bold text-[var(--color-primary-dark)] mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
              Six Decades of Technical Excellence
            </h2>
            <div className="space-y-4 text-[var(--color-text-muted)] text-sm leading-relaxed">
              <p>Jinnah Polytechnic Institute (JPI) was established in 1961 under the banner of <strong className="text-[var(--color-primary-dark)]">Anjuman-e-Islamia Trust</strong> — one of Karachi's most respected educational philanthropies. Over six decades, JPI has grown from a small technical school into one of Karachi's premier polytechnic institutions.</p>
              <p>Affiliated with the <strong className="text-[var(--color-primary-dark)]">Sindh Board of Technical Education (SBTE)</strong>, JPI offers a range of technical programs designed to equip students with practical skills, professional knowledge, and the right attitude to succeed in today's competitive job market.</p>
              <p>Our tagline <em className="text-[var(--color-primary)]">"Knowledge · Skills · Attitude"</em> encapsulates our educational philosophy — we don't just teach theory, we build competent professionals who are ready for the workforce on Day 1.</p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about/history" className="px-5 py-2.5 rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold hover:bg-[var(--color-primary-light)] transition-colors">Our History</Link>
              <Link href="/about/principals-message" className="px-5 py-2.5 rounded-xl border border-[var(--color-primary)] text-[var(--color-primary)] text-sm font-semibold hover:bg-blue-50 transition-colors">Principal's Message</Link>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
            <Image src="https://picsum.photos/800/600?random=31" alt="JPI Building" fill className="object-cover" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-[var(--color-primary-dark)] mb-10" style={{ fontFamily: "'Playfair Display', serif" }}>Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: "📚", title: "Knowledge", desc: "We foster deep theoretical understanding grounded in SBTE-approved curricula and real-world application." },
              { icon: "🔧", title: "Skills", desc: "Hands-on labs and workshops ensure every graduate is industry-ready from day one." },
              { icon: "🌟", title: "Attitude", desc: "We cultivate professionalism, ethics, teamwork and lifelong learning in every student." },
            ].map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="text-5xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-[var(--color-primary-dark)] text-xl mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{v.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
