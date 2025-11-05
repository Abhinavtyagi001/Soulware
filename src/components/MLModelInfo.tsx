import { Card } from "./ui/card";
import { Brain, Layers, TrendingUp, Zap } from "lucide-react";

export function MLModelInfo() {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-purple-600" />
        <h3 className="text-purple-900">About Our ML Model</h3>
      </div>

      <div className="space-y-4">
        {/* Model Architecture */}
        <div>
          <h4 className="text-sm mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Neural Network Architecture
          </h4>
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">Input Layer</span>
              <span className="text-xs px-2 py-1 bg-purple-200 rounded">13 features</span>
            </div>
            <div className="border-l-2 border-purple-300 ml-4 pl-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Hidden Layer 1</span>
                <span className="text-xs px-2 py-1 bg-purple-300 rounded">32 neurons + ReLU</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Dropout</span>
                <span className="text-xs px-2 py-1 bg-gray-300 rounded">20%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Hidden Layer 2</span>
                <span className="text-xs px-2 py-1 bg-purple-400 rounded">16 neurons + ReLU</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Dropout</span>
                <span className="text-xs px-2 py-1 bg-gray-300 rounded">20%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Hidden Layer 3</span>
                <span className="text-xs px-2 py-1 bg-purple-500 rounded text-white">8 neurons + ReLU</span>
              </div>
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-muted-foreground">Output Layer</span>
              <span className="text-xs px-2 py-1 bg-blue-500 text-white rounded">4 classes (Softmax)</span>
            </div>
          </div>
        </div>

        {/* Training Info */}
        <div>
          <h4 className="text-sm mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Training Details
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-gray-50 p-2 rounded">
              <span className="text-muted-foreground block">Training Samples</span>
              <span>1,000</span>
            </div>
            <div className="bg-gray-50 p-2 rounded">
              <span className="text-muted-foreground block">Epochs</span>
              <span>50</span>
            </div>
            <div className="bg-gray-50 p-2 rounded">
              <span className="text-muted-foreground block">Validation Split</span>
              <span>20%</span>
            </div>
            <div className="bg-gray-50 p-2 rounded">
              <span className="text-muted-foreground block">Optimizer</span>
              <span>Adam (lr=0.001)</span>
            </div>
          </div>
        </div>

        {/* Features */}
        <div>
          <h4 className="text-sm mb-2 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Input Features
          </h4>
          <div className="text-xs space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Demographics: Age, Gender</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Lifestyle: Sleep hours, Exercise, Family size</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Assessment: 8 mental health indicators</span>
            </div>
          </div>
        </div>

        {/* Why ML */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
          <p className="text-xs text-blue-900">
            <strong>Why Machine Learning?</strong> Unlike simple threshold-based scoring, 
            our neural network learns complex patterns between lifestyle factors, demographics, 
            and mental health indicators, providing more nuanced and personalized assessments.
          </p>
        </div>
      </div>
    </Card>
  );
}
