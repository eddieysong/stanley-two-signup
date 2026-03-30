"use client";

import { useState, FormEvent } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);

    // TODO: wire up to actual backend / API
    await new Promise((r) => setTimeout(r, 1200));

    setSubmitted(true);
    setLoading(false);
  }

  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden px-6">
      {/* Background radial glow */}
      <div
        className="animate-pulse-glow pointer-events-none absolute top-1/3 left-1/2 h-[600px] w-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(120, 119, 198, 0.15) 0%, rgba(120, 119, 198, 0.05) 40%, transparent 70%)",
        }}
      />

      {/* Secondary glow */}
      <div
        className="pointer-events-none absolute top-[60%] left-[30%] h-[400px] w-[400px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center max-w-xl text-center">
        {/* Logo / wordmark */}
        <div className="opacity-0 animate-fade-in-up mb-12">
          <h1 className="text-5xl sm:text-6xl font-light tracking-[0.25em] uppercase">
            Stanley
          </h1>
          <div className="mt-3 h-px w-16 mx-auto bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>

        {/* Tagline — intentionally vague */}
        <p className="opacity-0 animate-fade-in-up delay-400 text-lg sm:text-xl text-white/50 font-light leading-relaxed max-w-md">
          The way you work is about to change.
        </p>

        {/* Cryptic hints */}
        <div className="opacity-0 animate-fade-in-up delay-600 mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs tracking-[0.2em] uppercase text-white/20 font-mono">
          <span>Autonomous</span>
          <span className="text-white/10">///</span>
          <span>Intelligent</span>
          <span className="text-white/10">///</span>
          <span>Inevitable</span>
        </div>

        {/* Email form */}
        <div className="opacity-0 animate-fade-in-up delay-800 mt-14 w-full max-w-sm">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full border border-white/10 bg-white/[0.03] px-5 py-3.5 text-sm text-white placeholder:text-white/25 outline-none transition-all duration-300 focus:border-white/25 focus:bg-white/[0.05] focus:ring-1 focus:ring-white/10"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-white text-black px-5 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100 cursor-pointer"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    <span>Requesting access...</span>
                  </span>
                ) : (
                  "Request Early Access"
                )}
              </button>
            </form>
          ) : (
            <div className="animate-fade-in text-center">
              <div className="text-white/80 text-sm">
                You&apos;re on the list.
              </div>
              <div className="text-white/30 text-xs mt-2 font-mono">
                We&apos;ll be in touch when it&apos;s time.
              </div>
            </div>
          )}
        </div>

        {/* Bottom mystery line */}
        <p className="opacity-0 animate-fade-in delay-1200 mt-20 text-[11px] tracking-[0.15em] uppercase text-white/15 font-mono">
          Not everything needs to be explained yet.
        </p>
      </div>

      {/* Footer dots — subtle decorative element */}
      <div className="absolute bottom-8 flex gap-1.5">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-1 w-1 rounded-full bg-white/10"
          />
        ))}
      </div>
    </main>
  );
}
