"use client";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { cs } from "@/lib/comingSoon";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

const WORKSHOPS = [
  { title:"Safety Planning Masterclass",  date:"Mar 28, 2026", time:"6:00 PM EST",  format:"Online",  seats:40,  emoji:"🛡️", border:"border-rose-200 dark:border-rose-700/50"   },
  { title:"Start a Business in 30 Days",  date:"Apr 2, 2026",  time:"7:00 PM EST",  format:"Online",  seats:25,  emoji:"🚀", border:"border-teal/25 dark:border-teal/40"        },
  { title:"Healing After Trauma",         date:"Apr 5, 2026",  time:"5:30 PM EST",  format:"Online",  seats:20,  emoji:"🌸", border:"border-violet/20 dark:border-violet/35"    },
  { title:"Navigating Legal Systems",     date:"Apr 10, 2026", time:"6:00 PM EST",  format:"Online",  seats:50,  emoji:"⚖️", border:"border-amber/25 dark:border-amber/40"      },
  { title:"Financial Freedom Workshop",   date:"Apr 15, 2026", time:"7:30 PM EST",  format:"Hybrid",  seats:30,  emoji:"💰", border:"border-coral/25 dark:border-coral/40"      },
];

export default function Workshops() {
  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      <Header title="Workshops" back="/learn" />
      <div className="px-5 pt-4">
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
          Live interactive workshops led by experts. Free for all members.
        </p>
        <div className="flex flex-col gap-3">
          {WORKSHOPS.map((w, i) => (
            <div key={i}
              className={`bg-white dark:bg-[#1a1030] rounded-2xl border-2 ${w.border} p-4 hover:shadow-card transition-all animate-fade-up`}
              style={{animationDelay:`${i * 0.05}s`}}>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-lavender dark:bg-violet/15 flex items-center justify-center text-2xl flex-shrink-0">{w.emoji}</div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{w.title}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1"><Calendar size={10}/>{w.date}</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1"><Clock size={10}/>{w.time}</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1"><MapPin size={10}/>{w.format}</span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1"><Users size={10}/>{w.seats} seats left</span>
                  </div>
                </div>
              </div>
              <button onClick={() => cs("Register: " + w.title)}
                className="w-full mt-3 bg-violet-gradient text-white text-sm font-bold py-2.5 rounded-xl hover:opacity-90 transition-opacity font-display">
                Register Free
              </button>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
