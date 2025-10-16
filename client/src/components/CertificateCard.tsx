import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Share2, Award } from "lucide-react";

interface CertificateCardProps {
  id: string;
  title: string;
  completedDate: string;
  credentialCode: string;
}

export default function CertificateCard({
  title,
  completedDate,
  credentialCode,
}: CertificateCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-8 border-b relative">
        <div className="absolute top-4 right-4 opacity-10">
          <Award className="h-24 w-24" />
        </div>
        <div className="relative">
          <Badge variant="secondary" className="mb-4">
            Certificate of Completion
          </Badge>
          <h3 className="text-xl font-bold mb-2" data-testid="text-certificate-title">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">
            Completed on {completedDate}
          </p>
        </div>
      </div>
      <CardHeader className="pb-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Credential ID</span>
            <code className="font-mono text-xs bg-muted px-2 py-1 rounded" data-testid="text-credential-code">
              {credentialCode}
            </code>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => console.log("Download certificate")}
          data-testid="button-download"
        >
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => console.log("Share certificate")}
          data-testid="button-share"
        >
          <Share2 className="h-4 w-4 mr-2" />
          Share
        </Button>
      </CardContent>
    </Card>
  );
}
