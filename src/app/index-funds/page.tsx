import { AssetDashboard } from "@/components/AssetDashboard";
import { LineChart } from "lucide-react";

export default function IndexFundsPage() {
  return (
    <AssetDashboard
      title="S&P 500 Index Funds"
      description="Market-weighted portfolio offering broad exposure to top corporations. Proven long-term growth vehicle."
      riskLevel={55}
      volatility={45}
      expectedReturn={9.5}
      icon={<LineChart className="w-8 h-8" />}
      themeColor="bg-indigo-500"
    />
  );
}
