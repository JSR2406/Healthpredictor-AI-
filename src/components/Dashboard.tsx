import { Heart, Activity, Droplet, Wind, TrendingDown, TrendingUp, ChevronRight, Bell, Footprints, Flame } from "lucide-react";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

export function Dashboard() {
  const vitals = [
    {
      label: "Heart Rate",
      value: "72",
      unit: "bpm",
      trend: "down",
      trendValue: "3 from avg",
      icon: Heart,
      color: "#E91E63",
      sparkline: [68, 70, 69, 72, 71, 70, 72]
    },
    {
      label: "Blood Pressure",
      value: "120/80",
      unit: "mmHg",
      status: "Normal",
      icon: Activity,
      color: "#2196F3"
    },
    {
      label: "Blood Glucose",
      value: "95",
      unit: "mg/dL",
      trend: "up",
      trendValue: "5 from avg",
      icon: Droplet,
      color: "#FF9800"
    },
    {
      label: "O₂ Saturation",
      value: "98",
      unit: "%",
      status: "Optimal",
      icon: Wind,
      color: "#00BCD4"
    }
  ];

  const risks = [
    {
      name: "Cardiovascular Disease",
      risk: "HIGH",
      percentage: 23.5,
      color: "#FF9800",
      icon: Heart,
      timeframe: "5-year risk estimate"
    },
    {
      name: "Type 2 Diabetes",
      risk: "MODERATE",
      percentage: 15.2,
      color: "#FFC107",
      icon: Droplet,
      timeframe: "5-year risk estimate"
    },
    {
      name: "Hypertension",
      risk: "MODERATE",
      percentage: 18.7,
      color: "#FFC107",
      icon: Activity,
      timeframe: "5-year risk estimate"
    }
  ];

  const insights = [
    {
      text: "Your blood pressure has been trending upward. Consider reducing sodium intake.",
      time: "2 hours ago"
    },
    {
      text: "Great job! You've met your step goal for 5 consecutive days.",
      time: "Today"
    }
  ];

  const quickActions = [
    { label: "Log Workout", icon: Activity },
    { label: "Log Meal", icon: Droplet },
    { label: "Add Medication", icon: Heart },
    { label: "Connect Device", icon: Activity }
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-24">
      {/* Top Bar */}
      <div className="h-16 bg-gradient-to-r from-[#2196F3] to-[#1565C0] px-4 flex items-center justify-between sticky top-0 z-10">
        <Avatar className="w-10 h-10">
          <AvatarImage src="" />
          <AvatarFallback className="bg-white text-[#2196F3]">JD</AvatarFallback>
        </Avatar>
        <div className="flex-1 ml-4">
          <h4 className="text-white">Good Morning, John</h4>
          <p className="text-white/80 text-xs">Wednesday, October 8, 2025</p>
        </div>
        <div className="relative">
          <Bell className="w-6 h-6 text-white" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#F44336] rounded-full" />
        </div>
      </div>

      <div className="px-4 pt-6 space-y-6">
        {/* Health Score Card */}
        <div className="relative rounded-3xl p-6 bg-gradient-to-br from-[#4CAF50] to-[#8BC34A] shadow-lg overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-32 h-32 rounded-full border-8 border-white/30 flex items-center justify-center mb-4">
              <div className="text-center">
                <div className="text-5xl text-white">78</div>
              </div>
            </div>
            <h4 className="text-white mb-1">Health Score</h4>
            <p className="text-white/90 mb-6">Excellent</p>
            <div className="flex items-center gap-2 text-white/80 text-xs mb-4">
              <Activity className="w-4 h-4" />
              <span>Last updated: 2 hours ago</span>
            </div>
            <Button variant="ghost" className="text-white hover:bg-white/20 border border-white/30">
              View Full Report
            </Button>
          </div>
        </div>

        {/* Today's Vitals */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3>Today's Vitals</h3>
            <button className="text-[#2196F3]">See All</button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
            {vitals.map((vital, i) => {
              const Icon = vital.icon;
              return (
                <div
                  key={i}
                  className="min-w-[160px] bg-white rounded-2xl p-4 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${vital.color}15` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: vital.color }} />
                    </div>
                  </div>
                  <p className="text-xs text-[#757575] mb-1">{vital.label}</p>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-2xl">{vital.value}</span>
                    <span className="text-xs text-[#757575]">{vital.unit}</span>
                  </div>
                  {vital.status && (
                    <div className="inline-block px-2 py-0.5 rounded-full bg-[#4CAF50]/10 text-xs text-[#4CAF50]">
                      {vital.status}
                    </div>
                  )}
                  {vital.trend && (
                    <div className={`flex items-center gap-1 text-xs ${vital.trend === 'down' ? 'text-[#4CAF50]' : 'text-[#FF9800]'}`}>
                      {vital.trend === 'down' ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                      <span>{vital.trendValue}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Health Risks */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3>Your Top Health Risks</h3>
            <button className="text-[#2196F3]">View All</button>
          </div>
          <div className="space-y-3">
            {risks.map((risk, i) => {
              const Icon = risk.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-4 shadow-sm"
                  style={{ borderLeft: `4px solid ${risk.color}` }}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${risk.color}15` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: risk.color }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="text-sm">{risk.name}</h4>
                        <span 
                          className="px-2 py-0.5 rounded-full text-xs text-white"
                          style={{ backgroundColor: risk.color }}
                        >
                          {risk.risk}
                        </span>
                      </div>
                      <Progress value={risk.percentage} className="h-1.5 mb-1" />
                      <div className="flex items-center justify-between text-xs text-[#757575]">
                        <span>{risk.percentage}% 5-year risk</span>
                        <span>{risk.timeframe}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#BDBDBD]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity Summary */}
        <div>
          <h3 className="mb-4">Today's Activity</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Footprints className="w-5 h-5 text-[#2196F3]" />
                <p className="text-xs text-[#757575]">Steps</p>
              </div>
              <div className="mb-2">
                <div className="text-2xl mb-1">6,847</div>
                <p className="text-xs text-[#757575]">Goal: 10,000</p>
              </div>
              <Progress value={68} className="h-1.5 mb-1" />
              <p className="text-xs text-[#757575]">68% of goal</p>
            </div>
            
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-3">
                <Flame className="w-5 h-5 text-[#FF9800]" />
                <p className="text-xs text-[#757575]">Calories</p>
              </div>
              <div className="mb-2">
                <div className="text-2xl mb-1">342</div>
                <p className="text-xs text-[#757575]">Goal: 500 kcal</p>
              </div>
              <Progress value={68} className="h-1.5 mb-1" />
              <p className="text-xs text-[#757575]">68% of goal</p>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div>
          <h3 className="mb-4">💡 Personalized Insights</h3>
          <div className="space-y-3">
            {insights.map((insight, i) => (
              <div
                key={i}
                className="bg-[#FFF9E6] rounded-xl p-4 relative"
              >
                <button className="absolute top-2 right-2 text-[#757575] hover:text-[#424242]">
                  ✕
                </button>
                <p className="text-sm text-[#424242] mb-2 pr-6">{insight.text}</p>
                <p className="text-xs text-[#757575]">{insight.time}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, i) => {
              const Icon = action.icon;
              return (
                <button
                  key={i}
                  className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center h-24 hover:bg-[#F5F5F5] transition-colors"
                >
                  <Icon className="w-6 h-6 text-[#2196F3] mb-2" />
                  <span className="text-sm text-[#424242]">{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-[#E0E0E0] px-4">
        <div className="flex items-center justify-around h-full">
          {[
            { icon: Activity, label: 'Home', active: true },
            { icon: Heart, label: 'Risks' },
            { icon: Activity, label: 'Devices' },
            { icon: Activity, label: 'Data' },
            { icon: Activity, label: 'Profile' }
          ].map((tab, i) => {
            const Icon = tab.icon;
            return (
              <button
                key={i}
                className="flex flex-col items-center gap-1"
              >
                <Icon
                  className="w-6 h-6"
                  style={{ color: tab.active ? '#2196F3' : '#BDBDBD' }}
                />
                <span
                  className="text-xs"
                  style={{ color: tab.active ? '#2196F3' : '#BDBDBD' }}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
