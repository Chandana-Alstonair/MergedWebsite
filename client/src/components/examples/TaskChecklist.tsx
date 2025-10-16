import TaskChecklist from "../TaskChecklist";
import { useState } from "react";

export default function TaskChecklistExample() {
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
    {
      id: "4",
      title: "Complete Security Awareness Module",
      dueDate: "Due Next Week",
      priority: "upcoming" as const,
      completed: true,
    },
  ]);

  const handleTaskToggle = (taskId: string) => {
    setTasks(tasks.map(t => 
      t.id === taskId ? { ...t, completed: !t.completed } : t
    ));
  };

  return (
    <div className="p-6 max-w-2xl">
      <TaskChecklist tasks={tasks} onTaskToggle={handleTaskToggle} />
    </div>
  );
}
