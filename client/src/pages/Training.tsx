import TrainingModuleCard from "@/components/TrainingModuleCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import cyberAwarenessImg from "@assets/generated_images/Cybersecurity_awareness_training_illustration_20ed2dc5.png";
import phishingImg from "@assets/generated_images/Phishing_simulation_training_image_7f987d0d.png";
import passwordImg from "@assets/generated_images/Password_security_training_visual_e41bd852.png";
import dataProtectionImg from "@assets/generated_images/Data_protection_training_illustration_e8ce557a.png";

export default function Training() {
  // todo: remove mock functionality
  const allModules = [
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

  const inProgress = allModules.filter((m) => m.status === "in-progress");
  const completed = allModules.filter((m) => m.status === "completed");
  const notStarted = allModules.filter((m) => m.status === "not-started");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Training Modules</h1>
        <p className="text-muted-foreground">
          Complete your cybersecurity training to enhance your skills
        </p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all">
            All ({allModules.length})
          </TabsTrigger>
          <TabsTrigger value="in-progress" data-testid="tab-in-progress">
            In Progress ({inProgress.length})
          </TabsTrigger>
          <TabsTrigger value="completed" data-testid="tab-completed">
            Completed ({completed.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allModules.map((module) => (
              <TrainingModuleCard key={module.id} {...module} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="in-progress" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inProgress.map((module) => (
              <TrainingModuleCard key={module.id} {...module} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completed.map((module) => (
              <TrainingModuleCard key={module.id} {...module} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
