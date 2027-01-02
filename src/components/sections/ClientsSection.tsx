'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP } from '@/lib/gsap';

const clients = [
  {
    name: '3DH Building Solutions',
    category: 'Construction & Materials',
    logo: '/images/clients/3dh-building-solutions.png',
    width: 221,
    height: 76,
    imgClass: 'max-h-10 w-auto',
  },
  {
    name: 'Staffored Studies and Travels',
    category: 'Education & Travel',
    logo: '/images/clients/staffored-dark-ink.png',
    width: 640,
    height: 352,
    imgClass: 'max-h-14 w-auto',
  },
  {
    name: '3DH Engineering',
    category: 'Engineering Services',
    logo: '/images/clients/3dh-engineering.png',
    width: 226,
    height: 276,
    imgClass: 'max-h-14 w-auto',
  },
  {
    name: 'Jet7Ads',
    category: 'Advertising & Media',
    logo: '/images/clients/jet7ads.png',
    width: 534,
    height: 271,
    imgClass: 'max-h-12 w-auto',
  },
  {
    name: 'Edusphere',
    category: 'Education Platform',
    logo: '/images/clients/edusphere.png',
    width: 159,
    height: 208,
    imgClass: 'max-h-14 w-auto',
  },
];

export function ClientsSection() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const items = ref.current?.querySelectorAll('.client-reveal');
    if (!items?.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%', toggleActions: 'play none none none' },
      }
    );
  });

  return (
    <section
      id="customers"
      ref={ref}
      className="border-y border-[#ECE8FB] bg-white py-16 sm:py-20"
      aria-labelledby="customers-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="client-reveal mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7020D0]">
            Our Customers
          </p>
          <h2
            id="customers-heading"
            className="mt-2 font-heading text-2xl font-semibold tracking-[-0.03em] text-[#140A32] sm:text-3xl"
          >
            Trusted by growing brands and ambitious teams
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {clients.map((client) => (
            <div
              key={client.name}
              className="client-reveal elevated-card group flex min-h-[124px] flex-col items-center justify-center rounded-2xl px-5 py-6 text-center"
              title={client.name}
            >
              <div className="flex h-16 w-full items-center justify-center">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  className={`${client.imgClass} object-contain transition-transform duration-300 group-hover:scale-105`}
                />
              </div>
              <span className="mt-3 text-[11px] font-medium text-[#645C85] opacity-85 transition-opacity group-hover:opacity-100">
                {client.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
