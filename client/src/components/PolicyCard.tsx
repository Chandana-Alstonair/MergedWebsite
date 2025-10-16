import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

interface PolicyCardProps {
  id: string;
  title: string;
  version: string;
  summary: string;
  acknowledged: boolean;
  onAcknowledge?: () => void;
}

export default function PolicyCard({
  title,
  version,
  summary,
  acknowledged,
  onAcknowledge,
}: PolicyCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <div className="p-2 rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold leading-tight" data-testid="text-policy-title">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Version {version}
              </p>
            </div>
          </div>
          {acknowledged ? (
            <Badge variant="outline" className="gap-1" data-testid="badge-acknowledged">
              <CheckCircle2 className="h-3 w-3" />
              Acknowledged
            </Badge>
          ) : (
            <Badge variant="secondary" className="gap-1" data-testid="badge-review-required">
              <AlertCircle className="h-3 w-3" />
              Review Required
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger className="flex items-center gap-2 text-sm text-primary hover-elevate px-2 py-1 rounded-md -ml-2" data-testid="button-toggle-summary">
            <ChevronDown
              className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
            {isOpen ? "Hide" : "Show"} Summary
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3">
            <p className="text-sm text-muted-foreground">{summary}</p>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
      {!acknowledged && (
        <CardFooter>
          <Button
            className="w-full"
            onClick={() => {
              console.log("Policy acknowledged");
              onAcknowledge?.();
            }}
            data-testid="button-acknowledge"
          >
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Acknowledge Policy
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
