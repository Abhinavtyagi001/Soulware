import { useState } from "react";
import { Toaster } from "./components/ui/sonner";
import { MLLoadingIndicator } from "./components/MLLoadingIndicator";
import { WelcomePage } from "./components/WelcomePage";
import { OnboardingForm, UserInfo } from "./components/OnboardingForm";
import { AssessmentChat } from "./components/AssessmentChat";
import { ResultsPage } from "./components/ResultsPage";

type AppState = "welcome" | "onboarding" | "assessment" | "results";

export default function App() {
  const [currentState, setCurrentState] = useState<AppState>("welcome");
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [assessmentScore, setAssessmentScore] = useState<number>(0);
  const [assessmentResponses, setAssessmentResponses] = useState<number[]>([]);

  const handleStart = () => {
    setCurrentState("onboarding");
  };

  const handleOnboardingComplete = (data: UserInfo) => {
    setUserInfo(data);
    setCurrentState("assessment");
  };

  const handleAssessmentComplete = (score: number, responses: number[]) => {
    setAssessmentScore(score);
    setAssessmentResponses(responses);
    setCurrentState("results");
  };

  const handleRestart = () => {
    setCurrentState("welcome");
    setUserInfo(null);
    setAssessmentScore(0);
    setAssessmentResponses([]);
  };

  return (
    <div className="size-full">
      <Toaster />
      <MLLoadingIndicator />
      {currentState === "welcome" && (
        <WelcomePage onStart={handleStart} />
      )}
      
      {currentState === "onboarding" && (
        <OnboardingForm 
          onComplete={handleOnboardingComplete}
          onBack={() => setCurrentState("welcome")}
        />
      )}
      
      {currentState === "assessment" && userInfo && (
        <AssessmentChat 
          userInfo={userInfo}
          onComplete={handleAssessmentComplete}
        />
      )}
      
      {currentState === "results" && userInfo && (
        <ResultsPage 
          userInfo={userInfo}
          score={assessmentScore}
          responses={assessmentResponses}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
