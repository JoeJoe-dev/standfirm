"use client";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { cs } from "@/lib/comingSoon";
import { Download } from "lucide-react";

const RESOURCES = [
  { title:"Safety Planning Guide",           type:"PDF",   emoji:"🛡️", desc:"Step-by-step guide to creating a personal safety plan",   border:"border-rose-200 dark:border-rose-700/50"   },
  { title:"Know Your Rights Handbook",       type:"PDF",   emoji:"⚖️", desc:"Your legal rights in domestic violence situations",       border:"border-violet/20 dark:border-violet/35"    },
  { title:"Financial Independence Toolkit",  type:"Guide", emoji:"💰", desc:"Budgeting, banking, and building credit from scratch",    border:"border-teal/25 dark:border-teal/40"        },
  { title:"Healing & Recovery Workbook",     type:"PDF",   emoji:"🌸", desc:"Evidence-based exercises for trauma recovery",            border:"border-coral/25 dark:border-coral/40"      },
  { title:"Job Search for Survivors",        type:"Guide", emoji:"💼", desc:"Resume tips, interview prep, and safe job hunting",       border:"border-amber/25 dark:border-amber/40"      },
  { title:"Housing Resources Directory",     type:"List",  emoji:"🏠", desc:"Shelters, transitional housing, and assistance",          border:"border-blue-200 dark:border-blue-700/50"   },
  { title:"Childcare & Support Services",    type:"Guide", emoji:"👶", desc:"Free and subsidised childcare resources by state",        border:"border-green-200 dark:border-green-700/50" },
  { title:"Mental Health First Aid",         type:"PDF",   emoji:"🧠", desc:"Practical guide to supporting your mental health daily",  border:"border-purple-200 dark:border-purple-700/50"},
];

export default function Resources() {
  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      <Header title="Resources" back="/learn" />
      <div className="px-5 pt-4">
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
          Free guides, workbooks, and directories curated for women navigating difficult situations.
        </p>
        <div className="flex flex-col gap-2">
          {RESOURCES.map((r, i) => (
            <div key={i}
              className={`bg-white dark:bg-[#1a1030] rounded-2xl border-2 ${r.border} p-4 flex items-center gap-3 hover:shadow-card transition-all animate-fade-up`}
              style={{animationDelay:`${i * 0.04}s`}}>
              <div className="w-11 h-11 rounded-xl bg-lavender dark:bg-violet/15 flex items-center justify-center text-xl flex-shrink-0">{r.emoji}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{r.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{r.desc}</p>
                <span className="tag bg-violet/10 dark:bg-violet/20 text-violet dark:text-violet-light mt-1">{r.type}</span>
              </div>
              <button onClick={() => cs("Download: " + r.title)}
                className="w-9 h-9 rounded-xl bg-violet/10 dark:bg-violet/20 flex items-center justify-center text-violet dark:text-violet-light hover:bg-violet/20 dark:hover:bg-violet/30 transition-colors flex-shrink-0">
                <Download size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
