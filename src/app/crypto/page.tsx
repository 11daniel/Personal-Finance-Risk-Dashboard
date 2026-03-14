import { AssetDashboard } from "@/components/AssetDashboard";
import { Bitcoin } from "lucide-react";

export default function CryptoPage() {
  return (
    <AssetDashboard
      title="Cryptocurrencies"
      description="Highly volatile digital assets with massive upside potential but significant short and long-term risks."
      riskLevel={95}
      volatility={90}
      expectedReturn={25.0} // High hypothetical expected return to illustrate extreme tracking, with massive downside
      icon={<Bitcoin className="w-8 h-8" />}
      themeColor="bg-amber-500"
    />
  );
}
