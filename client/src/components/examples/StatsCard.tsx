import StatsCard from "../StatsCard";
import { BookOpen, Award, CheckCircle, Clock } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <StatsCard
        title="Modules Completed"
        value={8}
        icon={BookOpen}
        trend={{ value: 25, label: "from last month" }}
      />
      <StatsCard
        title="Certificates Earned"
        value={5}
        icon={Award}
        trend={{ value: 15, label: "from last month" }}
      />
      <StatsCard
        title="Tasks Completed"
        value={12}
        icon={CheckCircle}
      />
      <StatsCard
        title="Hours Trained"
        value="6.5"
        icon={Clock}
        trend={{ value: 30, label: "from last month" }}
      />
    </div>
  );
}
