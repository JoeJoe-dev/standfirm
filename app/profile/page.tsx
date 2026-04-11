"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BottomNav } from "@/components/BottomNav";

type UserProfile = {
  name: string;
  email: string;
  phone: string;
  password: string;
  age: string;
  location: string;
  situation: string;
  completed?: boolean;
};

const defaultProfile: UserProfile = {
  name: "",
  email: "",
  phone: "",
  password: "",
  age: "",
  location: "",
  situation: "",
  completed: false,
};

const isProfileComplete = (profile: UserProfile) => {
  return Boolean(profile.name && profile.email && profile.phone && profile.age && profile.location && profile.situation);
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("standfirmUser");
    if (!stored) return;

    try {
      setProfile(JSON.parse(stored));
    } catch (error) {
      console.error("Failed to parse stored user profile", error);
    }
  }, []);

  const complete = isProfileComplete(profile);
  const profileText = complete ? "Your profile has been completed" : "Profile 80% complete";
  const safetyScore = complete ? "10 / 10" : "8.4 / 10";
  const progressWidth = complete ? "100%" : "80%";
  const progressColor = complete ? "bg-emerald-500" : "bg-coral";

  const saveProfile = (nextProfile: UserProfile) => {
    const updated = {
      ...nextProfile,
      completed: isProfileComplete(nextProfile),
    };
    setProfile(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("standfirmUser", JSON.stringify(updated));
    }
  };

  const handleChange = (key: keyof UserProfile, value: string) => {
    saveProfile({ ...profile, [key]: value });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveProfile(profile);
  };

  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      <div className="bg-violet-gradient px-6 pt-12 pb-8">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
            <ChevronLeft size={18} />
            <span className="text-sm font-medium">Back</span>
          </Link>
          <ThemeToggle dark />
        </div>
        <div className="mt-5">
          <p className="text-white/60 text-sm">Complete your profile</p>
          <h1 className="text-3xl font-bold text-white font-display mt-2">{profile.name ? `Hi ${profile.name.split(" ")[0]}` : "Finish your profile"}</h1>
          <p className="text-white/60 text-sm mt-2">Fill in your details to unlock your full safety score.</p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-5 border border-white/15">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-white/60 text-xs font-medium">Safety score</p>
              <p className="text-2xl font-bold text-white font-display mt-0.5">{safetyScore}</p>
              <p className="text-white/50 text-xs mt-0.5">{profileText}</p>
            </div>
          </div>
          <div className="mt-4 bg-white/10 rounded-full h-2">
            <div className={`${progressColor} h-2 rounded-full`} style={{ width: progressWidth }} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4">
            <div>
              <label className="text-xs font-bold text-violet uppercase tracking-wider">Full Name</label>
              <input
                value={profile.name}
                onChange={e => handleChange("name", e.target.value)}
                placeholder="Your full name"
                className="w-full bg-white dark:bg-[#1e1438] border-2 border-violet/20 dark:border-violet/35 focus:border-violet rounded-2xl px-4 py-3.5 text-sm font-medium placeholder:text-violet/40 transition-all text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-violet uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={e => handleChange("email", e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white dark:bg-[#1e1438] border-2 border-violet/20 dark:border-violet/35 focus:border-violet rounded-2xl px-4 py-3.5 text-sm font-medium placeholder:text-violet/40 transition-all text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-violet uppercase tracking-wider">Phone Number</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={e => handleChange("phone", e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-white dark:bg-[#1e1438] border-2 border-violet/20 dark:border-violet/35 focus:border-violet rounded-2xl px-4 py-3.5 text-sm font-medium placeholder:text-violet/40 transition-all text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-violet uppercase tracking-wider">Location</label>
              <input
                value={profile.location}
                onChange={e => handleChange("location", e.target.value)}
                placeholder="City, State / Country"
                className="w-full bg-white dark:bg-[#1e1438] border-2 border-violet/20 dark:border-violet/35 focus:border-violet rounded-2xl px-4 py-3.5 text-sm font-medium placeholder:text-violet/40 transition-all text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-violet uppercase tracking-wider">Age Range</label>
              <select
                value={profile.age}
                onChange={e => handleChange("age", e.target.value)}
                className="w-full bg-white dark:bg-[#1e1438] border-2 border-violet/20 dark:border-violet/35 focus:border-violet rounded-2xl px-4 py-3.5 text-sm font-medium text-slate-800 dark:text-slate-200 transition-all outline-none"
              >
                <option value="">Select age range</option>
                {['18–24','25–34','35–44','45–54','55+'].map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-violet uppercase tracking-wider">I&apos;m here for…</label>
              <div className="grid grid-cols-2 gap-2">
                {['Safety & Support','Community','Scholarships','Economic Growth','All of the above'].map(option => (
                  <button
                    type="button"
                    key={option}
                    onClick={() => handleChange("situation", option)}
                    className={`py-2.5 px-3 rounded-xl border-2 text-sm font-semibold text-left transition-all ${
                      profile.situation === option
                        ? 'border-violet dark:border-violet-light bg-violet/10 dark:bg-violet/20 text-violet dark:text-violet-light'
                        : 'border-violet/15 dark:border-violet/30 bg-white dark:bg-[#1a1030] text-slate-600 dark:text-slate-400 hover:border-violet/30'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <button
              type="submit"
              className="w-full bg-violet-gradient text-white font-bold py-4 rounded-2xl font-display transition-all active:scale-[0.98] glow-violet"
            >
              Save profile
            </button>
            <Link
              href="/dashboard"
              className="w-full text-violet/60 dark:text-violet-light/50 text-center text-sm font-medium hover:text-violet dark:hover:text-violet-light transition-colors"
            >
              Back to dashboard
            </Link>
          </div>
        </form>
      </div>

      <BottomNav />
    </div>
  );
}
