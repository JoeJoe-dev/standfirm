"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, Phone, ChevronRight, ChevronLeft } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cs } from "@/lib/comingSoon";

type Step = "welcome" | "signup" | "profile";

type OnboardingForm = {
  name: string;
  email: string;
  phone: string;
  password: string;
  age: string;
  location: string;
  situation: string;
};

const defaultForm: OnboardingForm = { name:"", email:"", phone:"", password:"", age:"", location:"", situation:"" };

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("welcome");
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState<OnboardingForm>(defaultForm);

  const saveProfile = (nextForm: OnboardingForm) => {
    if (typeof window === "undefined") return;
    localStorage.setItem("standfirmUser", JSON.stringify({
      ...nextForm,
      completed: Boolean(
        nextForm.name && nextForm.email && nextForm.phone && nextForm.age && nextForm.location && nextForm.situation
      ),
    }));
  };

  const set = (k: string, v: string) => {
    setForm(f => {
      const next = { ...f, [k]: v };
      saveProfile(next);
      return next;
    });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("standfirmUser");
    if (!stored) return;

    try {
      setForm(JSON.parse(stored));
    } catch (error) {
      console.error("Failed to load stored user profile", error);
    }
  }, []);

  const inputCls = "w-full bg-white dark:bg-[#1e1438] border-2 border-violet/20 dark:border-violet/35 focus:border-violet rounded-2xl px-4 py-3.5 text-sm font-medium placeholder:text-violet/40 transition-all text-slate-800 dark:text-slate-200 outline-none";
  const labelCls = "text-xs font-bold text-violet dark:text-violet-light uppercase tracking-wider";

  if (step === "welcome") {
    return (
      <div className="min-h-screen flex flex-col bg-hero-gradient relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-1/3 left-0 w-48 h-48 rounded-full bg-coral/20 -translate-x-1/3 blur-2xl" />
        <div className="absolute top-4 right-4 z-10"><ThemeToggle dark /></div>

        <div className="px-6 pt-14 animate-fade-up">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-coral flex items-center justify-center">
              <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
                <path d="M16 2L4 7v8c0 6.6 5.2 12.8 12 14 6.8-1.2 12-7.4 12-14V7L16 2z" fill="white"/>
                <path d="M11 16l3 3 7-7" stroke="#F4845F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-white font-bold text-xl font-display">StandFirm</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-end px-6 pb-8">
          <div className="mb-8 space-y-3 animate-fade-up" style={{animationDelay:"0.1s"}}>
            {[
              { emoji:"🛡️", title:"Stay Safe",        desc:"Emergency SOS & safety resources"        },
              { emoji:"🤝", title:"Community",         desc:"Connect with women who understand"       },
              { emoji:"📚", title:"Scholarships",      desc:"Find funding for your education & goals" },
              { emoji:"💰", title:"Economic Power",    desc:"Grants, jobs, and financial tools"       },
            ].map((item, i) => (
              <div key={i}
                className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-3 border border-white/15 animate-fade-up"
                style={{animationDelay:`${0.15 + i*0.08}s`}}>
                <span className="text-2xl">{item.emoji}</span>
                <div>
                  <p className="text-white font-bold text-sm font-display">{item.title}</p>
                  <p className="text-white/60 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-fade-up" style={{animationDelay:"0.5s"}}>
            <h2 className="text-3xl font-bold text-white font-display mb-2">Your safe space.<br/>Your power.</h2>
            <p className="text-white/60 text-sm mb-8">Join thousands of women building safer, stronger, more empowered lives.</p>
            <button onClick={() => setStep("signup")}
              className="w-full bg-coral hover:bg-coral-deep text-white font-bold py-4 rounded-2xl text-base transition-all active:scale-[0.98] glow-coral font-display flex items-center justify-center gap-2">
              Get Started — It&apos;s Free <ChevronRight size={18} />
            </button>
            <p className="text-center text-white/50 text-sm mt-4">
              Already a member?{" "}
              <button onClick={() => setStep("signup")} className="text-coral font-bold hover:underline">Sign In</button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (step === "signup") {
    return (
      <div className="min-h-screen flex flex-col bg-lavender dark:bg-[#0f0a1e]">
        <div className="bg-violet-gradient px-6 pt-12 pb-8">
          <div className="flex items-center justify-between">
            <button onClick={() => setStep("welcome")} className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
              <ChevronLeft size={18}/><span className="text-sm font-medium">Back</span>
            </button>
            <ThemeToggle dark />
          </div>
          <h2 className="text-2xl font-bold text-white font-display mt-4">Create your account</h2>
          <p className="text-white/60 text-sm mt-1">Join the StandFirm community today</p>
        </div>

        <div className="flex-1 px-6 py-6 flex flex-col gap-4">
          <div className="flex flex-col gap-3">
            <label className={labelCls}>Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet/40 pointer-events-none" />
              <input value={form.name} onChange={e => set("name", e.target.value)} placeholder="Your full name" className={`${inputCls} pl-10`} />
            </div>

            <label className={labelCls}>Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet/40 pointer-events-none" />
              <input type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="you@example.com" className={`${inputCls} pl-10`} />
            </div>

            <label className={labelCls}>Phone Number</label>
            <div className="relative">
              <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet/40 pointer-events-none" />
              <input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+1 (555) 000-0000" className={`${inputCls} pl-10`} />
            </div>

            <label className={labelCls}>Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet/40 pointer-events-none" />
              <input type={showPass ? "text" : "password"} value={form.password} onChange={e => set("password", e.target.value)} placeholder="Create a strong password" className={`${inputCls} pl-10 pr-12`} />
              <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-4 top-1/2 -translate-y-1/2 text-violet/40 hover:text-violet transition-colors">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="bg-violet/8 dark:bg-violet/15 rounded-2xl p-4 border border-violet/15 dark:border-violet/30">
            <p className="text-xs text-violet/70 dark:text-violet-light/70 leading-relaxed">
              🔒 <strong className="text-violet dark:text-violet-light">Your privacy is our priority.</strong> All information is encrypted and never shared without your consent.
            </p>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <button onClick={() => setStep("profile")}
              className="w-full bg-violet-gradient text-white font-bold py-4 rounded-2xl font-display transition-all active:scale-[0.98] glow-violet">
              Continue →
            </button>
            <button onClick={() => router.push("/dashboard")}
              className="w-full border-2 border-violet/20 dark:border-violet/35 text-violet dark:text-violet-light font-semibold py-3.5 rounded-2xl text-sm hover:bg-violet/5 transition-colors">
              Sign In Instead
            </button>
            <button onClick={() => cs("Google Sign In")}
              className="w-full border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-semibold py-3.5 rounded-2xl text-sm hover:bg-slate-50 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
              <span className="text-lg">G</span> Continue with Google
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-lavender dark:bg-[#0f0a1e]">
      <div className="bg-violet-gradient px-6 pt-12 pb-8">
        <div className="flex items-center justify-between">
          <button onClick={() => setStep("signup")} className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
            <ChevronLeft size={18}/><span className="text-sm font-medium">Back</span>
          </button>
          <ThemeToggle dark />
        </div>
        <h2 className="text-2xl font-bold text-white font-display mt-4">Tell us about you</h2>
        <p className="text-white/60 text-sm mt-1">Help us personalise your experience</p>
        <div className="flex gap-2 mt-4">
          <div className="flex-1 h-1.5 rounded-full bg-white" />
          <div className="flex-1 h-1.5 rounded-full bg-white/30" />
        </div>
      </div>

      <div className="flex-1 px-6 py-6 flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          <label className={labelCls}>Your Location</label>
          <input value={form.location} onChange={e => set("location", e.target.value)} placeholder="City, State / Country" className={inputCls} />

          <label className={labelCls}>Age Range</label>
          <select value={form.age} onChange={e => set("age", e.target.value)} className={inputCls}>
            <option value="">Select age range</option>
            {["18–24","25–34","35–44","45–54","55+"].map(a => <option key={a}>{a}</option>)}
          </select>

          <label className={labelCls}>I&apos;m here for… (optional)</label>
          <div className="grid grid-cols-2 gap-2">
            {["Safety & Support","Community","Scholarships","Economic Growth","All of the above"].map(opt => (
              <button key={opt} onClick={() => set("situation", opt)}
                className={`py-2.5 px-3 rounded-xl border-2 text-sm font-semibold transition-all text-left leading-tight ${
                  form.situation === opt
                    ? "border-violet dark:border-violet-light bg-violet/10 dark:bg-violet/20 text-violet dark:text-violet-light"
                    : "border-violet/15 dark:border-violet/30 bg-white dark:bg-[#1a1030] text-slate-600 dark:text-slate-400 hover:border-violet/30"
                }`}>{opt}</button>
            ))}
          </div>
        </div>

        <button onClick={() => router.push("/dashboard")}
          className="w-full bg-coral hover:bg-coral-deep text-white font-bold py-4 rounded-2xl font-display transition-all active:scale-[0.98] glow-coral mt-2">
          Enter StandFirm 🎉
        </button>
        <button onClick={() => router.push("/dashboard")}
          className="w-full text-violet/60 dark:text-violet-light/50 text-sm font-medium hover:text-violet dark:hover:text-violet-light transition-colors">
          Skip for now
        </button>
      </div>
    </div>
  );
}
