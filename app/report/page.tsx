"use client";
import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cs } from "@/lib/comingSoon";
import { MapPin, Shield, AlertTriangle, Lock, Eye, EyeOff, Send, FileText, Heart, Phone } from "lucide-react";

const HOTLINES = [
  { name:"National DV Hotline",       number:"1-800-799-7233",    available:"24/7",       emoji:"📞", bg:"bg-rose-100 dark:bg-rose-900/30",   tagColor:"bg-rose-100 text-rose-600",  tag:"Emergency"    },
  { name:"Crisis Text Line",          number:"Text HOME to 741741",available:"24/7",       emoji:"💬", bg:"bg-violet/10 dark:bg-violet/20",    tagColor:"bg-violet/10 text-violet",   tag:"Text"         },
  { name:"RAINN Sexual Assault",      number:"1-800-656-4673",    available:"24/7",       emoji:"🛡️", bg:"bg-teal/10 dark:bg-teal/20",        tagColor:"bg-teal/15 text-teal",       tag:"Support"      },
  { name:"Suicide & Crisis Lifeline", number:"988",               available:"24/7",       emoji:"❤️", bg:"bg-amber/10 dark:bg-amber/20",      tagColor:"bg-amber/10 text-amber-700", tag:"Mental Health"},
  { name:"Legal Aid Helpline",        number:"1-800-555-0198",    available:"Mon–Fri 9–5",emoji:"⚖️", bg:"bg-blue-50 dark:bg-blue-900/20",    tagColor:"bg-blue-100 text-blue-600",  tag:"Legal"        },
];

const REPORT_TYPES = [
  { id:"dv",       label:"Domestic Violence",    emoji:"🏠", color:"border-rose-300 bg-rose-50 dark:bg-rose-900/20 dark:border-rose-700"     },
  { id:"sexual",   label:"Sexual Assault",       emoji:"🛡️", color:"border-violet/30 bg-violet/5 dark:bg-violet/15 dark:border-violet/40"   },
  { id:"stalking", label:"Stalking/Harassment",  emoji:"👁️", color:"border-amber/30 bg-amber/5 dark:bg-amber/15 dark:border-amber/40"       },
  { id:"workplace",label:"Workplace Abuse",      emoji:"💼", color:"border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-700"     },
  { id:"other",    label:"Other / Not Sure",     emoji:"💜", color:"border-teal/30 bg-teal/5 dark:bg-teal/15 dark:border-teal/40"           },
];

