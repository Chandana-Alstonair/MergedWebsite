import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: "critical" | "this-week" | "upcoming";
  completed: boolean;
}

interface TaskChecklistProps {
  tasks: Task[];
  onTaskToggle?: (taskId: string) => void;
  onTaskAction?: (taskId: string) => void;
}

export default function TaskChecklist({
  tasks,
  onTaskToggle,
  onTaskAction,
}: TaskChecklistProps) {
  const groupedTasks = {
    critical: tasks.filter((t) => t.priority === "critical"),
    "this-week": tasks.filter((t) => t.priority === "this-week"),
    upcoming: tasks.filter((t) => t.priority === "upcoming"),
  };

  const priorityConfig = {
    critical: { label: "Critical", color: "text-destructive" },
    "this-week": { label: "This Week", color: "text-chart-4" },
    upcoming: { label: "Upcoming", color: "text-muted-foreground" },
  };

  const getDueDateBadge = (dueDate: string, priority: string) => {
    const variant =
      priority === "critical"
        ? "destructive"
        : priority === "this-week"
        ? "secondary"
        : "outline";
    return (
      <Badge variant={variant as any} className="text-xs">
        {dueDate}
      </Badge>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">My Tasks</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {Object.entries(groupedTasks).map(([priority, priorityTasks]) => {
          if (priorityTasks.length === 0) return null;
          
          return (
            <div key={priority} className="space-y-3">
              <h4
                className={`text-sm font-medium ${priorityConfig[priority as keyof typeof priorityConfig].color}`}
              >
                {priorityConfig[priority as keyof typeof priorityConfig].label}
              </h4>
              <div className="space-y-3">
                {priorityTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-start gap-3 p-3 rounded-lg hover-elevate"
                    data-testid={`task-${task.id}`}
                  >
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => {
                        console.log(`Task ${task.id} toggled`);
                        onTaskToggle?.(task.id);
                      }}
                      className="mt-1"
                      data-testid={`checkbox-task-${task.id}`}
                    />
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          task.completed
                            ? "line-through text-muted-foreground"
                            : ""
                        }`}
                      >
                        {task.title}
                      </p>
                      <div className="mt-1">
                        {getDueDateBadge(task.dueDate, task.priority)}
                      </div>
                    </div>
                    {!task.completed && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          console.log(`Start task ${task.id}`);
                          onTaskAction?.(task.id);
                        }}
                        data-testid={`button-start-${task.id}`}
                      >
                        Start
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
