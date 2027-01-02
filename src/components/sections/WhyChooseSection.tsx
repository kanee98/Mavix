'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

const stats = [
  { value: 55, suffix: '+', label: 'Projects Completed', note: 'Web, branding, and campaigns' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', note: 'Trusted delivery and support' },
  { value: 5, suffix: 'x', label: 'ROAS Potential', note: 'Performance-focused strategy' },
  { value: 24, suffix: '/7', label: 'Support Access', note: 'Ongoing guidance when needed' },
];

const steps = [
  { num: '01', label: 'Audit' },
  { num: '02', label: 'Position' },
  { num: '03', label: 'Launch' },
  { num: '04', label: 'Measure' },
  { num: '05', label: 'Scale' },
];

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: value,
      duration: 1.5,
      ease: 'power3.out',
      onUpdate: () => setCount(Math.round(obj.val)),
    });
    return () => {
      tween.kill();
    };
  }, [inView, value]);

  return (
    <span className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function WhyChooseSection() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useGSAP(() => {
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 78%',
      onEnter: () => setInView(true),
    });

    const items = ref.current?.querySelectorAll('.why-reveal');
    if (items?.length) {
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
    }

    return () => st.kill();
  });

  return (
    <section
      id="why-us"
      ref={ref}
      className="bg-[#F3F0FE] py-24 sm:py-28"
      aria-labelledby="why-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="why-reveal mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7020D0]">
            Why Mavix
          </p>
          <h2
            id="why-heading"
            className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-[#140A32] sm:text-4xl lg:text-[44px]"
          >
            Built for clarity, credibility, and measurable growth.
          </h2>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article
              key={stat.label}
              className="why-reveal rounded-[24px] border border-[#E4DEF7] bg-white p-7 text-center shadow-[0_1px_2px_rgba(20,10,50,0.04)]"
            >
              <p className="font-heading text-4xl font-semibold tracking-[-0.04em] gradient-text-mavix sm:text-[44px]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
              </p>
              <h3 className="mt-3 font-heading text-[15px] font-semibold text-[#140A32]">
                {stat.label}
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#645C85]">{stat.note}</p>
            </article>
          ))}
        </div>

        {/* Clean 5-Step Process Strip */}
        <div className="why-reveal mt-10 rounded-[24px] border border-[#E4DEF7] bg-white p-6 shadow-[0_1px_2px_rgba(20,10,50,0.04)] sm:p-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {steps.map((step, index) => (
              <div key={step.label} className="relative flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#EAF7FF] to-[#F3F0FE] border border-[#D8CEFA] text-[12px] font-bold text-[#7020D0]">
                  {step.num}
                </span>
                <span className="font-heading text-[14px] font-semibold tracking-[-0.01em] text-[#140A32]">
                  {step.label}
                </span>
                {index < steps.length - 1 ? (
                  <span
                    className="hidden h-px flex-1 bg-gradient-to-r from-[#10C0FF]/60 to-[#9050F0]/30 md:block"
                    aria-hidden="true"
                  />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
