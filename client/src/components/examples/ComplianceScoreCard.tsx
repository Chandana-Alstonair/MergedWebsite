import ComplianceScoreCard from "../ComplianceScoreCard";

export default function ComplianceScoreCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <ComplianceScoreCard
        score={87}
        trend="up"
        trendValue={12}
        comparisonText="Above team average"
      />
    </div>
  );
}
