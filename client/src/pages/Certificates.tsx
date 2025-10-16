import CertificateCard from "@/components/CertificateCard";

export default function Certificates() {
  // todo: remove mock functionality
  const certificates = [
    {
      id: "1",
      title: "Cybersecurity Awareness Fundamentals",
      completedDate: "March 15, 2025",
      credentialCode: "CERT-2025-CYB-001",
    },
    {
      id: "2",
      title: "Phishing Detection & Prevention",
      completedDate: "March 10, 2025",
      credentialCode: "CERT-2025-PHI-042",
    },
    {
      id: "3",
      title: "Password Security Best Practices",
      completedDate: "February 28, 2025",
      credentialCode: "CERT-2025-PWD-089",
    },
    {
      id: "4",
      title: "Data Protection & Privacy",
      completedDate: "February 20, 2025",
      credentialCode: "CERT-2025-DPP-156",
    },
    {
      id: "5",
      title: "Incident Response Training",
      completedDate: "January 15, 2025",
      credentialCode: "CERT-2025-IRT-203",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">My Certificates</h1>
        <p className="text-muted-foreground">
          View and download your earned training certificates
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert) => (
          <CertificateCard key={cert.id} {...cert} />
        ))}
      </div>
    </div>
  );
}
