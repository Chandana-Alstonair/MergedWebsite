import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizInterfaceProps {
  question: QuizQuestion;
  currentQuestion: number;
  totalQuestions: number;
  onSubmit?: (answer: number) => void;
}

export default function QuizInterface({
  question,
  currentQuestion,
  totalQuestions,
  onSubmit,
}: QuizInterfaceProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSubmit = () => {
    const answerIndex = parseInt(selectedAnswer);
    const correct = answerIndex === question.correctAnswer;
    setIsCorrect(correct);
    setSubmitted(true);
    console.log(`Answer submitted: ${correct ? "Correct" : "Incorrect"}`);
    onSubmit?.(answerIndex);
  };

  const progress = (currentQuestion / totalQuestions) * 100;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant="secondary" data-testid="text-question-counter">
              Question {currentQuestion} of {totalQuestions}
            </Badge>
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-quiz" />
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <h3 className="text-lg font-semibold leading-tight" data-testid="text-question">
          {question.question}
        </h3>

        <RadioGroup
          value={selectedAnswer}
          onValueChange={setSelectedAnswer}
          disabled={submitted}
          className="space-y-3"
        >
          {question.options.map((option, index) => (
            <div
              key={index}
              className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-colors ${
                submitted
                  ? index === question.correctAnswer
                    ? "border-chart-3 bg-chart-3/10"
                    : selectedAnswer === index.toString() && !isCorrect
                    ? "border-destructive bg-destructive/10"
                    : "border-border"
                  : selectedAnswer === index.toString()
                  ? "border-primary bg-primary/5"
                  : "border-border hover-elevate"
              }`}
              data-testid={`option-${index}`}
            >
              <RadioGroupItem value={index.toString()} id={`option-${index}`} />
              <Label
                htmlFor={`option-${index}`}
                className="flex-1 cursor-pointer font-normal"
              >
                {option}
              </Label>
              {submitted && (
                <>
                  {index === question.correctAnswer && (
                    <CheckCircle2 className="h-5 w-5 text-chart-3" />
                  )}
                  {selectedAnswer === index.toString() &&
                    !isCorrect &&
                    index !== question.correctAnswer && (
                      <XCircle className="h-5 w-5 text-destructive" />
                    )}
                </>
              )}
            </div>
          ))}
        </RadioGroup>

        {submitted && (
          <div
            className={`p-4 rounded-lg ${
              isCorrect ? "bg-chart-3/10" : "bg-destructive/10"
            }`}
          >
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-chart-3 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-medium mb-1">
                  {isCorrect ? "Correct!" : "Incorrect"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {question.explanation}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter>
        {!submitted ? (
          <Button
            className="w-full"
            disabled={!selectedAnswer}
            onClick={handleSubmit}
            data-testid="button-submit-answer"
          >
            Submit Answer
          </Button>
        ) : (
          <Button
            className="w-full"
            onClick={() => {
              console.log("Next question");
              setSubmitted(false);
              setSelectedAnswer("");
            }}
            data-testid="button-next-question"
          >
            Next Question
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
