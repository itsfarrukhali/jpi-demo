import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "Jinnah Polytechnic Institute — Knowledge · Skills · Attitude",
    template: "%s | JPI Karachi",
  },
  description:
    "Jinnah Polytechnic Institute (JPI) Karachi — a premier technical institution established in 1961 under Anjuman-e-Islamia Trust offering DAE, certifications, and short courses in Civil, Electrical, Mechanical & Computer Technology.",
  keywords: [
    "JPI Karachi",
    "Jinnah Polytechnic Institute",
    "DAE programs Karachi",
    "technical education Pakistan",
    "polytechnic college Karachi",
    "engineering diploma",
    "SBTE affiliated",
  ],
  openGraph: {
    title: "Jinnah Polytechnic Institute — Knowledge · Skills · Attitude",
    description:
      "Premier technical education in Karachi since 1961. DAE, Certifications & Short Courses.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
