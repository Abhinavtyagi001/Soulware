import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import { Send, Bot, User } from "lucide-react";
import { UserInfo } from "./OnboardingForm";

interface Message {
  id: string;
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
}

interface Question {
  id: number;
  text: string;
  category: "mood" | "anxiety" | "stress" | "social" | "sleep" | "relationship" | "financial";
}

const generateDynamicQuestions = (userInfo: UserInfo, previousResponses: number[]): Question[] => {
  const questions: Question[] = [
    // Core questions (everyone gets these first 4)
    { id: 1, text: "Over the past two weeks, how often have you felt down, depressed, or hopeless?", category: "mood" },
    { id: 2, text: "How often have you had little interest or pleasure in doing things you usually enjoy?", category: "mood" },
    { id: 3, text: "How often have you felt nervous, anxious, or on edge?", category: "anxiety" },
    { id: 4, text: "How often have you been unable to stop or control worrying?", category: "anxiety" },
  ];

  // After 4 questions, check responses to determine next questions
  if (previousResponses.length >= 4) {
    const moodScore = previousResponses[0] + previousResponses[1];
    const anxietyScore = previousResponses[2] + previousResponses[3];

    // If high mood/anxiety scores, ask about fear and concentration
    if (moodScore >= 3 || anxietyScore >= 3) {
      questions.push({
        id: 5,
        text: "How often have you felt afraid as if something awful might happen?",
        category: "anxiety"
      });
      questions.push({
        id: 6,
        text: "How often have you had trouble concentrating on things, such as reading or watching television?",
        category: "mood"
      });
    } else {
      // If low scores, ask about general wellbeing and energy
      questions.push({
        id: 5,
        text: "How often have you felt tired or had little energy during the day?",
        category: "mood"
      });
      questions.push({
        id: 6,
        text: "How often have you felt restless or unable to relax?",
        category: "stress"
      });
    }
  }

  // Questions 7-8: Personalized relationship/social questions
  if (previousResponses.length >= 6) {
    if (userInfo.maritalStatus === "married") {
      questions.push({
        id: 7,
        text: "How often have you experienced tension or difficulties in your relationship with your spouse?",
        category: "relationship"
      });
      questions.push({
        id: 8,
        text: "How often do you feel supported and understood by your spouse?",
        category: "relationship"
      });
    } else if (userInfo.maritalStatus === "in-relationship") {
      questions.push({
        id: 7,
        text: "How often have you experienced tension or difficulties in your relationship with your partner?",
        category: "relationship"
      });
      questions.push({
        id: 8,
        text: "How often do you feel emotionally connected to your partner?",
        category: "relationship"
      });
    } else {
      questions.push({
        id: 7,
        text: "How often have you felt isolated or disconnected from others?",
        category: "social"
      });
      questions.push({
        id: 8,
        text: "How often have you felt that you have meaningful social connections?",
        category: "social"
      });
    }
  }

  // Questions 9-10: Personalized stress/work questions
  if (previousResponses.length >= 8) {
    if (userInfo.occupation.toLowerCase().includes("student")) {
      questions.push({
        id: 9,
        text: "How often have you felt overwhelmed by your academic responsibilities or studies?",
        category: "stress"
      });
      questions.push({
        id: 10,
        text: "How often have you worried about your academic performance or future career?",
        category: "stress"
      });
    } else {
      questions.push({
        id: 9,
        text: "How often have you felt overwhelmed by your work responsibilities or workload?",
        category: "stress"
      });
      questions.push({
        id: 10,
        text: "How often have you felt unable to control the important things in your work life?",
        category: "stress"
      });
    }
  }

  // Question 11: Personalized based on debt/children
  if (previousResponses.length >= 10) {
    if (userInfo.hasDebtOrLoan === "yes") {
      questions.push({
        id: 11,
        text: `How often have you felt stressed or anxious about your ${userInfo.debtOrLoanDetails || 'financial obligations'}?`,
        category: "financial"
      });
    } else if (userInfo.hasChildren === "yes") {
      questions.push({
        id: 11,
        text: "How often have you felt overwhelmed by parenting responsibilities?",
        category: "stress"
      });
    } else {
      questions.push({
        id: 11,
        text: "How often have you felt bad about yourself or that you are a failure?",
        category: "mood"
      });
    }
  }

  // Question 12: Sleep (always included as final question)
  if (previousResponses.length >= 11) {
    questions.push({
      id: 12,
      text: "How often have you had trouble falling asleep or staying asleep?",
      category: "sleep"
    });
  }

  return questions;
};

