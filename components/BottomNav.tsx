"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, TrendingUp, BookOpen, AlertCircle } from "lucide-react";

const NAV = [
  { label: "Home",      href: "/dashboard", icon: Home       },
  { label: "Community", href: "/community", icon: Users      },
  { label: "Grow",      href: "/economic",  icon: TrendingUp },
  { label: "Learn",     href: "/learn",     icon: BookOpen   },
  { label: "Report",    href: "/report",    icon: AlertCircle},
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50">
      {/*
        Light mode: slightly off-white with a warm lavender tint — distinct from pure white cards
        but still blending with the lavender body.
        Dark mode:  deep purple-black, visually heavier than the dark body.
      */}
      <div className="
        bg-[#ece8fb] dark:bg-[#120b28]
        border-t border-violet/15 dark:border-violet/30
        px-2 py-2 flex items-center justify-around
        shadow-[0_-4px_20px_rgba(108,63,197,0.14)]
        dark:shadow-[0_-4px_24px_rgba(0,0,0,0.6)]
      ">
        {NAV.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link key={href} href={href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition-all duration-200 min-w-[52px] ${
                active
                  ? "text-violet dark:text-violet-light"
                  : "text-slate-400 dark:text-slate-500 hover:text-violet/60 dark:hover:text-violet-light/60"
              }`}>
              <span className={active ? "drop-shadow-[0_0_5px_rgba(108,63,197,0.5)]" : ""}>
                <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              </span>
              <span className={`text-[10px] font-bold tracking-wide`}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
