"use client";
import Link from "next/link";
import { BottomNav } from "@/components/BottomNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cs } from "@/lib/comingSoon";
import { Search, DollarSign, Briefcase, BookOpen, TrendingUp, Clock, MapPin, ExternalLink } from "lucide-react";

const CATS = ["All","Grants","Jobs","Loans","Training","Mentorship"];

const OPPORTUNITIES = [
  {
    id:"1", type:"Grant",     title:"Women's Small Business Grant",
    org:"Federal Empowerment Fund", amount:"Up to $10,000", deadline:"Apr 15, 2026", location:"National", emoji:"💰",
    cardBg:"bg-white dark:bg-[#1a1030]", border:"border-teal/25 dark:border-teal/35", tagColor:"bg-teal/15 text-teal",
    desc:"For women-owned businesses under 5 years. No repayment required.",
  },
  {
    id:"2", type:"Job",       title:"Remote Customer Success Lead",
    org:"TechRise Inc.", amount:"$45K–$65K/yr", deadline:"Rolling", location:"Remote", emoji:"💼",
    cardBg:"bg-white dark:bg-[#1a1030]", border:"border-violet/20 dark:border-violet/35", tagColor:"bg-violet/10 text-violet",
    desc:"Flexible hours, women-inclusive workplace. No degree required — skills-based hiring.",
  },
  {
    id:"3", type:"Training",  title:"Digital Marketing Bootcamp",
    org:"Women in Tech Africa", amount:"Free (Sponsored)", deadline:"Mar 30, 2026", location:"Online", emoji:"📱",
    cardBg:"bg-white dark:bg-[#1a1030]", border:"border-coral/25 dark:border-coral/35", tagColor:"bg-coral/15 text-coral",
    desc:"8-week intensive. Earn a certificate. 90% job placement rate.",
  },
  {
    id:"4", type:"Loan",      title:"Micro-Enterprise Loan",
    org:"Elevate Credit Union", amount:"$500–$5,000", deadline:"Open", location:"US/Canada", emoji:"🏦",
    cardBg:"bg-white dark:bg-[#1a1030]", border:"border-amber/25 dark:border-amber/35", tagColor:"bg-amber/10 text-amber-700",
    desc:"0% interest for survivors. 24-month repayment terms available.",
  },
  {
    id:"5", type:"Mentorship", title:"1-on-1 Business Mentorship",
    org:"SheLeads Network", amount:"Free", deadline:"Ongoing", location:"Virtual", emoji:"🤝",
    cardBg:"bg-white dark:bg-[#1a1030]", border:"border-rose-200 dark:border-rose-700/40", tagColor:"bg-rose-100 text-rose-600",
    desc:"Matched with experienced women entrepreneurs. 6-month programme.",
  },
];

const STATS = [
  { value:"$2.1M", label:"Grants Distributed", emoji:"💰" },
  { value:"4,200", label:"Jobs Matched",        emoji:"💼" },
  { value:"680",   label:"Businesses Started",  emoji:"🚀" },
];