const responseOptions = [
  { text: "Not at all", score: 0 },
  { text: "Several days", score: 1 },
  { text: "More than half the days", score: 2 },
  { text: "Nearly every day", score: 3 },
];

interface AssessmentChatProps {
  userInfo: UserInfo;
  onComplete: (score: number, responses: number[]) => void;
}

export function AssessmentChat({ userInfo, onComplete }: AssessmentChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<number[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Generate initial questions (first 4)
    const initialQuestions = generateDynamicQuestions(userInfo, []);
    setQuestions(initialQuestions);
    
    // Initial greeting
    addBotMessage(
      `Hello ${userInfo.name}! I'm your mental health AI companion. I'm going to ask you 12 personalized questions about how you've been feeling recently. The questions will adapt based on your responses. Please answer honestly - there are no right or wrong answers.`
    );
  }, []);

  useEffect(() => {
    // Ask the first question once questions are loaded and greeting is shown
    if (questions.length > 0 && messages.length === 1 && currentQuestionIndex === 0) {
      setTimeout(() => {
        askCurrentQuestion();
      }, 2000);
    }
  }, [questions, messages.length, currentQuestionIndex]);

  const addBotMessage = (text: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text,
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const addUserMessage = (text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        text,
        sender: "user",
        timestamp: new Date(),
      },
    ]);
  };

  const askCurrentQuestion = () => {
    if (questions.length > 0 && currentQuestionIndex < questions.length) {
      const question = questions[currentQuestionIndex];
      addBotMessage(question.text);
    }
  };

  const handleResponse = (optionIndex: number) => {
    const option = responseOptions[optionIndex];
    addUserMessage(option.text);
    
    const newResponses = [...responses, option.score];
    setResponses(newResponses);

    // Generate next questions based on all responses so far
    const updatedQuestions = generateDynamicQuestions(userInfo, newResponses);
    setQuestions(updatedQuestions);

    if (currentQuestionIndex < 11) { // 12 questions total (0-11)
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      setTimeout(() => {
        if (nextIndex < updatedQuestions.length) {
          const question = updatedQuestions[nextIndex];
          addBotMessage(question.text);
        }
      }, 1500);
    } else {
      // Assessment complete
      setTimeout(() => {
        addBotMessage(
          "Thank you for completing the assessment. I'm analyzing your responses now..."
        );
        setTimeout(() => {
          const totalScore = newResponses.reduce((sum, score) => sum + score, 0);
          onComplete(totalScore, newResponses);
        }, 2500);
      }, 1500);
    }
  };

  const progress = ((currentQuestionIndex + 1) / 12) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="max-w-3xl w-full h-[600px] flex flex-col">
        <div className="p-4 border-b space-y-3">
          <div className="flex items-center justify-between">
            <h3>Mental Health Assessment</h3>
            <span className="text-sm text-muted-foreground">
              Question {Math.min(currentQuestionIndex + 1, 12)} of 12
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.sender === "bot"
                    ? "bg-gradient-to-br from-blue-500 to-purple-600"
                    : "bg-gray-300"
                }`}
              >
                {message.sender === "bot" ? (
                  <Bot className="w-5 h-5 text-white" />
                ) : (
                  <User className="w-5 h-5 text-gray-700" />
                )}
              </div>
              <div
                className={`max-w-[70%] rounded-lg p-3 ${
                  message.sender === "bot"
                    ? "bg-white border border-gray-200"
                    : "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                }`}
              >
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {!isTyping && currentQuestionIndex < 12 && messages.length > 1 && (
          <div className="p-4 border-t">
            <p className="text-sm mb-3 text-muted-foreground">Select your response:</p>
            <div className="grid grid-cols-2 gap-2">
              {responseOptions.map((option, index) => (
                <Button
                  key={index}
                  variant="outline"
                  onClick={() => handleResponse(index)}
                  className="justify-start h-auto py-3 hover:bg-purple-50 hover:border-purple-300"
                >
                  {option.text}
                </Button>
              ))}
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
