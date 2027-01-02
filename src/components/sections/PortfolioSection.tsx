'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap, useGSAP } from '@/lib/gsap';

const projects = [
  {
    index: '01',
    title: 'Retail Growth Sprint',
    category: 'Paid Ads + Landing Page',
    result: '3.4x ROAS',
    desc: 'A full-funnel paid acquisition sprint pairing sharper offers, retargeting sequences, and conversion-engineered landing pages.',
    tone: 'from-[#160B38] via-[#2B1268] to-[#0060C0]',
  },
  {
    index: '02',
    title: 'Premium Brand Relaunch',
    category: 'Branding + Social Systems',
    result: '2x Engagement',
    desc: 'A refreshed visual identity, structured content rhythm, and trust-first narrative tailored for a competitive Sri Lankan market.',
    tone: 'from-[#0E0728] via-[#7020D0] to-[#9050F0]',
  },
  {
    index: '03',
    title: 'Local Search Domination',
    category: 'SEO + Content Architecture',
    result: 'Top 3 Rankings',
    desc: 'Technical cleanup, strategic keyword architecture, and authority content clusters built for sustained inbound discovery.',
    tone: 'from-[#0C1D42] via-[#0060C0] to-[#10C0FF]',
  },
];

export function PortfolioSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const items = ref.current?.querySelectorAll('.work-reveal');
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
      id="work"
      ref={ref}
      className="bg-white py-24 sm:py-28"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="work-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7020D0]">
              Selected Impact
            </p>
            <h2
              id="work-heading"
              className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-[#140A32] sm:text-4xl lg:text-[44px]"
            >
              Proven systems built around business outcomes.
            </h2>
          </div>
          <Link
            href="#contact"
            className="btn-secondary inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold"
          >
            <span>Request a Custom Plan</span>
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="work-reveal elevated-card group flex flex-col overflow-hidden rounded-[26px]"
            >
              {/* Crisp Deep Navy Visual Header */}
              <div
                className={`relative flex h-48 flex-col justify-between overflow-hidden bg-gradient-to-br ${project.tone} p-6 text-white`}
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />
                <div className="relative flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm">
                    {project.category}
                  </span>
                  <span className="font-heading text-xs font-semibold text-white/50">
                    {project.index}
                  </span>
                </div>
                <p className="relative font-heading text-3xl font-semibold tracking-[-0.03em] text-white">
                  {project.result}
                </p>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-heading text-[20px] font-semibold tracking-[-0.025em] text-[#140A32]">
                  {project.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.68] text-[#524A72]">{project.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
