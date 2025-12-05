import { useState } from "react";
import { OnboardingSplash } from "./components/OnboardingSplash";
import { OnboardingFeatures } from "./components/OnboardingFeatures";
import { OnboardingPermissions } from "./components/OnboardingPermissions";
import { SignUp } from "./components/SignUp";
import { ProfileSetup } from "./components/ProfileSetup";
import { Dashboard } from "./components/Dashboard";
import { RiskReport } from "./components/RiskReport";
import { DeviceManagement } from "./components/DeviceManagement";
import { HealthData } from "./components/HealthData";
import { Interventions } from "./components/Interventions";
import { Profile } from "./components/Profile";
import { Notifications } from "./components/Notifications";
import { Widgets } from "./components/Widgets";
import { WatchComplications } from "./components/WatchComplications";
import { AppStore } from "./components/AppStore";
import { AccessibilitySettings } from "./components/AccessibilitySettings";
import { Button } from "./components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Screen = 
  | "splash" 
  | "features" 
  | "permissions" 
  | "signup" 
  | "profile-setup" 
  | "dashboard"
  | "risk-report"
  | "devices"
  | "health-data"
  | "interventions"
  | "profile"
  | "notifications"
  | "widgets"
  | "watch"
  | "appstore"
  | "accessibility";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [featureStep, setFeatureStep] = useState(0);
  const [profileStep, setProfileStep] = useState(1);

  // Navigation functions
  const handleGetStarted = () => {
    setCurrentScreen("features");
    setFeatureStep(0);
  };

  const handleSignIn = () => {
    // For demo purposes, go directly to dashboard
    setCurrentScreen("dashboard");
  };

  const handleFeatureNext = () => {
    if (featureStep < 2) {
      setFeatureStep(featureStep + 1);
    } else {
      setCurrentScreen("permissions");
    }
  };

  const handleFeatureSkip = () => {
    setCurrentScreen("permissions");
  };

  const handlePermissionsComplete = () => {
    setCurrentScreen("signup");
  };

  const handleSignUpComplete = () => {
    setCurrentScreen("profile-setup");
    setProfileStep(1);
  };

  const handleProfileNext = () => {
    if (profileStep === 1) {
      setProfileStep(2);
    } else {
      setCurrentScreen("dashboard");
    }
  };

  const handleProfileBack = () => {
    if (profileStep === 2) {
      setProfileStep(1);
    } else {
      setCurrentScreen("signup");
    }
  };

  const handleProfileSkip = () => {
    setCurrentScreen("dashboard");
  };

  // Screen selector with navigation controls
  const renderScreen = () => {
    switch (currentScreen) {
      case "splash":
        return <OnboardingSplash onGetStarted={handleGetStarted} onSignIn={handleSignIn} />;
      case "features":
        return (
          <OnboardingFeatures
            currentStep={featureStep}
            onNext={handleFeatureNext}
            onSkip={handleFeatureSkip}
          />
        );
      case "permissions":
        return <OnboardingPermissions onComplete={handlePermissionsComplete} />;
      case "signup":
        return (
          <SignUp
            onBack={() => setCurrentScreen("permissions")}
            onSignIn={handleSignIn}
            onComplete={handleSignUpComplete}
          />
        );
      case "profile-setup":
        return (
          <ProfileSetup
            step={profileStep}
            onNext={handleProfileNext}
            onBack={handleProfileBack}
            onSkip={handleProfileSkip}
          />
        );
      case "dashboard":
        return <Dashboard />;
      case "risk-report":
        return <RiskReport />;
      case "devices":
        return <DeviceManagement />;
      case "health-data":
        return <HealthData />;
      case "interventions":
        return <Interventions />;
      case "profile":
        return <Profile />;
      case "notifications":
        return <Notifications />;
      case "widgets":
        return <Widgets />;
      case "watch":
        return <WatchComplications />;
      case "appstore":
        return <AppStore />;
      case "accessibility":
        return <AccessibilitySettings />;
      default:
        return <OnboardingSplash onGetStarted={handleGetStarted} onSignIn={handleSignIn} />;
    }
  };

  return (
    <div className="relative">
      {/* Main Screen */}
      <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen">
        {renderScreen()}
      </div>

      {/* Navigation Controls (for demo purposes) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white rounded-full shadow-2xl px-4 py-3 flex items-center gap-3 border-2 border-[#E0E0E0] z-50 max-w-[95vw] overflow-x-auto">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const screens: Screen[] = ["splash", "features", "permissions", "signup", "profile-setup", "dashboard", "risk-report", "interventions", "devices", "health-data", "notifications", "profile", "widgets", "watch", "appstore", "accessibility"];
            const currentIndex = screens.indexOf(currentScreen);
            if (currentIndex > 0) {
              const prevScreen = screens[currentIndex - 1];
              setCurrentScreen(prevScreen);
              if (prevScreen === "features") setFeatureStep(0);
              if (prevScreen === "profile-setup") setProfileStep(1);
            }
          }}
          className="h-8 w-8 p-0 flex-shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>

        <div className="flex gap-2 overflow-x-auto">
          {["Splash", "Features", "Permissions", "Sign Up", "Setup", "Dashboard", "Risks", "Actions", "Devices", "Data", "Alerts", "Profile", "Widgets", "Watch", "App Store", "A11y"].map((label, idx) => {
            const screens: Screen[] = ["splash", "features", "permissions", "signup", "profile-setup", "dashboard", "risk-report", "interventions", "devices", "health-data", "notifications", "profile", "widgets", "watch", "appstore", "accessibility"];
            const isActive = currentScreen === screens[idx];
            return (
              <button
                key={label}
                onClick={() => {
                  setCurrentScreen(screens[idx]);
                  if (screens[idx] === "features") setFeatureStep(0);
                  if (screens[idx] === "profile-setup") setProfileStep(1);
                }}
                className={`text-xs px-3 py-1.5 rounded-full transition-colors whitespace-nowrap flex-shrink-0 ${
                  isActive
                    ? 'bg-[#2196F3] text-white'
                    : 'bg-[#F5F5F5] text-[#757575] hover:bg-[#E0E0E0]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const screens: Screen[] = ["splash", "features", "permissions", "signup", "profile-setup", "dashboard", "risk-report", "interventions", "devices", "health-data", "notifications", "profile", "widgets", "watch", "appstore", "accessibility"];
            const currentIndex = screens.indexOf(currentScreen);
            if (currentIndex < screens.length - 1) {
              const nextScreen = screens[currentIndex + 1];
              setCurrentScreen(nextScreen);
              if (nextScreen === "features") setFeatureStep(0);
              if (nextScreen === "profile-setup") setProfileStep(1);
            }
          }}
          className="h-8 w-8 p-0 flex-shrink-0"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
