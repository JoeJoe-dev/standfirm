"use client";
import Link from "next/link";
import { BottomNav } from "@/components/BottomNav";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cs } from "@/lib/comingSoon";
import { Search, Plus, Heart, MessageCircle, Share2, Users, Shield } from "lucide-react";

const CIRCLES = [
  { id:"1", name:"Survivors Support",        members:1240, emoji:"💜", active:true  },
  { id:"2", name:"Young Mothers",            members:874,  emoji:"👶", active:false },
  { id:"3", name:"Career & Finance",         members:2100, emoji:"💼", active:true  },
  { id:"4", name:"Education",                members:630,  emoji:"🎓", active:false },
  { id:"5", name:"Healing Journey",          members:445,  emoji:"🌸", active:false },
];

const EXPERTS = [
  { name:"Dr. Fatima A.",   role:"Trauma Therapist",   available:true,  avatar:"F", color:"bg-violet/20 text-violet" },
  { name:"Counsel Ada N.",  role:"Family Law Attorney", available:false, avatar:"A", color:"bg-coral/20 text-coral"  },
  { name:"Sarah W.",        role:"Financial Coach",     available:true,  avatar:"S", color:"bg-teal/20 text-teal"    },
];

const POSTS = [
  {
    id:"1", author:"Amara K.", avatar:"A", avatarColor:"bg-coral/20 text-coral",
    circle:"Survivors Support", time:"2m ago", verified:true, tag:"Milestone", tagColor:"bg-coral/15 text-coral",
    content:"I finally spoke to a lawyer today through the StandFirm legal aid network. For anyone scared to reach out — please do. They are so kind. You deserve help. 💜",
    likes:142, comments:38,
  },
  {
    id:"2", author:"Dr. Priya S.", avatar:"P", avatarColor:"bg-violet/20 text-violet",
    circle:"Healing Journey", time:"15m ago", verified:true, tag:"Wellness", tagColor:"bg-violet/10 text-violet",
    content:"Reminder: Trauma responses are normal. Your body protected you. Healing is not linear — and it's not something you have to do alone. Free counselling sessions available this week. 👇",
    likes:316, comments:91,
  },
  {
    id:"3", author:"Blessing O.", avatar:"B", avatarColor:"bg-teal/20 text-teal",
    circle:"Career & Finance", time:"1h ago", verified:false, tag:"Win", tagColor:"bg-teal/15 text-teal",
    content:"Got my first freelance client!! It took 3 months of trying but the business mentorship through StandFirm was everything. Thank you to this community 🙏✨",
    likes:89, comments:22,
  },
];

