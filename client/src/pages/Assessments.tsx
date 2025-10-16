import QuizInterface from "@/components/QuizInterface";

export default function Assessments() {
  // todo: remove mock functionality
  const mockQuestion = {
    id: "1",
    question: "What is the primary purpose of multi-factor authentication (MFA)?",
    options: [
      "To make passwords more complex",
      "To add an extra layer of security beyond just a password",
      "To replace passwords entirely",
      "To encrypt data in transit",
    ],
    correctAnswer: 1,
    explanation:
      "Multi-factor authentication adds an extra layer of security by requiring multiple forms of verification, making it much harder for attackers to gain unauthorized access even if they have your password.",
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Security Assessment</h1>
        <p className="text-muted-foreground">
          Test your cybersecurity knowledge with our interactive quiz
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <QuizInterface
          question={mockQuestion}
          currentQuestion={3}
          totalQuestions={10}
        />
      </div>
    </div>
  );
}
