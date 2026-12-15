import { useEffect } from 'react';
import { AlertTriangle, ArrowLeft, FileText, Lock, Mail } from 'lucide-react';

const PAGE_TITLE = 'Terms of Use: RoadEye Dash Cam Recorder Pro | C4U TECH · WakeUp AI';
const PAGE_DESCRIPTION =
  'Official Terms of Use, road safety rules, Pro Lifetime Google Play Billing terms, and license details for RoadEye Dash Cam Recorder Pro by C4U TECH · WakeUp AI.';
const PAGE_CANONICAL = 'https://www.c4utech.com/roadeyedashcam/terms/';

export default function RoadEyeTermsPage() {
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
            <FileText className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
            <span>RoadEye Dash Cam Recorder Pro • End-User Terms</span>
          </div>

          <h1
            id="main-heading"
            tabIndex={-1}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-4 focus:outline-none"
          >
            Terms of Use: <span className="cyber-ocean-gradient-text">RoadEye Dash Cam Recorder Pro</span>
          </h1>

          <p className="text-slate-400 text-sm font-mono">
            EFFECTIVE DATE: DECEMBER 15, 2026 • C4U TECH · WAKEUP AI
          </p>
        </div>

        {/* Content Container */}
        <div className="space-y-8 text-sm sm:text-base leading-relaxed">
          {/* 1. Agreement & License Grant */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>1. Agreement &amp; Software License</span>
            </h2>
            <p className="text-slate-300 mb-3">
              By downloading, installing, or using <strong className="text-white">RoadEye Dash Cam Recorder Pro</strong>,
              published by <strong className="text-white">C4U TECH · WakeUp AI</strong>, you agree to these Terms of Use
              and our Privacy Policy. If you do not agree, do not install or use the application.
            </p>
            <p className="text-slate-300">
              C4U TECH · WakeUp AI grants you a limited, non-exclusive, non-transferable, revocable license to install
              and run the app on compatible Android devices for personal or lawful commercial dashcam recording. You
              agree not to reverse engineer, decompile, tamper with billing or advertising enforcement, or redistribute
              modified builds.
            </p>
          </section>

          {/* 2. Road Safety & Legal Compliance */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>2. Road Safety &amp; Legal Compliance</span>
            </h2>

            <div className="vc-callout-warn rounded-xl p-4 mb-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-slate-200 text-sm">
                <strong className="text-amber-300">Road Safety &amp; Legal Compliance Notice:</strong> Never hold,
                configure, or interact with your phone while driving. Always mount your device securely without
                obstructing your view of the road, and comply with all local traffic, dashcam, windshield-mounting, and
                audio/video recording consent laws in your jurisdiction.
              </p>
            </div>

            <p className="text-slate-300">
              You are solely responsible for obeying local privacy, wiretapping, and workplace notice rules whenever
              audio or cabin video capture is active.
            </p>
          </section>

          {/* 3. Free Tier, Rewarded Unlocks & Pro Lifetime */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>3. Free Tier, Rewarded Unlocks &amp; Pro Lifetime Billing</span>
            </h2>
            <ul className="space-y-2.5 text-slate-300 list-disc pl-5">
              <li>
                <strong className="text-white">Free Tier &amp; 24-Hour Rewarded Unlocks:</strong> Core dashcam recording
                and timestamps are included free with Google AdMob ads. Selected Pro tools may be unlocked temporarily
                for 24 hours by voluntarily watching a rewarded ad.
              </li>
              <li>
                <strong className="text-white">Pro Lifetime:</strong>{' '}
                <code className="text-cyan-300 font-mono text-[0.9em]">pro_lifetime</code> is a one-time, non-subscription
                in-app purchase processed via Google Play that permanently removes all ads and unlocks all Pro dashcam
                features on the purchasing Google account.
              </li>
              <li>
                <strong className="text-white">Refunds:</strong> All purchases and refund requests are handled under{' '}
                <a
                  href="https://support.google.com/googleplay/workflow/9813244"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4"
                >
                  Google Play Refund Policies
                </a>
                . Refunded purchases automatically revert Pro access.
              </li>
            </ul>
          </section>

          {/* 4. Hardware Limits & Recording Responsibility */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>4. Hardware Limits &amp; Recording Responsibility</span>
            </h2>
            <ul className="space-y-2.5 text-slate-300 list-disc pl-5">
              <li>
                <strong className="text-white">Hardware &amp; Environmental Limits:</strong> Dual Camera PiP, 4K
                resolution, 60 fps capture, hardware stabilization (OIS/EIS), and GPS speed accuracy depend on your
                device hardware, Android OS version, thermal state, and satellite reception. Continuous recording in hot
                vehicles may cause heating or OS throttling; uninterrupted capture is not guaranteed.
              </li>
              <li>
                <strong className="text-white">Storage &amp; Cloud Backups:</strong> You are solely responsible for
                managing storage, verifying critical clips, and configuring any optional third-party cloud backup
                services (such as Google Photos folder backup). We have no access to recordings and cannot recover lost
                footage.
              </li>
            </ul>
          </section>

          {/* 5. Warranties, Liability & Updates */}
          <section className="vc-surface-card p-6 sm:p-8 rounded-2xl cyber-glass border border-slate-800/90 bg-slate-950/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h2 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f5d4] shrink-0" aria-hidden="true" />
              <span>5. Disclaimers, Liability &amp; Updates</span>
            </h2>
            <p className="text-slate-300 mb-3">
              <strong className="text-white">Disclaimer &amp; Liability:</strong> RoadEye Dash Cam Recorder Pro is
              provided &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; without express or implied warranties. To the
              maximum extent permitted by law, C4U TECH · WakeUp AI is not liable for indirect, incidental,
              consequential, or special damages, including missed recordings, storage loss, overheating, or traffic
              incidents arising from app use or inability to use the app.
            </p>
            <p className="text-slate-300">
              <strong className="text-white">Changes to Terms:</strong> We may update these Terms of Use periodically.
              Continued use after updated Terms are posted constitutes acceptance of the changes.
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
              For support, billing inquiries, or legal notices, contact <strong className="text-white">C4U TECH · WakeUp AI</strong>:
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
                href="/roadeyedashcam/privacy-policy"
                className="vc-btn-primary inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 text-[#030712] font-semibold text-sm shadow-[0_0_20px_rgba(0,245,212,0.3)] hover:shadow-[0_0_25px_rgba(0,245,212,0.5)] transition-all"
              >
                <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Read Privacy Policy</span>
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
