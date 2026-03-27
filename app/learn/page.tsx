"use client";
import Link from "next/link";
import { BottomNav } from "@/components/BottomNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cs } from "@/lib/comingSoon";
import { ChevronRight, Play, Clock, Users } from "lucide-react";

const CATEGORIES = [
  { icon:"🎓", label:"Scholarships",   href:"/scholarships",   color:"bg-white dark:bg-[#1a1030] border-coral/30",   count:"47 open"    },
  { icon:"💻", label:"Online Courses", href:"/learn/courses",  color:"bg-white dark:bg-[#1a1030] border-violet/25",  count:"120+ free"  },
  { icon:"🎙️", label:"Workshops",     href:"/learn/workshops", color:"bg-white dark:bg-[#1a1030] border-teal/30",    count:"8 upcoming" },
  { icon:"📖", label:"Resources",     href:"/learn/resources", color:"bg-white dark:bg-[#1a1030] border-amber/30",   count:"200+ docs"  },
];

const FEATURED = [
  { id:"1", name:"Women in STEM Scholarship",   org:"Nat'l Science Foundation",   amount:"$8,000",  deadline:"Apr 30",  emoji:"🔬", tagColor:"bg-teal/15 text-teal",   color:"border-teal/25"   },
  { id:"2", name:"Courage to Lead Award",       org:"SheLeads Foundation",         amount:"$5,000",  deadline:"May 15",  emoji:"🏆", tagColor:"bg-coral/15 text-coral",  color:"border-coral/25"  },
  { id:"3", name:"Restart & Thrive Grant",      org:"Women's Empowerment Alliance", amount:"$3,500",  deadline:"Apr 10",  emoji:"🌱", tagColor:"bg-violet/10 text-violet",color:"border-violet/25" },
];

const COURSES = [
  { title:"Financial Literacy 101",      duration:"4 weeks", students:"2.1K", emoji:"💰" },
  { title:"Starting Your Own Business",  duration:"6 weeks", students:"1.4K", emoji:"🚀" },
  { title:"Healing Through Art Therapy", duration:"2 weeks", students:"890",  emoji:"🎨" },
  { title:"Know Your Legal Rights",      duration:"3 weeks", students:"3.2K", emoji:"⚖️" },
];

export default function LearnGrow() {
  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      {/* ── Bold solid hero — fix #4: was too light ── */}
      <div className="bg-[#C23B5A] px-5 pt-12 pb-6 relative overflow-hidden">
        {/* Strong dark overlay so text is always legible */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3" />

        {/* Header row with theme toggle */}
        <div className="relative z-10 flex items-start justify-between mb-4">
          <div>
            <p className="text-white/80 text-sm font-medium">Invest in yourself</p>
            <h1 className="text-2xl font-bold text-white font-display mt-0.5">Learn &amp; Grow</h1>
            <p className="text-white/70 text-xs mt-1">Scholarships, courses, and tools to build your future</p>
          </div>
          <ThemeToggle dark />
        </div>

        {/* Progress card */}
        <div className="bg-black/25 backdrop-blur-sm rounded-2xl p-4 border border-white/20 relative z-10 animate-fade-up">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white font-bold text-sm font-display">Your Learning Journey</p>
            <span className="tag bg-white/20 text-white">Level 2</span>
          </div>
          <div className="flex gap-4">
            {[["3","Courses\nEnrolled"],["1","Scholarship\nApplied"],["12h","Learning\nTime"]].map(([v,l]) => (
              <div key={l} className="flex-1 text-center">
                <p className="text-xl font-bold text-white font-display">{v}</p>
                <p className="text-[10px] text-white/70 whitespace-pre-line leading-tight mt-0.5">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* Category grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 animate-fade-up" style={{animationDelay:"0.05s"}}>
          {CATEGORIES.map(cat => (
            <Link key={cat.label} href={cat.href}
              className={`${cat.color} border-2 rounded-2xl p-4 flex items-center gap-3 hover:shadow-card transition-all group`}>
              <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 font-display">{cat.label}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{cat.count}</p>
              </div>
              <ChevronRight size={16} className="text-slate-300 ml-auto flex-shrink-0 group-hover:text-coral transition-colors" />
            </Link>
          ))}
        </div>

        {/* Featured scholarships */}
        <div className="mb-6 animate-fade-up" style={{animationDelay:"0.1s"}}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display">Featured Scholarships</p>
            <Link href="/scholarships" className="text-xs text-coral font-bold hover:underline flex items-center gap-0.5">
              View all <ChevronRight size={12} />
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            {FEATURED.map(s => (
              <Link key={s.id} href="/scholarships"
                className={`bg-white dark:bg-[#1a1030] border-2 ${s.color} rounded-2xl p-4 hover:shadow-card transition-all`}>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-lavender dark:bg-violet/15 flex items-center justify-center text-2xl flex-shrink-0">{s.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">{s.name}</p>
                      <span className={`tag ${s.tagColor} flex-shrink-0`}>{s.amount}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.org}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Clock size={10}/> Deadline: {s.deadline}
                      </span>
                    </div>
                  </div>
                </div>
                <button onClick={e => { e.preventDefault(); cs("Apply for " + s.name); }}
                  className="w-full mt-3 bg-violet-gradient text-white text-sm font-bold py-2.5 rounded-xl hover:opacity-90 transition-opacity font-display">
                  Apply Now
                </button>
              </Link>
            ))}
          </div>
        </div>

        {/* Free courses */}
        <div className="mb-6 animate-fade-up" style={{animationDelay:"0.15s"}}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display">Free Courses for You</p>
            <Link href="/learn/courses" className="text-xs text-coral font-bold hover:underline">Browse all</Link>
          </div>
          <div className="flex flex-col gap-2">
            {COURSES.map((course, i) => (
              <Link key={i} href="/learn/courses"
                className="bg-white dark:bg-[#1a1030] rounded-2xl border border-violet/8 dark:border-violet/20 p-4 flex items-center gap-3 hover:shadow-card transition-all">
                <div className="w-12 h-12 rounded-2xl bg-lavender dark:bg-violet/15 flex items-center justify-center text-2xl flex-shrink-0">{course.emoji}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">{course.title}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[11px] text-slate-400 flex items-center gap-1"><Clock size={10}/>{course.duration}</span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1"><Users size={10}/>{course.students}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="tag bg-teal/15 text-teal">Free</span>
                  <div className="w-8 h-8 rounded-full bg-violet-gradient flex items-center justify-center">
                    <Play size={12} className="text-white ml-0.5" fill="white" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Banner */}
        <div className="bg-violet-gradient rounded-2xl p-5 mb-4 animate-fade-up" style={{animationDelay:"0.2s"}}>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center text-3xl flex-shrink-0">🌟</div>
            <div>
              <p className="text-white font-bold font-display text-sm">You deserve to grow.</p>
              <p className="text-white/70 text-xs mt-0.5">Every resource here is free or subsidised for StandFirm members.</p>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
