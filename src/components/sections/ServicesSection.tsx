'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

const services = [
  {
    title: 'Performance Ads',
    metric: 'ROAS Focused',
    desc: 'Meta, Google, TikTok, and retargeting campaigns engineered around conversion data, creative testing, and predictable customer acquisition.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    ),
  },
  {
    title: 'SEO Growth',
    metric: 'Compounding Rank',
    desc: 'Technical audits, keyword architecture, local Sri Lankan search optimization, and content clusters that generate consistent organic demand.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    ),
  },
  {
    title: 'Brand Identity',
    metric: 'Market Authority',
    desc: 'Visual systems, typography, guidelines, and campaign creative direction crafted to make your brand feel unmistakable and premium.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
    ),
  },
  {
    title: 'Social Content',
    metric: 'Sustained Reach',
    desc: 'Content calendars, scroll-stopping hooks, short-form concepts, and cohesive visual production that keep your audience engaged.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    ),
  },
  {
    title: 'Web & Funnels',
    metric: 'Conversion Ready',
    desc: 'High-speed, mobile-first websites and focused landing pages engineered to convert visitors into qualified inquiries and sales.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    ),
  },
  {
    title: 'AI Automation',
    metric: 'Operational Speed',
    desc: 'Automated lead routing, CRM pipelines, reporting dashboards, and smart workflows that eliminate manual bottlenecks every week.',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    ),
  },
];

export function ServicesSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const items = ref.current?.querySelectorAll('.service-reveal');
    if (!items?.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.68,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 78%', toggleActions: 'play none none none' },
      }
    );
  });

  return (
    <section
      id="services"
      ref={ref}
      className="border-y border-[#ECE8FB] bg-white py-24 sm:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="service-reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7020D0]">
              Capabilities
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-[#140A32] sm:text-4xl lg:text-[44px]"
            >
              One connected engine.{' '}
              <span className="gradient-text-mavix">Six core capabilities.</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-[1.68] text-[#645C85]">
            Every discipline supports the next, so your brand communicates with consistency across
            every customer touchpoint.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="service-reveal elevated-card group flex flex-col rounded-[24px] p-7"
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E4DEF7] bg-[#F3F0FE] text-[#7020D0] transition-colors group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#1090FF] group-hover:to-[#7020D0] group-hover:text-white">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    {service.icon}
                  </svg>
                </div>
                <span className="rounded-full bg-[#F6F3FF] px-3 py-1 text-[11px] font-semibold text-[#645C85]">
                  {service.metric}
                </span>
              </div>

              <h3 className="font-heading text-[20px] font-semibold tracking-[-0.025em] text-[#140A32]">
                {service.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.68] text-[#524A72]">{service.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
