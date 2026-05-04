"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { Building2, Zap, Settings, Monitor, ArrowRight } from "lucide-react";

const programs = [
  {
    icon: Building2,
    name: "DAE Programs",
    desc: "3-year Diploma of Associate Engineering in Civil, Electrical, Mechanical & Computer Technology — SBTE affiliated.",
    href: "/programs/dae",
    color: "bg-blue-50 text-blue-700",
    border: "hover:border-blue-300",
  },
  {
    icon: Zap,
    name: "Certifications",
    desc: "Industry-recognized certificates in AutoCAD, PLC, Web Development, Networking and more. 3–6 months.",
    href: "/programs/certifications",
    color: "bg-amber-50 text-amber-700",
    border: "hover:border-amber-300",
  },
  {
    icon: Settings,
    name: "Short Courses",
    desc: "Rapid skill-building courses in Welding, Electrician, Plumbing, and IT Fundamentals. 2–3 months.",
    href: "/programs/short-courses",
    color: "bg-emerald-50 text-emerald-700",
    border: "hover:border-emerald-300",
  },
  {
    icon: Monitor,
    name: "JEC Awards",
    desc: "Jinnah Excellence Certificates recognizing outstanding academic performance and co-curricular achievement.",
    href: "/programs/jec",
    color: "bg-purple-50 text-purple-700",
    border: "hover:border-purple-300",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProgramsOverview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="py-20 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider mb-3">
            Our Offerings
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary-dark)]" style={{ fontFamily: "'Playfair Display', serif" }}>
            What We Offer
          </h2>
          <p className="mt-3 text-[var(--color-text-muted)] max-w-xl mx-auto">
            From 3-year engineering diplomas to rapid skill-building courses — JPI has a program for every ambition.
          </p>
        </div>

        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {programs.map((prog) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.name}
                variants={item}
                className={`group bg-white rounded-2xl border-2 border-transparent ${prog.border} p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col`}
              >
                <div className={`w-12 h-12 rounded-xl ${prog.color} flex items-center justify-center mb-4`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-[var(--color-primary-dark)] text-base mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {prog.name}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed flex-1 mb-4">{prog.desc}</p>
                <Link href={prog.href} className="flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] group-hover:gap-2.5 transition-all">
                  Explore <ArrowRight size={14} />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
