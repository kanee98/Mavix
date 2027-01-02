'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

const coreValues = [
  {
    name: 'Innovation',
    desc: 'Forward-thinking strategies powered by modern technology and smart automation.',
    accent: 'from-[#10C0FF] to-[#1090FF]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    ),
  },
  {
    name: 'Creativity',
    desc: 'Distinctive brand storytelling and visuals crafted to earn attention and recall.',
    accent: 'from-[#7020D0] to-[#9050F0]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    ),
  },
  {
    name: 'Integrity',
    desc: 'Transparent reporting, honest counsel, and partnerships built on lasting trust.',
    accent: 'from-[#0060C0] to-[#1090FF]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    ),
  },
  {
    name: 'Customer Success',
    desc: 'Your business objectives lead every decision, campaign, and optimization cycle.',
    accent: 'from-[#1090FF] to-[#7020D0]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
    ),
  },
  {
    name: 'Results',
    desc: 'Accountable performance focused on leads, brand equity, and sustainable growth.',
    accent: 'from-[#10C0FF] to-[#7020D0]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    ),
  },
  {
    name: 'Excellence',
    desc: 'High craft standards in strategy, design, execution, and client support.',
    accent: 'from-[#9050F0] to-[#10C0FF]',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    ),
  },
];

export function PurposeSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const items = ref.current?.querySelectorAll('.purpose-reveal');
    if (!items?.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.68,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%', toggleActions: 'play none none none' },
      }
    );
  });

  return (
    <section
      id="purpose"
      ref={ref}
      className="relative overflow-hidden bg-[#F3F0FE] py-24 sm:py-28"
      aria-labelledby="purpose-heading"
    >
      {/* Subtle dual Mavix logo brand glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#10C0FF]/12 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#7020D0]/12 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Heading */}
        <div className="purpose-reveal mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7020D0]">
            Who We Are
          </p>
          <h2
            id="purpose-heading"
            className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-[#140A32] sm:text-4xl lg:text-[44px]"
          >
            Guided by <span className="gradient-text-mavix">vision, purpose, and values.</span>
          </h2>
        </div>

        {/* Vision & Mission Pair */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Our Vision */}
          <article className="purpose-reveal relative overflow-hidden rounded-[26px] border border-[#E4DEF7] bg-white p-8 shadow-[0_14px_40px_-24px_rgba(112,32,208,0.18)] sm:p-10">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#10C0FF] via-[#1090FF] to-[#0060C0]" />
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF7FF] text-[#0060C0]">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </span>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#0060C0]">
                Our Vision
              </p>
            </div>
            <blockquote className="mt-6 font-heading text-[20px] font-medium leading-[1.45] tracking-[-0.02em] text-[#140A32] sm:text-[22px]">
              &ldquo;To become a leading and trusted digital marketing agency that transforms
              businesses into powerful brands through innovation, creativity, and technology.&rdquo;
            </blockquote>
          </article>

          {/* Our Mission */}
          <article className="purpose-reveal relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#160B38] via-[#12082E] to-[#0B051F] p-8 text-white shadow-[0_24px_60px_-28px_rgba(20,10,50,0.55)] sm:p-10">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7020D0] via-[#9050F0] to-[#10C0FF]" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -bottom-14 h-52 w-52 rounded-full bg-[#9050F0]/25 blur-[70px]"
            />
            <div className="relative flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#10C0FF]">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                </svg>
              </span>
              <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#10C0FF]">
                Our Mission
              </p>
            </div>
            <blockquote className="relative mt-6 font-heading text-[18px] font-medium leading-[1.52] tracking-[-0.015em] text-white/95 sm:text-[19.5px]">
              &ldquo;To empower businesses of all sizes with innovative, affordable, and
              result-driven digital marketing solutions that build strong brands, connect with the
              right audiences, generate valuable opportunities, and achieve sustainable business
              growth.&rdquo;
            </blockquote>
          </article>
        </div>

        {/* Core Values */}
        <div className="purpose-reveal mt-16">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#9050F0]" aria-hidden="true" />
            <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#140A32]">
              Core Values
            </p>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#10C0FF]" aria-hidden="true" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((val) => (
              <article
                key={val.name}
                className="elevated-card group flex items-start gap-4 rounded-2xl p-6"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${val.accent} text-white shadow-[0_8px_20px_-8px_rgba(112,32,208,0.45)] transition-transform duration-300 group-hover:scale-105`}
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" aria-hidden="true">
                    {val.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading text-[17px] font-semibold tracking-[-0.02em] text-[#140A32]">
                    {val.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#524A72]">{val.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
