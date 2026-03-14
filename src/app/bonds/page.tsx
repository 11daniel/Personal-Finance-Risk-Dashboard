import { AssetDashboard } from "@/components/AssetDashboard";
import { Wallet } from "lucide-react";

export default function BondsPage() {
  return (
    <AssetDashboard
      title="Government Bonds"
      description="Low to moderate risk investments offering regular coupon payments and capital preservation at maturity."
      riskLevel={15}
      volatility={10}
      expectedReturn={5.2} 
      icon={<Wallet className="w-8 h-8" />}
      themeColor="bg-blue-500"
    />
  );
}
