import StatsCard from "@/components/StatsCard";
import ComplianceScoreCard from "@/components/ComplianceScoreCard";
import TrainingModuleCard from "@/components/TrainingModuleCard";
import TaskChecklist from "@/components/TaskChecklist";
import LeaderboardTable from "@/components/LeaderboardTable";
import { BookOpen, Award, CheckCircle, Clock } from "lucide-react";
import { useState } from "react";
import cyberAwarenessImg from "@assets/generated_images/Cybersecurity_awareness_training_illustration_20ed2dc5.png";
import phishingImg from "@assets/generated_images/Phishing_simulation_training_image_7f987d0d.png";
import passwordImg from "@assets/generated_images/Password_security_training_visual_e41bd852.png";
import dataProtectionImg from "@assets/generated_images/Data_protection_training_illustration_e8ce557a.png";

export default function Dashboard() {
  // todo: remove mock functionality
  const [tasks, setTasks] = useState([
    {
      id: "1",
      title: "Complete Phishing Simulation Assessment",
      dueDate: "Due Today",
      priority: "critical" as const,
      completed: false,
    },
    {
      id: "2",
      title: "Review and Acknowledge Data Protection Policy",
      dueDate: "Due in 2 days",
      priority: "critical" as const,
      completed: false,
    },
    {
      id: "3",
      title: "Watch Password Security Training Video",
      dueDate: "Due Friday",
      priority: "this-week" as const,
      completed: false,
    },
  ]);

  const handleTaskToggle = (taskId: string) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ));
  };

  // todo: remove mock functionality
  const leaderboardEntries = [
    { rank: 1, name: "Sarah Johnson", score: 98, badges: 12 },
    { rank: 2, name: "Michael Chen", score: 95, badges: 10 },
    { rank: 3, name: "Emily Rodriguez", score: 92, badges: 11 },
    { rank: 4, name: "John Smith", score: 87, badges: 8, isCurrentUser: true },
    { rank: 5, name: "Lisa Anderson", score: 85, badges: 9 },
  ];

  // todo: remove mock functionality
  const trainingModules = [
    {
      id: "1",
      title: "Cybersecurity Awareness Fundamentals",
      description: "Learn the basics of cybersecurity including threat identification and best practices.",
      duration: "45 minutes",
      progress: 0,
      status: "not-started" as const,
      imageUrl: cyberAwarenessImg,
    },
    {
      id: "2",
      title: "Phishing Detection & Prevention",
      description: "Master identifying phishing attempts and protecting sensitive information.",
      duration: "30 minutes",
      progress: 65,
      status: "in-progress" as const,
      imageUrl: phishingImg,
    },
    {
      id: "3",
      title: "Password Security Best Practices",
      description: "Create and manage strong passwords to protect your accounts.",
      duration: "20 minutes",
      progress: 100,
      status: "completed" as const,
      imageUrl: passwordImg,
    },
    {
      id: "4",
      title: "Data Protection & Privacy",
      description: "Understand data protection regulations and privacy best practices.",
      duration: "35 minutes",
      progress: 0,
      status: "not-started" as const,
      imageUrl: dataProtectionImg,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Welcome back, John!</h1>
        <p className="text-muted-foreground">
          Track your security training progress and stay compliant
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold mb-6">Your Training</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trainingModules.map((module) => (
              <TrainingModuleCard key={module.id} {...module} />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <ComplianceScoreCard
            score={87}
            trend="up"
            trendValue={12}
            comparisonText="Above team average"
          />
          <TaskChecklist tasks={tasks} onTaskToggle={handleTaskToggle} />
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-6">Team Performance</h2>
        <LeaderboardTable entries={leaderboardEntries} />
      </div>
    </div>
  );
}
