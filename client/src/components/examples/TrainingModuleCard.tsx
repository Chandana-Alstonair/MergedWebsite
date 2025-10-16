import TrainingModuleCard from "../TrainingModuleCard";
import cyberAwarenessImg from "@assets/generated_images/Cybersecurity_awareness_training_illustration_20ed2dc5.png";

export default function TrainingModuleCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <TrainingModuleCard
        id="1"
        title="Cybersecurity Awareness Fundamentals"
        description="Learn the basics of cybersecurity including threat identification and best practices for staying secure online."
        duration="45 minutes"
        progress={0}
        status="not-started"
        imageUrl={cyberAwarenessImg}
      />
      <TrainingModuleCard
        id="2"
        title="Phishing Detection & Prevention"
        description="Master the art of identifying phishing attempts and protecting sensitive information from social engineering attacks."
        duration="30 minutes"
        progress={65}
        status="in-progress"
        imageUrl={cyberAwarenessImg}
      />
      <TrainingModuleCard
        id="3"
        title="Password Security Best Practices"
        description="Create and manage strong passwords to protect your accounts and organizational assets."
        duration="20 minutes"
        progress={100}
        status="completed"
        imageUrl={cyberAwarenessImg}
      />
    </div>
  );
}
