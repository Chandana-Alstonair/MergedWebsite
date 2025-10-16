import CertificateCard from "../CertificateCard";

export default function CertificateCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <CertificateCard
        id="1"
        title="Cybersecurity Awareness Fundamentals"
        completedDate="March 15, 2025"
        credentialCode="CERT-2025-CYB-001"
      />
      <CertificateCard
        id="2"
        title="Phishing Detection & Prevention"
        completedDate="March 10, 2025"
        credentialCode="CERT-2025-PHI-042"
      />
    </div>
  );
}
