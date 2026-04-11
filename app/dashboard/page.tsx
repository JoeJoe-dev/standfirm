"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BottomNav } from "@/components/BottomNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cs } from "@/lib/comingSoon";
import { Bell, Search, Shield, Users, TrendingUp, BookOpen, AlertTriangle, ChevronRight, Star, MapPin } from "lucide-react";

const QUICK_ACTIONS = [
  { href:"/report",    icon:"🚨", label:"SOS Alert"   },
  { href:"/community", icon:"💬", label:"Community"   },
  { href:"/economic",  icon:"💰", label:"Earn & Grow" },
  { href:"/learn",     icon:"🎓", label:"Scholarships"},
];

const RESOURCES = [
  { title:"Domestic Violence Hotline", desc:"Free, confidential — 24/7",     tag:"Urgent",       tagColor:"bg-rose-100 text-rose-600",   icon:"📞", href:"/report"    },
  { title:"Legal Aid Network",         desc:"Connect with pro bono lawyers",  tag:"Legal",        tagColor:"bg-violet/10 text-violet",    icon:"⚖️", href:"/community" },
  { title:"Safe House Locator",        desc:"Find shelters near you",         tag:"Housing",      tagColor:"bg-teal/15 text-teal",        icon:"🏠", href:"/report"    },
  { title:"Counselling Sessions",      desc:"Free online therapy sessions",   tag:"Mental Health",tagColor:"bg-amber/10 text-amber-600",  icon:"🧠", href:"/community" },
];

const STORIES = [
  { name:"Amara K.",    story:"StandFirm helped me find a scholarship that changed my life.", avatar:"A", color:"bg-coral/20 text-coral"   },
  { name:"Blessing O.", story:"The community here gave me the courage to speak up.",          avatar:"B", color:"bg-violet/20 text-violet" },
  { name:"Zara M.",     story:"I got a business grant within 2 weeks. Incredible resource.",  avatar:"Z", color:"bg-teal/20 text-teal"     },
];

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

