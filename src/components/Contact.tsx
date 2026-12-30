import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';
import { Reveal } from './Reveal';

interface FormValues {
  name: string;
  businessName: string;
  email: string;
  details: string;
}

interface FormErrors {
  name?: string;
  businessName?: string;
  email?: string;
  details?: string;
}

type SubmitState = 'idle' | 'submitting' | 'delivered' | 'ready-manual' | 'error';

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    businessName: '',
    email: '',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);

  const hasEmail = Boolean(STUDIO_CONFIG.email.trim());
  const hasInstagram = Boolean(STUDIO_CONFIG.instagramUrl.trim());
  const hasFormEndpoint = Boolean(STUDIO_CONFIG.formEndpoint.trim());

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.businessName.trim())
      next.businessName = 'Please enter your business or brand name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.details.trim() || values.details.trim().length < 12) {
      next.details = 'Please share a brief description of your project (at least 12 characters).';
    }
    return next;
  };

  const buildBriefText = () =>
    [
      `Project Inquiry — ${STUDIO_CONFIG.brandName}`,
      `Name: ${values.name.trim()}`,
      `Business / Brand: ${values.businessName.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      'Project Details:',
      values.details.trim(),
    ].join('\n');

  const buildMailtoHref = () => {
    const recipient = STUDIO_CONFIG.email.trim();
    const subject = encodeURIComponent(
      `Project Inquiry from ${values.businessName.trim() || values.name.trim()}`
    );
    const body = encodeURIComponent(buildBriefText());
    return `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError('');

    if (Object.keys(validationErrors).length > 0) return;

    if (!hasFormEndpoint) {
      setSubmitState('ready-manual');
      return;
    }

    setSubmitState('submitting');
    try {
      const response = await fetch(STUDIO_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          businessName: values.businessName.trim(),
          email: values.email.trim(),
          _replyto: values.email.trim(),
          _subject: `Project Inquiry from ${values.businessName.trim() || values.name.trim()}`,
          details: values.details.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.ok === false)) {
        const apiMessage =
          Array.isArray(data?.errors) && data.errors.length > 0
            ? data.errors
                .map((item: { message?: string }) => item?.message)
                .filter(Boolean)
                .join(' ')
            : '';
        throw new Error(
          apiMessage || 'Formspree could not accept your inquiry right now. Please try again or email us directly.'
        );
      }

      setSubmitState('delivered');
      setValues({ name: '', businessName: '', email: '', details: '' });
    } catch (err) {
      setSubmitState('error');
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not send your inquiry right now. Please try again or email us directly.'
      );
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState === 'ready-manual' || submitState === 'error') {
      setSubmitState('idle');
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#F5F0E6]/8 bg-[#111110] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Left: Studio Contact Details & Direct Links */}
          <Reveal className="lg:col-span-5">
            <div className="mb-4 text-[12px] tracking-[0.2em] text-[#D6B46A]">
              Contact
            </div>
            <h2
              className="font-serif-display text-[clamp(2.3rem,4.2vw,3.5rem)] font-medium leading-[1.06] text-[#F5F0E6]"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Create Something Remarkable.
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-[1.72] text-[#A7A29A]">
              Have a product or brand that deserves a creative visual story? We&apos;d love to hear
              about your project.
            </p>

            {/* Honest Contact Information Rows */}
            <dl className="mt-10 divide-y divide-[#F5F0E6]/10 border-y border-[#F5F0E6]/10 text-[15px]">
              <div className="flex items-start gap-4 py-5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D6B46A]" aria-hidden="true" />
                <div>
                  <dt className="text-[12px] tracking-[0.14em] text-[#A7A29A]">Business Email</dt>
                  <dd className="mt-1 text-[#F5F0E6] break-all">
                    {hasEmail ? (
                      <a
                        href={`mailto:${STUDIO_CONFIG.email}`}
                        className="hover:text-[#D6B46A] transition-colors"
                      >
                        {STUDIO_CONFIG.email}
                      </a>
                    ) : (
                      <span className="text-[#A7A29A]">{STUDIO_CONFIG.emailPlaceholderText}</span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#D6B46A]" aria-hidden="true" />
                <div>
                  <dt className="text-[12px] tracking-[0.14em] text-[#A7A29A]">Instagram</dt>
                  <dd className="mt-1 text-[#F5F0E6] break-all">
                    {hasInstagram ? (
                      <a
                        href={STUDIO_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#D6B46A] transition-colors"
                      >
                        {STUDIO_CONFIG.instagramUrl}
                      </a>
                    ) : (
                      <span className="text-[#A7A29A]">
                        {STUDIO_CONFIG.instagramPlaceholderText}
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D6B46A]" aria-hidden="true" />
                <div>
                  <dt className="text-[12px] tracking-[0.14em] text-[#A7A29A]">Location</dt>
                  <dd className="mt-1 text-[#F5F0E6]">{STUDIO_CONFIG.location}</dd>
                </div>
              </div>
            </dl>

            {/* Primary Direct Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              {hasEmail ? (
                <a
                  href={`mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent('Creative Ad Inquiry — NOOR EDITS')}`}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-gold-gradient px-6 py-3 text-[13px] font-semibold tracking-[0.08em] text-[#0B0B0B] rounded-sm transition-shadow hover:shadow-[0_0_24px_rgba(214,180,106,0.28)]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Us</span>
                </a>
              ) : (
                <a
                  href="#inquiry-form"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#D6B46A]/60 px-6 py-3 text-[13px] font-medium tracking-[0.08em] text-[#D6B46A] rounded-sm transition-colors hover:bg-[#D6B46A] hover:text-[#0B0B0B]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Us (Add Address First)</span>
                </a>
              )}

              {hasInstagram ? (
                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#F5F0E6]/25 px-6 py-3 text-[13px] font-medium tracking-[0.08em] text-[#F5F0E6] rounded-sm transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title="Add your real Instagram URL in src/data/studioData.ts to enable this link."
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#F5F0E6]/15 px-6 py-3 text-[13px] font-medium tracking-[0.08em] text-[#A7A29A] rounded-sm cursor-not-allowed"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram (Pending Link)</span>
                </span>
              )}
            </div>
          </Reveal>

          {/* Right: Validated Project Inquiry Form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <form
              id="inquiry-form"
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-[#D6B46A]/22 bg-[#171717] p-7 sm:p-10"
            >
              <div className="mb-7">
                <h3 className="font-serif-display text-[28px] font-medium text-[#F5F0E6]">
                  Start a Project Brief
                </h3>
                <p className="mt-1.5 text-[14px] text-[#A7A29A]">
                  Share a few details about your product, goal, and timeline.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-[12px] tracking-[0.12em] text-[#F5F0E6]/85"
                  >
                    Name *
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your full name"
                    className={`mt-2 w-full rounded-sm border bg-[#0E0E0D] px-4 py-3 text-[15px] text-[#F5F0E6] placeholder:text-[#A7A29A]/50 transition-colors focus:border-[#D6B46A] focus:outline-none ${
                      errors.name ? 'border-[#E06C65]' : 'border-[#F5F0E6]/14'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#F08C85]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-business"
                    className="block text-[12px] tracking-[0.12em] text-[#F5F0E6]/85"
                  >
                    Business Name *
                  </label>
                  <input
                    id="inquiry-business"
                    type="text"
                    value={values.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    placeholder="Brand or company name"
                    className={`mt-2 w-full rounded-sm border bg-[#0E0E0D] px-4 py-3 text-[15px] text-[#F5F0E6] placeholder:text-[#A7A29A]/50 transition-colors focus:border-[#D6B46A] focus:outline-none ${
                      errors.businessName ? 'border-[#E06C65]' : 'border-[#F5F0E6]/14'
                    }`}
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#F08C85]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.businessName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="inquiry-email"
                  className="block text-[12px] tracking-[0.12em] text-[#F5F0E6]/85"
                >
                  Email *
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@brand.com"
                  className={`mt-2 w-full rounded-sm border bg-[#0E0E0D] px-4 py-3 text-[15px] text-[#F5F0E6] placeholder:text-[#A7A29A]/50 transition-colors focus:border-[#D6B46A] focus:outline-none ${
                    errors.email ? 'border-[#E06C65]' : 'border-[#F5F0E6]/14'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#F08C85]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="inquiry-details"
                  className="block text-[12px] tracking-[0.12em] text-[#F5F0E6]/85"
                >
                  Project Details *
                </label>
                <textarea
                  id="inquiry-details"
                  rows={5}
                  value={values.details}
                  onChange={(e) => updateField('details', e.target.value)}
                  placeholder="Tell us about your product, style direction, platform (Instagram Reels, TikTok, YouTube), and target launch window."
                  className={`mt-2 w-full resize-y rounded-sm border bg-[#0E0E0D] px-4 py-3 text-[15px] text-[#F5F0E6] placeholder:text-[#A7A29A]/50 transition-colors focus:border-[#D6B46A] focus:outline-none ${
                    errors.details ? 'border-[#E06C65]' : 'border-[#F5F0E6]/14'
                  }`}
                />
                {errors.details && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#F08C85]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.details}</span>
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-gold-gradient px-7 py-3 text-[13px] font-semibold tracking-[0.08em] text-[#0B0B0B] rounded-sm transition-all duration-200 hover:shadow-[0_0_26px_rgba(214,180,106,0.28)] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitState === 'submitting'
                      ? 'Sending Inquiry...'
                      : hasFormEndpoint
                        ? 'Send Inquiry'
                        : 'Prepare Project Inquiry'}
                  </span>
                </button>

                <span className="text-[12px] text-[#A7A29A]">
                  {hasFormEndpoint
                    ? 'Direct form delivery enabled'
                    : 'No backend email service connected yet'}
                </span>
              </div>

              {/* Honest feedback when form endpoint is not yet connected */}
              {submitState === 'ready-manual' && (
                <div
                  role="status"
                  className="mt-7 rounded-sm border border-[#D6B46A]/40 bg-[#0E0E0D] p-5"
                >
                  <div className="text-[13px] font-medium text-[#E7CE93]">
                    Your inquiry is validated — delivery service not connected yet.
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A7A29A]">
                    No message was sent automatically because no email backend is configured yet.
                    You can copy your brief below{hasEmail ? ' or open it in your email app' : ''}.
                    To enable direct submissions, paste a Formspree or Web3Forms URL into{' '}
                    <code className="text-[#F5F0E6]">STUDIO_CONFIG.formEndpoint</code> inside{' '}
                    <code className="text-[#F5F0E6]">src/data/studioData.ts</code>.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {hasEmail && (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 bg-[#D6B46A] px-4 py-2 text-[12px] font-semibold tracking-[0.06em] text-[#0B0B0B] rounded-sm"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 border border-[#F5F0E6]/25 px-4 py-2 text-[12px] font-medium tracking-[0.06em] text-[#F5F0E6] hover:border-[#D6B46A] hover:text-[#D6B46A] rounded-sm transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#D6B46A]" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Inquiry Brief</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Real delivery success (only shown when endpoint actually returned 2xx) */}
              {submitState === 'delivered' && (
                <div
                  role="status"
                  className="mt-7 rounded-sm border border-[#D6B46A]/50 bg-[#0E0E0D] p-5"
                >
                  <div className="flex items-center gap-2 text-[14px] font-medium text-[#E7CE93]">
                    <Check className="h-4 w-4" />
                    <span>Inquiry received.</span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-[#A7A29A]">
                    Thank you for reaching out to NOOR EDITS. We&apos;ll review your brief and
                    respond soon.
                  </p>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="mt-7 rounded-sm border border-[#E06C65]/50 bg-[#0E0E0D] p-4 text-[13px] text-[#F08C85]"
                >
                  {submitError}
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
