"use client";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { cs } from "@/lib/comingSoon";
import { Play, Clock, Users } from "lucide-react";

const COURSES = [
  { title:"Financial Literacy 101",       emoji:"💰", duration:"4 weeks",  students:"2.1K", level:"Beginner",     border:"border-teal/25 dark:border-teal/40"       },
  { title:"Starting Your Own Business",   emoji:"🚀", duration:"6 weeks",  students:"1.4K", level:"Intermediate", border:"border-violet/20 dark:border-violet/35"   },
  { title:"Healing Through Art Therapy",  emoji:"🎨", duration:"2 weeks",  students:"890",  level:"All Levels",   border:"border-coral/25 dark:border-coral/40"     },
  { title:"Know Your Legal Rights",       emoji:"⚖️", duration:"3 weeks",  students:"3.2K", level:"Beginner",     border:"border-amber/25 dark:border-amber/40"     },
  { title:"Digital Skills for Work",      emoji:"💻", duration:"5 weeks",  students:"1.8K", level:"Beginner",     border:"border-blue-200 dark:border-blue-700/50"  },
  { title:"Mindfulness & Self-Care",      emoji:"🧘", duration:"4 weeks",  students:"2.4K", level:"All Levels",   border:"border-rose-200 dark:border-rose-700/50"  },
  { title:"Public Speaking Confidence",   emoji:"🎤", duration:"3 weeks",  students:"960",  level:"Intermediate", border:"border-teal/25 dark:border-teal/40"       },
  { title:"Nutrition & Wellness Basics",  emoji:"🥗", duration:"2 weeks",  students:"1.1K", level:"Beginner",     border:"border-green-200 dark:border-green-700/50"},
];

export default function Courses() {
  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      <Header title="Free Courses" back="/learn" />
      <div className="px-5 pt-4">
        <div className="bg-violet/8 dark:bg-violet/15 border border-violet/20 dark:border-violet/35 rounded-2xl p-4 mb-5 animate-fade-up">
          <p className="text-sm font-bold text-violet dark:text-violet-light font-display">🎓 All courses are free for StandFirm members</p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Earn certificates, build skills, and transform your life.</p>
        </div>
        <div className="flex flex-col gap-3">
          {COURSES.map((c, i) => (
            <div key={i}
              className={`bg-white dark:bg-[#1a1030] rounded-2xl border-2 ${c.border} p-4 flex items-center gap-3 hover:shadow-card transition-all animate-fade-up`}
              style={{animationDelay:`${i * 0.04}s`}}>
              <div className="w-12 h-12 rounded-2xl bg-lavender dark:bg-violet/15 flex items-center justify-center text-2xl flex-shrink-0">{c.emoji}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{c.title}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[11px] text-slate-400 flex items-center gap-1"><Clock size={10}/>{c.duration}</span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1"><Users size={10}/>{c.students}</span>
                </div>
                <span className="tag bg-violet/10 dark:bg-violet/20 text-violet dark:text-violet-light mt-1">{c.level}</span>
              </div>
              <button onClick={() => cs("Start: " + c.title)}
                className="w-10 h-10 rounded-full bg-violet-gradient flex items-center justify-center hover:opacity-90 flex-shrink-0">
                <Play size={14} className="text-white ml-0.5" fill="white" />
              </button>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
