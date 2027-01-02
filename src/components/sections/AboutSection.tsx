'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

const pillars = [
  {
    index: '01',
    label: 'Strategy',
    title: 'Identify the highest-leverage growth paths',
    desc: 'Before producing a single creative asset, we audit your audience, offer, funnel, competitors, and tracking so every decision serves a measurable business goal.',
  },
  {
    index: '02',
    label: 'Creative Direction',
    title: 'Build brand experiences that earn trust fast',
    desc: 'Campaign visuals, landing pages, content systems, and messaging are engineered together to strengthen credibility, clarity, and buyer confidence.',
  },
  {
    index: '03',
    label: 'Performance & Optimization',
    title: 'Turn consistent data into compounding scale',
    desc: 'Paid media, SEO, automation, and clear reporting operate in sync so you always know what moved revenue and where the next opportunity sits.',
  },
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const items = ref.current?.querySelectorAll('.about-reveal');
    if (!items?.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%', toggleActions: 'play none none none' },
      }
    );
  });

  return (
    <section
      id="about"
      ref={ref}
      className="bg-[#FAFAFE] py-24 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="about-reveal grid items-end gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7020D0]">
              Our Approach
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-[#140A32] sm:text-4xl lg:text-[44px]"
            >
              Digital systems designed to build trust and drive action.
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] text-[#524A72]">
            Mavix partners with Sri Lankan businesses to elevate digital credibility, clarify brand
            positioning, and compete with confidence across web, search, social, and paid media.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.index}
              className="about-reveal elevated-card group flex flex-col rounded-[24px] p-7 sm:p-8"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="inline-flex rounded-full border border-[#E4DEF7] bg-[#F3F0FE] px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-[#7020D0]">
                  {pillar.label}
                </span>
                <span className="font-heading text-sm font-semibold text-[#A39BC0]">
                  {pillar.index}
                </span>
              </div>
              <h3 className="font-heading text-xl font-semibold leading-snug tracking-[-0.025em] text-[#140A32]">
                {pillar.title}
              </h3>
              <p className="mt-3.5 text-[14.5px] leading-[1.68] text-[#524A72]">
                {pillar.desc}
              </p>
              <div className="mt-auto pt-8">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4DEF7] bg-[#F6F3FF] text-[#7020D0] transition-transform duration-200 group-hover:translate-x-1 group-hover:border-[#7020D0]/45">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