export default function Community() {
  return (
    <div className="min-h-screen bg-lavender dark:bg-[#0f0a1e] pb-24">
      {/* Hero header */}
      <div className="bg-violet-gradient px-5 pt-12 pb-5">
        <div className="flex items-center justify-between mb-1">
          <div>
            <p className="text-white/70 text-sm">Your safe space</p>
            <h1 className="text-xl font-bold text-white font-display">Community Circle</h1>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => cs("Search")}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Search size={17} className="text-white" />
            </button>
            <ThemeToggle dark />
          </div>
        </div>
      </div>

      <div className="px-5 pt-4">
        {/* Search bar */}
        <div className="relative mb-5 animate-fade-up">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-violet/40 pointer-events-none" />
          <input readOnly onClick={() => cs("Search Community")} placeholder="Search posts, circles…"
            className="w-full bg-white dark:bg-[#1a1030] border-2 border-violet/15 dark:border-violet/30 rounded-2xl py-3 pl-10 pr-4 text-sm placeholder:text-violet/40 cursor-pointer text-slate-700 dark:text-slate-300 outline-none" />
        </div>

        {/* Circles */}
        <div className="mb-5 animate-fade-up" style={{animationDelay:"0.05s"}}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display">Your Circles</p>
            <button onClick={() => cs("Join New Circle")}
              className="text-xs text-coral font-bold flex items-center gap-1 hover:underline">
              <Plus size={13} /> Join New
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {CIRCLES.map(c => (
              <button key={c.id} onClick={() => cs(c.name + " Circle")}
                className="flex-shrink-0 bg-white dark:bg-[#1a1030] border-2 border-violet/15 dark:border-violet/30 rounded-2xl px-4 py-3 flex flex-col items-center gap-1.5 min-w-[90px] cursor-pointer hover:shadow-card hover:border-violet/40 transition-all">
                <span className="text-2xl">{c.emoji}</span>
                <p className="text-[11px] font-bold text-center text-slate-700 dark:text-slate-300 leading-tight">{c.name}</p>
                <div className="flex items-center gap-1">
                  <Users size={9} className="text-slate-400" />
                  <p className="text-[10px] text-slate-400">{c.members.toLocaleString()}</p>
                </div>
                {c.active && <div className="w-1.5 h-1.5 rounded-full bg-green-500" />}
              </button>
            ))}
          </div>
        </div>

        {/* Post compose */}
        <div className="bg-white dark:bg-[#1a1030] rounded-2xl border border-violet/10 dark:border-violet/25 p-4 mb-5 shadow-sm animate-fade-up" style={{animationDelay:"0.1s"}}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-violet/20 text-violet flex items-center justify-center font-bold text-sm flex-shrink-0">S</div>
            <button onClick={() => cs("Create Post")}
              className="flex-1 bg-lavender dark:bg-violet/10 rounded-xl px-4 py-2.5 text-sm text-slate-400 font-medium text-left hover:bg-violet/8 dark:hover:bg-violet/20 transition-colors border border-violet/10 dark:border-violet/25">
              Share something with the community…
            </button>
            <button onClick={() => cs("Create Post")}
              className="w-10 h-10 rounded-xl bg-violet-gradient flex items-center justify-center hover:opacity-90 transition-opacity">
              <Plus size={18} className="text-white" />
            </button>
          </div>
          <p className="text-[11px] text-violet/50 dark:text-violet-light/40 mt-2 flex items-center gap-1">
            <Shield size={11} /> Post anonymously — your identity is always protected
          </p>
        </div>

        {/* Expert Connect */}
        <div className="mb-5 animate-fade-up" style={{animationDelay:"0.12s"}}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display">Expert Connect</p>
            <button onClick={() => cs("All Experts")} className="text-xs text-coral font-bold hover:underline">See all</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {EXPERTS.map((e, i) => (
              <div key={i} className="flex-shrink-0 w-40 bg-white dark:bg-[#1a1030] rounded-2xl border border-violet/10 dark:border-violet/25 p-3 shadow-sm hover:shadow-card transition-all">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-10 h-10 rounded-full ${e.color} flex items-center justify-center font-bold text-sm flex-shrink-0`}>{e.avatar}</div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200 truncate">{e.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{e.role}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className={`flex items-center gap-1 text-[10px] font-semibold ${e.available ? "text-green-600" : "text-slate-400"}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${e.available ? "bg-green-500" : "bg-slate-300"}`} />
                    {e.available ? "Available" : "Busy"}
                  </div>
                  <button onClick={() => cs("Chat with " + e.name)}
                    className="text-[10px] font-bold text-violet bg-violet/10 dark:bg-violet/20 px-2 py-1 rounded-lg hover:bg-violet/20 transition-colors">
                    Chat
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feed */}
        <div className="animate-fade-up" style={{animationDelay:"0.15s"}}>
          <p className="text-sm font-bold text-violet-deep dark:text-violet-light font-display mb-3">Community Feed</p>
          <div className="flex flex-col gap-4">
            {POSTS.map(post => (
              <div key={post.id} className="bg-white dark:bg-[#1a1030] rounded-2xl border border-violet/8 dark:border-violet/20 p-4 shadow-sm hover:shadow-card transition-all">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-full ${post.avatarColor} flex items-center justify-center font-bold text-sm flex-shrink-0`}>
                    {post.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{post.author}</p>
                      {post.verified && <span className="text-violet text-xs">✓</span>}
                      <span className={`tag ${post.tagColor}`}>{post.tag}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">{post.circle} · {post.time}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-3">{post.content}</p>
                <div className="flex items-center gap-4 pt-2 border-t border-violet/5 dark:border-violet/10">
                  <button onClick={() => cs("Like post")}
                    className="flex items-center gap-1.5 text-slate-400 hover:text-rose-500 transition-colors">
                    <Heart size={16} /><span className="text-xs font-semibold">{post.likes}</span>
                  </button>
                  <button onClick={() => cs("Comment on post")}
                    className="flex items-center gap-1.5 text-slate-400 hover:text-violet transition-colors">
                    <MessageCircle size={16} /><span className="text-xs font-semibold">{post.comments}</span>
                  </button>
                  <button onClick={() => cs("Share post")}
                    className="flex items-center gap-1.5 text-slate-400 hover:text-teal transition-colors ml-auto">
                    <Share2 size={15} /><span className="text-xs font-semibold">Share</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
