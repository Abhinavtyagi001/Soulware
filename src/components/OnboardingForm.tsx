import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select } from "./ui/select";
import { Progress } from "./ui/progress";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface UserInfo {
  name: string;
  age: string;
  gender: string;
  occupation: string;
  maritalStatus: string;
  hasChildren: string;
  childrenCount: string;
  familyMembers: string;
  livingWith: string;
  hasDebtOrLoan: string;
  debtOrLoanDetails: string;
  sleepHours: string;
  exerciseFrequency: string;
}

interface OnboardingFormProps {
  onComplete: (data: UserInfo) => void;
  onBack: () => void;
}

export function OnboardingForm({ onComplete, onBack }: OnboardingFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<UserInfo>({
    name: "",
    age: "",
    gender: "",
    occupation: "",
    maritalStatus: "",
    hasChildren: "",
    childrenCount: "",
    familyMembers: "",
    livingWith: "",
    hasDebtOrLoan: "",
    debtOrLoanDetails: "",
    sleepHours: "",
    exerciseFrequency: "",
  });

  const totalSteps = 3;
  const progress = (step / totalSteps) * 100;

  const updateField = (field: keyof UserInfo, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.name && formData.age && formData.gender;
      case 2:
        const baseStep2 = formData.occupation && formData.maritalStatus && formData.familyMembers && formData.livingWith;
        if (formData.maritalStatus === "married" || formData.maritalStatus === "in-relationship") {
          const hasChildrenCheck = formData.hasChildren;
          if (formData.hasChildren === "yes") {
            return baseStep2 && hasChildrenCheck && formData.childrenCount;
          }
          return baseStep2 && hasChildrenCheck;
        }
        return baseStep2;
      case 3:
        const baseStep3 = formData.sleepHours && formData.exerciseFrequency && formData.hasDebtOrLoan;
        if (formData.hasDebtOrLoan === "yes") {
          return baseStep3 && formData.debtOrLoanDetails;
        }
        return baseStep3;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <h2>Tell us about yourself</h2>
              <span className="text-sm text-muted-foreground">Step {step} of {totalSteps}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">What's your name?</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age">How old are you?</Label>
                  <Input
                    id="age"
                    type="number"
                    min="0"
                    placeholder="Enter your age"
                    value={formData.age}
                    onChange={(e) => {
                      const value = e.target.value;
                      // Prevent negative values
                      if (value === '' || parseFloat(value) >= 0) {
                        updateField("age", value);
                      }
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <select
                    id="gender"
                    className="flex h-10 w-full rounded-md border border-input bg-input-background px-3 py-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={formData.gender}
                    onChange={(e) => updateField("gender", e.target.value)}
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="non-binary">Non-binary</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="occupation">What do you do?</Label>
                  <Input
                    id="occupation"
                    placeholder="Student, Engineer, Teacher, etc."
                    value={formData.occupation}
                    onChange={(e) => updateField("occupation", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maritalStatus">Marital Status</Label>
                  <select
                    id="maritalStatus"
                    className="flex h-10 w-full rounded-md border border-input bg-input-background px-3 py-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={formData.maritalStatus}
                    onChange={(e) => updateField("maritalStatus", e.target.value)}
                  >
                    <option value="">Select marital status</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="in-relationship">In a Relationship</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                  </select>
                </div>

                {(formData.maritalStatus === "married" || formData.maritalStatus === "in-relationship") && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="hasChildren">Do you have children?</Label>
                      <select
                        id="hasChildren"
                        className="flex h-10 w-full rounded-md border border-input bg-input-background px-3 py-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        value={formData.hasChildren}
                        onChange={(e) => updateField("hasChildren", e.target.value)}
                      >
                        <option value="">Select</option>
                        <option value="yes">Yes</option>
                        <option value="no">No</option>
                      </select>
                    </div>

                    {formData.hasChildren === "yes" && (
                      <div className="space-y-2">
                        <Label htmlFor="childrenCount">How many children?</Label>
                        <Input
                          id="childrenCount"
                          type="number"
                          placeholder="Number of children"
                          value={formData.childrenCount}
                          onChange={(e) => updateField("childrenCount", e.target.value)}
                        />
                      </div>
                    )}
                  </>
                )}

                <div className="space-y-2">
                  <Label htmlFor="familyMembers">How many family members do you have?</Label>
                  <Input
                    id="familyMembers"
                    type="number"
                    placeholder="Number of family members"
                    value={formData.familyMembers}
                    onChange={(e) => updateField("familyMembers", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="livingWith">Who do you live with?</Label>
                  <Input
                    id="livingWith"
                    placeholder="Family, Friends, Alone, Roommates, etc."
                    value={formData.livingWith}
                    onChange={(e) => updateField("livingWith", e.target.value)}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sleepHours">How many hours do you sleep per night?</Label>
                  <select
                    id="sleepHours"
                    className="flex h-10 w-full rounded-md border border-input bg-input-background px-3 py-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={formData.sleepHours}
                    onChange={(e) => updateField("sleepHours", e.target.value)}
                  >
                    <option value="">Select hours</option>
                    <option value="less-than-4">Less than 4 hours</option>
                    <option value="4-6">4-6 hours</option>
                    <option value="6-8">6-8 hours</option>
                    <option value="8-10">8-10 hours</option>
                    <option value="more-than-10">More than 10 hours</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="exerciseFrequency">How often do you exercise?</Label>
                  <select
                    id="exerciseFrequency"
                    className="flex h-10 w-full rounded-md border border-input bg-input-background px-3 py-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={formData.exerciseFrequency}
                    onChange={(e) => updateField("exerciseFrequency", e.target.value)}
                  >
                    <option value="">Select frequency</option>
                    <option value="never">Never</option>
                    <option value="1-2">1-2 times per week</option>
                    <option value="3-4">3-4 times per week</option>
                    <option value="5-7">5-7 times per week</option>
                    <option value="daily">Daily</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hasDebtOrLoan">Do you have any debt or loans?</Label>
                  <select
                    id="hasDebtOrLoan"
                    className="flex h-10 w-full rounded-md border border-input bg-input-background px-3 py-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={formData.hasDebtOrLoan}
                    onChange={(e) => updateField("hasDebtOrLoan", e.target.value)}
                  >
                    <option value="">Select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                {formData.hasDebtOrLoan === "yes" && (
                  <div className="space-y-2">
                    <Label htmlFor="debtOrLoanDetails">Please specify (e.g., Student loan, Home loan, Credit card, etc.)</Label>
                    <Input
                      id="debtOrLoanDetails"
                      placeholder="Type of debt or loan"
                      value={formData.debtOrLoanDetails}
                      onChange={(e) => updateField("debtOrLoanDetails", e.target.value)}
                    />
                  </div>
                )}

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mt-4">
                  <p className="text-sm text-purple-900">
                    Thank you for sharing! Next, we'll ask you some questions to better understand 
                    your current mental wellness.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              {step === totalSteps ? "Start Assessment" : "Continue"}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
