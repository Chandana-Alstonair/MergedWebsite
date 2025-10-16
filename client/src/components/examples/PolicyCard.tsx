import PolicyCard from "../PolicyCard";
import { useState } from "react";

export default function PolicyCardExample() {
  const [acknowledged1, setAcknowledged1] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <PolicyCard
        id="1"
        title="Data Protection Policy"
        version="2.1"
        summary="This policy outlines the requirements for handling sensitive data, including customer information, financial records, and intellectual property. All employees must follow encryption standards and report any suspected data breaches immediately."
        acknowledged={acknowledged1}
        onAcknowledge={() => setAcknowledged1(true)}
      />
      <PolicyCard
        id="2"
        title="Password Security Policy"
        version="3.0"
        summary="Employees must use strong passwords with minimum 12 characters, including uppercase, lowercase, numbers, and special characters. Passwords must be changed every 90 days and cannot be reused."
        acknowledged={true}
      />
    </div>
  );
}
