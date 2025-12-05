import { Heart, Activity, TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

export function Widgets() {
  const healthScore = 78;
  const scoreStatus = "Good";
  const scoreColor = "#8BC34A";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] to-[#2a2a2a] p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-white mb-2">iOS Home Screen Widgets</h2>
        <p className="text-white/70 mb-8">Preview of Synergy widgets</p>

        {/* Small Widget (2x2) */}
        <div className="mb-12">
          <h3 className="text-white mb-4">Small Widget (2x2)</h3>
          <div className="inline-block">
            <div 
              className="w-[169px] h-[169px] rounded-[38px] p-4 relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${scoreColor}, ${scoreColor}dd)`
              }}
            >
              {/* Circular Progress Ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="white"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${(healthScore / 100) * 352} 352`}
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Score Display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-white" style={{ fontSize: '48px', fontWeight: '700', lineHeight: '1' }}>
                  {healthScore}
                </span>
                <span className="text-white text-sm mt-1">{scoreStatus}</span>
              </div>

              {/* Last Updated */}
              <div className="absolute bottom-3 left-0 right-0 text-center">
                <span className="text-white/80 text-[10px]">Updated 5m ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Medium Widget (4x2) */}
        <div className="mb-12">
          <h3 className="text-white mb-4">Medium Widget (4x2)</h3>
          <div className="inline-block">
            <div className="w-[360px] h-[169px] rounded-[38px] bg-white p-4 flex gap-4">
              {/* Left: Health Score */}
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="relative w-24 h-24">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="42"
                      stroke="#E0E0E0"
                      strokeWidth="6"
                      fill="none"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="42"
                      stroke={scoreColor}
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray={`${(healthScore / 100) * 264} 264`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span style={{ fontSize: '32px', fontWeight: '700', lineHeight: '1' }}>
                      {healthScore}
                    </span>
                    <span className="text-xs text-[#757575]">{scoreStatus}</span>
                  </div>
                </div>
              </div>

              {/* Right: Top Risk */}
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-xs text-[#757575] mb-2">Top Risk</span>
                <h4 className="mb-2" style={{ fontSize: '16px' }}>Type 2 Diabetes</h4>
                <Badge 
                  className="w-fit mb-2"
                  style={{ backgroundColor: '#FF9800', color: 'white' }}
                >
                  HIGH
                </Badge>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: '24px', fontWeight: '600' }}>25.3%</span>
                  <TrendingDown className="w-5 h-5 text-[#4CAF50]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Large Widget (4x4) */}
        <div className="mb-12">
          <h3 className="text-white mb-4">Large Widget (4x4)</h3>
          <div className="inline-block">
            <div className="w-[360px] h-[376px] rounded-[38px] bg-white p-5">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-16 h-16">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="#E0E0E0"
                        strokeWidth="4"
                        fill="none"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke={scoreColor}
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray={`${(healthScore / 100) * 176} 176`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span style={{ fontSize: '20px', fontWeight: '700' }}>{healthScore}</span>
                    </div>
                  </div>
                  <div>
                    <h4>Health Score</h4>
                    <span className="text-xs text-[#757575]">{scoreStatus}</span>
                  </div>
                </div>
              </div>

              {/* Top 3 Risks */}
              <div className="mb-4">
                <h5 className="mb-3" style={{ fontSize: '14px' }}>Top Risks</h5>
                <div className="space-y-2">
                  {[
                    { name: "Type 2 Diabetes", level: "HIGH", percent: "25.3%", color: "#FF9800" },
                    { name: "Cardiovascular Disease", level: "MODERATE", percent: "18.2%", color: "#FFC107" },
                    { name: "Hypertension", level: "MODERATE", percent: "15.7%", color: "#FFC107" }
                  ].map((risk, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 border-b border-[#E0E0E0] last:border-0">
                      <div className="flex-1">
                        <span className="text-sm">{risk.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          className="text-xs"
                          style={{ backgroundColor: risk.color, color: 'white' }}
                        >
                          {risk.level}
                        </Badge>
                        <span className="text-sm" style={{ fontWeight: '600', minWidth: '50px', textAlign: 'right' }}>
                          {risk.percent}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Today's Vitals */}
              <div>
                <h5 className="mb-3" style={{ fontSize: '14px' }}>Today's Vitals</h5>
                <div className="grid grid-cols-3 gap-3">
                  <div className="flex flex-col items-center p-2 bg-[#F5F5F5] rounded-xl">
                    <Heart className="w-5 h-5 text-[#E91E63] mb-1" />
                    <span className="text-xs text-[#757575]">Heart Rate</span>
                    <span className="text-sm" style={{ fontWeight: '600' }}>72 bpm</span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-[#F5F5F5] rounded-xl">
                    <Activity className="w-5 h-5 text-[#2196F3] mb-1" />
                    <span className="text-xs text-[#757575]">BP</span>
                    <span className="text-sm" style={{ fontWeight: '600' }}>120/80</span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-[#F5F5F5] rounded-xl">
                    <TrendingUp className="w-5 h-5 text-[#4CAF50] mb-1" />
                    <span className="text-xs text-[#757575]">Steps</span>
                    <span className="text-sm" style={{ fontWeight: '600' }}>6,847</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 pt-3 border-t border-[#E0E0E0] text-center">
                <span className="text-xs text-[#757575]">Tap to view full report</span>
              </div>
            </div>
          </div>
        </div>

        {/* Android Widgets Note */}
        <div className="mb-12">
          <h3 className="text-white mb-4">Android Widgets</h3>
          <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
            <p className="text-white/90 text-sm">
              Android widgets follow Material Design 3 guidelines with similar layouts to iOS widgets.
              Key differences include:
            </p>
            <ul className="mt-3 space-y-2 text-white/70 text-sm">
              <li>• Elevated cards with Material shadows</li>
              <li>• Support for scrollable content on Android 12+</li>
              <li>• Interactive buttons within widgets</li>
              <li>• Adaptive color schemes matching device theme</li>
              <li>• Resizable widgets (2x2, 4x2, 4x4, 5x3, etc.)</li>
            </ul>
          </div>
        </div>

        {/* Lock Screen Widgets (iOS 16+) */}
        <div>
          <h3 className="text-white mb-4">Lock Screen Widgets (iOS 16+)</h3>
          <div className="flex gap-6">
            {/* Circular */}
            <div>
              <p className="text-white/70 text-xs mb-2">Circular</p>
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center relative">
                <svg className="w-full h-full transform -rotate-90 absolute inset-0">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="3"
                    fill="none"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="white"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray={`${(healthScore / 100) * 176} 176`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-white" style={{ fontSize: '20px', fontWeight: '600' }}>{healthScore}</span>
              </div>
            </div>

            {/* Rectangular */}
            <div>
              <p className="text-white/70 text-xs mb-2">Rectangular</p>
              <div className="w-40 h-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center px-3">
                <Heart className="w-5 h-5 text-white mr-2" />
                <div>
                  <span className="text-white text-sm">Health Score</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-white" style={{ fontSize: '20px', fontWeight: '600' }}>{healthScore}</span>
                    <span className="text-white/70 text-xs">{scoreStatus}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Inline */}
            <div>
              <p className="text-white/70 text-xs mb-2">Inline</p>
              <div className="h-6 px-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="text-white text-sm">Health: {healthScore} - {scoreStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
