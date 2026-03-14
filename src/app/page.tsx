import Link from "next/link";
import { 
  PiggyBank, 
  Wallet, 
  LineChart, 
  Bitcoin,
  ArrowRight
} from "lucide-react";

export default function Home() {
  const assets = [
    {
      name: "Savings",
      description: "Low risk, low yield. Best for emergency funds.",
      href: "/savings",
      icon: <PiggyBank className="w-8 h-8" />,
      color: "bg-emerald-500",
      risk: "Low",
    },
    {
      name: "Bonds",
      description: "Stable returns, moderate lock-in. Good for capital preservation.",
      href: "/bonds",
      icon: <Wallet className="w-8 h-8" />,
      color: "bg-blue-500",
      risk: "Medium-Low",
    },
    {
      name: "Index Funds",
      description: "Market-average returns. Essential for long-term growth.",
      href: "/index-funds",
      icon: <LineChart className="w-8 h-8" />,
      color: "bg-indigo-500",
      risk: "Medium",
    },
    {
      name: "Crypto",
      description: "High volatility, high potential rewards. Speculative investment.",
      href: "/crypto",
      icon: <Bitcoin className="w-8 h-8" />,
      color: "bg-amber-500",
      risk: "High",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight">FinRisk Overview</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Select an asset class below to explore its risk profile and project potential long-term returns.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {assets.map((asset) => (
          <Link href={asset.href} key={asset.name} className="group block h-full">
            <div className="flex h-full flex-col justify-between rounded-xl border border-border/50 bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-border">
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-xl text-white shadow-sm mb-4 ${asset.color}`}>
                  {asset.icon}
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground">
                  Risk: {asset.risk}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {asset.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {asset.description}
                </p>
              </div>
              <div className="flex items-center text-sm font-medium text-primary mt-auto">
                Explore Profile
                <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
