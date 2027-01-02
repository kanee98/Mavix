'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

const testimonials = [
  {
    quote:
      'Mavix made our brand look like it belonged in the next league. The campaigns became clearer, faster, and much easier to measure.',
    author: 'Nadeesha Perera',
    role: 'Marketing Head, Colombo Retail',
    metricValue: '3.1x',
    metricLabel: 'Return on Ad Spend',
  },
  {
    quote:
      'The difference was not just design. They connected creative, ads, and automation into one system that our team could actually use.',
    author: 'Ruvin Fernando',
    role: 'Founder, ScaleUp Lanka',
    metricValue: '+42%',
    metricLabel: 'Qualified Lead Volume',
  },
  {
    quote:
      'Our website now reflects the quality of our business. It feels premium, direct, and much easier for customers to understand.',
    author: 'Chamari Silva',
    role: 'Head of Growth, Ape Gewaththa',
    metricValue: '2x',
    metricLabel: 'Customer Engagement',
  },
];

export function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    const items = ref.current?.querySelectorAll('.testimonial-reveal');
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

  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((prev) => (prev + 1) % testimonials.length),
      5600
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!quoteRef.current) return;
    gsap.fromTo(
      quoteRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
    );
  }, [active]);

  const current = testimonials[active];

  return (
    <section
      id="testimonials"
      ref={ref}
      className="border-t border-[#ECE8FB] bg-[#FAFAFE] py-24 sm:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="testimonial-reveal mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7020D0]">
            Client Results
          </p>
          <h2
            id="testimonials-heading"
            className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-[#140A32] sm:text-4xl lg:text-[44px]"
          >
            Feedback grounded in measurable progress.
          </h2>
        </div>

        <div className="testimonial-reveal mt-14 grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          {/* Left Midnight Plum-Indigo KPI Spotlight */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-[#160B38] via-[#12082E] to-[#080416] p-8 text-white">
            <div
              className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full bg-[#9050F0]/30 blur-[60px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full bg-[#10C0FF]/20 blur-[55px]"
              aria-hidden="true"
            />
            <p className="relative text-[11px] font-semibold uppercase tracking-[0.16em] text-[#10C0FF]">
              Impact Snapshot
            </p>
            <div className="relative my-8">
              <p className="font-heading text-5xl font-semibold tracking-[-0.045em] gradient-text-footer sm:text-6xl">
                {current.metricValue}
              </p>
              <p className="mt-2 font-heading text-lg font-medium text-white">
                {current.metricLabel}
              </p>
            </div>
            <p className="relative text-[13.5px] leading-relaxed text-[#C4B5FD]/85">
              Sustainable growth comes from crisp positioning, high-trust digital experiences, and
              campaigns that continuously improve.
            </p>
          </div>

          {/* Right Crisp Editorial Quote Card */}
          <div className="flex flex-col justify-between rounded-[26px] border border-[#E4DEF7] bg-white p-8 shadow-[0_12px_36px_-22px_rgba(112,32,208,0.16)] sm:p-10">
            <div ref={quoteRef} key={active}>
              <svg
                className="h-8 w-8 text-[#E4DEF7]"
                fill="currentColor"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
              <blockquote className="mt-5 font-heading text-xl font-medium leading-[1.45] tracking-[-0.02em] text-[#140A32] sm:text-2xl">
                &ldquo;{current.quote}&rdquo;
              </blockquote>
            </div>

            <footer className="mt-8 flex flex-col gap-4 border-t border-[#ECE8FB] pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <cite className="not-italic font-heading text-[16px] font-semibold text-[#140A32]">
                  {current.author}
                </cite>
                <p className="text-[13.5px] text-[#645C85]">{current.role}</p>
              </div>
              <div className="flex gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.author}
                    type="button"
                    onClick={() => setActive(index)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      active === index
                        ? 'w-8 bg-gradient-to-r from-[#10C0FF] to-[#7020D0]'
                        : 'w-2 bg-[#D6CEEE] hover:bg-[#B4A6DE]'
                    }`}
                    aria-label={`Show testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}
