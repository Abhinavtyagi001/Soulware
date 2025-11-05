import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Brain, CheckCircle, Loader2 } from "lucide-react";
import { getMLModel } from "../utils/ml-model";

export function MLLoadingIndicator() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const checkModel = async () => {
      const model = getMLModel();
      
      // Simulate progress for visual feedback
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return prev;
          return prev + 10;
        });
      }, 100);

      // Wait for model to be ready
      const checkReady = setInterval(() => {
        if (model.isReady()) {
          setProgress(100);
          clearInterval(checkReady);
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
        }
      }, 100);
    };

    checkModel();
  }, []);

  if (!isLoading) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="p-4 bg-purple-50 border-purple-200 shadow-lg">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Loader2 className="w-5 h-5 text-purple-600 animate-spin" />
            <div>
              <p className="text-sm text-purple-900">Loading ML Model</p>
              <p className="text-xs text-purple-700">Training neural network...</p>
            </div>
          </div>
          <div className="w-48">
            <div className="w-full bg-purple-200 rounded-full h-2">
              <div 
                className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-purple-700 mt-1 text-right">{progress}%</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
