import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Alert } from "./ui/alert";
import { Progress } from "./ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { 
  AlertCircle, 
  CheckCircle2, 
  Heart, 
  Activity, 
  Moon, 
  Users, 
  Utensils,
  Phone,
  Download,
  RefreshCw,
  FileText,
  Save,
  Brain,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { UserInfo } from "./OnboardingForm";
import { DetailedReport } from "./DetailedReport";
import { projectId, publicAnonKey } from "../utils/supabase/info";
import { toast } from "sonner@2.0.3";
import { getMLModel } from "../utils/ml-model";

interface ResultsPageProps {
  userInfo: UserInfo;
  score: number;
  responses: number[];
  onRestart: () => void;
}

export function ResultsPage({ userInfo, score, responses, onRestart }: ResultsPageProps) {
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [timestamp] = useState(new Date().toISOString());
  const [mlPrediction, setMlPrediction] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  
  const maxScore = 36; // 12 questions × 3 max score
  const scorePercentage = (score / maxScore) * 100;

  // Determine severity level (rule-based)
  const getSeverityLevel = () => {
    if (score <= 12) return "minimal";
    if (score <= 21) return "mild";
    if (score <= 27) return "moderate";
    return "severe";
  };

  const ruleBasedSeverity = getSeverityLevel();
  
  // Use ML prediction if available, otherwise fallback to rule-based
  const severity = mlPrediction?.severity || ruleBasedSeverity;

  // Run ML analysis and save assessment
  useEffect(() => {
    runMLAnalysis();
    saveAssessment();
  }, []);

  const runMLAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const model = getMLModel();
      const prediction = await model.predict(userInfo, responses);
      setMlPrediction(prediction);
      console.log('ML Prediction:', prediction);
    } catch (error) {
      console.error('Error running ML analysis:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const saveAssessment = async () => {
    try {
      const userId = `user_${userInfo.name.toLowerCase().replace(/\s+/g, '_')}_${Date.now()}`;
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-42b5f6a6/save-assessment`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({
            userId,
            userInfo,
            score,
            responses,
            severity,
            timestamp,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to save assessment");
      }

      const data = await response.json();
      console.log("Assessment saved successfully:", data);
    } catch (error) {
      console.error("Error saving assessment:", error);
      // Don't show error to user as this is background operation
    }
  };

  const handleDownloadReport = () => {
    setShowReportDialog(true);
    // Wait for dialog to render, then print
    setTimeout(() => {
      window.print();
    }, 500);
  };

  const handleViewReport = () => {
    setShowReportDialog(true);
  };

  const severityConfig = {
    minimal: {
      title: "Minimal Symptoms",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      icon: CheckCircle2,
      description: "Your responses indicate minimal mental health concerns. Keep up the good work!",
    },
    mild: {
      title: "Mild Symptoms",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      icon: Activity,
      description: "Your responses indicate mild symptoms. Some self-care strategies may be helpful.",
    },
    moderate: {
      title: "Moderate Symptoms",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      icon: AlertCircle,
      description: "Your responses indicate moderate symptoms. We recommend considering professional support.",
    },
    severe: {
      title: "Severe Symptoms",
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      icon: AlertCircle,
      description: "Your responses indicate severe symptoms. We strongly recommend seeking professional help immediately.",
    },
  };

  const config = severityConfig[severity];
  const Icon = config.icon;

  const recommendations = {
    minimal: [
      {
        icon: Activity,
        title: "Maintain Regular Exercise",
        description: "Continue with physical activities to boost endorphins and maintain mental wellness.",
      },
      {
        icon: Moon,
        title: "Prioritize Sleep",
        description: "Keep a consistent sleep schedule of 7-9 hours per night for optimal mental health.",
      },
      {
        icon: Users,
        title: "Stay Connected",
        description: "Maintain social connections with friends and family for emotional support.",
      },
      {
        icon: Heart,
        title: "Practice Mindfulness",
        description: "Try meditation or breathing exercises for 10 minutes daily to reduce stress.",
      },
    ],
    mild: [
      {
        icon: Activity,
        title: "Regular Physical Activity",
        description: "Aim for at least 30 minutes of moderate exercise 3-5 times per week to improve mood.",
      },
      {
        icon: Moon,
        title: "Improve Sleep Hygiene",
        description: "Establish a bedtime routine, avoid screens before bed, and create a comfortable sleep environment.",
      },
      {
        icon: Heart,
        title: "Stress Management Techniques",
        description: "Practice deep breathing, progressive muscle relaxation, or yoga to manage stress effectively.",
      },
      {
        icon: Utensils,
        title: "Balanced Nutrition",
        description: "Eat regular, nutritious meals. Avoid excessive caffeine and alcohol which can affect mood.",
      },
    ],
    moderate: [
      {
        icon: Phone,
        title: "Consider Therapy",
        description: "Cognitive Behavioral Therapy (CBT) or counseling can provide effective tools and support.",
      },
      {
        icon: Activity,
        title: "Structured Exercise Routine",
        description: "Engage in regular physical activity. Studies show exercise can be as effective as medication for mild-moderate depression.",
      },
      {
        icon: Users,
        title: "Build Support Network",
        description: "Reach out to trusted friends, family, or join a support group. You don't have to face this alone.",
      },
      {
        icon: Moon,
        title: "Address Sleep Issues",
        description: "If sleep problems persist, consult a healthcare provider. Good sleep is crucial for mental health recovery.",
      },
    ],
    severe: [
      {
        icon: Phone,
        title: "Seek Immediate Professional Help",
        description: "Contact a mental health professional, your doctor, or visit a mental health clinic as soon as possible.",
      },
      {
        icon: AlertCircle,
        title: "Crisis Support Available",
        description: "If you're in crisis, call emergency services or a crisis helpline. Help is available 24/7.",
      },
      {
        icon: Users,
        title: "Don't Face This Alone",
        description: "Talk to someone you trust about what you're going through. Reach out to family, friends, or a counselor.",
      },
      {
        icon: Heart,
        title: "Medication Consultation",
        description: "Discuss with a psychiatrist whether medication might be helpful alongside therapy.",
      },
    ],
  };

  const professionalResources = [
    {
      name: "National Mental Health Helpline",
      contact: "1-800-662-4357",
      available: "24/7",
    },
    {
      name: "Crisis Text Line",
      contact: "Text HOME to 741741",
      available: "24/7",
    },
    {
      name: "SAMHSA Treatment Locator",
      contact: "www.samhsa.gov/find-help",
      available: "Online Resource",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* ML Analysis Badge */}
        <div className="flex justify-center">
          <Badge variant="outline" className="px-4 py-2 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <Brain className="w-4 h-4 mr-2 text-purple-600" />
            <span className="text-purple-900">AI-Powered Analysis {isAnalyzing ? '(Processing...)' : '✓'}</span>
          </Badge>
        </div>

        {/* Header */}
        <Card className="p-6">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className={`${config.bgColor} p-4 rounded-full`}>
                <Icon className={`w-12 h-12 ${config.color}`} />
              </div>
            </div>
            <div>
              <h2 className={config.color}>{config.title}</h2>
              <p className="text-muted-foreground mt-2">{config.description}</p>
              {mlPrediction && (
                <div className="mt-3 flex items-center justify-center gap-2 text-sm text-purple-700">
                  <Sparkles className="w-4 h-4" />
                  <span>ML Confidence: {mlPrediction.confidence.toFixed(1)}%</span>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Assessment Score</span>
                <span>{score} / {maxScore}</span>
              </div>
              <Progress value={scorePercentage} className="h-3" />
            </div>
          </div>
        </Card>

        {/* ML Insights */}
        {mlPrediction && (
          <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-purple-600" />
              <h3 className="text-purple-900">AI Model Insights</h3>
            </div>
            
            {/* Probability Distribution */}
            <div className="space-y-3 mb-4">
              <p className="text-sm text-purple-800">Severity Probability Distribution:</p>
              {Object.entries(mlPrediction.probabilities).map(([key, value]: [string, any]) => (
                <div key={key} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="capitalize text-purple-900">{key}</span>
                    <span className="text-purple-700">{value.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-purple-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" 
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Risk Factors */}
            {mlPrediction.riskFactors && mlPrediction.riskFactors.length > 0 && (
              <div className="mt-4">
                <p className="text-sm text-purple-800 mb-2">Identified Risk Factors:</p>
                <div className="space-y-2">
                  {mlPrediction.riskFactors.map((factor: string, index: number) => (
                    <div key={index} className="flex items-start gap-2 text-sm text-purple-900">
                      <TrendingUp className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span>{factor}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Severe Case Alert */}
        {severity === "severe" && (
          <Alert className="border-red-300 bg-red-50">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <div className="ml-3">
              <h4 className="text-red-900">Immediate Action Recommended</h4>
              <p className="text-sm text-red-800 mt-1">
                Based on your responses, we strongly encourage you to reach out to a mental health professional 
                or contact a crisis helpline. Your mental health is important, and professional support can make 
                a significant difference.
              </p>
            </div>
          </Alert>
        )}

        {/* Personalized Recommendations */}
        <Card className="p-6">
          <h3 className="mb-4">Personalized Recommendations for You, {userInfo.name}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {recommendations[severity].map((rec, index) => {
              const RecIcon = rec.icon;
              return (
                <div key={index} className="border rounded-lg p-4 space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-100 p-2 rounded-lg">
                      <RecIcon className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm">{rec.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Lifestyle Insights */}
        <Card className="p-6">
          <h3 className="mb-4">Your Lifestyle Insights</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-blue-600" />
                <span className="text-sm">Sleep Duration</span>
              </div>
              <span className="text-sm">{userInfo.sleepHours.replace(/-/g, ' to ')}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-green-600" />
                <span className="text-sm">Exercise Frequency</span>
              </div>
              <span className="text-sm">{userInfo.exerciseFrequency.replace(/-/g, ' to ')} times/week</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-purple-600" />
                <span className="text-sm">Living Situation</span>
              </div>
              <span className="text-sm">{userInfo.livingWith}</span>
            </div>
          </div>
        </Card>

        {/* Professional Resources */}
        {(severity === "moderate" || severity === "severe") && (
          <Card className="p-6">
            <h3 className="mb-4">Professional Support Resources</h3>
            <div className="space-y-3">
              {professionalResources.map((resource, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <Phone className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-sm">{resource.name}</h4>
                    <p className="text-sm text-blue-900 mt-1">{resource.contact}</p>
                    <p className="text-xs text-blue-700 mt-1">{resource.available}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={handleViewReport}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4" />
            View Full Report
          </Button>
          <Button
            onClick={handleDownloadReport}
            variant="outline"
            className="flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download Report
          </Button>
          <Button
            onClick={onRestart}
            variant="outline"
            className="col-span-2 flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Take Assessment Again
          </Button>
        </div>
      </div>

      {/* Report Dialog */}
      <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <DialogContent className="max-w-[900px] max-h-[90vh] overflow-y-auto p-0 print:max-w-none print:w-full print:h-auto print:overflow-visible">
          <DialogHeader className="px-6 pt-6 print:hidden">
            <DialogTitle>Detailed Assessment Report</DialogTitle>
            <DialogDescription>
              Comprehensive analysis of your mental health assessment results
            </DialogDescription>
          </DialogHeader>
          <div className="px-6 pb-6 print:p-0 print:w-full print:max-w-none">
            <DetailedReport
              userInfo={userInfo}
              score={score}
              responses={responses}
              severity={severity}
              timestamp={timestamp}
              mlPrediction={mlPrediction}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
