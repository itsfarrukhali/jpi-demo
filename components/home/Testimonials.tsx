"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Ahmed Raza Khan",
    program: "DAE Electrical Technology",
    year: "Graduate 2022",
    quote: "JPI gave me more than a diploma — it gave me the skills and confidence to land a job at K-Electric just months after graduating. The labs are excellent and the teachers genuinely care.",
    avatar: "https://i.pravatar.cc/100?img=11",
    rating: 5,
  },
  {
    id: 2,
    name: "Fatima Noor",
    program: "DAE Computer Technology",
    year: "Graduate 2023",
    quote: "As a female student in a technical field, I was unsure at first. But JPI's environment is welcoming and professional. I now work as a junior developer at a software house in Karachi.",
    avatar: "https://i.pravatar.cc/100?img=5",
    rating: 5,
  },
  {
    id: 3,
    name: "Muhammad Bilal",
    program: "DAE Civil Technology",
    year: "Current Student",
    quote: "The practical exposure here is unmatched. We work on real construction drawings in the lab and our professors have actual site experience. Worth every penny.",
    avatar: "https://i.pravatar.cc/100?img=15",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-20 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">
            Student Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary-dark)]" style={{ fontFamily: "'Playfair Display', serif" }}>
            What Our Students Say
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition-shadow flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-[var(--color-gold)] fill-[var(--color-gold)]" />
                ))}
              </div>
              {/* Quote */}
              <blockquote className="text-sm text-[var(--color-primary-dark)] leading-relaxed italic mb-5 flex-1">
                "{t.quote}"
              </blockquote>
              {/* Person */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-[var(--color-primary-dark)]">{t.name}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">{t.program}</div>
                  <div className="text-xs text-[var(--color-gold)]">{t.year}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
