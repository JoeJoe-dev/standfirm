"use client";
import { useState } from "react";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { cs } from "@/lib/comingSoon";
import { Search, SlidersHorizontal, Bookmark, Clock, DollarSign, GraduationCap, ChevronDown, X } from "lucide-react";

const ALL = [
  { id:"1", name:"Women in STEM Scholarship",  org:"National Science Foundation",    amount:"$8,000",  deadline:"Apr 30, 2026", field:"STEM",       level:"Undergrad/Grad",  location:"USA",       renewable:true,  tags:["STEM","Research"],       tagColor:"bg-teal/15 text-teal",       border:"border-teal/25 dark:border-teal/40",    emoji:"🔬", desc:"Awarded to women pursuing STEM degrees with demonstrated financial need."            },
  { id:"2", name:"Courage to Lead Award",      org:"SheLeads Foundation",            amount:"$5,000",  deadline:"May 15, 2026", field:"Leadership", level:"Any Level",       location:"Global",    renewable:false, tags:["Leadership","Community"],  tagColor:"bg-coral/15 text-coral",     border:"border-coral/25 dark:border-coral/40",  emoji:"🏆", desc:"For women demonstrating exceptional leadership in their communities."               },
  { id:"3", name:"Restart & Thrive Grant",     org:"Women's Empowerment Alliance",   amount:"$3,500",  deadline:"Apr 10, 2026", field:"Any Field",  level:"Adult Learners",  location:"USA/Canada",renewable:false, tags:["Survivors","Adults"],      tagColor:"bg-violet/10 text-violet",   border:"border-violet/20 dark:border-violet/40",emoji:"🌱", desc:"Designed for survivors restarting their education journey."                        },
  { id:"4", name:"Future Doctors Fund",        org:"Healthcare Access Initiative",   amount:"$12,000", deadline:"Jun 1, 2026",  field:"Medicine",   level:"Graduate",        location:"USA",       renewable:true,  tags:["Medicine","Healthcare"],   tagColor:"bg-rose-100 text-rose-600",  border:"border-rose-200 dark:border-rose-700/50",emoji:"🩺",desc:"Supports women entering medical or healthcare professional programmes."              },
  { id:"5", name:"Creative Arts Bursary",      org:"Women Arts Council",             amount:"$2,000",  deadline:"Apr 20, 2026", field:"Arts",       level:"Any Level",       location:"Global",    renewable:false, tags:["Arts","Creative"],         tagColor:"bg-amber/10 text-amber-700", border:"border-amber/25 dark:border-amber/40",  emoji:"🎨", desc:"Supports women in creative disciplines including visual art, music, and writing."  },
  { id:"6", name:"Tech Her Forward",           org:"Silicon Valley Women's Council", amount:"$6,500",  deadline:"May 31, 2026", field:"Technology", level:"Undergraduate",   location:"USA",       renewable:true,  tags:["Tech","Coding"],           tagColor:"bg-blue-100 text-blue-600",  border:"border-blue-200 dark:border-blue-700/50",emoji:"💻",desc:"For women pursuing computer science, software engineering, or IT degrees."          },
];

const FIELDS  = ["All Fields","STEM","Leadership","Medicine","Arts","Technology","Business","Law"];
const LEVELS  = ["All Levels","Undergraduate","Graduate","Adult Learners","Any Level"];
const AMOUNTS = ["Any Amount","Under $2,000","$2K–$5K","$5K–$10K","Over $10K"];

