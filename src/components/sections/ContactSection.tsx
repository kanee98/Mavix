'use client';

import { FormEvent, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

const fields = [
  { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name', autoComplete: 'name' },
  { id: 'email', label: 'Work Email', type: 'email', placeholder: 'you@company.com', autoComplete: 'email' },
  { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+94 77 123 4567', autoComplete: 'tel' },
  { id: 'goal', label: 'Primary Growth Goal', type: 'text', placeholder: 'More leads, brand refresh, higher ROAS...', autoComplete: 'off' },
];

export function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  useGSAP(() => {
    const items = ref.current?.querySelectorAll('.contact-reveal');
    if (!items?.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%', toggleActions: 'play none none none' },
      }
    );
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current) return;

    setStatus('sending');
    setStatusMessage('Sending your consultation request...');

    try {
      const formData = new FormData(formRef.current);
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          goal: formData.get('goal'),
          message: formData.get('message'),
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.message || 'Unable to submit request.');
      }

      formRef.current.reset();
      setStatus('success');
      setStatusMessage(
        result?.message || 'Thank you. Your consultation request has been sent to Mavix.'
      );
    } catch (error) {
      setStatus('error');
      setStatusMessage(
        error instanceof Error
          ? error.message
          : 'Sorry, your request could not be sent. Please contact us via WhatsApp or Facebook.'
      );
    }
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="border-t border-[#ECE8FB] bg-white py-24 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="contact-reveal flex flex-col justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7020D0]">
              Start a Conversation
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-[#140A32] sm:text-4xl lg:text-[42px]"
            >
              Ready to elevate your digital presence?
            </h2>
            <p className="mt-5 text-[16px] leading-[1.7] text-[#524A72]">
              Partner with Mavix to strengthen your brand, attract qualified leads, and launch
              performance-focused campaigns across web, search, social, and paid media.
            </p>

            <div className="mt-8 space-y-3 text-[14.5px] text-[#3C345A]">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E4DEF7] bg-[#F3F0FE] text-[#7020D0]">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </span>
                <a href="mailto:hello@mavix.lk" className="font-medium hover:text-[#7020D0] transition-colors">
                  hello@mavix.lk
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E4DEF7] bg-[#F3F0FE] text-[#7020D0]">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </span>
                <span>Colombo, Sri Lanka</span>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#E4DEF7] bg-[#FAFAFE] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#645C85]">
              Direct Channels
            </p>
            <div className="mt-3.5 flex flex-wrap gap-3">
              <a
                href="https://wa.me/94714074994"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-[#140A32] hover:border-[#25D366] hover:text-[#15803D]"
              >
                <svg className="h-4 w-4 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.95c0 2.1.55 4.15 1.6 5.96L0 24l6.24-1.64a11.94 11.94 0 0 0 5.84 1.49h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.51-8.42ZM12.09 21.83h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.7.97.99-3.61-.23-.37a9.87 9.87 0 0 1-1.52-5.28c0-5.47 4.45-9.93 9.93-9.93a9.86 9.86 0 0 1 7.02 2.91 9.87 9.87 0 0 1 2.91 7.02c-.01 5.48-4.46 9.88-9.98 9.88Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>WhatsApp</span>
              </a>
              <a
                href="https://web.facebook.com/MAVIXLk"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-[#140A32] hover:border-[#1877F2] hover:text-[#1877F2]"
              >
                <svg className="h-4 w-4 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.03 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.88v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.08 24 18.09 24 12.07Z" />
                </svg>
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="contact-reveal rounded-[26px] border border-[#E4DEF7] bg-[#FAFAFE] p-7 shadow-[0_12px_36px_-24px_rgba(112,32,208,0.16)] sm:p-9"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.id} className={field.id === 'goal' ? 'sm:col-span-2' : ''}>
                <label
                  htmlFor={field.id}
                  className="mb-1.5 block text-[12px] font-semibold text-[#3C345A]"
                >
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  name={field.id}
                  required
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  className="w-full rounded-xl border border-[#E4DEF7] bg-white px-4 py-3 text-[14px] text-[#140A32] placeholder:text-[#9890B3] transition hover:border-[#C9BEF0] focus:border-[#7020D0]"
                />
              </div>
            ))}

            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="mb-1.5 block text-[12px] font-semibold text-[#3C345A]"
              >
                Project Notes
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell us about your business, goals, and which services you are interested in."
                className="w-full resize-none rounded-xl border border-[#E4DEF7] bg-white px-4 py-3 text-[14px] text-[#140A32] placeholder:text-[#9890B3] transition hover:border-[#C9BEF0] focus:border-[#7020D0]"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full rounded-full px-7 py-3.5 text-[14px] font-semibold disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {status === 'sending' ? 'Submitting Request...' : 'Request Consultation'}
              </button>
            </div>

            {statusMessage ? (
              <p
                className={`sm:col-span-2 rounded-xl border px-4 py-3 text-[13.5px] font-medium ${
                  status === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : status === 'error'
                      ? 'border-rose-200 bg-rose-50 text-rose-800'
                      : 'border-[#D8CEFA] bg-[#F3F0FE] text-[#4C1D95]'
                }`}
                role="status"
                aria-live="polite"
              >
                {statusMessage}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