export default function Dashboard() {
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem("standfirmUser");
    if (!stored) return;

    try {
      setUser(JSON.parse(stored));
    } catch (error) {
      console.error("Failed to parse stored user profile", error);
    }
  }, []);

  const profileComplete = Boolean(
    user?.name && user?.email && user?.phone && user?.age && user?.location && user?.situation
  );
  const safetyScore = profileComplete ? "10 / 10" : "8.4 / 10";
  const profileText = profileComplete ? "Your profile has been completed" : "Profile 80% complete";
  const progressWidth = profileComplete ? "100%" : "80%";
  const progressColor = profileComplete ? "bg-emerald-500" : "bg-coral";
  const userName = user?.name || "Sarah";

  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      {/* ── Header hero ── */}
      <div className="bg-violet-gradient px-5 pt-12 pb-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-white/60 text-sm font-medium">Good morning 🌸</p>
            <h1 className="text-xl font-bold text-white font-display mt-0.5">Welcome back, {userName}</h1>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => cs("Search")}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Search size={17} className="text-white" />
            </button>
            <button onClick={() => cs("Notifications")}
              className="relative w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Bell size={17} className="text-white" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-coral" />
            </button>
            <ThemeToggle dark />
          </div>
        </div>

        {/* Safety score card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/15 animate-fade-up">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/60 text-xs font-medium">Your Safety Score</p>
              <p className="text-2xl font-bold text-white font-display mt-0.5">{safetyScore}</p>
              <p className="text-white/50 text-xs mt-0.5">{profileText}</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-coral/25 flex items-center justify-center">
              <Shield size={28} className="text-coral" />
            </div>
          </div>
          <div className="mt-3 bg-white/10 rounded-full h-2">
            <div className={`${progressColor} h-2 rounded-full`} style={{width:progressWidth}} />
          </div>
          <Link href="/profile"
            className="text-white/50 text-xs mt-1.5 hover:text-white/80 transition-colors inline-flex">
            {profileComplete ? "View your completed profile →" : "Complete your profile to improve your score →"}
          </Link>
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* Quick Actions */}
        <div className="mb-6 animate-fade-up" style={{animationDelay:"0.05s"}}>
          <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display mb-3">Quick Actions</p>
          <div className="grid grid-cols-4 gap-3">
            {QUICK_ACTIONS.map(a => (
              <Link key={a.label} href={a.href} className="flex flex-col items-center gap-2 group">
                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#1a1030] border border-violet/15 dark:border-violet/30 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform shadow-card">
                  {a.icon}
                </div>
                <span className="text-[11px] font-bold text-center text-slate-600 dark:text-slate-400 leading-tight">{a.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* SOS Banner */}
        <Link href="/report" className="block mb-6 animate-fade-up" style={{animationDelay:"0.1s"}}>
          <div className="bg-rose-600 rounded-2xl p-4 flex items-center gap-4 shadow-[0_4px_20px_rgba(220,38,38,0.35)] hover:shadow-[0_4px_30px_rgba(220,38,38,0.5)] transition-all">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center sos-pulse flex-shrink-0">
              <AlertTriangle size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-bold font-display">Emergency SOS</p>
              <p className="text-white/80 text-xs mt-0.5">Tap to alert your trusted contacts instantly</p>
            </div>
            <ChevronRight size={20} className="text-white/70 flex-shrink-0" />
          </div>
        </Link>

        {/* Section cards */}
        <div className="grid grid-cols-2 gap-3 mb-6 animate-fade-up" style={{animationDelay:"0.15s"}}>
          {[
            { href:"/community", icon:<Users size={22}/>,     label:"Community Circle",  desc:"8.2K members online",  color:"bg-violet/10 dark:bg-violet/15", iconColor:"text-violet", accent:"border-violet/20" },
            { href:"/economic",  icon:<TrendingUp size={22}/>,label:"Economic Power",    desc:"42 new opportunities", color:"bg-teal/10 dark:bg-teal/15",     iconColor:"text-teal",   accent:"border-teal/20"   },
            { href:"/learn",     icon:<BookOpen size={22}/>,  label:"Learn & Grow",      desc:"12 scholarships open", color:"bg-coral/10 dark:bg-coral/15",   iconColor:"text-coral",  accent:"border-coral/20"  },
            { href:"/report",    icon:<Shield size={22}/>,    label:"Safety Resources",  desc:"Confidential support", color:"bg-rose-50 dark:bg-rose-900/20", iconColor:"text-rose-500",accent:"border-rose-200 dark:border-rose-800"},
          ].map(card => (
            <Link key={card.label} href={card.href}
              className={`${card.color} border ${card.accent} rounded-2xl p-4 flex flex-col gap-3 hover:shadow-card transition-all group`}>
              <div className={`w-10 h-10 rounded-xl bg-white dark:bg-white/10 flex items-center justify-center ${card.iconColor} group-hover:scale-105 transition-transform shadow-sm`}>
                {card.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 font-display leading-tight">{card.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{card.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Support Resources */}
        <div className="mb-6 animate-fade-up" style={{animationDelay:"0.2s"}}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display">Support Resources</p>
            <Link href="/report" className="text-xs text-coral font-bold hover:underline flex items-center gap-0.5">
              See all <ChevronRight size={12} />
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            {RESOURCES.map((r, i) => (
              <Link key={i} href={r.href}
                className="bg-white dark:bg-[#1a1030] rounded-2xl p-4 flex items-center gap-3 border border-violet/8 dark:border-violet/20 hover:border-violet/25 dark:hover:border-violet/40 transition-all shadow-sm hover:shadow-card">
                <div className="w-10 h-10 rounded-xl bg-lavender dark:bg-violet/15 flex items-center justify-center text-xl flex-shrink-0">{r.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{r.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{r.desc}</p>
                </div>
                <span className={`tag ${r.tagColor} flex-shrink-0`}>{r.tag}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Stories */}
        <div className="mb-6 animate-fade-up" style={{animationDelay:"0.25s"}}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display">Stories of Strength</p>
            <Link href="/community" className="text-xs text-coral font-bold hover:underline">See all</Link>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {STORIES.map((s, i) => (
              <div key={i} className="flex-shrink-0 w-52 bg-white dark:bg-[#1a1030] rounded-2xl p-4 border border-violet/8 dark:border-violet/20 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-9 h-9 rounded-full ${s.color} flex items-center justify-center font-bold text-sm flex-shrink-0`}>{s.avatar}</div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{s.name}</p>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic">&ldquo;{s.story}&rdquo;</p>
                <div className="flex gap-0.5 mt-2">
                  {[1,2,3,4,5].map(n => <Star key={n} size={11} fill="#F59E0B" className="text-amber" />)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming events */}
        <div className="mb-4 animate-fade-up" style={{animationDelay:"0.3s"}}>
          <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display mb-3">Upcoming Events</p>
          <div className="bg-violet/8 dark:bg-violet/15 border border-violet/20 dark:border-violet/35 rounded-2xl p-4 flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-violet-gradient flex flex-col items-center justify-center flex-shrink-0">
              <p className="text-white font-bold text-sm leading-none">28</p>
              <p className="text-white/70 text-[10px] font-medium">MAR</p>
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Women&apos;s Safety Webinar</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Online · 6:00 PM EST</p>
              <div className="flex items-center gap-1 mt-1.5">
                <MapPin size={10} className="text-violet" />
                <p className="text-[11px] text-violet font-semibold">124 women registered</p>
              </div>
            </div>
            <button onClick={() => cs("Join Webinar")}
              className="bg-violet text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-violet-deep transition-colors flex-shrink-0">
              Join
            </button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
