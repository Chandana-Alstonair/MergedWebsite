import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Medal, Award, Trophy } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface LeaderboardEntry {
  rank: number;
  name: string;
  score: number;
  badges: number;
  isCurrentUser?: boolean;
}

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
}

export default function LeaderboardTable({ entries }: LeaderboardTableProps) {
  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-chart-4" />;
      case 2:
        return <Medal className="h-5 w-5 text-muted-foreground" />;
      case 3:
        return <Award className="h-5 w-5 text-chart-4" />;
      default:
        return null;
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Team Leaderboard</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/30">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium">Rank</th>
                <th className="px-6 py-3 text-left text-sm font-medium">Employee</th>
                <th className="px-6 py-3 text-right text-sm font-medium">Score</th>
                <th className="px-6 py-3 text-right text-sm font-medium">Badges</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr
                  key={entry.rank}
                  className={`border-b last:border-0 hover-elevate ${
                    entry.isCurrentUser ? "bg-primary/5" : ""
                  }`}
                  data-testid={`row-user-${entry.rank}`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getMedalIcon(entry.rank) || (
                        <span className="text-sm font-medium text-muted-foreground w-5 text-center">
                          {entry.rank}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {getInitials(entry.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium" data-testid={`text-name-${entry.rank}`}>
                          {entry.name}
                          {entry.isCurrentUser && (
                            <Badge variant="secondary" className="ml-2">
                              You
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-semibold" data-testid={`text-score-${entry.rank}`}>
                      {entry.score}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-muted-foreground" data-testid={`text-badges-${entry.rank}`}>
                      {entry.badges}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
