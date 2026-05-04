import type { Metadata } from "next";
import HeroCarousel from "@/components/home/HeroCarousel";
import StatsStrip from "@/components/home/StatsStrip";
import ProgramsOverview from "@/components/home/ProgramsOverview";
import WhyJPI from "@/components/home/WhyJPI";
import AdmissionSteps from "@/components/home/AdmissionSteps";
import DepartmentsGrid from "@/components/home/DepartmentsGrid";
import Testimonials from "@/components/home/Testimonials";
import NewsSection from "@/components/home/NewsSection";
import CTABanner from "@/components/home/CTABanner";

export const metadata: Metadata = {
  title: "Jinnah Polytechnic Institute — Knowledge · Skills · Attitude",
  description:
    "JPI Karachi — a premier technical institute since 1961 offering DAE (Civil, Electrical, Mechanical, Computer), Certifications & Short Courses under SBTE Sindh.",
};

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <StatsStrip />
      <ProgramsOverview />
      <WhyJPI />
      <AdmissionSteps />
      <DepartmentsGrid />
      <Testimonials />
      <NewsSection />
      <CTABanner />
    </>
  );
}
