import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us — THE MASALA ATLAS';
  }, []);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (!values.phone.trim()) {
      nextErrors.phone = 'Please enter a phone number.';
    } else if (!/^[+\d\s()-]+$/.test(values.phone.trim()) || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10 to 15 digit phone number.';
    }

    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl pb-10 border-b border-[#193B2B]/12">
            <SectionHeading
              kicker="Get in Touch"
              title="We’d Love to Hear From Your Kitchen"
              subtitle="Have a question about regional spice pairings or recipes? Use this demonstration contact form—no personal data is stored or transmitted."
            />
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="bg-[#193B2B] text-[#F7F1E5] rounded-2xl p-7 sm:p-8 shadow-sm">
              <p className="text-xs uppercase tracking-[0.14em] text-[#C49A45]">
                Demonstration Studio Details
              </p>
              <h2 className="mt-2 font-serif-display text-2xl font-semibold">
                THE MASALA ATLAS
              </h2>
              <p className="mt-2 text-sm text-[#F7F1E5]/85 leading-relaxed">
                Discover India, One Spice at a Time. Reach out using the demonstration form for culinary inquiries or feedback.
              </p>

              <ul className="mt-8 space-y-5 text-sm text-[#F7F1E5]">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C49A45] shrink-0 mt-0.5" />
                  <span>
                    42 Spice Route Lane, Indiranagar, Bengaluru 560038 (Demonstration Placeholder)
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#C49A45] shrink-0" />
                  <span>hello@themasalaatlas.example</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#C49A45] shrink-0" />
                  <span className="tabular-nums">+91 80 0000 0000 (Demo)</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-[#193B2B]/12 p-6 text-xs text-[#25251F]/75 leading-relaxed">
              <p className="font-semibold text-[#193B2B] uppercase tracking-[0.08em]">
                Privacy &amp; Assessment Notice
              </p>
              <p className="mt-1.5">
                This form runs purely in the browser for frontend validation demonstration. Submitted inputs are immediately cleared and are never transmitted to any server or database.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-2xl border border-[#193B2B]/12 p-6 sm:p-8 lg:p-10 shadow-sm space-y-5"
            >
              {submitted && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-[#F7F1E5] border border-[#C49A45]/50 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#193B2B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#193B2B]">
                      Demonstration Message Validated
                    </p>
                    <p className="mt-0.5 text-xs text-[#25251F]/80">
                      Thank you for testing the contact form. Because this is a frontend-only demonstration, no message was transmitted or stored.
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#193B2B]">
                    Full Name <span className="text-[#9D352A]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Ananya Rao"
                    className={`mt-1.5 w-full px-4 py-2.5 rounded-lg bg-[#F7F1E5]/60 border text-sm text-[#25251F] focus:outline-none ${
                      errors.name ? 'border-[#9D352A]' : 'border-[#193B2B]/20 focus:border-[#193B2B]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#9D352A]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#193B2B]">
                    Email Address <span className="text-[#9D352A]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="ananya@example.com"
                    className={`mt-1.5 w-full px-4 py-2.5 rounded-lg bg-[#F7F1E5]/60 border text-sm text-[#25251F] focus:outline-none ${
                      errors.email ? 'border-[#9D352A]' : 'border-[#193B2B]/20 focus:border-[#193B2B]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#9D352A]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[#193B2B]">
                    Phone Number <span className="text-[#9D352A]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`mt-1.5 w-full px-4 py-2.5 rounded-lg bg-[#F7F1E5]/60 border text-sm text-[#25251F] focus:outline-none ${
                      errors.phone ? 'border-[#9D352A]' : 'border-[#193B2B]/20 focus:border-[#193B2B]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#9D352A]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-[#193B2B]">
                    Subject <span className="text-[#9D352A]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Spice pairing inquiry"
                    className={`mt-1.5 w-full px-4 py-2.5 rounded-lg bg-[#F7F1E5]/60 border text-sm text-[#25251F] focus:outline-none ${
                      errors.subject ? 'border-[#9D352A]' : 'border-[#193B2B]/20 focus:border-[#193B2B]'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-[#9D352A]">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#193B2B]">
                  Message <span className="text-[#9D352A]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Write your question or feedback here..."
                  className={`mt-1.5 w-full px-4 py-2.5 rounded-lg bg-[#F7F1E5]/60 border text-sm text-[#25251F] focus:outline-none ${
                    errors.message ? 'border-[#9D352A]' : 'border-[#193B2B]/20 focus:border-[#193B2B]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#9D352A]">{errors.message}</p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#C49A45]" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
