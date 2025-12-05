import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Progress } from "./ui/progress";
import { Camera, ArrowLeft } from "lucide-react";
import { useState } from "react";

interface ProfileSetupProps {
  step: number;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
}

export function ProfileSetup({ step, onNext, onBack, onSkip }: ProfileSetupProps) {
  const [selectedSex, setSelectedSex] = useState<string>("male");
  const [selectedLifestyle, setSelectedLifestyle] = useState({
    smoking: "never",
    alcohol: "moderate",
    exercise: "moderate",
    diet: "standard"
  });

  const [familyHistory, setFamilyHistory] = useState({
    heartDisease: false,
    diabetes: false,
    cancer: false
  });

  if (step === 1) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* Header */}
        <div className="p-4">
          <button onClick={onBack}>
            <ArrowLeft className="w-6 h-6 text-[#424242]" />
          </button>
          <Progress value={33} className="mt-4" />
        </div>

        {/* Content */}
        <div className="flex-1 px-6 overflow-y-auto pb-6">
          <h2 className="mb-2">Tell Us About Yourself</h2>
          <p className="text-[#757575] mb-8">This helps us personalize your predictions</p>

          {/* Profile Photo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-24 h-24 rounded-full bg-[#E3F2FD] flex items-center justify-center mb-2 relative">
              <Camera className="w-10 h-10 text-[#2196F3]" />
              <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#2196F3] flex items-center justify-center">
                <Camera className="w-4 h-4 text-white" />
              </div>
            </div>
            <span className="text-[#2196F3]">Add Photo</span>
          </div>

          <div className="space-y-4">
            {/* Date of Birth */}
            <div>
              <label className="block mb-2 text-sm">Date of Birth</label>
              <Input 
                type="date"
                className="h-14 rounded-xl bg-[#F5F5F5] border-0"
              />
            </div>

            {/* Biological Sex */}
            <div>
              <label className="block mb-2 text-sm">Biological Sex</label>
              <div className="grid grid-cols-3 gap-3">
                {['Male', 'Female', 'Other'].map((sex) => (
                  <button
                    key={sex}
                    onClick={() => setSelectedSex(sex.toLowerCase())}
                    className={`h-12 rounded-xl border-2 transition-colors ${
                      selectedSex === sex.toLowerCase()
                        ? 'border-[#2196F3] bg-[#E3F2FD] text-[#2196F3]'
                        : 'border-[#E0E0E0] bg-white text-[#757575]'
                    }`}
                  >
                    {sex}
                  </button>
                ))}
              </div>
            </div>

            {/* Height */}
            <div>
              <label className="block mb-2 text-sm">Height</label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Input 
                    type="number"
                    placeholder="Feet"
                    className="h-14 rounded-xl bg-[#F5F5F5] border-0"
                  />
                </div>
                <div>
                  <Input 
                    type="number"
                    placeholder="Inches"
                    className="h-14 rounded-xl bg-[#F5F5F5] border-0"
                  />
                </div>
              </div>
            </div>

            {/* Weight */}
            <div>
              <label className="block mb-2 text-sm">Weight</label>
              <div className="relative">
                <Input 
                  type="number"
                  placeholder="Enter weight"
                  className="h-14 rounded-xl bg-[#F5F5F5] border-0 pr-20"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                  <button className="px-3 py-1 rounded-lg bg-[#2196F3] text-white text-sm">
                    lbs
                  </button>
                  <button className="px-3 py-1 rounded-lg bg-white text-[#757575] text-sm">
                    kg
                  </button>
                </div>
              </div>
            </div>

            {/* Auto-calculated BMI */}
            <div className="p-4 rounded-xl bg-[#E3F2FD] flex items-center justify-between">
              <span className="text-[#424242]">BMI (Auto-calculated)</span>
              <span className="text-[#2196F3]">22.5</span>
            </div>
          </div>
        </div>

        {/* Bottom Buttons */}
        <div className="p-6 pt-0 flex gap-3">
          <Button
            variant="ghost"
            onClick={onSkip}
            className="flex-1 h-12 rounded-xl"
          >
            Skip
          </Button>
          <Button
            onClick={onNext}
            className="flex-1 h-12 bg-[#2196F3] hover:bg-[#1565C0] text-white rounded-xl"
          >
            Continue
          </Button>
        </div>
      </div>
    );
  }

  // Step 2 - Health Background
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="p-4">
        <button onClick={onBack}>
          <ArrowLeft className="w-6 h-6 text-[#424242]" />
        </button>
        <Progress value={66} className="mt-4" />
      </div>

      {/* Content */}
      <div className="flex-1 px-6 overflow-y-auto pb-6">
        <h2 className="mb-2">Health Background</h2>
        <p className="text-[#757575] mb-8">Help us understand your health history</p>

        <div className="space-y-6">
          {/* Smoking Status */}
          <div>
            <label className="block mb-3 text-sm">Smoking Status</label>
            <div className="grid grid-cols-3 gap-3">
              {['Never', 'Former', 'Current'].map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedLifestyle({...selectedLifestyle, smoking: status.toLowerCase()})}
                  className={`h-12 rounded-xl border-2 transition-colors ${
                    selectedLifestyle.smoking === status.toLowerCase()
                      ? 'border-[#2196F3] bg-[#E3F2FD] text-[#2196F3]'
                      : 'border-[#E0E0E0] bg-white text-[#757575]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Alcohol Consumption */}
          <div>
            <label className="block mb-3 text-sm">Alcohol Consumption</label>
            <div className="grid grid-cols-3 gap-3">
              {['None', 'Moderate', 'Heavy'].map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLifestyle({...selectedLifestyle, alcohol: level.toLowerCase()})}
                  className={`h-12 rounded-xl border-2 transition-colors ${
                    selectedLifestyle.alcohol === level.toLowerCase()
                      ? 'border-[#2196F3] bg-[#E3F2FD] text-[#2196F3]'
                      : 'border-[#E0E0E0] bg-white text-[#757575]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Exercise Level */}
          <div>
            <label className="block mb-3 text-sm">Exercise Level</label>
            <div className="grid grid-cols-3 gap-3">
              {['Sedentary', 'Moderate', 'Active'].map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLifestyle({...selectedLifestyle, exercise: level.toLowerCase()})}
                  className={`h-12 rounded-xl border-2 transition-colors ${
                    selectedLifestyle.exercise === level.toLowerCase()
                      ? 'border-[#2196F3] bg-[#E3F2FD] text-[#2196F3]'
                      : 'border-[#E0E0E0] bg-white text-[#757575]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Diet Type */}
          <div>
            <label className="block mb-3 text-sm">Diet Type</label>
            <div className="grid grid-cols-2 gap-3">
              {['Standard', 'Vegetarian', 'Vegan', 'Other'].map((diet) => (
                <button
                  key={diet}
                  onClick={() => setSelectedLifestyle({...selectedLifestyle, diet: diet.toLowerCase()})}
                  className={`h-12 rounded-xl border-2 transition-colors ${
                    selectedLifestyle.diet === diet.toLowerCase()
                      ? 'border-[#2196F3] bg-[#E3F2FD] text-[#2196F3]'
                      : 'border-[#E0E0E0] bg-white text-[#757575]'
                  }`}
                >
                  {diet}
                </button>
              ))}
            </div>
          </div>

          {/* Family History */}
          <div>
            <label className="block mb-3 text-sm">Family Health History</label>
            <div className="space-y-3">
              {[
                { key: 'heartDisease', label: 'Heart Disease' },
                { key: 'diabetes', label: 'Diabetes' },
                { key: 'cancer', label: 'Cancer' }
              ].map((condition) => (
                <button
                  key={condition.key}
                  onClick={() => setFamilyHistory({
                    ...familyHistory,
                    [condition.key]: !familyHistory[condition.key as keyof typeof familyHistory]
                  })}
                  className={`w-full h-14 rounded-xl border-2 px-4 flex items-center justify-between transition-colors ${
                    familyHistory[condition.key as keyof typeof familyHistory]
                      ? 'border-[#2196F3] bg-[#E3F2FD]'
                      : 'border-[#E0E0E0] bg-white'
                  }`}
                >
                  <span className={familyHistory[condition.key as keyof typeof familyHistory] ? 'text-[#2196F3]' : 'text-[#757575]'}>
                    {condition.label}
                  </span>
                  <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                    familyHistory[condition.key as keyof typeof familyHistory]
                      ? 'border-[#2196F3] bg-[#2196F3]'
                      : 'border-[#BDBDBD] bg-white'
                  }`}>
                    {familyHistory[condition.key as keyof typeof familyHistory] && (
                      <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="p-6 pt-0">
        <Button
          onClick={onNext}
          className="w-full h-12 bg-[#2196F3] hover:bg-[#1565C0] text-white rounded-xl"
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
