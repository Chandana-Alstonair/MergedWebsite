import PolicyCard from "@/components/PolicyCard";
import { useState } from "react";

export default function Policies() {
  // todo: remove mock functionality
  const [policies, setPolicies] = useState([
    {
      id: "1",
      title: "Data Protection Policy",
      version: "2.1",
      summary: "This policy outlines the requirements for handling sensitive data, including customer information, financial records, and intellectual property. All employees must follow encryption standards and report any suspected data breaches immediately.",
      acknowledged: false,
    },
    {
      id: "2",
      title: "Password Security Policy",
      version: "3.0",
      summary: "Employees must use strong passwords with minimum 12 characters, including uppercase, lowercase, numbers, and special characters. Passwords must be changed every 90 days and cannot be reused.",
      acknowledged: true,
    },
    {
      id: "3",
      title: "Acceptable Use Policy",
      version: "1.5",
      summary: "This policy defines acceptable use of company resources including computers, networks, email, and internet access. Personal use must be limited and employees must not engage in illegal activities.",
      acknowledged: true,
    },
    {
      id: "4",
      title: "Incident Response Policy",
      version: "2.0",
      summary: "Outlines the procedures for identifying, reporting, and responding to security incidents. All employees must report suspicious activity within 1 hour of discovery.",
      acknowledged: false,
    },
  ]);

  const handleAcknowledge = (policyId: string) => {
    setPolicies(policies.map(p => 
      p.id === policyId ? { ...p, acknowledged: true } : p
    ));
  };

  const pendingCount = policies.filter(p => !p.acknowledged).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Security Policies</h1>
        <p className="text-muted-foreground">
          Review and acknowledge company security policies
          {pendingCount > 0 && ` • ${pendingCount} pending acknowledgment`}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {policies.map((policy) => (
          <PolicyCard
            key={policy.id}
            {...policy}
            onAcknowledge={() => handleAcknowledge(policy.id)}
          />
        ))}
      </div>
    </div>
  );
}
