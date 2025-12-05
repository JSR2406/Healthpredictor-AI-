import { Heart, Activity } from "lucide-react";

export function WatchComplications() {
  const healthScore = 78;
  const scoreStatus = "Good";
  const scoreColor = "#8BC34A";

  return (
    <div className="min-h-screen bg-[#000000] p-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-white mb-2">Apple Watch Complications</h2>
        <p className="text-white/70 mb-8">Synergy watch face integrations</p>

        <div className="grid grid-cols-2 gap-8">
          {/* Modular Small */}
          <div>
            <h4 className="text-white mb-3">Modular Small</h4>
            <div className="w-32 h-32 bg-[#1c1c1e] rounded-lg flex items-center justify-center relative overflow-hidden">
              <svg className="w-28 h-28 absolute inset-0 transform -rotate-90" style={{ left: '8px', top: '8px' }}>
                <circle
                  cx="56"
                  cy="56"
                  r="52"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="4"
                  fill="none"
                />
                <circle
                  cx="56"
                  cy="56"
                  r="52"
                  stroke={scoreColor}
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${(healthScore / 100) * 327} 327`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-white" style={{ fontSize: '36px', fontWeight: '600' }}>{healthScore}</span>
            </div>
          </div>

          {/* Modular Large */}
          <div>
            <h4 className="text-white mb-3">Modular Large</h4>
            <div className="w-64 h-32 bg-[#1c1c1e] rounded-lg p-3 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-white/70 text-xs">HEALTH SCORE</span>
                <Heart className="w-4 h-4 text-[#E91E63]" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-white" style={{ fontSize: '48px', fontWeight: '600', lineHeight: '1' }}>{healthScore}</span>
                <span className="text-white/70 text-sm">{scoreStatus}</span>
              </div>
            </div>
          </div>

          {/* Circular */}
          <div>
            <h4 className="text-white mb-3">Circular</h4>
            <div className="w-40 h-40 bg-[#1c1c1e] rounded-full flex items-center justify-center relative">
              <svg className="w-36 h-36 absolute inset-0 transform -rotate-90" style={{ left: '8px', top: '8px' }}>
                <circle
                  cx="72"
                  cy="72"
                  r="68"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="5"
                  fill="none"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="68"
                  stroke={scoreColor}
                  strokeWidth="5"
                  fill="none"
                  strokeDasharray={`${(healthScore / 100) * 427} 427`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex flex-col items-center">
                <span className="text-white" style={{ fontSize: '44px', fontWeight: '700', lineHeight: '1' }}>{healthScore}</span>
                <span className="text-white/70 text-xs mt-1">{scoreStatus}</span>
              </div>
            </div>
          </div>

          {/* Infograph Modular */}
          <div>
            <h4 className="text-white mb-3">Infograph Modular</h4>
            <div className="w-48 h-32 bg-[#1c1c1e] rounded-lg p-3">
              <div className="flex gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center relative flex-shrink-0" style={{ backgroundColor: `${scoreColor}20` }}>
                  <Heart className="w-6 h-6" style={{ color: scoreColor }} />
                </div>
                <div className="flex-1">
                  <span className="text-white/70 text-[10px] block mb-1">HEALTH</span>
                  <span className="text-white block" style={{ fontSize: '28px', fontWeight: '600', lineHeight: '1' }}>{healthScore}</span>
                  <span className="text-white/70 text-xs">{scoreStatus}</span>
                  <div className="mt-2">
                    <span className="text-[#FF9800] text-[10px]">DIABETES: 25%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Graphic Circular */}
          <div>
            <h4 className="text-white mb-3">Graphic Circular (Full Screen)</h4>
            <div className="w-48 h-48 bg-[#000000] rounded-full flex items-center justify-center relative border-4 border-[#1c1c1e]">
              <svg className="w-44 h-44 absolute inset-0 transform -rotate-90" style={{ left: '8px', top: '8px' }}>
                <circle
                  cx="88"
                  cy="88"
                  r="84"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="6"
                  fill="none"
                />
                <circle
                  cx="88"
                  cy="88"
                  r="84"
                  stroke={scoreColor}
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray={`${(healthScore / 100) * 528} 528`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex flex-col items-center">
                <Heart className="w-8 h-8 mb-2" style={{ color: scoreColor }} />
                <span className="text-white" style={{ fontSize: '52px', fontWeight: '700', lineHeight: '1' }}>{healthScore}</span>
                <span className="text-white/70 text-sm mt-2">{scoreStatus}</span>
              </div>
              {/* Text around edge */}
              <div className="absolute top-2 left-0 right-0 text-center">
                <span className="text-white/50 text-[10px]">HEALTH SCORE</span>
              </div>
            </div>
          </div>

          {/* Graphic Corner */}
          <div>
            <h4 className="text-white mb-3">Graphic Corner</h4>
            <div className="w-32 h-32 bg-[#000000] rounded-full flex flex-col items-center justify-center relative border-4 border-[#1c1c1e]">
              <span className="text-white" style={{ fontSize: '36px', fontWeight: '700', lineHeight: '1' }}>{healthScore}</span>
              <div className="w-16 h-4 mt-2">
                <svg className="w-full h-full">
                  <path
                    d="M 2,8 Q 8,2 16,4 T 32,6 T 48,8 T 62,6"
                    stroke={scoreColor}
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Watch App Screens */}
        <div className="mt-12">
          <h3 className="text-white mb-4">Apple Watch App Screens</h3>
          <div className="grid grid-cols-3 gap-6">
            {/* Main Screen */}
            <div>
              <h5 className="text-white/70 text-sm mb-3">Main Screen</h5>
              <div className="w-48 h-60 bg-[#000000] rounded-[32px] border-4 border-[#1c1c1e] p-4 flex flex-col">
                <div className="flex-1 flex flex-col items-center justify-center">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="58"
                      stroke="rgba(255,255,255,0.15)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="58"
                      stroke={scoreColor}
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${(healthScore / 100) * 365} 365`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-white/70 text-xs mb-1">Health Score</span>
                    <span className="text-white" style={{ fontSize: '44px', fontWeight: '700', lineHeight: '1' }}>{healthScore}</span>
                    <span className="text-white/70 text-sm mt-1">{scoreStatus}</span>
                  </div>
                </div>
                <div className="text-center">
                  <span className="text-white/50 text-[10px]">Swipe for details →</span>
                </div>
              </div>
            </div>

            {/* Risk Summary */}
            <div>
              <h5 className="text-white/70 text-sm mb-3">Risk Summary</h5>
              <div className="w-48 h-60 bg-[#000000] rounded-[32px] border-4 border-[#1c1c1e] p-4">
                <h5 className="text-white text-sm mb-3">Top Risks</h5>
                <div className="space-y-3">
                  <div className="bg-[#1c1c1e] rounded-lg p-2">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full bg-[#FF9800]"></div>
                      <span className="text-white text-xs">Diabetes</span>
                    </div>
                    <span className="text-white" style={{ fontSize: '20px', fontWeight: '600' }}>25%</span>
                  </div>
                  <div className="bg-[#1c1c1e] rounded-lg p-2">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full bg-[#FFC107]"></div>
                      <span className="text-white text-xs">CVD</span>
                    </div>
                    <span className="text-white" style={{ fontSize: '20px', fontWeight: '600' }}>18%</span>
                  </div>
                  <div className="bg-[#1c1c1e] rounded-lg p-2">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-2 h-2 rounded-full bg-[#FFC107]"></div>
                      <span className="text-white text-xs">HTN</span>
                    </div>
                    <span className="text-white" style={{ fontSize: '20px', fontWeight: '600' }}>16%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vitals */}
            <div>
              <h5 className="text-white/70 text-sm mb-3">Today's Vitals</h5>
              <div className="w-48 h-60 bg-[#000000] rounded-[32px] border-4 border-[#1c1c1e] p-4">
                <h5 className="text-white text-sm mb-3">Vitals</h5>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-[#E91E63]" />
                    <div className="flex-1">
                      <span className="text-white/70 text-[10px]">Heart Rate</span>
                      <div className="text-white" style={{ fontSize: '18px', fontWeight: '600' }}>72 bpm</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-[#2196F3]" />
                    <div className="flex-1">
                      <span className="text-white/70 text-[10px]">Blood Pressure</span>
                      <div className="text-white" style={{ fontSize: '18px', fontWeight: '600' }}>120/80</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-[#4CAF50]" />
                    <div className="flex-1">
                      <span className="text-white/70 text-[10px]">Steps</span>
                      <div className="text-white" style={{ fontSize: '18px', fontWeight: '600' }}>6,847</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Widget Configuration Note */}
        <div className="mt-12">
          <h3 className="text-white mb-4">Widget Configuration</h3>
          <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
            <p className="text-white/90 text-sm mb-3">Customization Options:</p>
            <ul className="space-y-2 text-white/70 text-sm">
              <li>• Choose displayed metrics (Health Score, Top Risk, Vitals)</li>
              <li>• Select color scheme (Auto, Light, Dark, Custom)</li>
              <li>• Update frequency (15 min, 30 min, 1 hour)</li>
              <li>• Data source selection (Live, Last synced, Manual)</li>
              <li>• Background refresh enabled for real-time updates</li>
              <li>• Cached data for offline display</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
