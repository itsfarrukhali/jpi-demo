import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/shared/PageHero";
import { newsItems } from "@/data/news";
import { formatDate } from "@/lib/utils";
import { Calendar, Tag } from "lucide-react";

export const metadata: Metadata = {
  title: "News & Events",
  description: "Latest news, events, and announcements from Jinnah Polytechnic Institute.",
};

const categoryColors: Record<string, string> = {
  news: "bg-blue-100 text-blue-700",
  event: "bg-purple-100 text-purple-700",
  announcement: "bg-amber-100 text-amber-700",
};

export default function NewsPage() {
  const [featured, ...rest] = newsItems;

  return (
    <>
      <PageHero
        title="News & Events"
        subtitle="Stay up-to-date with the latest happenings at JPI."
        breadcrumbs={[{ label: "News & Events" }]}
        imageUrl="https://picsum.photos/1600/500?random=90"
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          <div className="mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-6">Featured</span>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-[var(--color-surface)] rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="relative min-h-64 lg:min-h-auto">
                <Image src={featured.image} alt={featured.title} fill className="object-cover" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${categoryColors[featured.category]}`}>{featured.category}</span>
                  <span className="flex items-center gap-1 text-xs text-[var(--color-text-muted)]"><Calendar size={11} />{formatDate(featured.date)}</span>
                </div>
                <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{featured.title}</h2>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{featured.content}</p>
              </div>
            </div>
          </div>

          {/* Rest */}
          <h2 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>More News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id={featured.slug}>
            {rest.map((item) => (
              <article key={item.id} id={item.slug} className="group bg-[var(--color-surface)] rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300">
                <div className="relative h-44 overflow-hidden">
                  <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${categoryColors[item.category]}`}>{item.category}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] mb-2"><Calendar size={11} />{formatDate(item.date)}</div>
                  <h3 className="font-bold text-[var(--color-primary-dark)] text-sm mb-2 group-hover:text-[var(--color-primary)] transition-colors line-clamp-2" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h3>
                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed line-clamp-3">{item.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