export default function Scholarships() {
  const [query, setQuery]       = useState("");
  const [field, setField]       = useState("All Fields");
  const [level, setLevel]       = useState("All Levels");
  const [amount, setAmount]     = useState("Any Amount");
  const [showFilters, setFilters] = useState(false);
  const [saved, setSaved]       = useState<string[]>([]);

  const toggleSave = (id: string) =>
    setSaved(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);

  const filtered = ALL.filter(s => {
    const q = query.toLowerCase();
    const mQ = !q || s.name.toLowerCase().includes(q) || s.org.toLowerCase().includes(q) || s.field.toLowerCase().includes(q);
    const mF = field  === "All Fields"  || s.field.toLowerCase().includes(field.toLowerCase());
    const mL = level  === "All Levels"  || s.level.toLowerCase().includes(level.toLowerCase().replace("undergraduate","undergrad"));
    return mQ && mF && mL;
  });

  const active = [field !== "All Fields" && field, level !== "All Levels" && level].filter(Boolean) as string[];

  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      <Header title="Scholarships" back="/learn" />

      <div className="px-5 pt-4">
        {/* Search row */}
        <div className="flex gap-2 mb-4 animate-fade-up">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet/40 pointer-events-none" />
            <input
              value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search scholarships…"
              className="w-full bg-white dark:bg-[#1a1030] border-2 border-violet/20 dark:border-violet/35 focus:border-violet rounded-2xl py-3 pl-10 pr-4 text-sm placeholder:text-violet/40 text-slate-800 dark:text-slate-200 outline-none transition-all"
            />
          </div>
          <button onClick={() => setFilters(f => !f)}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all border-2 ${
              showFilters
                ? "bg-violet border-violet text-white"
                : "bg-white dark:bg-[#1a1030] border-violet/20 dark:border-violet/35 text-violet dark:text-violet-light hover:border-violet/40"
            }`}>
            <SlidersHorizontal size={17} />
          </button>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="bg-white dark:bg-[#1a1030] rounded-2xl border border-violet/15 dark:border-violet/30 p-4 mb-4 shadow-card animate-fade-up">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display">Filter Scholarships</p>
              <button onClick={() => { setField("All Fields"); setLevel("All Levels"); setAmount("Any Amount"); }}
                className="text-xs text-coral font-bold hover:underline">Reset all</button>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label:"Field of Study", val:field,  set:setField,  opts:FIELDS  },
                { label:"Academic Level", val:level,  set:setLevel,  opts:LEVELS  },
              ].map(f => (
                <div key={f.label}>
                  <p className="text-xs font-bold text-violet/70 dark:text-violet-light/60 uppercase tracking-wider mb-1.5">{f.label}</p>
                  <div className="relative">
                    <select value={f.val} onChange={e => f.set(e.target.value)}
                      className="w-full bg-lavender dark:bg-[#0f0a1e] border-2 border-violet/15 dark:border-violet/30 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 outline-none appearance-none pr-8">
                      {f.opts.map(o => <option key={o}>{o}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-violet/40 pointer-events-none" />
                  </div>
                </div>
              ))}
              <div>
                <p className="text-xs font-bold text-violet/70 dark:text-violet-light/60 uppercase tracking-wider mb-1.5">Award Amount</p>
                <div className="flex gap-2 flex-wrap">
                  {AMOUNTS.map(a => (
                    <button key={a} onClick={() => setAmount(a)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-all ${
                        amount === a
                          ? "bg-violet border-violet text-white"
                          : "bg-white dark:bg-[#0f0a1e] border-violet/15 dark:border-violet/30 text-violet/70 dark:text-violet-light/70 hover:border-violet/40"
                      }`}>{a}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Active chips */}
        {active.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-3 animate-fade-in">
            {active.map(f => (
              <div key={f} className="flex items-center gap-1 bg-violet/10 dark:bg-violet/20 text-violet dark:text-violet-light text-xs font-bold px-3 py-1.5 rounded-full border border-violet/20 dark:border-violet/35">
                {f}
                <button onClick={() => { if (FIELDS.includes(f)) setField("All Fields"); else setLevel("All Levels"); }}>
                  <X size={11} />
                </button>
              </div>
            ))}
          </div>
        )}

        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          <span className="font-bold text-violet dark:text-violet-light">{filtered.length}</span> scholarships found
          {query && <span> for &ldquo;<span className="font-semibold text-slate-700 dark:text-slate-300">{query}</span>&rdquo;</span>}
        </p>

        {/* Cards */}
        <div className="flex flex-col gap-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 animate-fade-in">
              <p className="text-4xl mb-3">🔍</p>
              <p className="text-slate-600 dark:text-slate-400 font-bold">No scholarships found</p>
              <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">Try different search terms or filters</p>
              <button onClick={() => { setQuery(""); setField("All Fields"); setLevel("All Levels"); }}
                className="mt-4 bg-violet text-white text-sm font-bold px-6 py-2.5 rounded-xl hover:bg-violet-deep transition-colors">
                Clear Filters
              </button>
            </div>
          ) : filtered.map((s, i) => (
            <div key={s.id}
              className={`bg-white dark:bg-[#1a1030] rounded-2xl border-2 ${s.border} p-4 hover:shadow-card transition-all animate-fade-up`}
              style={{animationDelay:`${i * 0.05}s`}}>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-lavender dark:bg-violet/15 flex items-center justify-center text-2xl flex-shrink-0">{s.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">{s.name}</p>
                    <button onClick={() => toggleSave(s.id)}
                      className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                        saved.includes(s.id)
                          ? "bg-coral/15 text-coral"
                          : "bg-lavender dark:bg-violet/10 text-slate-400 hover:text-coral hover:bg-coral/10"
                      }`}>
                      <Bookmark size={14} fill={saved.includes(s.id) ? "currentColor" : "none"} />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.org}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{s.desc}</p>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className="text-sm font-bold text-teal flex items-center gap-0.5"><DollarSign size={12}/>{s.amount}</span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1"><Clock size={10}/>{s.deadline}</span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1"><GraduationCap size={10}/>{s.level}</span>
                  </div>
                  <div className="flex gap-1.5 mt-2 flex-wrap">
                    <span className={`tag ${s.tagColor}`}>{s.field}</span>
                    {s.renewable && <span className="tag bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">Renewable</span>}
                    {s.tags.map(t => <span key={t} className="tag bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">{t}</span>)}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-3 pt-3 border-t border-violet/5 dark:border-violet/15">
                <button onClick={() => cs("Apply: " + s.name)}
                  className="flex-1 bg-violet-gradient text-white text-sm font-bold py-2.5 rounded-xl hover:opacity-90 transition-opacity font-display">
                  Apply Now
                </button>
                <button onClick={() => cs("Learn more: " + s.name)}
                  className="flex-1 border-2 border-violet/20 dark:border-violet/35 text-violet dark:text-violet-light text-sm font-semibold py-2.5 rounded-xl hover:bg-violet/5 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length > 0 && (
          <button onClick={() => cs("Load More Scholarships")}
            className="w-full mt-5 border-2 border-violet/20 dark:border-violet/35 text-violet dark:text-violet-light font-bold py-3.5 rounded-2xl hover:bg-violet/5 transition-colors text-sm animate-fade-up">
            Load More Scholarships
          </button>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
