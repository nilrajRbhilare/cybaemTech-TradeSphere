import { TrendingUp, Package, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Insight {
  icon: typeof TrendingUp;
  label: string;
  value: string;
}

export default function TradeInsights() {
  const insights: Insight[] = [
    { icon: TrendingUp, label: "Top Trending", value: "LED Lighting" },
    { icon: Package, label: "Most Searched", value: "Electronics" },
    { icon: Globe, label: "Popular Region", value: "Southeast Asia" },
  ];

  return (
    <Card data-testid="trade-insights">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">AI Trade Insights</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div key={index} className="flex items-center gap-3" data-testid={`insight-${index}`}>
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground">{insight.label}</p>
                <p className="font-semibold text-sm">{insight.value}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
