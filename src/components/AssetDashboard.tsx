"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Info, TrendingUp, AlertTriangle } from "lucide-react";

interface AssetDashboardProps {
  title: string;
  description: string;
  riskLevel: number;
  volatility: number;
  expectedReturn: number;
  icon: React.ReactNode;
  themeColor: string;
}

export function AssetDashboard({
  title,
  description,
  riskLevel,
  volatility,
  expectedReturn,
  icon,
  themeColor,
}: AssetDashboardProps) {
  const [years, setYears] = useState([10]);
  const initialAmount = 10000;

  // Calculate Projected Returns using compound interest
  const futureValue = initialAmount * Math.pow(1 + expectedReturn / 100, years[0]);
  
  // Calculate potential range based on volatility (simplified for dashboard UX)
  const rangeMultiplier = (volatility / 100) * expectedReturn;
  const bestCase = initialAmount * Math.pow(1 + (expectedReturn + rangeMultiplier) / 100, years[0]);
  const worstCase = initialAmount * Math.pow(1 + Math.max(0, expectedReturn - rangeMultiplier) / 100, years[0]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <div className={`flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg ${themeColor}`}>
          {icon}
        </div>
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">{title}</h1>
          <p className="text-muted-foreground mt-1 text-lg">{description}</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-md border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Risk Profile
            </CardTitle>
            <CardDescription>Risk and volatility metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-sm font-medium">Risk Level</span>
                <span className="text-xs text-muted-foreground">{riskLevel}/100</span>
              </div>
              <Progress value={riskLevel} className="h-2" indicatorColor={riskLevel > 70 ? "bg-red-500" : riskLevel > 40 ? "bg-amber-500" : "bg-emerald-500"} />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <span className="text-sm font-medium">Volatility</span>
                <span className="text-xs text-muted-foreground">{volatility}/100</span>
              </div>
              <Progress value={volatility} className="h-2" indicatorColor={volatility > 70 ? "bg-purple-500" : volatility > 40 ? "bg-blue-500" : "bg-cyan-500"} />
            </div>

            <div className="rounded-lg bg-muted/50 p-4 mt-6 border border-border/50">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground d-block mb-1">What this means:</span>
                  {riskLevel < 30 ? " Very safe investment with guaranteed returns." : 
                   riskLevel < 60 ? " Balanced approach with moderate price swings." : 
                   " High possibility of short-term losses for higher long-term gains."}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
              Projected Returns
            </CardTitle>
            <CardDescription>Based on a $10,000 initial investment</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="text-center p-6 rounded-xl bg-gradient-to-b from-card to-muted border border-border/50 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Estimated Value in {years[0]} Years</p>
              <p className="text-5xl font-black tracking-tighter text-foreground">
                ${futureValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
              
              <div className="mt-4 flex justify-between px-4 text-xs font-medium text-muted-foreground">
                <span>Worst Case: ${worstCase.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                <span>Best Case: ${bestCase.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Time Horizon</label>
                <span className="text-sm font-bold bg-primary/10 text-primary px-3 py-1 rounded-full">{years[0]} Years</span>
              </div>
              <Slider
                defaultValue={[10]}
                max={30}
                min={1}
                step={1}
                value={years}
                onValueChange={(val) => setYears(Array.isArray(val) ? val as number[] : [val as number])}
                className="py-4"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>1 Year</span>
                <span>30 Years</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
