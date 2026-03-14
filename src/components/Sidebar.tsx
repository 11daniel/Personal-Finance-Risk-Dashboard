"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LineChart,
  PiggyBank,
  Wallet,
  Bitcoin,
  LayoutDashboard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Savings", href: "/savings", icon: PiggyBank },
  { name: "Bonds", href: "/bonds", icon: Wallet },
  { name: "Index Funds", href: "/index-funds", icon: LineChart },
  { name: "Crypto", href: "/crypto", icon: Bitcoin },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col border-r bg-card/50 backdrop-blur-md px-4 py-6 text-card-foreground">
      <div className="flex items-center gap-3 px-2 mb-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm bg-gradient-to-br from-indigo-500 to-purple-600">
          <LineChart className="h-6 w-6" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold tracking-tight">FinRisk</span>
          <span className="text-xs text-muted-foreground font-medium">Dashboard</span>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary shadow-sm ring-1 ring-primary/20"
                  : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-2 py-4">
        <div className="rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-600/10 p-4 ring-1 ring-indigo-500/20">
          <h4 className="text-sm font-semibold text-foreground mb-1">Need help?</h4>
          <p className="text-xs text-muted-foreground mb-3">Check out our guide to risk assessment.</p>
          <button className="w-full rounded-md bg-background px-3 py-2 text-xs font-semibold text-foreground shadow-sm ring-1 ring-border hover:bg-muted transition-colors">
            View Guide
          </button>
        </div>
      </div>
    </div>
  );
}
