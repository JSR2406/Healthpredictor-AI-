import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Checkbox } from "./ui/checkbox";
import { 
  Heart, 
  Activity, 
  Scale, 
  Calendar,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Flame,
  Apple,
  Moon,
  Brain,
  Target,
  TrendingDown
} from "lucide-react";
import { useState } from "react";

export function Interventions() {
  const [expandedCard, setExpandedCard] = useState<string | null>("diabetes");
  const [completedActions, setCompletedActions] = useState<string[]>([]);

  const interventions = [
    {
      id: "diabetes",
      disease: "Type 2 Diabetes",
      icon: Heart,
      color: "#FF9800",
      riskLevel: "HIGH",
      riskPercent: "25.3%",
      window: "Next 2 years",
      urgency: "Act now to prevent progression",
      actions: [
        {
          id: "weight",
          icon: Scale,
          title: "Lose 15 lbs",
          impact: "Could reduce risk by 8%",
          difficulty: "Medium",
          timeframe: "6 months"
        },
        {
          id: "exercise",
          icon: Activity,
          title: "Exercise 150 min/week",
          impact: "Could reduce risk by 12%",
          difficulty: "Medium",
          timeframe: "Ongoing"
        },
        {
          id: "hba1c",
          icon: Calendar,
          title: "Schedule HbA1c test",
          impact: "Early detection",
          difficulty: "Easy",
          timeframe: "This month"
        }
      ]
    },
    {
      id: "cardiovascular",
      disease: "Cardiovascular Disease",
      icon: Heart,
      color: "#E91E63",
      riskLevel: "MODERATE",
      riskPercent: "18.2%",
      window: "Next 5 years",
      urgency: "Lifestyle changes recommended",
      actions: [
        {
          id: "bp",
          icon: Activity,
          title: "Lower blood pressure to <130/80",
          impact: "Could reduce risk by 15%",
          difficulty: "Medium",
          timeframe: "3 months"
        },
        {
          id: "cholesterol",
          icon: Heart,
          title: "Improve cholesterol levels",
          impact: "Could reduce risk by 10%",
          difficulty: "Medium",
          timeframe: "6 months"
        }
      ]
    }
  ];

  const goals = [
    {
      id: "steps",
      icon: Activity,
      title: "Walk 10,000 steps daily",
      condition: "Cardiovascular health",
      current: 6847,
      target: 10000,
      streak: 7,
      color: "#2196F3"
    },
    {
      id: "weight-loss",
      icon: Scale,
      title: "Lose 15 lbs",
      condition: "Diabetes prevention",
      current: 5,
      target: 15,
      streak: 14,
      color: "#FF9800"
    },
    {
      id: "exercise",
      icon: Flame,
      title: "Exercise 150 min/week",
      condition: "Overall health",
      current: 90,
      target: 150,
      streak: 3,
      color: "#4CAF50"
    },
    {
      id: "sleep",
      icon: Moon,
      title: "Sleep 7-9 hours",
      condition: "Recovery & health",
      current: 7.5,
      target: 8,
      streak: 5,
      color: "#673AB7"
    }
  ];

  const lifestyle = [
    {
      icon: Apple,
      category: "Nutrition",
      title: "Reduce sodium intake to <2,300mg/day",
      reason: "To manage blood pressure",
      color: "#4CAF50"
    },
    {
      icon: Activity,
      category: "Physical Activity",
      title: "Add 2 strength training sessions/week",
      reason: "To improve metabolic health",
      color: "#2196F3"
    },
    {
      icon: Moon,
      category: "Sleep Hygiene",
      title: "Establish consistent sleep schedule",
      reason: "Currently averaging 6h 30m",
      color: "#673AB7"
    },
    {
      icon: Brain,
      category: "Mental Health",
      title: "Practice stress management techniques",
      reason: "Stress affects cardiovascular risk",
      color: "#607D8B"
    }
  ];

  const toggleAction = (actionId: string) => {
    if (completedActions.includes(actionId)) {
      setCompletedActions(completedActions.filter(id => id !== actionId));
    } else {
      setCompletedActions([...completedActions, actionId]);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-24">
      {/* Header */}
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-[#E0E0E0]">
        <h2 className="mb-1">Your Action Plan</h2>
        <p className="text-[#757575]">Personalized recommendations</p>
      </div>

      {/* Priority Alert Banner */}
      <div className="mx-4 mt-4 bg-gradient-to-r from-[#F44336] to-[#E91E63] p-4 rounded-2xl text-white">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-white mb-1">2 high-priority actions require attention</h4>
            <p className="text-white/90 text-sm mb-3">Act now for maximum impact</p>
            <Button size="sm" className="bg-white text-[#F44336] hover:bg-white/90">
              Review Now
            </Button>
          </div>
        </div>
      </div>

      {/* Intervention Windows */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-4">
          <h3>Optimal Intervention Windows</h3>
        </div>

        <div className="space-y-4">
          {interventions.map((intervention) => {
            const Icon = intervention.icon;
            const isExpanded = expandedCard === intervention.id;
            const completedCount = intervention.actions.filter(a => 
              completedActions.includes(a.id)
            ).length;

            return (
              <div key={intervention.id} className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-level-2)' }}>
                {/* Header */}
                <div className="p-4 border-l-4" style={{ borderColor: intervention.color }}>
                  <div className="flex items-start gap-3 mb-3">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${intervention.color}15` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: intervention.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1">{intervention.disease}</h4>
                      <Badge 
                        className="rounded-full"
                        style={{ 
                          backgroundColor: intervention.riskLevel === "HIGH" ? "#F44336" : "#FF9800",
                          color: "white"
                        }}
                      >
                        {intervention.riskLevel} - {intervention.riskPercent}
                      </Badge>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="mb-4">
                    <div className="h-8 rounded-full overflow-hidden bg-[#E0E0E0] relative">
                      <div className="absolute inset-0 flex">
                        <div className="w-1/3 bg-gradient-to-r from-[#4CAF50] to-[#8BC34A]"></div>
                        <div className="w-2/3 bg-gradient-to-r from-[#FFC107] to-[#F44336]"></div>
                      </div>
                      <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full border-2 border-[#2196F3]"></div>
                    </div>
                    <div className="flex justify-between mt-2">
                      <span className="text-xs text-[#4CAF50]">You are here</span>
                      <span className="text-xs text-[#757575]">{intervention.window}</span>
                    </div>
                    <p className="text-sm text-[#757575] mt-2">{intervention.urgency}</p>
                  </div>

                  {/* Actions */}
                  {isExpanded && (
                    <div className="space-y-3 mb-4">
                      <h4 className="mb-2">Recommended Actions</h4>
                      {intervention.actions.map((action) => {
                        const ActionIcon = action.icon;
                        const isCompleted = completedActions.includes(action.id);

                        return (
                          <div 
                            key={action.id}
                            className={`p-3 rounded-xl border-2 transition-colors ${
                              isCompleted 
                                ? 'bg-[#4CAF50]/10 border-[#4CAF50]' 
                                : 'bg-[#F5F5F5] border-[#E0E0E0]'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <Checkbox 
                                checked={isCompleted}
                                onCheckedChange={() => toggleAction(action.id)}
                                className="mt-1"
                              />
                              <div className="flex-1">
                                <div className="flex items-start gap-2 mb-2">
                                  <ActionIcon className="w-5 h-5 text-[#757575] flex-shrink-0 mt-0.5" />
                                  <div className="flex-1">
                                    <h5 className="mb-1">{action.title}</h5>
                                    <p className="text-sm text-[#757575] mb-2">{action.impact}</p>
                                    <div className="flex gap-2">
                                      <Badge variant="outline" className="text-xs">
                                        {action.difficulty}
                                      </Badge>
                                      <Badge variant="outline" className="text-xs">
                                        {action.timeframe}
                                      </Badge>
                                    </div>
                                  </div>
                                </div>
                                {!isCompleted && (
                                  <Button size="sm" className="w-full mt-2" variant="outline">
                                    Start Plan
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Progress */}
                  <div className="mb-3">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-[#757575]">
                        {completedCount} of {intervention.actions.length} actions started
                      </span>
                      <span className="text-sm">{Math.round((completedCount / intervention.actions.length) * 100)}%</span>
                    </div>
                    <Progress value={(completedCount / intervention.actions.length) * 100} className="h-2" />
                  </div>

                  {/* Expand/Collapse */}
                  <button
                    onClick={() => setExpandedCard(isExpanded ? null : intervention.id)}
                    className="w-full flex items-center justify-center gap-2 text-[#2196F3] py-2"
                  >
                    {isExpanded ? (
                      <>
                        <span>Show Less</span>
                        <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <span>Show Actions</span>
                        <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Goals */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-4">
          <h3>Active Goals ({goals.length})</h3>
          <Button variant="ghost" size="sm" className="text-[#2196F3]">
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {goals.map((goal) => {
            const GoalIcon = goal.icon;
            const progress = (goal.current / goal.target) * 100;

            return (
              <div 
                key={goal.id}
                className="bg-white p-4 rounded-2xl flex items-center gap-3"
                style={{ boxShadow: 'var(--shadow-level-2)' }}
              >
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${goal.color}15` }}
                >
                  <GoalIcon className="w-6 h-6" style={{ color: goal.color }} />
                </div>
                <div className="flex-1">
                  <h5 className="mb-1">{goal.title}</h5>
                  <p className="text-xs text-[#757575] mb-2">{goal.condition}</p>
                  <div className="mb-2">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">{goal.current} / {goal.target}</span>
                      <span className="text-sm">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <Flame className="w-4 h-4 text-[#FF9800]" />
                    <span className="text-[#757575]">{goal.streak} day streak</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lifestyle Recommendations */}
      <div className="mt-6 px-4">
        <h3 className="mb-4">Lifestyle Recommendations</h3>

        <div className="space-y-3">
          {lifestyle.map((item, idx) => {
            const ItemIcon = item.icon;

            return (
              <div 
                key={idx}
                className="bg-white p-4 rounded-2xl"
                style={{ boxShadow: 'var(--shadow-level-2)' }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <ItemIcon className="w-5 h-5" style={{ color: item.color }} />
                  </div>
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2 text-xs">
                      {item.category}
                    </Badge>
                    <h5 className="mb-1">{item.title}</h5>
                    <p className="text-sm text-[#757575]">{item.reason}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    Learn More
                  </Button>
                  <Button size="sm" className="flex-1" style={{ backgroundColor: item.color }}>
                    Start
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-[#E0E0E0] max-w-md mx-auto">
        <div className="flex gap-3">
          <Button className="flex-1 bg-[#2196F3] hover:bg-[#1565C0]">
            <Target className="w-4 h-4 mr-2" />
            Start New Goal
          </Button>
          <Button variant="outline" className="flex-1">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Check-in
          </Button>
        </div>
      </div>
    </div>
  );
}
