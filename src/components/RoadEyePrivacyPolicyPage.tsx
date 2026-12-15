import { useEffect } from 'react';
import { ArrowLeft, FileText, Lock, Mail } from 'lucide-react';

const PAGE_TITLE = 'Privacy Policy: RoadEye Dash Cam Recorder Pro | C4U TECH · WakeUp AI';
const PAGE_DESCRIPTION =
  'Local-first Privacy Policy for RoadEye Dash Cam Recorder Pro published by C4U TECH · WakeUp AI.';
const PAGE_CANONICAL = 'https://www.c4utech.com/roadeyedashcam/privacy-policy/';

export default function RoadEyePrivacyPolicyPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;

    const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = descriptionMeta?.getAttribute('content') ?? null;
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', PAGE_DESCRIPTION);
    }

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonicalLink?.getAttribute('href') ?? null;
    if (canonicalLink) {
      canonicalLink.setAttribute('href', PAGE_CANONICAL);
    }

    return () => {
      document.title = previousTitle;
      if (descriptionMeta && previousDescription !== null) {
        descriptionMeta.setAttribute('content', previousDescription);
      }
      if (canonicalLink && previousCanonical !== null) {
        canonicalLink.setAttribute('href', previousCanonical);
      }
    };
  }, []);

  return (
    <div className="vc-page pt-28 pb-20 bg-[#030712] relative overflow-x-clip text-slate-300 min-h-screen">
      {/* Background Aesthetics */}
      <div className="absolute inset-0 cyber-grid-pattern opacity-15 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-500/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Link */}
        <a
          href="/"
          className="inline-flex items-center gap-2 min-h-[24px] py-1 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 shrink-0" aria-hidden="true" />
          <span>Back to Home</span>
        </a>

        {/* Page Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-mono tracking-widest text-cyan-300 uppercase mb-4 shadow-[0_0_15px_rgba(0,245,212,0.15)]">
            <Lock className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
            <span>RoadEye Dash Cam Recorder Pro • Privacy Shield</span>
          </div>

          <h1
            id="main-heading"
            tabIndex={-1}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-4 focus:outline-none"
          >
            Privacy Policy: <span className="cyber-ocean-gradient-text">RoadEye Dash Cam Recorder Pro</span>
          </h1>

          <p className="text-slate-400 text-sm font-mono">
            EFFECTIVE DATE: DECEMBER 15, 2026 • C4U TECH · WAKEUP AI • 100% ON-DEVICE FIRST
          </p>
        </div>

        {/* Content Container */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed">
          {/* 1. Local-First Overview */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>1. Local-First Privacy Architecture</span>
            </h2>
            <p className="text-slate-300 mb-3">
              <strong className="text-white">RoadEye Dash Cam Recorder Pro</strong> is developed and published by{' '}
              <strong className="text-white">C4U TECH · WakeUp AI</strong>. Recorded dashcam videos, dual-camera
              Picture-in-Picture (PiP) footage, timestamped photos, optional microphone audio, custom logos, and live
              GPS speed/coordinate overlays are processed and saved strictly on your device in{' '}
              <code className="text-cyan-300 font-mono text-[0.9em]">Movies/RoadEyeDashCam</code> and{' '}
              <code className="text-cyan-300 font-mono text-[0.9em]">Pictures/RoadEyeDashCam</code>.
            </p>
            <p className="text-cyan-400 font-mono text-xs mt-4">
              GUARANTEE: WE NEVER UPLOAD YOUR VIDEOS, PHOTOS, AUDIO, GPS COORDINATES, OR FILE PATHS TO OUR SERVERS.
            </p>
          </section>

          {/* 2. Permissions & On-Device Access */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>2. Permissions &amp; On-Device Data Access</span>
            </h2>
            <ul className="space-y-2.5 text-slate-300 list-disc pl-5">
              <li>
                <strong className="text-white">Camera:</strong> Previews and records rear road video, concurrent front
                cabin PiP video on supported devices, and timestamped photos locally on your phone.
              </li>
              <li>
                <strong className="text-white">Optional Microphone:</strong> Requested at runtime only if you enable
                audio capture. Audio is muxed into your local MP4 file and never transmitted externally.
              </li>
              <li>
                <strong className="text-white">Optional GPS Location (Speed &amp; Coordinate Stamp):</strong>{' '}
                Requested only when you enable the GPS Speed &amp; Location Stamp feature. Speed (km/h or mph) and
                coordinates are read locally via Android <code className="text-cyan-300 font-mono text-[0.9em]">LocationManager</code>{' '}
                to stamp your frames and are never sent to servers, analytics, or third parties.
              </li>
              <li>
                <strong className="text-white">Storage, Foreground Service, Notifications &amp; Wake Lock:</strong>{' '}
                Saves clips via Android MediaStore (or legacy storage on Android 7 to 9) and local JSON preference
                backups chosen by you, maintains persistent recording notifications with one-tap <em>Stop &amp; Save</em>,
                and triggers low-battery safety alerts.
              </li>
            </ul>
          </section>

          {/* 3. Third-Party Google Services */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>3. Third-Party Services (Ads, Diagnostics &amp; Billing)</span>
            </h2>
            <p className="text-slate-300 mb-3">
              While your media and GPS coordinates remain strictly on your device, the app integrates standard Google
              services over HTTPS/TLS:
            </p>
            <ul className="space-y-2.5 text-slate-300 list-disc pl-5">
              <li>
                <strong className="text-white">Google AdMob &amp; UMP Consent (Free Tier Only):</strong> Displays banner,
                interstitial, native, and optional 24-hour rewarded ads. AdMob may process Android Advertising ID, IP
                address, coarse region, and ad interactions. Where required (EEA, UK, Switzerland), consent is managed via
                Google UMP under <em>Settings &rarr; Privacy Policy, Terms &amp; Ad Consent</em>. See{' '}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
                >
                  Google Advertising Privacy Policy
                </a>
                .
              </li>
              <li>
                <strong className="text-white">Firebase Analytics, Crashlytics &amp; Performance:</strong> Collects
                anonymized usage buckets, crash stack traces, device/OS info, and encoder startup latency without
                uploading videos, photos, audio, GPS coordinates, or file paths. See{' '}
                <a
                  href="https://firebase.google.com/support/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
                >
                  Firebase Privacy &amp; Security
                </a>
                .
              </li>
              <li>
                <strong className="text-white">Google Play Billing:</strong> One-time{' '}
                <code className="text-cyan-300 font-mono text-[0.9em]">pro_lifetime</code> upgrades are processed by Google Play and permanently disable all ads. We never receive payment card credentials.
              </li>
            </ul>
          </section>

          {/* 4. Security, Data Retention & Deletion */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>4. Security, Data Retention &amp; Deletion</span>
            </h2>
            <ul className="space-y-2.5 text-slate-300 list-disc pl-5">
              <li>
                <strong className="text-white">Security Controls:</strong> Local preferences and entitlement states are
                protected with Android hardware-backed <code className="text-cyan-300 font-mono text-[0.9em]">EncryptedSharedPreferences</code>{' '}
                and runtime integrity checks, and all Google SDK traffic uses HTTPS/TLS.
              </li>
              <li>
                <strong className="text-white">Local Media &amp; Deletion:</strong> Delete recorded videos, photos,
                custom logos, and backup files anytime in your Gallery or Files app, or uninstall the app to clear local
                data.
              </li>
              <li>
                <strong className="text-white">Diagnostics &amp; Ad IDs:</strong> Aggregated Firebase logs follow
                standard Google retention (typically 90 days for Crashlytics, up to 14 months for Analytics). Reset or
                delete your Advertising ID anytime in Android <em>Settings &rarr; Privacy &rarr; Ads</em>.
              </li>
            </ul>
          </section>

          {/* 5. Children's Privacy & Policy Updates */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>5. Children&apos;s Privacy &amp; Policy Updates</span>
            </h2>
            <p className="text-slate-300 mb-3">
              <strong className="text-white">Children&apos;s Privacy:</strong> RoadEye Dash Cam Recorder Pro is a
              general-audience dashcam utility and is not directed to children under 13 (or the applicable age of digital
              consent in your jurisdiction). We do not knowingly collect personal information from children.
            </p>
            <p className="text-slate-300">
              <strong className="text-white">Policy Updates:</strong> We may update this Privacy Policy periodically to
              reflect app changes or legal requirements. Revisions take effect when posted with an updated effective date.
            </p>
          </section>

          {/* 6. Contact & Official Legal Documents */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-cyan-500/30 bg-slate-950/80 shadow-[0_0_25px_rgba(0,245,212,0.1)]">
            <div className="flex items-center gap-3 mb-3">
              <Mail className="w-5 h-5 text-cyan-400 shrink-0" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-white">
                6. Contact &amp; Official Legal Documents
              </h2>
            </div>
            <p className="text-slate-300 mb-4">
              Because we maintain no user accounts or server media archives, uninstalling removes all local app data. For
              privacy inquiries or deletion requests, contact <strong className="text-white">C4U TECH · WakeUp AI</strong>:
            </p>

            <div className="flex flex-col gap-2 text-sm mb-6">
              <div>
                <span className="text-slate-400">Email: </span>
                <a
                  href="mailto:contact@c4utech.com"
                  className="text-cyan-400 font-mono hover:text-cyan-300 underline underline-offset-4"
                >
                  contact@c4utech.com
                </a>{' '}
                /{' '}
                <a
                  href="mailto:wakeup.ai.dev@gmail.com"
                  className="text-cyan-400 font-mono hover:text-cyan-300 underline underline-offset-4"
                >
                  wakeup.ai.dev@gmail.com
                </a>
              </div>
              <div>
                <span className="text-slate-400">Official Documents: </span>
                <a
                  href="https://www.c4utech.com/roadeyedashcam/privacy-policy/"
                  className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
                >
                  RoadEye Dash Cam Privacy Policy
                </a>{' '}
                ·{' '}
                <a
                  href="https://www.c4utech.com/roadeyedashcam/terms/"
                  className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
                >
                  RoadEye Dash Cam Terms of Use
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/roadeyedashcam/terms"
                className="vc-btn-primary inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 text-[#030712] font-semibold text-sm shadow-[0_0_20px_rgba(0,245,212,0.3)] hover:shadow-[0_0_25px_rgba(0,245,212,0.5)] transition-all"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Read Terms of Use</span>
              </a>
              <a
                href="/"
                className="vc-btn-secondary inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-500 text-slate-200 hover:text-cyan-300 hover:border-cyan-400 font-semibold text-sm transition-colors"
              >
                <span>Back to Home</span>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
