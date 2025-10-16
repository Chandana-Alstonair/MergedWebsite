import LeaderboardTable from "@/components/LeaderboardTable";
import ComplianceScoreCard from "@/components/ComplianceScoreCard";

export default function Leaderboard() {
  // todo: remove mock functionality
  const leaderboardEntries = [
    { rank: 1, name: "Sarah Johnson", score: 98, badges: 12 },
    { rank: 2, name: "Michael Chen", score: 95, badges: 10 },
    { rank: 3, name: "Emily Rodriguez", score: 92, badges: 11 },
    { rank: 4, name: "John Smith", score: 87, badges: 8, isCurrentUser: true },
    { rank: 5, name: "Lisa Anderson", score: 85, badges: 9 },
    { rank: 6, name: "David Wilson", score: 82, badges: 7 },
    { rank: 7, name: "Jennifer Brown", score: 80, badges: 8 },
    { rank: 8, name: "Robert Taylor", score: 78, badges: 6 },
    { rank: 9, name: "Maria Garcia", score: 75, badges: 7 },
    { rank: 10, name: "James Martinez", score: 72, badges: 5 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Team Leaderboard</h1>
        <p className="text-muted-foreground">
          See how you rank against your colleagues in security training
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ComplianceScoreCard
          score={87}
          trend="up"
          trendValue={12}
          comparisonText="Above team average"
        />
      </div>

      <LeaderboardTable entries={leaderboardEntries} />
    </div>
  );
}
