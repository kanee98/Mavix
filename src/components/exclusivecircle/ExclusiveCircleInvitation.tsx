'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  buildGoogleCalendarUrl,
  buildIcsContent,
  buildWhatsAppRsvpUrl,
  ComputedEventDetails,
} from '@/lib/exclusiveCircle';
import { MavixLogoMark } from './MavixLogoMark';

interface ExclusiveCircleInvitationProps {
  recipientName: string;
  isCustomized: boolean;
  recipientSlug: string;
  event: ComputedEventDetails;
}

type Stage = 1 | 2 | 3;
type BeatState = 'idle' | 'in' | 'out';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rot: number;
  vRot: number;
  color: string;
  alpha: number;
}

function getCountdownLabel(nowMs: number, event: ComputedEventDetails): string | null {
  const startMs = new Date(event.startIso).getTime();
  const endMs = new Date(event.endIso).getTime();
  if (Number.isNaN(startMs) || Number.isNaN(endMs)) return null;

  const diffMs = startMs - nowMs;

  if (nowMs >= startMs && nowMs <= endMs) {
    return `Session in progress · ${event.venueName}`;
  }

  if (nowMs > endMs) {
    return null;
  }

  const totalMinutes = Math.ceil(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days >= 2) {
    return `Starts in ${days} days, ${hours}h`;
  }
  if (days === 1) {
    return hours > 0 ? `Starts in 1 day, ${hours}h` : `Starts tomorrow at ${event.timeDisplay}`;
  }
  if (hours >= 1) {
    return `Starts in ${hours}h ${minutes}m`;
  }
  return `Starts in ${Math.max(1, minutes)} min`;
}

