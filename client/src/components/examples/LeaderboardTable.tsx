import LeaderboardTable from "../LeaderboardTable";

export default function LeaderboardTableExample() {
  const mockEntries = [
    { rank: 1, name: "Sarah Johnson", score: 98, badges: 12 },
    { rank: 2, name: "Michael Chen", score: 95, badges: 10 },
    { rank: 3, name: "Emily Rodriguez", score: 92, badges: 11 },
    { rank: 4, name: "John Smith", score: 87, badges: 8, isCurrentUser: true },
    { rank: 5, name: "Lisa Anderson", score: 85, badges: 9 },
  ];

  return (
    <div className="p-6 max-w-3xl">
      <LeaderboardTable entries={mockEntries} />
    </div>
  );
}
