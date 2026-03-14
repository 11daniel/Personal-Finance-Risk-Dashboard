import { AssetDashboard } from "@/components/AssetDashboard";
import { PiggyBank } from "lucide-react";

export default function SavingsPage() {
  return (
    <AssetDashboard
      title="High-Yield Savings"
      description="Extremely low risk with predictable, steady growth. Ideal for emergency funds and short-term goals."
      riskLevel={5}
      volatility={2}
      expectedReturn={4.5} // e.g., 4.5% APY
      icon={<PiggyBank className="w-8 h-8" />}
      themeColor="bg-emerald-500"
    />
  );
}
