import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Principal's Message",
  description: "A message from the Principal of Jinnah Polytechnic Institute, Karachi.",
};

export default function PrincipalsMessagePage() {
  return (
    <>
      <PageHero
        title="Principal's Message"
        subtitle="A word from our Principal on JPI's mission and vision."
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Principal's Message" }]}
        imageUrl="https://picsum.photos/1600/500?random=32"
      />
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
            {/* Photo */}
            <div className="md:col-span-1">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4] relative">
                <Image src="https://picsum.photos/400/530?random=33" alt="Principal JPI" fill className="object-cover" />
              </div>
              <div className="mt-4 text-center">
                <div className="font-bold text-[var(--color-primary-dark)] text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Prof. Dr. Naseem Ahmed
                </div>
                <div className="text-sm text-[var(--color-text-muted)]">Principal</div>
                <div className="text-sm text-[var(--color-text-muted)]">M.Eng, PhD (NED University)</div>
              </div>
            </div>
            {/* Message */}
            <div className="md:col-span-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-4">A Message from the Principal</span>
              <h2 className="text-3xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Investing in Your Future Starts Here
              </h2>
              <div className="space-y-4 text-[var(--color-text-muted)] text-sm leading-7">
                <p>Bismillah-ir-Rahman-ir-Rahim. In the name of Allah, the Most Gracious, the Most Merciful.</p>
                <p>Dear Students and Parents,</p>
                <p>It is my profound honour to lead Jinnah Polytechnic Institute — an institution that has stood for over six decades as a beacon of quality technical education in Karachi. Since our founding in 1961 under the Anjuman-e-Islamia Trust, we have remained committed to our founding mission: empowering young Pakistanis with the <strong className="text-[var(--color-primary-dark)]">Knowledge, Skills, and Attitude</strong> they need to build productive, meaningful careers.</p>
                <p>In today's rapidly changing economy, technical education is not merely a pathway — it is a <em>necessity</em>. The world needs skilled engineers, competent technicians, and innovative problem-solvers. JPI has been producing exactly that for generations. Our graduates work in construction sites, power plants, software houses, and factories — across Pakistan and abroad.</p>
                <p>We continuously invest in our faculty, labs, and curriculum to ensure our programs remain relevant to industry needs. Our collaboration with the Sindh Board of Technical Education (SBTE) ensures your diploma is recognized nationally and respected internationally.</p>
                <p>To prospective students: I warmly invite you to visit our campus, speak to our students and faculty, and see for yourself the environment we have built. To our current students: know that every teacher, every lab, and every opportunity here exists for your growth.</p>
                <p className="font-medium text-[var(--color-primary-dark)]">JPI is more than an institute — it is a community, a family, and a launching pad for your future.</p>
                <p>Wassalam,<br /><strong className="text-[var(--color-primary-dark)]">Prof. Dr. Naseem Ahmed</strong><br />Principal, Jinnah Polytechnic Institute</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
