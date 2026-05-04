"use client";

import { useState } from "react";
import PageHero from "@/components/shared/PageHero";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Please write a message (min 10 characters)"),
});

type ContactData = z.infer<typeof contactSchema>;

const inputClass = "w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10 transition-colors";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ContactData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = () => setSent(true);

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out anytime."
        breadcrumbs={[{ label: "Contact" }]}
        imageUrl="https://picsum.photos/1600/500?random=92"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[var(--color-primary-dark)] mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-[var(--color-primary)]" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[var(--color-primary-dark)] mb-0.5">Address</div>
                      <p className="text-sm text-[var(--color-text-muted)]">Plot ST-14, Block-7, KDA Scheme 33, Karachi - 75290, Sindh, Pakistan</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                      <Phone size={16} className="text-[var(--color-primary)]" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[var(--color-primary-dark)] mb-0.5">Phone</div>
                      <a href="tel:+922134567890" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)]">+92-21-34567890</a>
                      <br />
                      <a href="tel:+922134567891" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)]">+92-21-34567891</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                      <Mail size={16} className="text-[var(--color-primary)]" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[var(--color-primary-dark)] mb-0.5">Email</div>
                      <a href="mailto:info@jpikhi.edu.pk" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)]">info@jpikhi.edu.pk</a>
                      <br />
                      <a href="mailto:admissions@jpikhi.edu.pk" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)]">admissions@jpikhi.edu.pk</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center shrink-0">
                      <Clock size={16} className="text-[var(--color-primary)]" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[var(--color-primary-dark)] mb-0.5">Office Hours</div>
                      <p className="text-sm text-[var(--color-text-muted)]">Monday – Friday: 8:00 AM – 4:00 PM</p>
                      <p className="text-sm text-[var(--color-text-muted)]">Saturday: 9:00 AM – 1:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
              <a
                href="https://wa.me/923001234567?text=Hello%2C%20I%20have%20a%20question%20about%20JPI."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3.5 rounded-xl bg-green-500 text-white font-semibold text-sm hover:bg-green-600 transition-colors shadow-sm w-full"
              >
                <MessageSquare size={18} />
                Chat on WhatsApp
              </a>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Send a Message</h3>
              {sent ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                  <div className="text-4xl mb-3">✅</div>
                  <h4 className="font-bold text-green-800 text-lg mb-2">Message Sent!</h4>
                  <p className="text-green-700 text-sm">Thank you for reaching out. We'll get back to you within 1–2 business days.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-primary-dark)] mb-1">Full Name *</label>
                      <input {...register("name")} className={inputClass} placeholder="Your name" />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-primary-dark)] mb-1">Email Address *</label>
                      <input type="email" {...register("email")} className={inputClass} placeholder="you@example.com" />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-primary-dark)] mb-1">Phone (optional)</label>
                      <input {...register("phone")} className={inputClass} placeholder="0300-0000000" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--color-primary-dark)] mb-1">Subject *</label>
                      <input {...register("subject")} className={inputClass} placeholder="Admission inquiry" />
                      {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-primary-dark)] mb-1">Message *</label>
                    <textarea {...register("message")} className={inputClass} rows={5} placeholder="Write your message here..." />
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                  </div>
                  <button type="submit" className="w-full py-3 rounded-xl bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-light)] transition-colors shadow-sm">
                    Send Message →
                  </button>
                </form>
              )}

              {/* Map */}
              <div className="mt-8 rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                <iframe
                  title="JPI Location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=67.0,24.9,67.1,25.0&layer=mapnik"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
