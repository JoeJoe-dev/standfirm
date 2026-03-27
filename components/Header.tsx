"use client";
import Link from "next/link";
import { ArrowLeft, Bell } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { cs } from "@/lib/comingSoon";

interface HeaderProps {
  title: string;
  back?: string;
  showBell?: boolean;
  dark?: boolean;
  children?: React.ReactNode;
}

export function Header({ title, back, showBell, dark, children }: HeaderProps) {
  const textColor  = dark ? "text-white"          : "text-violet-deep dark:text-violet-pale";
  const btnHover   = dark ? "hover:bg-white/15"   : "hover:bg-violet/10 dark:hover:bg-white/10";
  const headerBg   = dark ? ""                    : "bg-white/90 dark:bg-[#160d2e]/90 backdrop-blur-md border-b border-violet/10 dark:border-violet/25";

  return (
    <header className={`flex items-center gap-2 px-4 h-14 sticky top-0 z-40 ${headerBg}`}>
      {back && (
        <Link href={back}
          className={`w-9 h-9 flex items-center justify-center rounded-full transition-colors flex-shrink-0 ${btnHover} ${textColor}`}>
          <ArrowLeft size={20} strokeWidth={2.5} />
        </Link>
      )}
      <h1 className={`flex-1 text-base font-bold font-display tracking-tight truncate ${textColor}`}>{title}</h1>
      {children}
      <ThemeToggle dark={dark} />
      {showBell && (
        <button
          onClick={() => cs("Notifications")}
          className={`relative w-9 h-9 flex items-center justify-center rounded-full transition-colors ${btnHover} ${textColor}`}>
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-coral" />
        </button>
      )}
    </header>
  );
}
