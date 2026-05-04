import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { type Department } from "@/data/departments";

interface DepartmentCardProps {
  department: Department;
}

export default function DepartmentCard({ department }: DepartmentCardProps) {
  return (
    <Link href={`/departments/${department.slug}`} className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-44 overflow-hidden">
        <Image src={department.image} alt={department.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--color-gold)] text-white">
            {department.courses.length} Courses
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-[var(--color-primary-dark)] text-base mb-1 group-hover:text-[var(--color-primary)] transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>
          {department.name}
        </h3>
        <p className="text-xs text-[var(--color-text-muted)] mb-1">HOD: {department.hod}</p>
        <p className="text-sm text-[var(--color-text-muted)] line-clamp-2 mb-3">{department.fullName}</p>
        <span className="flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] group-hover:gap-2 transition-all">
          View Department <ArrowRight size={13} />
        </span>
      </div>
    </Link>
  );
}
