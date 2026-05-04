import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import { departments } from "@/data/departments";
import { facultyMembers } from "@/data/faculty";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return [
    { slug: "civil" },
    { slug: "electrical" },
    { slug: "mechanical" },
    { slug: "computer" },
  ];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const dept = departments.find((d) => d.slug === slug);
  if (!dept) return { title: "Department Not Found" };
  return {
    title: `${dept.name} Department`,
    description: `${dept.fullName} — faculty, labs, courses and HOD message.`,
  };
}

const galleryImages = [1, 2, 3, 4, 5, 6];

export default async function DepartmentPage({ params }: Params) {
  const { slug } = await params;
  const dept = departments.find((d) => d.slug === slug);
  if (!dept) notFound();

  const deptFaculty = facultyMembers.filter(
    (f) => f.department.toLowerCase().includes(slug) || f.department.toLowerCase().includes(dept.name.toLowerCase().split(" ")[0])
  );

  return (
    <>
      <PageHero
        title={dept.name}
        subtitle={dept.fullName}
        breadcrumbs={[{ label: "Departments" }, { label: dept.name }]}
        imageUrl={dept.image}
        imageAlt={dept.name}
      />

      {/* HOD Message */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[var(--color-surface)] rounded-2xl p-8 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
              <div className="text-center">
                <div className="relative w-28 h-28 rounded-full overflow-hidden mx-auto mb-3 ring-4 ring-[var(--color-gold)]">
                  <Image src={dept.hodPhoto} alt={dept.hod} fill className="object-cover" />
                </div>
                <div className="font-bold text-[var(--color-primary-dark)] text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>{dept.hod}</div>
                <div className="text-xs text-[var(--color-text-muted)]">Head of Department</div>
                <div className="text-xs text-[var(--color-text-muted)]">{dept.hodQualification}</div>
              </div>
              <div className="md:col-span-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">HOD Message</span>
                <blockquote className="text-[var(--color-text-muted)] text-sm leading-relaxed italic">"{dept.hodMessage}"</blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses & Labs */}
      <section className="py-16 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Courses Offered</h2>
            <div className="space-y-3">
              {dept.courses.map((course, i) => (
                <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm">
                  <span className="w-6 h-6 rounded-full bg-[var(--color-primary)] text-white text-xs flex items-center justify-center font-bold shrink-0">{i + 1}</span>
                  <span className="text-sm text-[var(--color-primary-dark)]">{course}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Labs & Facilities</h2>
            <div className="space-y-3">
              {dept.labs.map((lab, i) => (
                <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-sm">
                  <span className="text-[var(--color-gold)] text-lg">🔬</span>
                  <span className="text-sm text-[var(--color-primary-dark)]">{lab}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty */}
      {deptFaculty.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Our Faculty</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {deptFaculty.map((member) => (
                <div key={member.id} className="bg-[var(--color-surface)] rounded-xl p-5 border border-gray-100 text-center shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto mb-3">
                    <Image src={member.photo} alt={member.name} fill className="object-cover" />
                  </div>
                  <h3 className="font-bold text-sm text-[var(--color-primary-dark)]">{member.name}</h3>
                  <p className="text-xs text-[var(--color-primary)] mt-0.5">{member.designation}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{member.qualification}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">Exp: {member.experience}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Photo Gallery */}
      <section className="py-16 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((n) => (
              <div key={n} className={`relative rounded-xl overflow-hidden shadow-sm ${n === 1 ? "md:col-span-2 row-span-2 aspect-video" : "aspect-square"}`}>
                <Image
                  src={`https://picsum.photos/600/400?random=${slug.charCodeAt(0) * 10 + n}`}
                  alt={`${dept.name} gallery ${n}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-12 bg-white text-center">
        <Link href="/admissions/apply" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[var(--color-gold)] text-white font-semibold hover:bg-[var(--color-gold-light)] transition-colors shadow-md">
          Apply for {dept.name} →
        </Link>
      </div>
    </>
  );
}
