'use client';

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  buildAutoMapsUrl,
  buildInvitationPath,
  buildInvitationUrl,
  buildWhatsAppInviteShareUrl,
  computeEventDetails,
  EXCLUSIVE_CIRCLE_CONSTANTS,
  ExclusiveCircleEventConfig,
  formatRecipientName,
} from '@/lib/exclusiveCircle';
import { MavixLogoMark } from './MavixLogoMark';

interface ExclusiveCircleAdminProps {
  initialConfig: ExclusiveCircleEventConfig;
}

const SESSION_KEY = 'mavix-ec-admin-passcode';

export function ExclusiveCircleAdmin({ initialConfig }: ExclusiveCircleAdminProps) {
  // Auth state
  const [passcode, setPasscode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  // Editable Event Config state
  const [form, setForm] = useState<ExclusiveCircleEventConfig>(initialConfig);
  const [savedConfig, setSavedConfig] = useState<ExclusiveCircleEventConfig>(initialConfig);
  const [saving, setSaving] = useState(false);

  // Personalized Guest Link Generator state
  const [guestInput, setGuestInput] = useState('Kavindra');
  const [siteOrigin, setSiteOrigin] = useState<string>(EXCLUSIVE_CIRCLE_CONSTANTS.siteOrigin);

  // Toast
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), 3200);
  }, []);

  // Detect live origin on client & restore unlocked session if valid
  useEffect(() => {
    if (window.location.origin.startsWith('http')) {
      setSiteOrigin(window.location.origin);
    }

    try {
      const stored = window.sessionStorage.getItem(SESSION_KEY);
      if (stored) {
        setPasscode(stored);
        fetch('/api/exclusivecircle/config', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-passcode': stored,
          },
          body: JSON.stringify({ action: 'verify' }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data?.ok) {
              setUnlocked(true);
              if (data.config) {
                setForm(data.config);
                setSavedConfig(data.config);
              }
            } else {
              window.sessionStorage.removeItem(SESSION_KEY);
            }
          })
          .catch(() => {});
      }
    } catch {
      // Ignore sessionStorage restrictions
    }
  }, []);

  const liveEventPreview = useMemo(() => computeEventDetails(form), [form]);
  const savedEvent = useMemo(() => computeEventDetails(savedConfig), [savedConfig]);

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(form) !== JSON.stringify(savedConfig),
    [form, savedConfig]
  );

  const parsedGuests = useMemo(() => {
    const lines = guestInput
      .split(/\r?\n|,/)
      .map((line) => formatRecipientName(line))
      .filter(Boolean);

    const unique: string[] = [];
    const seen = new Set<string>();
    for (const name of lines) {
      const key = name.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(name);
      }
    }
    return unique;
  }, [guestInput]);

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      const res = await fetch('/api/exclusivecircle/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-passcode': passcode.trim(),
        },
        body: JSON.stringify({ action: 'verify' }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setAuthError(data?.message || 'Invalid passcode.');
        return;
      }

      const trimmed = passcode.trim();
      setPasscode(trimmed);
      setUnlocked(true);
      if (data.config) {
        setForm(data.config);
        setSavedConfig(data.config);
      }
      try {
        window.sessionStorage.setItem(SESSION_KEY, trimmed);
      } catch {}
    } catch {
      setAuthError('Could not connect to server. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPasscode('');
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {}
  };

  const handleSaveConfig = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await fetch('/api/exclusivecircle/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-passcode': passcode,
        },
        body: JSON.stringify({ action: 'save', config: form }),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        showToast(data?.message || 'Failed to save changes.');
        if (res.status === 401) {
          handleLock();
        }
        return;
      }

      setForm(data.config);
      setSavedConfig(data.config);
      showToast('Saved! All invitation links now use the updated date, time & venue.');
    } catch {
      showToast('Network error while saving changes.');
    } finally {
      setSaving(false);
    }
  };

  const copyText = async (text: string, label: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.focus();
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      showToast(label);
    } catch {
      showToast('Copy failed — please copy manually.');
    }
  };

  const handleCopyAllLinks = () => {
    if (parsedGuests.length === 0) return;
    const block = parsedGuests
      .map((name) => `${name}: ${buildInvitationUrl(name, siteOrigin)}`)
      .join('\n');
    copyText(block, `Copied ${parsedGuests.length} invitation link(s)!`);
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden px-4 py-8 sm:py-12">
      <div className="ambient-bg" />
      <div className="diagonal-pattern" />

      <div className="relative z-10 mx-auto w-full max-w-4xl">
        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <MavixLogoMark className="h-11 w-11 shrink-0 drop-shadow-[0_0_16px_rgba(0,212,255,0.4)]" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-cyan-400">
                Mavix Exclusive Circle
              </p>
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Invitation Manager
              </h1>
            </div>
          </div>

          {unlocked ? (
            <button
              type="button"
              onClick={handleLock}
              className="btn-glass px-4 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
            >
              Lock Admin
            </button>
          ) : null}
        </header>

        {!unlocked ? (
          /* Passcode Gate */
          <div className="mx-auto max-w-md invite-card rounded-3xl p-7 sm:p-9">
            <div className="relative z-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-cyan-400 mb-2">
                Admin Access Required
              </p>
              <h2 className="text-lg sm:text-xl font-bold text-white mb-2">
                Sign in to Edit Invitations
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mb-6 leading-relaxed">
                Enter your Mavix admin passcode to update the invitation date, time, and venue or
                generate personalized guest links.
              </p>

              <form onSubmit={handleUnlock} className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-passcode"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Admin Passcode
                  </label>
                  <input
                    id="admin-passcode"
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter passcode"
                    autoFocus
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white"
                  />
                </div>

                {authError ? (
                  <p className="text-xs text-rose-400 font-medium">{authError}</p>
                ) : null}

                <button
                  type="submit"
                  disabled={authLoading}
                  className="btn-glow w-full py-3 px-6 rounded-xl text-sm font-semibold text-white cursor-pointer disabled:opacity-60"
                >
                  {authLoading ? 'Verifying...' : 'Unlock Manager'}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* LEFT: Event Date, Time & Venue Settings */}
            <section className="lg:col-span-3 invite-card rounded-3xl p-6 sm:p-7">
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-400">
                      Event Details
                    </p>
                    <h2 className="text-lg font-bold text-white">Date, Time &amp; Venue</h2>
                  </div>
                  {hasUnsavedChanges ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-500/15 text-amber-300 border border-amber-400/30">
                      Unsaved changes
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                      Live on site
                    </span>
                  )}
                </div>

                <form onSubmit={handleSaveConfig} className="space-y-4">
                  {/* Date & Time Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label
                        htmlFor="ec-date"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Event Date
                      </label>
                      <input
                        id="ec-date"
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => setForm((f) => ({ ...f, eventDate: e.target.value }))}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ec-time"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Start Time (LK)
                      </label>
                      <input
                        id="ec-time"
                        type="time"
                        value={form.startTime}
                        onChange={(e) => setForm((f) => ({ ...f, startTime: e.target.value }))}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ec-duration"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Duration (min)
                      </label>
                      <select
                        id="ec-duration"
                        value={form.durationMinutes}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, durationMinutes: Number(e.target.value) }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white"
                      >
                        <option value={60}>60 mins (1 hr)</option>
                        <option value={90}>90 mins (1.5 hrs)</option>
                        <option value={120}>120 mins (2 hrs)</option>
                        <option value={180}>180 mins (3 hrs)</option>
                        <option value={240}>240 mins (4 hrs)</option>
                      </select>
                    </div>
                  </div>

                  {/* Venue Name */}
                  <div>
                    <label
                      htmlFor="ec-venue"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Venue Name (shown on invitation card)
                    </label>
                    <input
                      id="ec-venue"
                      type="text"
                      value={form.venueName}
                      onChange={(e) => setForm((f) => ({ ...f, venueName: e.target.value }))}
                      placeholder="e.g., Barista Nugegoda"
                      maxLength={120}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white"
                    />
                  </div>

                  {/* Venue Full Address */}
                  <div>
                    <label
                      htmlFor="ec-address"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Full Address (used for Calendar &amp; Maps)
                    </label>
                    <input
                      id="ec-address"
                      type="text"
                      value={form.venueAddress}
                      onChange={(e) => setForm((f) => ({ ...f, venueAddress: e.target.value }))}
                      placeholder="e.g., Barista Nugegoda, 17 Pagoda Rd, Nugegoda 10250, Sri Lanka"
                      maxLength={220}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white"
                    />
                  </div>

                  {/* Google Maps Link */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="ec-maps" className="text-xs font-medium text-slate-300">
                        Google Maps Link (optional)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((f) => ({
                            ...f,
                            mapsUrl: buildAutoMapsUrl(f.venueName, f.venueAddress),
                          }))
                        }
                        className="text-[11px] text-cyan-400 hover:text-cyan-300 cursor-pointer"
                      >
                        Auto-fill from venue
                      </button>
                    </div>
                    <input
                      id="ec-maps"
                      type="url"
                      value={form.mapsUrl}
                      onChange={(e) => setForm((f) => ({ ...f, mapsUrl: e.target.value }))}
                      placeholder="Leave blank to auto-search venue on Google Maps"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-xs text-slate-200 font-mono"
                    />
                  </div>

                  {/* Event Title & RSVP WhatsApp Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="ec-title"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Calendar Event Title
                      </label>
                      <input
                        id="ec-title"
                        type="text"
                        value={form.title}
                        onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                        maxLength={120}
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ec-wa"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        RSVP WhatsApp Number (with country code)
                      </label>
                      <input
                        id="ec-wa"
                        type="text"
                        inputMode="numeric"
                        value={form.whatsappNumber}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            whatsappNumber: e.target.value.replace(/[^\d]/g, '').slice(0, 20),
                          }))
                        }
                        placeholder="94714074994"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white font-mono"
                      />
                    </div>
                  </div>

                  {/* Live Preview of Framed Card Block */}
                  <div className="details-frame rounded-2xl py-4 px-5 text-center mt-2">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-slate-400 mb-2">
                      Live Invitation Preview
                    </p>
                    <div className="space-y-1.5 text-xs sm:text-sm">
                      <div>
                        <span className="text-cyan-400 font-semibold">Date: </span>
                        <span className="text-white font-medium">{liveEventPreview.dateDisplay}</span>
                      </div>
                      <div>
                        <span className="text-cyan-400 font-semibold">Time: </span>
                        <span className="text-white font-medium">{liveEventPreview.timeDisplay}</span>
                      </div>
                      <div>
                        <span className="text-cyan-400 font-semibold">Venue: </span>
                        <span className="text-white font-medium">{liveEventPreview.venueName}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="btn-glow w-full py-3.5 px-6 rounded-2xl text-sm font-semibold text-white cursor-pointer disabled:opacity-60"
                  >
                    {saving ? 'Saving Changes...' : 'Save Date, Time & Venue'}
                  </button>
                </form>
              </div>
            </section>

            {/* RIGHT: Personalized Guest Link Generator */}
            <section className="lg:col-span-2 invite-card rounded-3xl p-6 sm:p-7 flex flex-col">
              <div className="relative z-10 flex flex-col flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-purple-400">
                  Shareable Invites
                </p>
                <h2 className="text-lg font-bold text-white mb-1.5">Guest Link Generator</h2>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  Enter one or more guest names (one per line) to generate locked, guest-ready links
                  with no edit option.
                </p>

                <label
                  htmlFor="ec-guests"
                  className="block text-xs font-medium text-slate-300 mb-1.5"
                >
                  Guest Name(s)
                </label>
                <textarea
                  id="ec-guests"
                  rows={4}
                  value={guestInput}
                  onChange={(e) => setGuestInput(e.target.value)}
                  placeholder={'Kavindra\nNimal Perera\nDr. K. Silva'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 focus:border-cyan-400 text-sm text-white mb-4 resize-y"
                />

                {parsedGuests.length > 1 ? (
                  <button
                    type="button"
                    onClick={handleCopyAllLinks}
                    className="btn-glass w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-cyan-200 mb-4 cursor-pointer"
                  >
                    Copy All {parsedGuests.length} Links
                  </button>
                ) : null}

                <div className="space-y-3 overflow-y-auto max-h-[380px] pr-0.5">
                  {parsedGuests.length === 0 ? (
                    <p className="text-xs text-slate-500 text-center py-6">
                      Type a guest name above to create their link.
                    </p>
                  ) : (
                    parsedGuests.map((guestName) => {
                      const path = buildInvitationPath(guestName);
                      const fullUrl = buildInvitationUrl(guestName, siteOrigin);
                      const waUrl = buildWhatsAppInviteShareUrl(guestName, fullUrl, savedEvent);

                      return (
                        <div
                          key={guestName}
                          className="rounded-2xl bg-slate-950/75 border border-slate-800/90 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-sm font-semibold text-white truncate">
                              {guestName}
                            </span>
                            <a
                              href={path}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] text-cyan-400 hover:text-cyan-300 shrink-0"
                            >
                              Preview &rarr;
                            </a>
                          </div>
                          <p className="text-[11px] text-slate-400 font-mono break-all select-all mb-3">
                            {fullUrl}
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                copyText(fullUrl, `Link for ${guestName} copied!`)
                              }
                              className="py-2 px-3 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-cyan-200 text-xs font-semibold transition-colors cursor-pointer"
                            >
                              Copy Link
                            </button>
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-2 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-300 text-xs font-semibold text-center transition-colors"
                            >
                              WhatsApp
                            </a>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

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
