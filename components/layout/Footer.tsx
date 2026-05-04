"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(""); }
  };

  return (
    <footer style={{ backgroundColor: "var(--color-primary-dark)" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[var(--color-gold)] flex items-center justify-center text-white font-bold">JPI</div>
              <div>
                <div className="font-bold text-white leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>Jinnah Polytechnic</div>
                <div className="text-xs text-gray-400">Institute, Karachi</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-3">Established in 1961 under Anjuman-e-Islamia Trust. Providing quality technical education for over six decades.</p>
            <p className="text-[var(--color-gold)] text-sm font-medium italic" style={{ fontFamily: "'Playfair Display', serif" }}>"Knowledge · Skills · Attitude"</p>
            <div className="flex items-center gap-3 mt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-gold)] transition-colors"></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-gold)] transition-colors"></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {[["About JPI", "/about"], ["Principal's Message", "/about/principals-message"], ["History & Mission", "/about/history"], ["Faculty & Staff", "/about/faculty"], ["QEC", "/qec"], ["Student Affairs", "/student-affairs"], ["Facilities", "/facilities"], ["News & Events", "/news"], ["Contact Us", "/contact"]].map(([label, href]) => (
                <li key={href}><Link href={href} className="text-sm text-gray-400 hover:text-[var(--color-gold)] transition-colors flex items-center gap-1.5"><span className="text-[var(--color-gold)] text-xs">›</span>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Programs</h3>
            <ul className="space-y-2">
              {[["DAE — Civil Technology", "/programs/dae"], ["DAE — Electrical Technology", "/programs/dae"], ["DAE — Mechanical Technology", "/programs/dae"], ["DAE — Computer Technology", "/programs/dae"], ["AutoCAD Professional", "/programs/certifications"], ["PLC & Automation", "/programs/certifications"], ["Web Development", "/programs/certifications"], ["Short Courses", "/programs/short-courses"], ["JEC Awards", "/programs/jec"]].map(([label, href], i) => (
                <li key={i}><Link href={href} className="text-sm text-gray-400 hover:text-[var(--color-gold)] transition-colors flex items-center gap-1.5"><span className="text-[var(--color-gold)] text-xs">›</span>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Contact Info</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2.5 text-sm text-gray-400"><MapPin size={14} className="text-[var(--color-gold)] mt-0.5 shrink-0" /><span>Plot ST-14, Block-7, KDA Scheme 33, Karachi - 75290</span></li>
              <li><a href="tel:+922134567890" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-[var(--color-gold)] transition-colors"><Phone size={14} className="text-[var(--color-gold)] shrink-0" />+92-21-34567890</a></li>
              <li><a href="mailto:info@jpikhi.edu.pk" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-[var(--color-gold)] transition-colors"><Mail size={14} className="text-[var(--color-gold)] shrink-0" />info@jpikhi.edu.pk</a></li>
              <li className="text-sm text-gray-400"><span className="text-gray-500 text-xs block mb-0.5">Office Hours</span>Mon–Fri: 8:00 AM – 4:00 PM</li>
            </ul>
            <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">Newsletter</h3>
            {subscribed ? (
              <p className="text-sm text-green-400">✓ Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" className="flex-1 px-3 py-2 rounded-lg bg-white/10 text-white text-sm placeholder-gray-500 border border-white/20 focus:outline-none focus:border-[var(--color-gold)]" />
                <button type="submit" className="p-2 rounded-lg bg-[var(--color-gold)] hover:bg-[var(--color-gold-light)] transition-colors"><Send size={14} /></button>
              </form>
            )}
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Jinnah Polytechnic Institute, Karachi. All rights reserved.</p>
          <p>Under <span className="text-gray-400">Anjuman-e-Islamia Trust</span> · Affiliated with <span className="text-gray-400">SBTE Sindh</span></p>
        </div>
      </div>
    </footer>
  );
}
