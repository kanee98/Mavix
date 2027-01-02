'use client';

import Image from 'next/image';
import Link from 'next/link';

const footerLinks = [
  { href: '#customers', label: 'Clients' },
  { href: '#purpose', label: 'Vision & Values' },
  { href: '#services', label: 'Services' },
  { href: '#why-us', label: 'Why Mavix' },
  { href: '#work', label: 'Selected Work' },
  { href: '#contact', label: 'Contact' },
];

export function AppFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative mt-auto overflow-hidden bg-gradient-to-b from-[#160B38] via-[#0F0729] to-[#070314] text-[#C4B5FD]/85"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Dual Mavix Cyan + Violet ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-[#9050F0]/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/6 h-80 w-80 rounded-full bg-[#10C0FF]/14 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-12 lg:px-8">
        {/* Top CTA Band (FusionLabz signature footer header) */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[12px] font-semibold tracking-wide text-[#10C0FF]">
              Ready when you are
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-white sm:text-4xl lg:text-[42px]">
              Let&apos;s build your next stage of{' '}
              <span className="gradient-text-footer">measurable growth.</span>
            </h2>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="#contact"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold"
            >
              <span>Book a Consultation</span>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Middle Brand & Navigation Row */}
        <div className="grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.6fr]">
          <div className="flex max-w-md items-start gap-4">
            <Image
              src="/images/logo_no_bg.png"
              alt="Mavix logo"
              width={64}
              height={64}
              className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_14px_30px_rgba(0,184,244,0.22)]"
            />
            <div>
              <p className="font-heading text-2xl font-bold tracking-[-0.03em] text-white">
                MAVIX
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#C4B5FD]/80">
                Marvelous Infinite Experience for brands seeking stronger digital presence,
                smarter campaigns, and measurable marketing performance.
              </p>
            </div>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/80">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-[14px]">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#C4B5FD]/80 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/80">
              Connect
            </p>
            <div className="mt-4 flex flex-wrap gap-3" aria-label="Mavix social links">
              <a
                href="https://wa.me/94714074994"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition hover:border-[#25D366]/60 hover:bg-[#25D366]/15 hover:text-[#25D366]"
                aria-label="Message Mavix on WhatsApp"
                title="WhatsApp"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.95c0 2.1.55 4.15 1.6 5.96L0 24l6.24-1.64a11.94 11.94 0 0 0 5.84 1.49h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.51-8.42ZM12.09 21.83h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.7.97.99-3.61-.23-.37a9.87 9.87 0 0 1-1.52-5.28c0-5.47 4.45-9.93 9.93-9.93a9.86 9.86 0 0 1 7.02 2.91 9.87 9.87 0 0 1 2.91 7.02c-.01 5.48-4.46 9.88-9.98 9.88Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
              </a>
              <a
                href="https://web.facebook.com/MAVIXLk"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition hover:border-[#1877F2]/60 hover:bg-[#1877F2]/15 hover:text-[#60A5FA]"
                aria-label="Visit Mavix on Facebook"
                title="Facebook"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.03 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.88v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.08 24 18.09 24 12.07Z" />
                </svg>
              </a>
            </div>
            <p className="mt-4 text-[13px] text-[#A798D6]">hello@mavix.lk</p>
          </div>
        </div>

        {/* Bottom Copyright & FusionLabz Credits */}
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 pt-8 text-[13px] text-[#A798D6] sm:flex-row">
          <p>
            &copy; <span suppressHydrationWarning>{year}</span> Mavix Digital Marketing, Sri Lanka.
            All rights reserved.
          </p>
          <p>
            Designed and built by{' '}
            <Link
              href="https://fusionlabz.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#10C0FF] transition-colors hover:text-white"
            >
              FusionLabz.lk
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
