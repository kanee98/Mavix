'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

const heroChannels = [
  { name: 'Paid Performance', share: '94%', metric: 'Lead Quality', bar: 'w-[94%]' },
  { name: 'SEO Architecture', share: 'Top 3', metric: 'Search Rank', bar: 'w-[82%]' },
  { name: 'Brand & Creative', share: '8.7/10', metric: 'Creative Velocity', bar: 'w-[87%]' },
  { name: 'Conversion Funnels', share: '3.2x', metric: 'Conversion Lift', bar: 'w-[78%]' },
];

const stageStats = [
  { value: '5x', label: 'ROAS Potential' },
  { value: '55+', label: 'Campaigns Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '48h', label: 'Launch Planning' },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const lines = section.querySelectorAll('.hero-line');
    const fades = section.querySelectorAll('.hero-fade');

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(lines, { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, stagger: 0.08 })
      .fromTo(fades, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07 }, '-=0.4')
      .fromTo(
        stageRef.current,
        { y: 36, opacity: 0, scale: 0.985 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8 },
        '-=0.35'
      );

    if (stageRef.current) {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          gsap.set(stageRef.current, { y: self.progress * -28 });
        },
      });
    }
  });

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FAFAFE] pt-36 pb-20 sm:pt-44 sm:pb-24"
      aria-labelledby="hero-heading"
    >
      {/* Dual Mavix Cyan + Violet ambient glows */}
      <div className="pointer-events-none absolute inset-0 subtle-grid" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-[18%] -top-20 h-[440px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,192,255,0.16)_0%,rgba(16,144,255,0.06)_50%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[14%] -top-12 h-[440px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(144,80,240,0.15)_0%,rgba(112,32,208,0.06)_50%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered Editorial Copy */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-[#E4DEF7] bg-white px-3.5 py-1.5 shadow-[0_1px_2px_rgba(20,10,50,0.04)]">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#10C0FF] to-[#7020D0]" />
            <span className="text-[12px] font-semibold tracking-[0.02em] text-[#4C1D95]">
              Digital Marketing Agency &middot; Sri Lanka
            </span>
          </div>

          <h1
            id="hero-heading"
            className="font-heading text-[clamp(2.6rem,6.6vw,5.15rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-[#140A32]"
          >
            <span className="line-mask">
              <span className="hero-line block">Growth engineered</span>
            </span>
            <span className="line-mask">
              <span className="hero-line block gradient-text-mavix">
                for ambitious brands.
              </span>
            </span>
          </h1>

          <p className="hero-fade mx-auto mt-6 max-w-2xl text-[16px] leading-[1.7] text-[#524A72] sm:text-[18px]">
            Mavix unifies paid performance, SEO, brand identity, high-converting web experiences,
            and AI automation into one measurable growth system &mdash; built for a marvelous
            infinite experience.
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="#contact"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold"
            >
              <span>Book a Strategy Call</span>
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="#work"
              className="btn-secondary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[14px] font-semibold"
            >
              <span>Explore Our Work</span>
            </Link>
          </div>
        </div>

        {/* Elevated Showcase Stage (FusionLabz flagship-stage inspired) */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-16 max-w-5xl rounded-[28px] border border-[#E4DEF7] bg-white p-2 shadow-[0_32px_80px_-34px_rgba(112,32,208,0.22),0_2px_6px_rgba(20,10,50,0.04)] sm:mt-20 sm:p-3"
        >
          <div className="overflow-hidden rounded-[22px] border border-[#ECE8FB] bg-gradient-to-b from-[#FAFAFE] to-[#FFFFFF]">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between border-b border-[#ECE8FB] bg-white px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#10C0FF]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#1090FF]/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#7020D0]/70" />
                <span className="ml-3 text-[12px] font-medium text-[#645C85]">
                  Mavix Growth Intelligence Suite
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4DEF7] bg-[#F3F0FE] px-2.5 py-1 text-[11px] font-semibold text-[#7020D0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7020D0]" />
                Integrated System
              </span>
            </div>

            {/* Stage Content Grid */}
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              {/* Left: Channel Performance Breakdown */}
              <div className="space-y-4">
                <div className="mb-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7020D0]">
                    Performance Architecture
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-semibold tracking-[-0.025em] text-[#140A32] sm:text-2xl">
                    Every channel moving in one direction
                  </h2>
                </div>

                <div className="grid gap-3">
                  {heroChannels.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-2xl border border-[#ECE8FB] bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(20,10,50,0.02)]"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5">
                          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#10C0FF] to-[#7020D0]" />
                          <span className="text-[13px] font-semibold text-[#140A32]">
                            {item.name}
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-[11px] text-[#645C85]">{item.metric}</span>
                          <span className="font-heading text-[14px] font-bold text-[#7020D0]">
                            {item.share}
                          </span>
                        </div>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F3F0FE]">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r from-[#10C0FF] via-[#1090FF] to-[#7020D0] ${item.bar}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Deep Midnight Plum-Indigo KPI Module */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#160B38] via-[#12082E] to-[#080416] p-6 text-white sm:p-7">
                <div
                  className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#9050F0]/30 blur-[55px]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-[#10C0FF]/20 blur-[55px]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10C0FF]">
                    Agency Benchmark
                  </p>
                  <p className="mt-2 font-heading text-[40px] font-semibold leading-none tracking-[-0.04em] gradient-text-footer sm:text-[46px]">
                    360&deg;
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#C4B5FD]/85">
                    Unified brand strategy, creative production, paid acquisition, SEO, and lead
                    automation built under one roof.
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                    {stageStats.map((stat) => (
                      <div key={stat.label} className="rounded-xl bg-white/[0.06] px-3.5 py-3">
                        <p className="font-heading text-lg font-semibold text-white">
                          {stat.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#C4B5FD]/75">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
