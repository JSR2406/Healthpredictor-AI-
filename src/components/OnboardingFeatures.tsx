import { Button } from "./ui/button";
import { Activity, Watch, Bell, Check } from "lucide-react";

interface OnboardingFeaturesProps {
  currentStep: number;
  onNext: () => void;
  onSkip: () => void;
}

export function OnboardingFeatures({ currentStep, onNext, onSkip }: OnboardingFeaturesProps) {
  const features = [
    {
      title: "Real-Time Health Monitoring",
      description: "AI analyzes your health data 24/7 to predict disease risks before symptoms appear",
      benefits: [
        "50+ disease predictions",
        "Daily risk updates",
        "Personalized insights"
      ],
      icon: Activity,
      color: "#2196F3"
    },
    {
      title: "Connect All Your Devices",
      description: "Seamlessly sync data from smartwatches, fitness trackers, and medical devices",
      devices: ["Apple Watch", "Fitbit", "BP Monitor", "Glucose Meter", "Weight Scale", "Bluetooth"],
      icon: Watch,
      color: "#4CAF50"
    },
    {
      title: "Smart Health Alerts",
      description: "Get notified immediately when risk levels change or intervention is needed",
      alerts: [
        { icon: "⚠️", text: "Risk increase detected" },
        { icon: "✓", text: "Goal achieved" },
        { icon: "📅", text: "Screening reminder" }
      ],
      icon: Bell,
      color: "#FF9800"
    }
  ];

  const feature = features[currentStep];
  const Icon = feature.icon;

  return (
    <div className="h-screen w-full bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        {/* Progress dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentStep ? 'bg-[#2196F3] w-6' : 'bg-[#E0E0E0]'
              }`}
            />
          ))}
        </div>
        
        <button
          onClick={onSkip}
          className="text-[#757575] hover:text-[#424242]"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
        {/* Illustration */}
        <div 
          className="w-64 h-64 rounded-full flex items-center justify-center mb-8"
          style={{ backgroundColor: `${feature.color}15` }}
        >
          <div 
            className="w-48 h-48 rounded-full flex items-center justify-center"
            style={{ backgroundColor: `${feature.color}25` }}
          >
            <Icon className="w-24 h-24" style={{ color: feature.color }} />
          </div>
        </div>

        {/* Text Content */}
        <h2 className="mb-4 text-center">{feature.title}</h2>
        <p className="text-center text-[#757575] mb-8 max-w-sm">
          {feature.description}
        </p>

        {/* Feature-specific content */}
        {feature.benefits && (
          <div className="space-y-3 mb-8">
            {feature.benefits.map((benefit, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#4CAF50] flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-[#424242]">{benefit}</span>
              </div>
            ))}
          </div>
        )}

        {feature.devices && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            {feature.devices.map((device, i) => (
              <div
                key={i}
                className="w-20 h-20 rounded-2xl bg-[#F5F5F5] flex items-center justify-center"
              >
                <span className="text-xs text-center text-[#757575] px-2">{device}</span>
              </div>
            ))}
          </div>
        )}

        {feature.alerts && (
          <div className="space-y-3 w-full max-w-sm mb-8">
            {feature.alerts.map((alert, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-xl bg-[#F5F5F5]"
              >
                <span className="text-2xl">{alert.icon}</span>
                <span className="text-[#424242]">{alert.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Button */}
      <div className="p-6">
        <Button
          onClick={onNext}
          className="w-full h-12 bg-[#2196F3] hover:bg-[#1565C0] text-white rounded-xl"
        >
          {currentStep === 2 ? 'Get Started' : 'Next'}
        </Button>
      </div>
    </div>
  );
}
