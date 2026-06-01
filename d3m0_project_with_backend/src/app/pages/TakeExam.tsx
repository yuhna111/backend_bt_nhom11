import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Label } from "../components/ui/label";
import { Progress } from "../components/ui/progress";
import { Clock, AlertCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export function TakeExam() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes in seconds
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);

  // Mock questions data
  const questions: Question[] = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    question: `Câu hỏi ${i + 1}: Trong lập trình hướng đối tượng, khái niệm nào sau đây mô tả tính chất che giấu thông tin và chỉ cho phép truy cập thông qua các phương thức công khai?`,
    options: ["Tính đóng gói (Encapsulation)", "Tính kế thừa (Inheritance)", "Tính đa hình (Polymorphism)", "Tính trừu tượng (Abstraction)"],
    correctAnswer: 0,
  }));

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAnswerChange = (questionId: number, answerIndex: number) => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const handleSubmit = () => {
    // Calculate score
    const correctAnswers = questions.filter((q) => answers[q.id] === q.correctAnswer).length;
    const score = (correctAnswers / questions.length) * 10;
    
    // Store result in localStorage for demo
    localStorage.setItem(
      `exam-result-${id}`,
      JSON.stringify({
        score: score.toFixed(1),
        correctAnswers,
        totalQuestions: questions.length,
        answers,
        questions,
      })
    );
    
    navigate(`/exams/${id}/result`);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Lập trình hướng đối tượng - Giữa kỳ</h1>
            <p className="text-gray-600 mt-1">Tổng số câu hỏi: {questions.length}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 text-[#DA251D]">
              <Clock className="w-5 h-5" />
              <span className="text-2xl font-bold">{formatTime(timeLeft)}</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">Thời gian còn lại</p>
          </div>
        </div>
        
        {/* Progress */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Đã trả lời: {answeredCount}/{questions.length}</span>
            <span>{progress.toFixed(0)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Question */}
      <Card>
        <CardHeader>
          <CardTitle>Câu hỏi {currentQuestion + 1}/{questions.length}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-lg">{questions[currentQuestion].question}</p>

          <RadioGroup
            value={answers[questions[currentQuestion].id]?.toString()}
            onValueChange={(value) => handleAnswerChange(questions[currentQuestion].id, parseInt(value))}
          >
            {questions[currentQuestion].options.map((option, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-gray-50 cursor-pointer">
                <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Điều hướng câu hỏi</h3>
          <div className="flex items-center space-x-2 text-sm">
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 rounded bg-[#DA251D]"></div>
              <span>Đã trả lời</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-4 h-4 rounded border-2 border-gray-300"></div>
              <span>Chưa trả lời</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-10 gap-2 mb-6">
          {questions.map((q, index) => (
            <button
              key={q.id}
              onClick={() => setCurrentQuestion(index)}
              className={`w-10 h-10 rounded font-medium transition-colors ${
                answers[q.id] !== undefined
                  ? "bg-[#DA251D] text-white"
                  : "border-2 border-gray-300 hover:border-[#DA251D]"
              } ${currentQuestion === index ? "ring-2 ring-[#DA251D] ring-offset-2" : ""}`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
          >
            Câu trước
          </Button>
          
          {currentQuestion === questions.length - 1 ? (
            <Button
              className="bg-[#DA251D] hover:bg-[#b51d16] text-white"
              onClick={() => setShowSubmitDialog(true)}
            >
              Nộp bài
            </Button>
          ) : (
            <Button
              className="bg-[#DA251D] hover:bg-[#b51d16] text-white"
              onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
            >
              Câu sau
            </Button>
          )}
        </div>
      </div>

      {/* Submit Dialog */}
      <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận nộp bài</AlertDialogTitle>
            <AlertDialogDescription>
              <div className="space-y-2">
                <p>Bạn đã trả lời {answeredCount}/{questions.length} câu hỏi.</p>
                {answeredCount < questions.length && (
                  <div className="flex items-start space-x-2 text-yellow-600">
                    <AlertCircle className="w-5 h-5 mt-0.5" />
                    <p>Bạn còn {questions.length - answeredCount} câu hỏi chưa trả lời. Bạn có chắc chắn muốn nộp bài?</p>
                  </div>
                )}
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Tiếp tục làm bài</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleSubmit}
              className="bg-[#DA251D] hover:bg-[#b51d16]"
            >
              Nộp bài
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
