import { 
  CheckCircle2, 
  AlertCircle, 
  Activity, 
  Heart, 
  Moon, 
  Users, 
  Utensils,
  Phone,
  Brain,
  TrendingUp,
  Calendar
} from "lucide-react";
import { UserInfo } from "./OnboardingForm";

interface DetailedReportProps {
  userInfo: UserInfo;
  score: number;
  responses: number[];
  severity: "minimal" | "mild" | "moderate" | "severe";
  timestamp: string;
  mlPrediction?: {
    severity: string;
    confidence: number;
    probabilities: { [key: string]: number };
    riskFactors: string[];
  };
}

export function DetailedReport({ userInfo, score, responses, severity, timestamp, mlPrediction }: DetailedReportProps) {
  const maxScore = 36; // 12 questions * 3 max score each
  const scorePercentage = (score / maxScore) * 100;

  const severityConfig = {
    minimal: {
      title: "Minimal Symptoms",
      color: "#10b981",
      icon: CheckCircle2,
      description: "Your responses indicate minimal mental health concerns.",
    },
    mild: {
      title: "Mild Symptoms",
      color: "#3b82f6",
      icon: Activity,
      description: "Your responses indicate mild symptoms.",
    },
    moderate: {
      title: "Moderate Symptoms",
      color: "#f97316",
      icon: AlertCircle,
      description: "Your responses indicate moderate symptoms.",
    },
    severe: {
      title: "Severe Symptoms",
      color: "#ef4444",
      icon: AlertCircle,
      description: "Your responses indicate severe symptoms requiring professional attention.",
    },
  };

  const config = severityConfig[severity];
  const Icon = config.icon;

  // Calculate category scores based on 12 questions
  const categoryScores = {
    mood: (responses[0] || 0) + (responses[1] || 0) + (responses[5] || 0), // Questions 1, 2, potentially 6
    anxiety: (responses[2] || 0) + (responses[3] || 0) + (responses[4] || 0), // Questions 3, 4, 5
    stress: (responses[8] || 0) + (responses[9] || 0) + (responses[10] || 0), // Questions 9, 10, 11
    social: (responses[6] || 0) + (responses[7] || 0), // Questions 7, 8
    sleep: responses[11] || 0, // Question 12
  };

  const recommendations = {
    minimal: [
      "Maintain regular exercise routine (30+ minutes, 3-5 times per week)",
      "Continue prioritizing sleep hygiene (7-9 hours per night)",
      "Stay socially connected with friends and family",
      "Practice daily mindfulness or meditation (10-15 minutes)",
      "Maintain balanced nutrition and limit caffeine/alcohol",
    ],
    mild: [
      "Increase physical activity to 30 minutes daily",
      "Establish consistent sleep schedule with bedtime routine",
      "Practice stress management techniques (deep breathing, yoga)",
      "Consider journaling to process emotions",
      "Limit screen time before bed",
      "Engage in hobbies and activities you enjoy",
    ],
    moderate: [
      "Schedule appointment with a mental health professional",
      "Consider Cognitive Behavioral Therapy (CBT)",
      "Maintain structured daily routine",
      "Regular exercise (proven effective for moderate symptoms)",
      "Build and utilize support network",
      "Practice self-compassion and positive self-talk",
      "Monitor and limit alcohol consumption",
    ],
    severe: [
      "Seek immediate professional mental health support",
      "Contact crisis helpline if experiencing distressing thoughts",
      "Schedule urgent appointment with psychiatrist or therapist",
      "Inform trusted family member or friend about your situation",
      "Consider medication evaluation with healthcare provider",
      "Create safety plan with professional guidance",
    ],
  };

  return (
    <div 
      className="bg-white mx-auto a4-report" 
      id="report-content"
    >
      {/* Header */}
      <div className="border-b-2 pb-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-lg">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl">Soulware Assessment Report</h1>
            <p className="text-muted-foreground mt-1">Confidential Wellness Evaluation</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>Generated on: {new Date(timestamp).toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</span>
        </div>
      </div>

      {/* Personal Information */}
      <div className="mb-6">
        <h2 className="mb-4 flex items-center gap-2">
          <Users className="w-5 h-5" />
          Personal Information
        </h2>
        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-lg">
          <div>
            <p className="text-sm text-muted-foreground">Name</p>
            <p>{userInfo.name}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Age</p>
            <p>{userInfo.age} years</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Gender</p>
            <p className="capitalize">{userInfo.gender}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Occupation</p>
            <p>{userInfo.occupation}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Living Situation</p>
            <p>{userInfo.livingWith}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Family Members</p>
            <p>{userInfo.familyMembers}</p>
          </div>
        </div>
      </div>

      {/* Assessment Results */}
      <div className="mb-6">
        <h2 className="mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Assessment Results
        </h2>
        <div className="border-2 rounded-lg p-6" style={{ borderColor: config.color }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-full" style={{ backgroundColor: config.color + '20' }}>
              <Icon className="w-8 h-8" style={{ color: config.color }} />
            </div>
            <div className="flex-1">
              <h3 style={{ color: config.color }}>{config.title}</h3>
              <p className="text-muted-foreground">{config.description}</p>
              {mlPrediction && (
                <p className="text-sm text-purple-700 mt-1">
                  <strong>ML Model Confidence:</strong> {mlPrediction.confidence.toFixed(1)}%
                </p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">Total Score</p>
              <p className="text-2xl" style={{ color: config.color }}>{score} / {maxScore}</p>
              <p className="text-xs text-muted-foreground mt-1">{scorePercentage.toFixed(1)}% severity</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">Risk Level</p>
              <p className="text-2xl capitalize" style={{ color: config.color }}>{severity}</p>
              <p className="text-xs text-muted-foreground mt-1">AI-enhanced assessment</p>
            </div>
          </div>
        </div>
      </div>

      {/* ML Analysis Results */}
      {mlPrediction && (
        <div className="mb-6">
          <h2 className="mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Machine Learning Analysis
          </h2>
          <div className="border rounded-lg p-6 bg-purple-50">
            <div className="mb-4">
              <p className="text-sm mb-3">
                <strong>Neural Network Model:</strong> The assessment uses a trained deep learning model 
                with 3 hidden layers (32→16→8 neurons) to analyze patterns in your responses and demographic data.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(mlPrediction.probabilities).map(([key, value]) => (
                  <div key={key} className="bg-white p-3 rounded border">
                    <p className="text-xs text-muted-foreground capitalize">{key} Probability</p>
                    <p className="text-lg">{value.toFixed(1)}%</p>
                  </div>
                ))}
              </div>
            </div>
            
            {mlPrediction.riskFactors && mlPrediction.riskFactors.length > 0 && (
              <div className="mt-4 border-t pt-4">
                <p className="text-sm mb-2"><strong>AI-Identified Risk Factors:</strong></p>
                <ul className="space-y-1">
                  {mlPrediction.riskFactors.map((factor, index) => (
                    <li key={index} className="text-sm flex items-start gap-2">
                      <span className="text-orange-500">▸</span>
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Category Breakdown */}
      <div className="mb-6">
        <h2 className="mb-4">Symptom Category Breakdown</h2>
        <div className="space-y-3">
          <div className="border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span>Mood & Depression</span>
              <span className="text-sm">{categoryScores.mood} / 9</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" 
                style={{ width: `${(categoryScores.mood / 9) * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span>Anxiety & Worry</span>
              <span className="text-sm">{categoryScores.anxiety} / 9</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" 
                style={{ width: `${(categoryScores.anxiety / 9) * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span>Stress & Overwhelm</span>
              <span className="text-sm">{categoryScores.stress} / 9</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" 
                style={{ width: `${(categoryScores.stress / 9) * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span>Social Connection</span>
              <span className="text-sm">{categoryScores.social} / 6</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" 
                style={{ width: `${(categoryScores.social / 6) * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span>Sleep Quality</span>
              <span className="text-sm">{categoryScores.sleep} / 3</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" 
                style={{ width: `${(categoryScores.sleep / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Lifestyle Factors */}
      <div className="mb-6">
        <h2 className="mb-4">Lifestyle Factors</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Moon className="w-4 h-4 text-blue-600" />
              <span className="text-sm">Sleep Duration</span>
            </div>
            <p>{userInfo.sleepHours.replace(/-/g, ' to ')} hours</p>
          </div>
          <div className="border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-green-600" />
              <span className="text-sm">Exercise Frequency</span>
            </div>
            <p>{userInfo.exerciseFrequency.replace(/-/g, ' to ')} times/week</p>
          </div>
        </div>
      </div>

      {/* Page break for print */}
      <div className="print:break-before-page"></div>

      {/* Recommendations */}
      <div className="mb-6">
        <h2 className="mb-4">Personalized Recommendations</h2>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
          <ul className="space-y-3">
            {recommendations[severity].map((rec, index) => (
              <li key={index} className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm">
                  {index + 1}
                </div>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Professional Resources (for moderate/severe) */}
      {(severity === "moderate" || severity === "severe") && (
        <div className="mb-6">
          <h2 className="mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5" />
            Professional Support Resources
          </h2>
          <div className="border-2 border-red-300 bg-red-50 rounded-lg p-6">
            {severity === "severe" && (
              <div className="mb-4 p-4 bg-red-100 border border-red-400 rounded-lg">
                <p className="text-red-900">
                  <strong>⚠️ URGENT:</strong> Based on your assessment, we strongly recommend seeking immediate professional help.
                </p>
              </div>
            )}
            <div className="space-y-4">
              <div>
                <h4>National Mental Health Helpline</h4>
                <p className="text-sm">24/7 Support: 1-800-662-4357 (SAMHSA)</p>
              </div>
              <div>
                <h4>Crisis Text Line</h4>
                <p className="text-sm">Text HOME to 741741 (Available 24/7)</p>
              </div>
              <div>
                <h4>National Suicide Prevention Lifeline</h4>
                <p className="text-sm">24/7 Support: 988 (Call or Text)</p>
              </div>
              <div>
                <h4>Treatment Locator</h4>
                <p className="text-sm">Find local mental health services: www.samhsa.gov/find-help</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Next Steps */}
      <div className="mb-6">
        <h2 className="mb-4">Recommended Next Steps</h2>
        <div className="border rounded-lg p-6 space-y-3">
          {severity === "minimal" && (
            <>
              <p>✓ Continue current wellness practices</p>
              <p>✓ Reassess in 3-6 months or if symptoms change</p>
              <p>✓ Maintain healthy lifestyle habits</p>
            </>
          )}
          {severity === "mild" && (
            <>
              <p>✓ Implement self-care strategies outlined above</p>
              <p>✓ Monitor symptoms over next 2-4 weeks</p>
              <p>✓ Consider speaking with a counselor if symptoms persist</p>
              <p>✓ Retake assessment in 1 month to track progress</p>
            </>
          )}
          {severity === "moderate" && (
            <>
              <p>⚠️ Schedule appointment with mental health professional within 1-2 weeks</p>
              <p>⚠️ Inform a trusted person about your mental health concerns</p>
              <p>⚠️ Begin implementing recommended lifestyle changes immediately</p>
              <p>⚠️ Track mood and symptoms daily</p>
            </>
          )}
          {severity === "severe" && (
            <>
              <p className="text-red-600">🚨 Contact mental health professional or crisis line immediately</p>
              <p className="text-red-600">🚨 Inform family member or trusted friend today</p>
              <p className="text-red-600">🚨 Do not delay seeking professional help</p>
              <p className="text-red-600">🚨 If experiencing distressing thoughts, call 988 now</p>
            </>
          )}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t-2 pt-6 mt-6">
        <h3 className="mb-3">Important Disclaimer</h3>
        <p className="text-sm text-muted-foreground">
          This assessment is designed for educational and screening purposes only. It is not a substitute for professional 
          medical advice, diagnosis, or treatment. The results should be discussed with a qualified healthcare provider 
          for proper evaluation and personalized treatment recommendations. If you are experiencing a mental health emergency, 
          please call 988 (Suicide & Crisis Lifeline) or go to your nearest emergency room immediately.
        </p>
        <p className="text-sm text-muted-foreground mt-3">
          This report is confidential and should be shared only with healthcare providers involved in your care.
        </p>
      </div>

      {/* Footer */}
      <div className="text-center mt-6 text-sm text-muted-foreground border-t pt-4">
        <p>Soulware • Assessment Report</p>
        <p>For questions or concerns, consult a licensed mental health professional</p>
      </div>
    </div>
  );
}
