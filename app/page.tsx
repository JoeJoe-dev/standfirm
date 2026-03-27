"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SplashScreen() {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => router.push("/onboarding"), 2800);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-hero-gradient relative overflow-hidden">
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-white/5 -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-white/5 translate-y-1/3 -translate-x-1/3" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-violet/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6 animate-scale-in">
        <div className="relative">
          <div className="w-28 h-28 rounded-[32px] bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-[0_8px_40px_rgba(0,0,0,0.3)]">
            <svg viewBox="0 0 64 64" fill="none" className="w-16 h-16">
              <path d="M32 4L8 14v16c0 13.25 10.4 25.65 24 28 13.6-2.35 24-14.75 24-28V14L32 4z" fill="url(#sg)"/>
              <path d="M22 32l6 6 14-14" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
              <defs>
                <linearGradient id="sg" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F4845F"/><stop offset="1" stopColor="#E8623A"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="absolute inset-0 rounded-[32px] border-2 border-coral/40 animate-ping" />
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-bold text-white font-display tracking-tight">StandFirm</h1>
          <p className="text-white/70 text-sm mt-1.5 font-medium tracking-wider uppercase">Empowering Women, Every Day</p>
        </div>

        <div className="flex gap-2 mt-4">
          {[0,1,2].map(i => (
            <div key={i} className="w-2 h-2 rounded-full bg-white/40 animate-pulse2"
              style={{ animationDelay:`${i * 0.2}s` }} />
          ))}
        </div>
      </div>

      <Link href="/onboarding"
        className="absolute bottom-12 text-white/50 text-sm hover:text-white/80 transition-colors font-medium">
        Tap to continue →
      </Link>
    </div>
  );
}
