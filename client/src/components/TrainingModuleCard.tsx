import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, PlayCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface TrainingModuleCardProps {
  id: string;
  title: string;
  description: string;
  duration: string;
  progress: number;
  status: "not-started" | "in-progress" | "completed";
  imageUrl: string;
}

export default function TrainingModuleCard({
  title,
  description,
  duration,
  progress,
  status,
  imageUrl,
}: TrainingModuleCardProps) {
  const statusConfig = {
    "not-started": { label: "New", variant: "secondary" as const },
    "in-progress": { label: "In Progress", variant: "default" as const },
    completed: { label: "Completed", variant: "outline" as const },
  };

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-200">
      <div className="aspect-video w-full overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold leading-tight">{title}</h3>
          <Badge variant={statusConfig[status].variant} data-testid={`badge-status-${status}`}>
            {statusConfig[status].label}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <Clock className="h-4 w-4" />
          <span>{duration}</span>
        </div>
        {status !== "not-started" && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium" data-testid={`text-progress-${progress}`}>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" data-testid="progress-module" />
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          variant={status === "completed" ? "outline" : "default"}
          data-testid={`button-${status === "not-started" ? "start" : status === "completed" ? "review" : "continue"}`}
        >
          <PlayCircle className="h-4 w-4 mr-2" />
          {status === "not-started"
            ? "Start Module"
            : status === "completed"
            ? "Review"
            : "Continue"}
        </Button>
      </CardFooter>
    </Card>
  );
}
