import React, { useState } from 'react';
import { CheckCircle2, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedDraft, setValidatedDraft] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const foundErrors = validate();
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length === 0) {
      setValidatedDraft({
        name: name.trim(),
        email: email.trim(),
        message: message.trim()
      });
    }
  };

  const buildMailtoHref = () => {
    if (!validatedDraft) return `mailto:${PROFILE.email}`;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${validatedDraft.name}`);
    const body = encodeURIComponent(
      `Name: ${validatedDraft.name}\nEmail: ${validatedDraft.email}\n\n${validatedDraft.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = async () => {
    if (!validatedDraft) return;
    const text = `To: ${PROFILE.email}\nFrom: ${validatedDraft.name} (${validatedDraft.email})\n\n${validatedDraft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wide text-[#1D4ED8] mb-2">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Get in touch for software roles &amp; collaborations.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Open to entry-level Python Full Stack Developer, Backend, and Generative AI roles. Reach out directly via email, phone, or LinkedIn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-start gap-4 p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#1D4ED8] transition-colors"
            >
              <Mail className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Email</p>
                <p className="mt-0.5 text-sm sm:text-base font-semibold text-slate-900 break-all">
                  {PROFILE.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${PROFILE.phone}`}
              className="flex items-start gap-4 p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#1D4ED8] transition-colors"
            >
              <Phone className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-slate-500">Phone</p>
                <p className="mt-0.5 text-sm sm:text-base font-semibold text-slate-900 tabular-nums">
                  {PROFILE.phoneFormatted}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 p-5 rounded-xl bg-[#F8FAFC] border border-slate-200">
              <MapPin className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-slate-500">Location</p>
                <p className="mt-0.5 text-sm sm:text-base font-semibold text-slate-900">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0A66C2] text-sm font-semibold text-slate-800 transition-colors min-h-[48px]"
              >
                <LinkedInIcon className="w-5 h-5 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-900 text-sm font-semibold text-slate-800 transition-colors min-h-[48px]"
              >
                <GitHubIcon className="w-5 h-5 text-slate-900" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h3 className="text-lg font-bold text-slate-900">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-600">
              Fill out the form below to prepare your message for direct email delivery.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={`w-full px-4 py-3 text-sm bg-white rounded-lg border ${
                    errors.name ? 'border-rose-600' : 'border-slate-300'
                  } focus:outline-none focus:border-[#1D4ED8] text-slate-900`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs font-medium text-rose-700" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full px-4 py-3 text-sm bg-white rounded-lg border ${
                    errors.email ? 'border-rose-600' : 'border-slate-300'
                  } focus:outline-none focus:border-[#1D4ED8] text-slate-900`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-rose-700" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share role details, interview schedule, or project inquiry..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-4 py-3 text-sm bg-white rounded-lg border ${
                    errors.message ? 'border-rose-600' : 'border-slate-300'
                  } focus:outline-none focus:border-[#1D4ED8] text-slate-900`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-rose-700" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors min-h-[44px] cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Validate &amp; Prepare Message</span>
              </button>
            </form>

            {validatedDraft && (
              <div
                role="status"
                className="mt-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-slate-800"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-emerald-900">
                        Your message is validated and ready to send.
                      </p>
                      <p className="mt-1 text-xs text-emerald-800 leading-relaxed">
                        Because this static portfolio does not run a mail server, submitting does not transmit email automatically. Send your prepared message directly using your email app or copy it below.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => void handleCopyMessage()}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-emerald-900 bg-white border border-emerald-300 hover:bg-emerald-100/60 rounded-lg transition-colors cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
