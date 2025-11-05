import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Brain, Heart, MessageCircle, Shield } from "lucide-react";

interface WelcomePageProps {
  onStart: () => void;
}

export function WelcomePage({ onStart }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="max-w-4xl w-full p-8 md:p-12">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-full">
              <Brain className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <div className="space-y-3">
            <h1 className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Soulware
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your personal mental wellness assistant. We help you understand your mental health better 
              and provide personalized recommendations for a healthier mind.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 py-8">
            <div className="space-y-2">
              <div className="flex justify-center">
                <MessageCircle className="w-8 h-8 text-blue-500" />
              </div>
              <h3>Confidential Chat</h3>
              <p className="text-sm text-muted-foreground">
                Share your thoughts in a safe, judgment-free space
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-center">
                <Heart className="w-8 h-8 text-purple-500" />
              </div>
              <h3>AI Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Get personalized mental health insights and recommendations
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-center">
                <Shield className="w-8 h-8 text-pink-500" />
              </div>
              <h3>Professional Support</h3>
              <p className="text-sm text-muted-foreground">
                Receive guidance on when to seek professional help
              </p>
            </div>
          </div>

          <Button 
            onClick={onStart} 
            className="px-8 py-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            Get Started
          </Button>
        </div>
      </Card>
    </div>
  );
}
