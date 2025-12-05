import { Button } from "./ui/button";
import { Heart, Activity, Shield } from "lucide-react";

export function OnboardingSplash({ onGetStarted, onSignIn }: { onGetStarted: () => void; onSignIn: () => void }) {
  return (
    <div className="h-screen w-full bg-gradient-to-b from-[#2196F3] to-[#E3F2FD] flex flex-col items-center justify-between px-4 py-12">
      {/* Logo and Brand */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="relative mb-8">
          {/* Abstract health icon with AI elements */}
          <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-white/30 flex items-center justify-center">
              <Heart className="w-16 h-16 text-white" fill="white" />
            </div>
          </div>
          {/* AI circuit elements */}
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white flex items-center justify-center">
            <Activity className="w-5 h-5 text-[#2196F3]" />
          </div>
          <div className="absolute -bottom-2 -left-2 w-8 h-8 rounded-full bg-white flex items-center justify-center">
            <Shield className="w-5 h-5 text-[#2196F3]" />
          </div>
        </div>
        
        <h1 className="text-white mb-2 text-center">Synergy</h1>
        <p className="text-white/90 text-center">Predict. Prevent. Protect.</p>
      </div>

      {/* Bottom Actions */}
      <div className="w-full max-w-md space-y-4">
        <Button 
          onClick={onGetStarted}
          className="w-full h-12 bg-white text-[#2196F3] hover:bg-white/90 rounded-xl shadow-lg"
        >
          Get Started
        </Button>
        <button
          onClick={onSignIn}
          className="w-full text-white/90 hover:text-white transition-colors"
        >
          Already have an account? <span className="underline">Sign In</span>
        </button>
      </div>
    </div>
  );
}