export default function ReportSupport() {
  const [sosActive, setSosActive]     = useState(false);
  const [sosCountdown, setSosCountdown] = useState(5);
  const [tab, setTab]                 = useState<"resources"|"report">("resources");
  const [reportType, setReportType]   = useState("");
  const [anonymous, setAnonymous]     = useState(true);
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted]     = useState(false);

  const triggerSOS = () => {
    if (sosActive) { setSosActive(false); setSosCountdown(5); return; }
    setSosActive(true);
    let count = 5;
    const iv = setInterval(() => {
      count--;
      setSosCountdown(count);
      if (count <= 0) {
        clearInterval(iv);
        setSosActive(false);
        setSosCountdown(5);
        alert("🚨 SOS Alert Sent!\n\nYour trusted contacts and local authorities have been notified with your location. Help is on the way.");
      }
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-teal/20 flex items-center justify-center mb-5 animate-scale-in">
          <Heart size={36} className="text-teal" fill="#3ECFCF" />
        </div>
        <h2 className="text-2xl font-bold text-violet-deep dark:text-violet-light font-display mb-2">Report Received</h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
          Thank you for trusting us. A trained advocate will follow up{anonymous ? " anonymously" : ""} within 24 hours. You are not alone. 💜
        </p>
        <div className="bg-teal/10 border border-teal/25 rounded-2xl p-4 w-full mb-6">
          <p className="text-sm font-bold text-teal">Reference ID: SF-2026-{Math.floor(Math.random()*90000)+10000}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Save this for follow-up</p>
        </div>
        <button onClick={() => setSubmitted(false)}
          className="w-full bg-violet-gradient text-white font-bold py-4 rounded-2xl font-display">
          Back to Safety Resources
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      {/* ── Bold dark hero header — fix #4 ── */}
      <div className="bg-[#7B1D2E] px-5 pt-12 pb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative z-10 flex items-start justify-between">
          <div>
            <p className="text-white/80 text-sm font-medium">You are not alone</p>
            <h1 className="text-xl font-bold text-white font-display mt-0.5">Report &amp; Support</h1>
            <p className="text-white/75 text-xs mt-1">Confidential help, available 24 hours a day</p>
          </div>
          <ThemeToggle dark />
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* ── SOS BUTTON — fix #2: red bg with white text & icon, clearly visible ── */}
        <div className="mb-5 animate-scale-in">
          <button onClick={triggerSOS}
            className={`w-full rounded-2xl p-5 flex items-center gap-4 transition-all ${
              sosActive
                ? "bg-red-700 shadow-[0_8px_30px_rgba(185,28,28,0.6)]"
                : "bg-red-600 hover:bg-red-700 shadow-[0_8px_30px_rgba(220,38,38,0.45)] hover:shadow-[0_8px_36px_rgba(220,38,38,0.6)]"
            } ${sosActive ? "sos-pulse" : ""}`}>
            {/* Icon: white alert on red — always visible */}
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={34} className="text-red-600" strokeWidth={2.5} />
            </div>
            <div className="flex-1 text-left">
              <p className="text-white font-bold text-xl font-display leading-tight">
                {sosActive ? `Sending SOS in ${sosCountdown}…` : "Emergency SOS"}
              </p>
              <p className="text-white/85 text-sm mt-0.5">
                {sosActive ? "Tap again to cancel" : "Alert trusted contacts & share location"}
              </p>
            </div>
            {sosActive && (
              <div className="w-11 h-11 rounded-full bg-white/20 border-2 border-white flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-lg">{sosCountdown}</span>
              </div>
            )}
          </button>
          <p className="text-xs text-slate-400 dark:text-slate-500 text-center mt-2">
            🔒 Location only shared when SOS is activated
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-white dark:bg-[#1a1030] rounded-2xl border border-violet/10 dark:border-violet/25 mb-5 shadow-sm animate-fade-up" style={{animationDelay:"0.05s"}}>
          {(["resources","report"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all font-display ${
                tab === t ? "bg-violet-gradient text-white shadow-sm" : "text-violet/60 dark:text-violet-light/60 hover:text-violet dark:hover:text-violet-light"
              }`}>
              {t === "resources" ? "📋 Resources" : "📝 File Report"}
            </button>
          ))}
        </div>

        {tab === "resources" && (
          <div className="animate-fade-up">
            {/* Safe House Locator */}
            <div className="bg-white dark:bg-[#1a1030] rounded-2xl border border-violet/10 dark:border-violet/25 p-4 mb-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal/15 flex items-center justify-center text-2xl flex-shrink-0">🏠</div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Safe House Locator</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Find shelters and safe spaces near you</p>
                </div>
                <button onClick={() => cs("Safe House Locator")}
                  className="bg-teal text-white text-xs font-bold px-3 py-2 rounded-xl hover:bg-teal/80 transition-colors flex items-center gap-1.5">
                  <MapPin size={12} /> Find
                </button>
              </div>
            </div>

            {/* Hotlines */}
            <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display mb-3">Emergency Hotlines</p>
            <div className="flex flex-col gap-2 mb-5">
              {HOTLINES.map((h, i) => (
                <div key={i} className={`${h.bg} rounded-2xl border border-violet/8 dark:border-violet/20 p-4 flex items-center gap-3`}>
                  <div className="w-11 h-11 rounded-xl bg-white dark:bg-white/10 flex items-center justify-center text-xl flex-shrink-0 shadow-sm">{h.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{h.name}</p>
                    <p className="text-xs font-bold text-violet dark:text-violet-light mt-0.5">{h.number}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      <p className="text-[11px] text-slate-400">{h.available}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-shrink-0 items-end">
                    <span className={`tag ${h.tagColor}`}>{h.tag}</span>
                    <button onClick={() => cs("Call " + h.name)}
                      className="bg-violet-gradient text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-1">
                      <Phone size={10} /> Call
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Safety Planning */}
            <div className="bg-violet/8 dark:bg-violet/15 border border-violet/20 dark:border-violet/35 rounded-2xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Shield size={18} className="text-violet" />
                </div>
                <div>
                  <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display">Create a Safety Plan</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">A personalised plan to help keep you safe. Takes 5 minutes and is completely private.</p>
                  <button onClick={() => cs("Safety Planning")}
                    className="mt-2 bg-violet text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-violet-deep transition-colors">
                    Start Planning
                  </button>
                </div>
              </div>
            </div>

            {/* Trusted contacts */}
            <div className="bg-white dark:bg-[#1a1030] rounded-2xl border border-violet/10 dark:border-violet/25 p-4 mb-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display">Trusted Contacts</p>
                <button onClick={() => cs("Add Trusted Contact")} className="text-xs text-coral font-bold hover:underline">Add Contact</button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Set up trusted contacts who will be notified when you activate SOS.</p>
              <div className="mt-3 flex gap-3">
                {["Mom","Lisa"].map(c => (
                  <button key={c} onClick={() => cs("Contact: " + c)} className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 rounded-full bg-violet/15 text-violet flex items-center justify-center font-bold text-sm">{c[0]}</div>
                    <p className="text-[10px] text-slate-500 font-medium">{c}</p>
                  </button>
                ))}
                <button onClick={() => cs("Add Contact")} className="flex flex-col items-center gap-1">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-violet/30 text-violet/50 flex items-center justify-center font-bold text-lg">+</div>
                  <p className="text-[10px] text-slate-400">Add</p>
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === "report" && (
          <div className="animate-fade-up">
            <div className="bg-teal/10 dark:bg-teal/20 border border-teal/25 dark:border-teal/35 rounded-2xl p-4 mb-4 flex gap-3">
              <Lock size={18} className="text-teal flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-teal">Your report is confidential</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">Reviewed by trained advocates only. Filing does not automatically involve police.</p>
              </div>
            </div>

            {/* Anonymous toggle */}
            <div className="bg-white dark:bg-[#1a1030] rounded-2xl border border-violet/10 dark:border-violet/25 p-4 mb-4 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${anonymous ? "bg-violet/15" : "bg-slate-100 dark:bg-white/10"}`}>
                  {anonymous ? <EyeOff size={18} className="text-violet" /> : <Eye size={18} className="text-slate-400" />}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Anonymous Report</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{anonymous ? "Your identity is hidden" : "You'll be contacted for follow-up"}</p>
                </div>
              </div>
              <button onClick={() => setAnonymous(a => !a)}
                className={`relative w-12 h-7 rounded-full transition-colors ${anonymous ? "bg-violet" : "bg-slate-200 dark:bg-slate-700"}`}>
                <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${anonymous ? "translate-x-6" : "translate-x-1"}`} />
              </button>
            </div>

            <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display mb-3">What are you reporting?</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {REPORT_TYPES.map(rt => (
                <button key={rt.id} onClick={() => setReportType(rt.id)}
                  className={`border-2 rounded-2xl p-3 flex items-center gap-2.5 transition-all text-left ${
                    reportType === rt.id ? "border-violet bg-violet/10 dark:bg-violet/20" : rt.color
                  }`}>
                  <span className="text-xl flex-shrink-0">{rt.emoji}</span>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 leading-tight">{rt.label}</span>
                </button>
              ))}
            </div>

            <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display mb-2">Tell us what happened</p>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Share as much or as little as you're comfortable with. There is no wrong way to describe what you've experienced."
              rows={5}
              className="w-full bg-white dark:bg-[#1e1438] border-2 border-violet/20 dark:border-violet/35 focus:border-violet rounded-2xl px-4 py-3 text-sm placeholder:text-violet/40 dark:text-slate-200 text-slate-700 outline-none resize-none transition-all mb-2"
            />

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <p className="text-xs font-bold text-violet/70 dark:text-violet-light/70 uppercase tracking-wider mb-1.5">Date (optional)</p>
                <input type="date" className="w-full bg-white dark:bg-[#1e1438] border-2 border-violet/15 dark:border-violet/30 rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-300 outline-none focus:border-violet transition-all" />
              </div>
              <div>
                <p className="text-xs font-bold text-violet/70 dark:text-violet-light/70 uppercase tracking-wider mb-1.5">Location (optional)</p>
                <input placeholder="City / Area" className="w-full bg-white dark:bg-[#1e1438] border-2 border-violet/15 dark:border-violet/30 rounded-xl px-3 py-2.5 text-sm text-slate-700 dark:text-slate-300 outline-none focus:border-violet transition-all placeholder:text-violet/30" />
              </div>
            </div>

            <button onClick={() => cs("Attach Evidence")}
              className="w-full border-2 border-dashed border-violet/25 dark:border-violet/35 rounded-2xl p-4 mb-5 text-center hover:border-violet/50 hover:bg-violet/5 cursor-pointer transition-all">
              <FileText size={24} className="text-violet/40 mx-auto mb-1.5" />
              <p className="text-sm font-semibold text-violet/60 dark:text-violet-light/60">Attach Evidence (optional)</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Photos, screenshots — encrypted on upload</p>
            </button>

            <button
              onClick={() => { if (reportType && description.trim()) setSubmitted(true); }}
              disabled={!reportType || !description.trim()}
              className={`w-full font-bold py-4 rounded-2xl font-display transition-all flex items-center justify-center gap-2 text-base ${
                reportType && description.trim()
                  ? "bg-violet-gradient text-white hover:opacity-90 glow-violet active:scale-[0.98]"
                  : "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"
              }`}>
              <Send size={18} /> Submit Report Securely
            </button>

            <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-3">
              Need to talk now?{" "}
              <button onClick={() => setTab("resources")} className="text-coral font-bold hover:underline">View hotlines</button>
            </p>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
