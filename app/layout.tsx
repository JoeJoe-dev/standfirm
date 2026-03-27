import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "StandFirm — Women's Empowerment & Safety",
  description: "A safe space for women to find support, community, scholarships, and economic empowerment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-lavender dark:bg-[#0f0a1e] min-h-screen font-body transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="max-w-md mx-auto min-h-screen relative">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