export function ExclusiveCircleInvitation({
  recipientName,
  isCustomized,
  recipientSlug,
  event,
}: ExclusiveCircleInvitationProps) {
  const gradUid = useId().replace(/:/g, '');

  // Stage & cinematic intro choreography
  const [stage, setStage] = useState<Stage>(1);
  const [isOpening, setIsOpening] = useState(false);
  const [introRunKey, setIntroRunKey] = useState(0);
  const [beatStates, setBeatStates] = useState<BeatState[]>(['idle', 'idle', 'idle', 'idle']);

  // RSVP & Calendar state
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);
  const [countdownText, setCountdownText] = useState<string | null>(null);

  // Toast
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  // Stage 1 interactive tilt & pointer sheen
  const [tiltTransform, setTiltTransform] = useState('rotateX(0deg) rotateY(0deg)');
  const [sheenStyle, setSheenStyle] = useState<string>(
    'radial-gradient(circle at 50% 50%, rgba(0, 212, 255, 0.14), transparent 60%)'
  );

  // Refs
  const sealedCardRef = useRef<HTMLDivElement | null>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const calendarMenuRef = useRef<HTMLDivElement | null>(null);

  const introTimersRef = useRef<number[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const confettiPiecesRef = useRef<ConfettiPiece[]>([]);
  const confettiRafRef = useRef<number | null>(null);

  const storageKey = useMemo(
    () => `mavix-rsvp:${event.id}:${(recipientSlug || 'guest').toLowerCase()}`,
    [event.id, recipientSlug]
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 3000);
  }, []);

  // Hydrate confirmation status from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      setIsConfirmed(saved === 'confirmed');
    } catch {
      setIsConfirmed(false);
    }
  }, [storageKey]);

  // Compute live countdown on client only (prevents SSR hydration mismatch)
  useEffect(() => {
    const updateCountdown = () => setCountdownText(getCountdownLabel(Date.now(), event));
    updateCountdown();
    const id = window.setInterval(updateCountdown, 60000);
    return () => window.clearInterval(id);
  }, [event]);

  // Close calendar popover on outside click
  useEffect(() => {
    if (!calendarMenuOpen) return;
    const onPointerDown = (ev: MouseEvent) => {
      if (calendarMenuRef.current && !calendarMenuRef.current.contains(ev.target as Node)) {
        setCalendarMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [calendarMenuOpen]);

  // Ambient Particle Canvas with HiDPI scaling
  useEffect(() => {
    const canvas = ambientCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      color: string;
    }

    let particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(50, Math.floor((width * height) / 25000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.6,
        color: Math.random() > 0.5 ? 'rgba(0, 212, 255,' : 'rgba(123, 47, 247,',
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} 0.45)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 180, 255, ${(1 - dist / 120) * 0.08})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Confetti Canvas Setup & Launcher
  useEffect(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (confettiRafRef.current) window.cancelAnimationFrame(confettiRafRef.current);
    };
  }, []);

  const launchConfetti = useCallback(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = ['#00d4ff', '#0088ff', '#7b2ff7', '#a855f7', '#e0f2fe'];
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.65;

    for (let i = 0; i < 85; i++) {
      const angle = Math.random() * Math.PI * 1.4 - Math.PI * 1.2;
      const speed = Math.random() * 9 + 4;
      confettiPiecesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 3,
        vy: Math.sin(angle) * speed - Math.random() * 4,
        w: Math.random() * 7 + 4,
        h: Math.random() * 4 + 2.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
      });
    }

    if (confettiRafRef.current !== null) return;

    const animate = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      const pieces = confettiPiecesRef.current;
      for (let i = pieces.length - 1; i >= 0; i--) {
        const p = pieces[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.alpha -= 0.011;

        if (p.alpha <= 0 || p.y > height + 20) {
          pieces.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (pieces.length > 0) {
        confettiRafRef.current = window.requestAnimationFrame(animate);
      } else {
        confettiRafRef.current = null;
        ctx.clearRect(0, 0, width, height);
      }
    };

    confettiRafRef.current = window.requestAnimationFrame(animate);
  }, []);

  // Intro Timers Management
  const clearIntroTimers = useCallback(() => {
    introTimersRef.current.forEach((id) => window.clearTimeout(id));
    introTimersRef.current = [];
  }, []);

  const showOfficialInvitation = useCallback(() => {
    clearIntroTimers();
    setStage(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [clearIntroTimers]);

  const startBrandIntro = useCallback(() => {
    clearIntroTimers();
    setBeatStates(['idle', 'idle', 'idle', 'idle']);
    setIntroRunKey((k) => k + 1);
    setStage(2);

    const setBeat = (index: number, state: BeatState) => {
      setBeatStates((prev) => {
        const next = [...prev];
        next[index] = state;
        return next;
      });
    };

    // Beat 0: Logo Reveal (0.15s - 2.1s)
    introTimersRef.current.push(window.setTimeout(() => setBeat(0, 'in'), 150));
    introTimersRef.current.push(window.setTimeout(() => setBeat(0, 'out'), 2100));

    // Beat 1: DIGITAL EXCELLENCE. CREATIVE IMPACT. (2.3s - 4.0s)
    introTimersRef.current.push(window.setTimeout(() => setBeat(1, 'in'), 2300));
    introTimersRef.current.push(window.setTimeout(() => setBeat(1, 'out'), 4000));

    // Beat 2: GREAT WORK STARTS WITH GREAT PEOPLE. (4.2s - 5.7s)
    introTimersRef.current.push(window.setTimeout(() => setBeat(2, 'in'), 4200));
    introTimersRef.current.push(window.setTimeout(() => setBeat(2, 'out'), 5700));

    // Beat 3: WELCOME TO THE NEXT CHAPTER. (5.85s - 7.05s)
    introTimersRef.current.push(window.setTimeout(() => setBeat(3, 'in'), 5850));
    introTimersRef.current.push(window.setTimeout(() => setBeat(3, 'out'), 7050));

    // Auto-transition to Stage 3
    introTimersRef.current.push(window.setTimeout(() => showOfficialInvitation(), 7350));
  }, [clearIntroTimers, showOfficialInvitation]);

  const openSealedInvitation = useCallback(() => {
    if (isOpening) return;
    setTiltTransform('rotateX(0deg) rotateY(0deg)');
    setIsOpening(true);

    const id = window.setTimeout(() => {
      startBrandIntro();
      setIsOpening(false);
    }, 680);
    introTimersRef.current.push(id);
  }, [isOpening, startBrandIntro]);

  // Escape closes calendar menu or skips Stage 2 brand intro
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        if (calendarMenuOpen) {
          setCalendarMenuOpen(false);
          return;
        }
        if (stage === 2) {
          showOfficialInvitation();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [calendarMenuOpen, showOfficialInvitation, stage]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      clearIntroTimers();
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, [clearIntroTimers]);

  // Stage 1 pointer tilt handlers
  const handleTilt = (clientX: number, clientY: number) => {
    if (isOpening || !sealedCardRef.current) return;
    const rect = sealedCardRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;
    const pctX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const pctY = Math.max(0, Math.min(100, (y / rect.height) * 100));

    setTiltTransform(`rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`);
    setSheenStyle(
      `radial-gradient(circle at ${pctX.toFixed(1)}% ${pctY.toFixed(1)}%, rgba(0, 212, 255, 0.16), rgba(123, 47, 247, 0.06) 35%, transparent 65%)`
    );
  };

  const resetTilt = () => {
    setTiltTransform('rotateX(0deg) rotateY(0deg)');
  };

  // Confirm attendance handler (persists locally, notifies Mavix server, and opens WhatsApp automatically)
  const handleConfirmAttendance = () => {
    const nextConfirmed = !isConfirmed;
    setIsConfirmed(nextConfirmed);

    try {
      if (nextConfirmed) {
        window.localStorage.setItem(storageKey, 'confirmed');
      } else {
        window.localStorage.removeItem(storageKey);
      }
    } catch {
      // Ignore storage failures in private browsing
    }

    // Dispatch background RSVP record (email + optional WhatsApp Cloud API) with keepalive
    fetch('/api/exclusivecircle/rsvp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        name: recipientName,
        slug: recipientSlug,
        attending: nextConfirmed,
      }),
    }).catch(() => {
      // Never disrupt celebratory UX if network is offline
    });

    if (nextConfirmed) {
      launchConfetti();
      showToast(
        isCustomized
          ? `Confirmed! Opening WhatsApp for ${recipientName}...`
          : 'Confirmed! Opening WhatsApp to send your RSVP...'
      );

      // Launch WhatsApp synchronously inside the user click gesture so mobile/desktop browsers allow it
      const popup = window.open(whatsappRsvpUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        // Fallback for strict in-app webviews that block new tabs
        window.setTimeout(() => {
          window.location.href = whatsappRsvpUrl;
        }, 650);
      }
    } else {
      showToast('Attendance status updated.');
    }
  };

  // Calendar download (.ics)
  const handleDownloadIcs = () => {
    setCalendarMenuOpen(false);
    try {
      const ics = buildIcsContent(recipientName, event);
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Mavix_Onboarding_Invitation.ics');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('Calendar invite (.ics) downloaded!');
    } catch {
      showToast('Could not generate calendar file.');
    }
  };

  const handleReplay = () => {
    clearIntroTimers();
    setCalendarMenuOpen(false);
    setStage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const googleCalendarUrl = useMemo(
    () => buildGoogleCalendarUrl(recipientName, event),
    [event, recipientName]
  );

  const whatsappRsvpUrl = useMemo(
    () => buildWhatsAppRsvpUrl(recipientName, event),
    [event, recipientName]
  );

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
      {/* Ambient Background Layers */}
      <div className="ambient-bg" />
      <div className="diagonal-pattern" />
      <canvas ref={ambientCanvasRef} className="ambient-canvas" aria-hidden="true" />
      <canvas ref={confettiCanvasRef} className="confetti-canvas" aria-hidden="true" />

      {/* =========================================================
           STAGE 1: ANIMATED SEALED INVITATION CARD
           ========================================================= */}
      <main
        className={`stage min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-10 ${
          stage === 1 ? 'stage-active' : 'stage-hidden'
        }`}
        aria-hidden={stage !== 1}
      >
        <div className="tilt-wrapper w-full max-w-md">
          <div
            ref={sealedCardRef}
            onClick={openSealedInvitation}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openSealedInvitation();
              }
            }}
            onMouseMove={(e) => handleTilt(e.clientX, e.clientY)}
            onMouseLeave={resetTilt}
            onTouchMove={(e) => {
              if (e.touches.length > 0) {
                handleTilt(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            onTouchEnd={resetTilt}
            style={isOpening ? undefined : { transform: tiltTransform }}
            className={`sealed-card rounded-3xl p-8 sm:p-10 text-center cursor-pointer select-none overflow-hidden ${
              isOpening ? 'opening' : ''
            }`}
            role="button"
            tabIndex={stage === 1 ? 0 : -1}
            aria-label={`Open Mavix Exclusive Circle Invitation${
              isCustomized ? ` for ${recipientName}` : ''
            }`}
          >
            {/* Interactive Pointer Sheen & Open Sweep */}
            <div className="pointer-sheen" style={{ background: sheenStyle }} />
            <div className="light-sweep" />

            {/* Top Geometric Accent */}
            <div className="w-full mb-6 opacity-90">
              <svg
                viewBox="0 0 400 28"
                className="w-full h-5"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M0 4 H115 L135 20 H265 L285 4 H400"
                  stroke={`url(#gradTop1-${gradUid})`}
                  strokeWidth="1.6"
                />
                <path
                  d="M35 12 H105 L122 25 H278 L295 12 H365"
                  stroke={`url(#gradTop2-${gradUid})`}
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
                <defs>
                  <linearGradient
                    id={`gradTop1-${gradUid}`}
                    x1="0"
                    y1="0"
                    x2="400"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#00d4ff" stopOpacity="0.2" />
                    <stop offset="0.35" stopColor="#00d4ff" />
                    <stop offset="0.65" stopColor="#7b2ff7" />
                    <stop offset="1" stopColor="#7b2ff7" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient
                    id={`gradTop2-${gradUid}`}
                    x1="35"
                    y1="0"
                    x2="365"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#0088ff" stopOpacity="0.1" />
                    <stop offset="0.5" stopColor="#00d4ff" />
                    <stop offset="1" stopColor="#7b2ff7" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Eyebrow */}
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-cyan-300/90 mb-7">
              Exclusive Circle &middot; Official Invitation
            </p>

            {/* Pulsing Circular Mavix Seal */}
            <div className="flex justify-center mb-8">
              <div className="seal-ring w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
                <MavixLogoMark className="w-16 h-16 sm:w-[72px] sm:h-[72px] drop-shadow-[0_0_16px_rgba(0,212,255,0.45)]" />
              </div>
            </div>

            {/* Brand Wordmark */}
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-[0.28em] text-white mb-3 pl-[0.28em]">
              MAVIX
            </h1>

            {/* Personalized Recipient Line */}
            <p className="text-sm sm:text-base text-slate-300/90 font-light mb-8">
              Prepared exclusively for{' '}
              <span className="font-medium text-white">{recipientName}</span>
            </p>

            {/* Open Invitation Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openSealedInvitation();
              }}
              tabIndex={stage === 1 ? 0 : -1}
              className="btn-glow w-full sm:w-auto px-9 py-3.5 rounded-full text-sm sm:text-base font-semibold tracking-wide text-white inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>Open Invitation</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </button>

            <p className="mt-5 text-[11px] text-slate-400/75 tracking-wider uppercase">
              Tap card to reveal
            </p>

            {/* Bottom Geometric Accent */}
            <div className="w-full mt-6 opacity-90">
              <svg
                viewBox="0 0 400 28"
                className="w-full h-5"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M0 24 H115 L135 8 H265 L285 24 H400"
                  stroke={`url(#gradBot1-${gradUid})`}
                  strokeWidth="1.6"
                />
                <defs>
                  <linearGradient
                    id={`gradBot1-${gradUid}`}
                    x1="0"
                    y1="0"
                    x2="400"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#7b2ff7" stopOpacity="0.2" />
                    <stop offset="0.35" stopColor="#7b2ff7" />
                    <stop offset="0.65" stopColor="#00d4ff" />
                    <stop offset="1" stopColor="#00d4ff" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </main>

      {/* =========================================================
           STAGE 2: CINEMATIC MAVIX BRAND INTRO (~7 SECONDS)
           ========================================================= */}
      <section
        className={`stage-intro flex items-center justify-center bg-[#060912]/95 backdrop-blur-md overflow-hidden ${
          stage === 2 ? 'stage-active' : 'stage-hidden'
        }`}
        aria-label="Mavix Brand Intro"
        aria-hidden={stage !== 2}
      >
        {/* Animated Geometric Light Trails */}
        <div className="light-trail" style={{ top: '22%', animationDelay: '0s' }} />
        <div
          className="light-trail"
          style={{ top: '50%', animationDelay: '1.1s', height: '1px', opacity: 0.35 }}
        />
        <div className="light-trail" style={{ top: '78%', animationDelay: '0.6s' }} />

        {/* Skip Intro Button */}
        <button
          type="button"
          onClick={showOfficialInvitation}
          tabIndex={stage === 2 ? 0 : -1}
          className="fixed top-5 right-5 sm:top-7 sm:right-7 z-40 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-slate-300 hover:text-white bg-slate-900/60 hover:bg-slate-800/80 border border-slate-700/60 backdrop-blur-md transition-all cursor-pointer"
        >
          Skip Intro &rarr;
        </button>

        {/* Beat 0: Logo Assembly Reveal */}
        <div
          className={`intro-beat ${
            beatStates[0] === 'in' ? 'beat-in' : beatStates[0] === 'out' ? 'beat-out' : ''
          }`}
        >
          <div className="relative mb-6">
            <div className="absolute inset-0 blur-3xl bg-gradient-to-tr from-cyan-400/35 via-blue-500/25 to-purple-600/35 rounded-full scale-125" />
            <MavixLogoMark className="relative w-24 h-24 sm:w-32 sm:h-32 drop-shadow-[0_0_28px_rgba(0,212,255,0.5)]" />
          </div>
          <div className="intro-wordmark text-3xl sm:text-5xl font-extrabold text-white pl-[0.42em]">
            MAVIX
          </div>
        </div>

        {/* Beat 1: Kinetic Typography */}
        <div
          className={`intro-beat ${
            beatStates[1] === 'in' ? 'beat-in' : beatStates[1] === 'out' ? 'beat-out' : ''
          }`}
        >
          <p className="text-xs sm:text-sm tracking-[0.35em] uppercase text-cyan-400 mb-4 font-semibold">
            Our Standard
          </p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
            DIGITAL EXCELLENCE.
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              CREATIVE IMPACT.
            </span>
          </h2>
        </div>

        {/* Beat 2: Kinetic Typography */}
        <div
          className={`intro-beat ${
            beatStates[2] === 'in' ? 'beat-in' : beatStates[2] === 'out' ? 'beat-out' : ''
          }`}
        >
          <p className="text-xs sm:text-sm tracking-[0.35em] uppercase text-purple-400 mb-4 font-semibold">
            Our Culture
          </p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
            GREAT WORK STARTS WITH
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-400 bg-clip-text text-transparent">
              GREAT PEOPLE.
            </span>
          </h2>
        </div>

        {/* Beat 3: Transition Beat */}
        <div
          className={`intro-beat ${
            beatStates[3] === 'in' ? 'beat-in' : beatStates[3] === 'out' ? 'beat-out' : ''
          }`}
        >
          <h2 className="text-xl sm:text-3xl md:text-4xl font-bold tracking-[0.18em] uppercase text-white">
            WELCOME TO THE <span className="text-cyan-400">NEXT CHAPTER.</span>
          </h2>
        </div>

        {/* Bottom Progress Bar */}
        <div className="fixed bottom-0 left-0 right-0 h-1 bg-slate-800/80 z-40">
          {stage === 2 ? (
            <div
              key={introRunKey}
              className="intro-progress-fill bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_12px_rgba(0,212,255,0.8)]"
            />
          ) : null}
        </div>
      </section>

      {/* =========================================================
           STAGE 3: THE OFFICIAL INVITATION CARD
           ========================================================= */}
      <section
        className={`stage min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-8 sm:py-12 ${
          stage === 3 ? 'stage-active' : 'stage-hidden'
        }`}
        aria-label="Official Mavix Invitation"
        aria-hidden={stage !== 3}
      >
        <div className="w-full max-w-xl">
          {/* Official Corporate Invitation Card */}
          <article className="invite-card rounded-3xl">
            {/* Top Geometric Metallic Border */}
            <div className="w-full px-2 pt-2">
              <svg
                viewBox="0 0 600 44"
                className="w-full h-9 sm:h-11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M0 8 H145 L178 34 H422 L455 8 H600"
                  stroke={`url(#cardTopGrad1-${gradUid})`}
                  strokeWidth="2"
                />
                <path
                  d="M20 18 H135 L164 40 H436 L465 18 H580"
                  stroke={`url(#cardTopGrad2-${gradUid})`}
                  strokeWidth="1.2"
                  strokeOpacity="0.75"
                />
                <path
                  d="M90 0 L125 28 M510 0 L475 28"
                  stroke="#00d4ff"
                  strokeWidth="1.2"
                  strokeOpacity="0.55"
                />
                <path
                  d="M125 0 L155 24 M475 0 L445 24"
                  stroke="#7b2ff7"
                  strokeWidth="1.2"
                  strokeOpacity="0.55"
                />
                <defs>
                  <linearGradient
                    id={`cardTopGrad1-${gradUid}`}
                    x1="0"
                    y1="0"
                    x2="600"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#00d4ff" stopOpacity="0.2" />
                    <stop offset="0.3" stopColor="#00d4ff" />
                    <stop offset="0.5" stopColor="#0088ff" />
                    <stop offset="0.7" stopColor="#7b2ff7" />
                    <stop offset="1" stopColor="#7b2ff7" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient
                    id={`cardTopGrad2-${gradUid}`}
                    x1="20"
                    y1="0"
                    x2="580"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#7b2ff7" stopOpacity="0.2" />
                    <stop offset="0.5" stopColor="#00d4ff" />
                    <stop offset="1" stopColor="#7b2ff7" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Card Inner Content */}
            <div className="relative z-10 px-6 sm:px-12 py-6 sm:py-8 text-center">
              {/* Mavix Logo & Exclusive Circle Pill */}
              <div className="reveal-item delay-1 flex flex-col items-center mb-6">
                <MavixLogoMark className="w-16 h-16 sm:w-20 sm:h-20 mb-2 drop-shadow-[0_0_20px_rgba(0,212,255,0.35)]" />
                <span className="text-xl sm:text-2xl font-extrabold tracking-[0.26em] text-white pl-[0.26em]">
                  MAVIX
                </span>
                <span className="mt-2 inline-flex items-center px-3 py-0.5 rounded-full text-[10px] font-semibold tracking-[0.26em] uppercase text-cyan-200/85 bg-cyan-500/10 border border-cyan-400/20">
                  Exclusive Circle
                </span>
              </div>

              {/* Eyebrow */}
              <p className="reveal-item delay-2 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-cyan-400 mb-3">
                YOU ARE CORDIALLY INVITED
              </p>

              {/* Dynamic Greeting */}
              <h2 className="reveal-item delay-2 font-invite-serif italic text-3xl sm:text-4xl text-white font-medium mb-6">
                Dear <span>{recipientName}</span>,
              </h2>

              {/* Body Copy */}
              <p className="reveal-item delay-3 font-invite-body text-sm sm:text-[15px] leading-relaxed text-slate-200/90 max-w-md mx-auto mb-5">
                We are pleased to officially welcome you to{' '}
                <strong className="text-white font-semibold">Mavix</strong>. Your talent, vision,
                and expertise are a valuable addition to our growing team, and we look forward to
                building impactful work together.
              </p>

              <p className="reveal-item delay-3 text-sm sm:text-[15px] font-medium text-cyan-300/95 mb-6">
                Please join us for your official onboarding and welcome session:
              </p>

              {/* Highlighted Framed Details Block */}
              <div className="reveal-item delay-4 details-frame rounded-2xl py-5 px-5 sm:px-8 max-w-sm mx-auto mb-6">
                <div className="space-y-2.5 text-sm sm:text-base">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-cyan-400 font-semibold">Date:</span>
                    <span className="text-white font-medium tracking-wide">{event.dateDisplay}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-cyan-400 font-semibold">Time:</span>
                    <span className="text-white font-medium tracking-wide">{event.timeDisplay}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-cyan-400 font-semibold">Venue:</span>
                    <span className="text-white font-medium">{event.venueName}</span>
                  </div>
                </div>

                {countdownText ? (
                  <div className="mt-4 pt-3 border-t border-white/10">
                    <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-cyan-200/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      {countdownText}
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Closing Line */}
              <p className="reveal-item delay-5 font-invite-serif italic text-sm sm:text-base text-slate-300/90 mb-6">
                We look forward to starting this new chapter with you.
              </p>

              {/* Sign-off */}
              <div className="reveal-item delay-6 text-sm sm:text-[15px]">
                <p className="text-slate-300/90">Warm regards,</p>
                <p className="text-white font-bold tracking-wide mt-0.5">The Mavix Team</p>
              </div>
            </div>

            {/* Bottom Geometric Metallic Border */}
            <div className="w-full px-2 pb-2">
              <svg
                viewBox="0 0 600 44"
                className="w-full h-9 sm:h-11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M0 36 H145 L178 10 H422 L455 36 H600"
                  stroke={`url(#cardBotGrad1-${gradUid})`}
                  strokeWidth="2"
                />
                <path
                  d="M20 26 H135 L164 4 H436 L465 26 H580"
                  stroke={`url(#cardBotGrad2-${gradUid})`}
                  strokeWidth="1.2"
                  strokeOpacity="0.75"
                />
                <path
                  d="M90 44 L125 16 M510 44 L475 16"
                  stroke="#7b2ff7"
                  strokeWidth="1.2"
                  strokeOpacity="0.55"
                />
                <path
                  d="M125 44 L155 20 M475 44 L445 20"
                  stroke="#00d4ff"
                  strokeWidth="1.2"
                  strokeOpacity="0.55"
                />
                <defs>
                  <linearGradient
                    id={`cardBotGrad1-${gradUid}`}
                    x1="0"
                    y1="0"
                    x2="600"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#7b2ff7" stopOpacity="0.2" />
                    <stop offset="0.3" stopColor="#7b2ff7" />
                    <stop offset="0.5" stopColor="#0088ff" />
                    <stop offset="0.7" stopColor="#00d4ff" />
                    <stop offset="1" stopColor="#00d4ff" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient
                    id={`cardBotGrad2-${gradUid}`}
                    x1="20"
                    y1="0"
                    x2="580"
                    y2="0"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#00d4ff" stopOpacity="0.2" />
                    <stop offset="0.5" stopColor="#7b2ff7" />
                    <stop offset="1" stopColor="#00d4ff" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </article>

          {/* Interactive Action Buttons */}
          <div className="reveal-item delay-6 no-print mt-6 flex flex-col gap-3">
            {/* Confirm Attendance (Primary CTA) */}
            <button
              type="button"
              onClick={handleConfirmAttendance}
              tabIndex={stage === 3 ? 0 : -1}
              className={`btn-glow w-full py-3.5 px-6 rounded-2xl text-sm sm:text-base font-semibold text-white flex items-center justify-center gap-2 cursor-pointer ${
                isConfirmed ? 'btn-confirmed' : ''
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{isConfirmed ? 'Attendance Confirmed ✓' : 'Confirm Attendance'}</span>
            </button>

            {isConfirmed ? (
              <p className="text-center text-xs text-emerald-300/85">
                WhatsApp didn&apos;t open automatically?{' '}
                <a
                  href={whatsappRsvpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-emerald-400/50 underline-offset-2 hover:text-emerald-200 transition-colors"
                >
                  Tap here to send your confirmation &rarr;
                </a>
              </p>
            ) : null}

            {/* Secondary Row: Calendar + Maps */}
            <div className="grid grid-cols-2 gap-3">
              {/* Calendar Dropdown Trigger */}
              <div ref={calendarMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setCalendarMenuOpen((open) => !open)}
                  aria-expanded={calendarMenuOpen}
                  aria-haspopup="menu"
                  tabIndex={stage === 3 ? 0 : -1}
                  className="btn-glass w-full py-3 px-4 rounded-2xl text-xs sm:text-sm font-medium text-slate-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <svg
                    className="w-4 h-4 text-cyan-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
                    />
                  </svg>
                  <span>Add to Calendar</span>
                </button>

                {calendarMenuOpen ? (
                  <div
                    role="menu"
                    className="absolute left-0 right-0 bottom-full mb-2 z-30 rounded-2xl bg-[#0d1425]/95 border border-cyan-500/30 p-1.5 shadow-2xl backdrop-blur-xl"
                  >
                    <a
                      role="menuitem"
                      href={googleCalendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setCalendarMenuOpen(false)}
                      className="flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-xs font-medium text-slate-200 hover:bg-cyan-500/15 hover:text-cyan-200 transition-colors"
                    >
                      <span className="h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
                      <span>Google Calendar</span>
                    </a>
                    <button
                      role="menuitem"
                      type="button"
                      onClick={handleDownloadIcs}
                      className="flex items-center gap-2 w-full px-3 py-2.5 rounded-xl text-xs font-medium text-slate-200 hover:bg-purple-500/15 hover:text-purple-200 transition-colors text-left cursor-pointer"
                    >
                      <span className="h-2 w-2 rounded-full bg-purple-400 shrink-0" />
                      <span>Apple / Outlook (.ics)</span>
                    </button>
                  </div>
                ) : null}
              </div>

              <a
                href={event.resolvedMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={stage === 3 ? 0 : -1}
                className="btn-glass py-3 px-4 rounded-2xl text-xs sm:text-sm font-medium text-slate-200 flex items-center justify-center gap-2"
              >
                <svg
                  className="w-4 h-4 text-purple-400 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
                <span>Open in Maps</span>
              </a>
            </div>

            {/* Replay Animation Link */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={handleReplay}
                tabIndex={stage === 3 ? 0 : -1}
                className="text-xs text-slate-400 hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5 py-1.5 px-3 cursor-pointer"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                  />
                </svg>
                <span>Replay Animation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`toast px-5 py-2.5 rounded-full bg-slate-900/95 border border-cyan-400/40 text-xs sm:text-sm font-medium text-cyan-200 shadow-xl backdrop-blur-md ${
          toastVisible ? 'show' : ''
        }`}
      >
        {toastMessage}
      </div>
    </div>
  );
}