export default function EconomicEmpowerment() {
  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      {/* Bold teal header */}
      <div className="bg-gradient-to-br from-[#0E9A9A] to-[#0a7a7a] px-5 pt-12 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3" />
        <div className="relative z-10 flex items-start justify-between mb-4">
          <div>
            <p className="text-white/80 text-sm font-medium">Build your future</p>
            <h1 className="text-xl font-bold text-white font-display">Economic Empowerment</h1>
          </div>
          <ThemeToggle dark />
        </div>
        <div className="grid grid-cols-3 gap-2 relative z-10">
          {STATS.map(s => (
            <div key={s.label} className="bg-black/20 backdrop-blur-sm rounded-2xl p-3 text-center border border-white/15 animate-fade-up">
              <p className="text-lg">{s.emoji}</p>
              <p className="text-base font-bold text-white font-display">{s.value}</p>
              <p className="text-[10px] text-white/70 leading-tight mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* Quick links */}
        <div className="grid grid-cols-4 gap-2 mb-5 animate-fade-up" style={{animationDelay:"0.05s"}}>
          {[
            { icon:<DollarSign size={18}/>, label:"Grants",     color:"text-teal",   bg:"bg-teal/10 dark:bg-teal/20"     },
            { icon:<Briefcase size={18}/>,  label:"Jobs",       color:"text-violet", bg:"bg-violet/10 dark:bg-violet/20" },
            { icon:<BookOpen size={18}/>,   label:"Training",   color:"text-coral",  bg:"bg-coral/10 dark:bg-coral/20"   },
            { icon:<TrendingUp size={18}/>, label:"Mentorship", color:"text-amber",  bg:"bg-amber/10 dark:bg-amber/20"   },
          ].map(q => (
            <button key={q.label} onClick={() => cs(q.label)}
              className={`${q.bg} rounded-xl py-3 flex flex-col items-center gap-1.5 hover:opacity-80 transition-opacity border border-violet/10 dark:border-violet/20`}>
              <span className={q.color}>{q.icon}</span>
              <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{q.label}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-4 animate-fade-up" style={{animationDelay:"0.08s"}}>
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet/40 pointer-events-none" />
          <input readOnly onClick={() => cs("Search Opportunities")}
            placeholder="Search opportunities…"
            className="w-full bg-white dark:bg-[#1a1030] border-2 border-violet/15 dark:border-violet/30 rounded-2xl py-3 pl-10 pr-4 text-sm placeholder:text-violet/40 cursor-pointer text-slate-700 dark:text-slate-300 outline-none" />
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-5 animate-fade-up" style={{animationDelay:"0.1s"}}>
          {CATS.map((cat, i) => (
            <button key={cat} onClick={() => i > 0 && cs("Filter: " + cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all ${
                i === 0
                  ? "bg-violet-gradient text-white shadow-sm"
                  : "bg-white dark:bg-[#1a1030] border-2 border-violet/15 dark:border-violet/30 text-violet/70 dark:text-violet-light/70 hover:border-violet/40"
              }`}>{cat}</button>
          ))}
        </div>

        {/* Opportunity cards */}
        <div className="flex flex-col gap-3 animate-fade-up" style={{animationDelay:"0.12s"}}>
          {OPPORTUNITIES.map(opp => (
            <div key={opp.id}
              className={`${opp.cardBg} rounded-2xl border-2 ${opp.border} p-4 hover:shadow-card transition-all`}>
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-lavender dark:bg-violet/15 flex items-center justify-center text-2xl flex-shrink-0">
                  {opp.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-tight">{opp.title}</p>
                    <span className={`tag ${opp.tagColor} flex-shrink-0`}>{opp.type}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{opp.org}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{opp.desc}</p>
                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <span className="text-[11px] font-bold text-teal flex items-center gap-0.5">
                      <DollarSign size={11}/>{opp.amount}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock size={10}/>Deadline: {opp.deadline}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <MapPin size={10}/>{opp.location}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-3 pt-3 border-t border-violet/5 dark:border-violet/15">
                <button onClick={() => cs("Apply: " + opp.title)}
                  className="flex-1 bg-violet-gradient text-white text-sm font-bold py-2.5 rounded-xl hover:opacity-90 transition-opacity font-display">
                  Apply Now
                </button>
                <button onClick={() => cs("More info: " + opp.title)}
                  className="w-10 h-10 border-2 border-violet/20 dark:border-violet/35 rounded-xl flex items-center justify-center text-violet dark:text-violet-light hover:bg-violet/5 transition-colors">
                  <ExternalLink size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Alert CTA */}
        <div className="mt-5 bg-violet-gradient rounded-2xl p-5 text-center animate-fade-up" style={{animationDelay:"0.2s"}}>
          <p className="text-white font-bold font-display mb-1">Never miss an opportunity</p>
          <p className="text-white/70 text-xs mb-3">Get weekly alerts for new grants, jobs &amp; programmes</p>
          <button onClick={() => cs("Enable Alerts")}
            className="bg-white text-violet font-bold text-sm px-6 py-2.5 rounded-xl hover:bg-white/90 transition-colors">
            Enable Alerts
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
