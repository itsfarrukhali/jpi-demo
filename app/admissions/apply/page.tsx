"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PageHero from "@/components/shared/PageHero";
import { CheckCircle2, ChevronRight, ChevronLeft, Upload } from "lucide-react";

// Step schemas
const step1Schema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  cnic: z.string().regex(/^\d{5}-\d{7}-\d$/, "Invalid CNIC format (XXXXX-XXXXXXX-X)"),
  dob: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "other"], { required_error: "Please select gender" }),
  religion: z.string().min(1, "Religion is required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Invalid email address"),
  address: z.string().min(10, "Please enter your full address"),
});

const step2Schema = z.object({
  prevInstitution: z.string().min(3, "Institution name required"),
  passingYear: z.string().min(4, "Passing year required"),
  totalMarks: z.string().min(1, "Total marks required"),
  obtainedMarks: z.string().min(1, "Obtained marks required"),
  grade: z.string().min(1, "Grade required"),
  programApplying: z.string().min(1, "Please select a program"),
});

const step3Schema = z.object({
  declaration: z.literal(true, { errorMap: () => ({ message: "You must accept the declaration" }) }),
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;
type Step3Data = z.infer<typeof step3Schema>;

const programs = [
  "DAE Civil Technology",
  "DAE Electrical Technology",
  "DAE Mechanical Technology",
  "DAE Computer Technology",
  "AutoCAD Professional",
  "PLC & Industrial Automation",
  "Full Stack Web Development",
  "Cisco Networking",
  "Welding & Fabrication",
  "Domestic Electrician",
  "IT Fundamentals",
];

function InputField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[var(--color-primary-dark)] mb-1">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

const inputClass = "w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10 transition-colors";

export default function ApplyPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<Step1Data & Step2Data>>({});
  const [submitted, setSubmitted] = useState(false);

  const form1 = useForm<Step1Data>({ resolver: zodResolver(step1Schema), defaultValues: formData });
  const form2 = useForm<Step2Data>({ resolver: zodResolver(step2Schema), defaultValues: formData });
  const form3 = useForm<Step3Data>({ resolver: zodResolver(step3Schema) });

  const handleStep1 = form1.handleSubmit((data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(2);
  });

  const handleStep2 = form2.handleSubmit((data) => {
    setFormData((prev) => ({ ...prev, ...data }));
    setStep(3);
  });

  const handleStep3 = form3.handleSubmit(() => setSubmitted(true));

  const steps = ["Personal Info", "Academic Background", "Documents & Submit"];

  if (submitted) {
    return (
      <>
        <PageHero title="Application Submitted" breadcrumbs={[{ label: "Admissions", href: "/admissions" }, { label: "Apply" }]} />
        <section className="py-24 bg-white">
          <div className="max-w-lg mx-auto px-4 text-center">
            <CheckCircle2 size={64} className="text-green-500 mx-auto mb-5" />
            <h2 className="text-3xl font-bold text-[var(--color-primary-dark)] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Application Received!
            </h2>
            <p className="text-[var(--color-text-muted)] mb-6">
              Thank you for applying to Jinnah Polytechnic Institute. Your application for <strong>{formData.programApplying}</strong> has been submitted successfully. You will receive a confirmation via email/SMS within 3–5 business days.
            </p>
            <p className="text-sm text-[var(--color-text-muted)] bg-[var(--color-surface)] rounded-xl px-5 py-3">
              <strong>Reference:</strong> JPI-{Date.now().toString().slice(-6)}
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        title="Online Application Form"
        subtitle="Apply for admission to JPI. Complete all 3 steps."
        breadcrumbs={[{ label: "Admissions", href: "/admissions" }, { label: "Apply Online" }]}
        imageUrl="https://picsum.photos/1600/500?random=63"
      />

      <section className="py-16 bg-[var(--color-surface)]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {/* Progress */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-2">
              {steps.map((s, i) => (
                <div key={i} className="flex flex-col items-center flex-1">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-colors ${step > i + 1 ? "bg-green-500 border-green-500 text-white" : step === i + 1 ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white" : "bg-white border-gray-200 text-gray-400"}`}>
                    {step > i + 1 ? "✓" : i + 1}
                  </div>
                  <span className={`text-xs mt-1 text-center ${step === i + 1 ? "text-[var(--color-primary)] font-semibold" : "text-gray-400"}`}>{s}</span>
                </div>
              ))}
            </div>
            <div className="h-1.5 bg-gray-200 rounded-full mt-2">
              <div className="h-1.5 bg-[var(--color-primary)] rounded-full transition-all duration-500" style={{ width: `${((step - 1) / 2) * 100}%` }} />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            {/* Step 1 */}
            {step === 1 && (
              <form onSubmit={handleStep1} className="space-y-5">
                <h3 className="text-xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Personal Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField label="Full Name *" error={form1.formState.errors.fullName?.message}>
                    <input {...form1.register("fullName")} className={inputClass} placeholder="Muhammad Ali Khan" />
                  </InputField>
                  <InputField label="CNIC / B-Form *" error={form1.formState.errors.cnic?.message}>
                    <input {...form1.register("cnic")} className={inputClass} placeholder="42101-1234567-1" />
                  </InputField>
                  <InputField label="Date of Birth *" error={form1.formState.errors.dob?.message}>
                    <input type="date" {...form1.register("dob")} className={inputClass} />
                  </InputField>
                  <InputField label="Gender *" error={form1.formState.errors.gender?.message}>
                    <select {...form1.register("gender")} className={inputClass}>
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </InputField>
                  <InputField label="Religion *" error={form1.formState.errors.religion?.message}>
                    <input {...form1.register("religion")} className={inputClass} placeholder="Islam" />
                  </InputField>
                  <InputField label="Phone *" error={form1.formState.errors.phone?.message}>
                    <input {...form1.register("phone")} className={inputClass} placeholder="0300-1234567" />
                  </InputField>
                  <InputField label="Email Address *" error={form1.formState.errors.email?.message}>
                    <input type="email" {...form1.register("email")} className={inputClass} placeholder="you@example.com" />
                  </InputField>
                </div>
                <InputField label="Residential Address *" error={form1.formState.errors.address?.message}>
                  <textarea {...form1.register("address")} className={inputClass} rows={2} placeholder="House #, Street, Area, City" />
                </InputField>
                <div className="flex justify-end pt-2">
                  <button type="submit" className="flex items-center gap-2 px-7 py-2.5 rounded-xl bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-light)] transition-colors">
                    Next Step <ChevronRight size={16} />
                  </button>
                </div>
              </form>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <form onSubmit={handleStep2} className="space-y-5">
                <h3 className="text-xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Academic Background</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField label="Previous Institution *" error={form2.formState.errors.prevInstitution?.message}>
                    <input {...form2.register("prevInstitution")} className={inputClass} placeholder="Govt. High School Karachi" />
                  </InputField>
                  <InputField label="Passing Year *" error={form2.formState.errors.passingYear?.message}>
                    <input {...form2.register("passingYear")} className={inputClass} placeholder="2024" />
                  </InputField>
                  <InputField label="Total Marks *" error={form2.formState.errors.totalMarks?.message}>
                    <input {...form2.register("totalMarks")} className={inputClass} placeholder="1100" />
                  </InputField>
                  <InputField label="Obtained Marks *" error={form2.formState.errors.obtainedMarks?.message}>
                    <input {...form2.register("obtainedMarks")} className={inputClass} placeholder="850" />
                  </InputField>
                  <InputField label="Grade *" error={form2.formState.errors.grade?.message}>
                    <select {...form2.register("grade")} className={inputClass}>
                      <option value="">Select grade</option>
                      <option value="A+">A+ (90%+)</option>
                      <option value="A">A (80–89%)</option>
                      <option value="B">B (70–79%)</option>
                      <option value="C">C (60–69%)</option>
                      <option value="D">D (45–59%)</option>
                    </select>
                  </InputField>
                  <InputField label="Program Applying For *" error={form2.formState.errors.programApplying?.message}>
                    <select {...form2.register("programApplying")} className={inputClass}>
                      <option value="">Select program</option>
                      {programs.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </InputField>
                </div>
                <div className="flex justify-between pt-2">
                  <button type="button" onClick={() => setStep(1)} className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-[var(--color-text-muted)] hover:border-gray-300 transition-colors">
                    <ChevronLeft size={16} /> Back
                  </button>
                  <button type="submit" className="flex items-center gap-2 px-7 py-2.5 rounded-xl bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-light)] transition-colors">
                    Next Step <ChevronRight size={16} />
                  </button>
                </div>
              </form>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <form onSubmit={handleStep3} className="space-y-6">
                <h3 className="text-xl font-bold text-[var(--color-primary-dark)] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Documents & Declaration</h3>
                <div className="space-y-4">
                  {["Passport Photo (JPG, max 500KB)", "CNIC / B-Form Copy (PDF/JPG)", "Matric Result Card (PDF/JPG)"].map((doc) => (
                    <div key={doc} className="border-2 border-dashed border-gray-200 rounded-xl p-5 text-center hover:border-[var(--color-primary)] transition-colors cursor-pointer">
                      <Upload size={22} className="mx-auto text-gray-400 mb-2" />
                      <p className="text-sm font-medium text-[var(--color-primary-dark)]">{doc}</p>
                      <p className="text-xs text-[var(--color-text-muted)] mt-0.5">Click to upload or drag & drop</p>
                    </div>
                  ))}
                </div>
                <div className="bg-[var(--color-surface)] rounded-xl p-5 border border-gray-100">
                  <h4 className="font-semibold text-sm text-[var(--color-primary-dark)] mb-3">Declaration</h4>
                  <p className="text-xs text-[var(--color-text-muted)] mb-4 leading-relaxed">I hereby declare that all the information provided in this application is true and correct to the best of my knowledge. I understand that any false information may result in cancellation of my admission. I agree to abide by all rules and regulations of Jinnah Polytechnic Institute.</p>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" {...form3.register("declaration")} className="w-4 h-4 accent-[var(--color-primary)]" />
                    <span className="text-sm text-[var(--color-primary-dark)]">I accept the above declaration *</span>
                  </label>
                  {form3.formState.errors.declaration && (
                    <p className="mt-1 text-xs text-red-500">{form3.formState.errors.declaration.message}</p>
                  )}
                </div>
                <div className="flex justify-between pt-2">
                  <button type="button" onClick={() => setStep(2)} className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-[var(--color-text-muted)] hover:border-gray-300 transition-colors">
                    <ChevronLeft size={16} /> Back
                  </button>
                  <button type="submit" className="flex items-center gap-2 px-7 py-2.5 rounded-xl bg-[var(--color-gold)] text-white font-semibold text-sm hover:bg-[var(--color-gold-light)] transition-colors">
                    Submit Application →
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
