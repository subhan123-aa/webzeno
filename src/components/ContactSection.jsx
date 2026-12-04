import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { siteConfig } from '../config/siteConfig';

function WhatsAppOutlineIcon({ className = 'w-5 h-5 text-[#155EEF]' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20.5 11.75C20.5 16.44 16.69 20.25 12 20.25C10.52 20.25 9.13 19.87 7.92 19.2L3.5 20.5L4.83 16.22C4.08 14.95 3.65 13.4 3.65 11.75C3.65 7.06 7.46 3.25 12.15 3.25C16.84 3.25 20.5 7.06 20.5 11.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 9.3C9.42 8.9 9.23 8.89 9.06 8.88C8.92 8.87 8.76 8.87 8.6 8.87C8.44 8.87 8.18 8.93 7.96 9.17C7.74 9.41 7.12 9.99 7.12 11.17C7.12 12.35 7.98 13.49 8.1 13.65C8.22 13.81 9.76 16.31 12.2 17.27C14.23 18.07 14.64 17.91 15.08 17.87C15.52 17.83 16.5 17.29 16.7 16.73C16.9 16.17 16.9 15.69 16.84 15.59C16.78 15.49 16.62 15.43 16.38 15.31C16.14 15.19 14.96 14.61 14.74 14.53C14.52 14.45 14.36 14.41 14.2 14.65C14.04 14.89 13.58 15.43 13.44 15.59C13.3 15.75 13.16 15.77 12.92 15.65C12.68 15.53 11.91 15.28 10.99 14.46C10.28 13.82 9.8 13.04 9.66 12.8C9.52 12.56 9.65 12.43 9.77 12.31C9.88 12.2 10.01 12.03 10.13 11.89C10.25 11.75 10.29 11.65 10.37 11.49C10.45 11.33 10.41 11.19 10.35 11.07C10.29 10.95 9.82 9.79 9.6 9.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

const SERVICE_OPTIONS = [
  'Web Development',
  'Mobile App',
  'UI/UX Design',
  'AI & Automation',
  'E-commerce Solution',
  'Custom Software',
];

const BUDGET_OPTIONS = [
  'Under ₹25,000 / $300',
  '₹25,000 – ₹75,000 / $300 – $900',
  '₹75,000 – ₹2,00,000 / $900 – $2,400',
  '₹2,00,000+ / $2,400+',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  details: '',
};

function formatDisplayDate(date = new Date()) {
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.service) {
      nextErrors.service = 'Please choose a service.';
    }
    if (!form.budget) {
      nextErrors.budget = 'Please select a project budget.';
    }
    if (!form.details.trim() || form.details.trim().length < 10) {
      nextErrors.details = 'Please describe your project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const { value } = event.target;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status.type === 'submitting') return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: 'error', message: 'Please fix the highlighted fields before submitting.' });
      return;
    }

    if (!isFirebaseConfigured || !db) {
      setStatus({
        type: 'error',
        message:
          'Firebase is not configured yet (missing VITE_FIREBASE_API_KEY / VITE_FIREBASE_APP_ID in .env). Please configure Firebase for project webzeno-18d67.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: '' });

    try {
      const docRef = await addDoc(collection(db, 'enquiries'), {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service,
        budget: form.budget,
        details: form.details.trim(),
        status: 'New',
        date: formatDisplayDate(),
        createdAt: serverTimestamp(),
        source: 'website',
      });

      setForm(INITIAL_FORM);
      setErrors({});
      setStatus({
        type: 'success',
        message: `Thank you! Your project enquiry (Ref: ${docRef.id.slice(0, 8).toUpperCase()}) has been received. Our team will reply within 24 hours.`,
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error?.code === 'permission-denied'
            ? 'Enquiry submission was rejected by Firestore security rules. Please verify all fields and try again.'
            : `Unable to submit your enquiry right now (${error?.message || 'network error'}). Please try again.`,
      });
    }
  };

  const inputBaseClass =
    'w-full max-w-full min-w-0 rounded-[11px] bg-white border border-[#DCE7FB] px-3.5 py-2.5 text-[14px] text-[#101B3A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/15 transition-all box-border';

  return (
    <section
      id="contact"
      className="relative w-full bg-white py-12 sm:py-20 lg:py-24 overflow-x-hidden"
    >
      <div className="relative z-10 w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 box-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 min-w-0 text-left">
            <div className="inline-flex items-center rounded-full bg-[#EAF2FF] border border-[#DCE8FE] px-4 py-1.5">
              <span className="text-[13px] font-semibold text-[#155EEF]">
                Contact WebZeno
              </span>
            </div>

            <h2 className="mt-4 text-[26px] min-[375px]:text-[30px] sm:text-[36px] lg:text-[40px] font-bold tracking-[-0.028em] leading-[1.16] text-[#101B3A] break-words">
              Let&apos;s Turn Your Next Idea Into A Premium Digital Product
            </h2>

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#5B677E]">
              Share your goals, timeline and requirements. We&apos;ll review your enquiry and reply with the best next step.
            </p>

            {/* Three Contact Information Cards */}
            <div className="mt-6 sm:mt-7 flex flex-col gap-3.5 sm:gap-4">
              {/* Email Us */}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="w-full min-w-0 rounded-[16px] bg-white border border-[#E5EEFC] p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-[0_8px_24px_-8px_rgba(16,27,58,0.06)] hover:border-[#C7DBFF] hover:-translate-y-0.5 transition-all duration-200 box-border"
              >
                <div className="w-11 h-11 rounded-[12px] bg-[#EEF4FF] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#155EEF]" strokeWidth={1.9} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-[#475467]">
                    Email Us
                  </div>
                  <div className="text-[14.5px] sm:text-[15px] font-bold text-[#101B3A] mt-0.5 break-all">
                    {siteConfig.contactEmail}
                  </div>
                  <div className="text-[12.5px] text-[#64748B] mt-0.5">
                    Replies within 24 hours
                  </div>
                </div>
              </a>

              {/* WhatsApp */}
              <div className="w-full min-w-0 rounded-[16px] bg-white border border-[#E5EEFC] p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-[0_8px_24px_-8px_rgba(16,27,58,0.06)] box-border">
                <div className="w-11 h-11 rounded-[12px] bg-[#EEF4FF] flex items-center justify-center shrink-0">
                  <WhatsAppOutlineIcon className="w-5 h-5 text-[#155EEF]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-[#475467]">
                    WhatsApp
                  </div>
                  <div className="text-[14.5px] sm:text-[15px] font-bold text-[#101B3A] mt-0.5 break-words">
                    {siteConfig.whatsappNumber}
                  </div>
                  <div className="text-[12.5px] text-[#64748B] mt-0.5">
                    Fast responses
                  </div>
                </div>
              </div>

              {/* Visit Us */}
              <div className="w-full min-w-0 rounded-[16px] bg-white border border-[#E5EEFC] p-4 sm:p-5 flex items-center gap-3.5 sm:gap-4 shadow-[0_8px_24px_-8px_rgba(16,27,58,0.06)] box-border">
                <div className="w-11 h-11 rounded-[12px] bg-[#EEF4FF] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#155EEF]" strokeWidth={1.9} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] font-semibold text-[#475467]">
                    Visit Us
                  </div>
                  <div className="text-[14px] sm:text-[14.5px] font-medium text-[#475467] mt-0.5 break-words">
                    {siteConfig.officeAddress}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN – PROJECT ENQUIRY FORM */}
          <div className="lg:col-span-7 min-w-0 w-full">
            <div className="w-full min-w-0 rounded-[18px] sm:rounded-[20px] bg-white border border-[#E4EDFB] p-4 min-[375px]:p-5 sm:p-8 lg:p-9 shadow-[0_14px_38px_-10px_rgba(16,27,58,0.08),0_4px_14px_-4px_rgba(21,94,239,0.04)] text-left box-border">
              <div className="text-[12px] font-bold tracking-[0.08em] uppercase text-[#155EEF]">
                PROJECT ENQUIRY
              </div>
              <h3 className="mt-1.5 text-[21px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#101B3A]">
                Tell us what you want to build
              </h3>
              <p className="mt-1.5 text-[13.5px] sm:text-[14px] text-[#5B677E]">
                We&apos;ll come back with the best next step for your website or app.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-5 sm:mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="min-w-0">
                    <label htmlFor="enquiry-name" className="block text-[13px] font-semibold text-[#101B3A] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="enquiry-name"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange('fullName')}
                      placeholder="Jane Doe"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`${inputBaseClass} ${errors.fullName ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="min-w-0">
                    <label htmlFor="enquiry-email" className="block text-[13px] font-semibold text-[#101B3A] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="jane@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`${inputBaseClass} ${errors.email ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div className="min-w-0">
                    <label htmlFor="enquiry-phone" className="block text-[13px] font-semibold text-[#101B3A] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange('phone')}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      className={`${inputBaseClass} ${errors.phone ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  {/* Select Service */}
                  <div className="min-w-0">
                    <label htmlFor="enquiry-service" className="block text-[13px] font-semibold text-[#101B3A] mb-1.5">
                      Select Service
                    </label>
                    <div className="relative min-w-0">
                      <select
                        id="enquiry-service"
                        name="service"
                        value={form.service}
                        onChange={handleChange('service')}
                        aria-invalid={Boolean(errors.service)}
                        className={`${inputBaseClass} appearance-none pr-9 truncate cursor-pointer ${
                          !form.service ? 'text-[#475467]' : 'text-[#101B3A]'
                        } ${errors.service ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                      >
                        <option value="">Choose a service</option>
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none w-4 h-4 text-[#475467] absolute right-3 top-1/2 -translate-y-1/2" />
                    </div>
                    {errors.service && (
                      <p className="mt-1 text-[12px] text-red-600">{errors.service}</p>
                    )}
                  </div>
                </div>

                {/* Project Budget */}
                <div className="w-full sm:w-[calc(50%-8px)] min-w-0">
                  <label htmlFor="enquiry-budget" className="block text-[13px] font-semibold text-[#101B3A] mb-1.5">
                    Project Budget
                  </label>
                  <div className="relative min-w-0">
                    <select
                      id="enquiry-budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange('budget')}
                      aria-invalid={Boolean(errors.budget)}
                      className={`${inputBaseClass} appearance-none pr-9 truncate cursor-pointer ${
                        !form.budget ? 'text-[#475467]' : 'text-[#101B3A]'
                      } ${errors.budget ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}`}
                    >
                      <option value="">Select budget</option>
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none w-4 h-4 text-[#475467] absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                  {errors.budget && (
                    <p className="mt-1 text-[12px] text-red-600">{errors.budget}</p>
                  )}
                </div>

                {/* Project Details */}
                <div className="min-w-0">
                  <label htmlFor="enquiry-details" className="block text-[13px] font-semibold text-[#101B3A] mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    id="enquiry-details"
                    name="details"
                    rows={4}
                    value={form.details}
                    onChange={handleChange('details')}
                    placeholder="Tell us about your goals, timeline, and what you need built."
                    aria-invalid={Boolean(errors.details)}
                    className={`${inputBaseClass} min-h-[118px] resize-y ${
                      errors.details ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''
                    }`}
                  />
                  {errors.details && (
                    <p className="mt-1 text-[12px] text-red-600">{errors.details}</p>
                  )}
                </div>

                {/* Submission Feedback */}
                {status.type === 'success' && (
                  <div role="status" className="rounded-[11px] bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === 'error' && (
                  <div role="alert" className="rounded-[11px] bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-red-800">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className="w-full h-[48px] rounded-[12px] bg-gradient-to-r from-[#155EEF] to-[#3B82F6] hover:from-[#104CD4] hover:to-[#155EEF] disabled:opacity-70 text-[15px] font-semibold text-white shadow-[0_6px_18px_rgba(21,94,239,0.24)] hover:shadow-[0_10px_24px_rgba(21,94,239,0.32)] transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {status.type === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <span>Send Enquiry</span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
