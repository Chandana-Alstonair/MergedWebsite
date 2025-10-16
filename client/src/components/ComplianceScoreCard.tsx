import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ComplianceScoreCardProps {
  score: number;
  trend: "up" | "down";
  trendValue: number;
  comparisonText: string;
}

export default function ComplianceScoreCard({
  score,
  trend,
  trendValue,
  comparisonText,
}: ComplianceScoreCardProps) {
  const scoreColor =
    score >= 80 ? "text-chart-3" : score >= 60 ? "text-chart-4" : "text-destructive";
  
  const TrendIcon = trend === "up" ? TrendingUp : TrendingDown;
  const trendColor = trend === "up" ? "text-chart-3" : "text-destructive";

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Compliance Score</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between mb-4">
          <div>
            <div className={`text-5xl font-bold ${scoreColor}`} data-testid="text-score">
              {score}%
            </div>
            <div className={`flex items-center gap-1 mt-2 text-sm ${trendColor}`}>
              <TrendIcon className="h-4 w-4" />
              <span data-testid={`text-trend-${trend}`}>{trendValue}% this month</span>
            </div>
          </div>
          <div className="h-20 w-20 rounded-full border-8 border-primary/20 flex items-center justify-center">
            <div className={`text-2xl font-bold ${scoreColor}`}>{score}</div>
          </div>
        </div>
        <Badge variant="secondary" className="w-full justify-center py-2" data-testid="badge-comparison">
          {comparisonText}
        </Badge>
      </CardContent>
    </Card>
  );
}
