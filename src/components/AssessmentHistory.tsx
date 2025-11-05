import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { 
  TrendingDown, 
  TrendingUp, 
  Calendar,
  Activity,
  ArrowLeft,
  Loader2
} from "lucide-react";
import { projectId, publicAnonKey } from "../utils/supabase/info";

interface Assessment {
  id: string;
  userId: string;
  userInfo: any;
  score: number;
  severity: string;
  timestamp: string;
}

interface AssessmentHistoryProps {
  userId: string;
  onBack: () => void;
}

export function AssessmentHistory({ userId, onBack }: AssessmentHistoryProps) {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssessments();
  }, [userId]);

  const fetchAssessments = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-42b5f6a6/assessments/${userId}`,
        {
          headers: {
            "Authorization": `Bearer ${publicAnonKey}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch assessments");
      }

      const data = await response.json();
      setAssessments(data.assessments || []);
    } catch (error) {
      console.error("Error fetching assessments:", error);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "minimal":
        return "text-green-600 bg-green-50 border-green-200";
      case "mild":
        return "text-blue-600 bg-blue-50 border-blue-200";
      case "moderate":
        return "text-orange-600 bg-orange-50 border-orange-200";
      case "severe":
        return "text-red-600 bg-red-50 border-red-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-purple-600" />
          <p className="text-muted-foreground">Loading your assessment history...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4 py-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="outline" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex-1">
              <h2>Your Assessment History</h2>
              <p className="text-muted-foreground">Track your mental wellness journey over time</p>
            </div>
          </div>

          {assessments.length === 0 ? (
            <div className="text-center py-12">
              <Activity className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No assessments found</p>
            </div>
          ) : (
            <div className="space-y-4">
              {assessments.map((assessment, index) => {
                const prevAssessment = assessments[index + 1];
                const scoreDiff = prevAssessment 
                  ? assessment.score - prevAssessment.score 
                  : null;

                return (
                  <Card key={assessment.id} className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">
                            {new Date(assessment.timestamp).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-full border text-sm capitalize ${getSeverityColor(assessment.severity)}`}>
                            {assessment.severity}
                          </span>
                          <span className="text-sm">Score: {assessment.score} / 24</span>
                          {scoreDiff !== null && (
                            <span className={`flex items-center gap-1 text-sm ${scoreDiff > 0 ? 'text-red-600' : scoreDiff < 0 ? 'text-green-600' : 'text-gray-600'}`}>
                              {scoreDiff > 0 ? (
                                <TrendingUp className="w-4 h-4" />
                              ) : scoreDiff < 0 ? (
                                <TrendingDown className="w-4 h-4" />
                              ) : null}
                              {scoreDiff > 0 ? '+' : ''}{scoreDiff}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
