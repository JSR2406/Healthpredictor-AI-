import { ArrowLeft, Filter, Heart, Droplet, Activity, ChevronDown, ChevronRight, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function RiskReport() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>("cardiovascular");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const riskData = [
    { month: 'May', cardio: 20, diabetes: 12, hypertension: 15 },
    { month: 'Jun', cardio: 21, diabetes: 13, hypertension: 16 },
    { month: 'Jul', cardio: 22, diabetes: 14, hypertension: 17 },
    { month: 'Aug', cardio: 22.5, diabetes: 14.5, hypertension: 18 },
    { month: 'Sep', cardio: 23, diabetes: 15, hypertension: 18.5 },
    { month: 'Oct', cardio: 23.5, diabetes: 15.2, hypertension: 18.7 },
  ];

  const categories = [
    {
      id: "cardiovascular",
      name: "Cardiovascular",
      icon: Heart,
      color: "#E91E63",
      count: 2,
      diseases: [
        {
          name: "Heart Attack",
          risk: "HIGH",
          percentage: 23.5,
          factors: [
            { name: "High Cholesterol", impact: 85 },
            { name: "Family History", impact: 65 },
            { name: "Age", impact: 45 },
            { name: "BMI", impact: 38 }
          ]
        },
        {
          name: "Stroke",
          risk: "MODERATE",
          percentage: 18.2,
          factors: [
            { name: "Blood Pressure", impact: 72 },
            { name: "Age", impact: 45 },
            { name: "Cholesterol", impact: 38 }
          ]
        }
      ]
    },
    {
      id: "metabolic",
      name: "Metabolic",
      icon: Droplet,
      color: "#FF9800",
      count: 3,
      diseases: []
    },
    {
      id: "cancer",
      name: "Cancer",
      icon: Activity,
      color: "#9C27B0",
      count: 4,
      diseases: []
    }
  ];

  const filters = [
    { id: "all", label: "All" },
    { id: "cardiovascular", label: "Cardiovascular" },
    { id: "metabolic", label: "Metabolic" },
    { id: "cancer", label: "Cancer" },
    { id: "neurological", label: "Neurological" }
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-6">
      {/* Header */}
      <div className="bg-white sticky top-0 z-10 shadow-sm">
        <div className="px-4 py-4 flex items-center justify-between">
          <ArrowLeft className="w-6 h-6 text-[#424242]" />
          <h3>Risk Report</h3>
          <Filter className="w-6 h-6 text-[#424242]" />
        </div>
        
        {/* Date Range Selector */}
        <div className="px-4 pb-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E0E0E0] bg-white">
            <span className="text-sm">Last 30 Days</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Overall Summary Card */}
      <div className="px-4 py-6">
        <div className="rounded-[20px] bg-gradient-to-br from-[#4CAF50] to-[#8BC34A] p-6 text-white">
          <div className="text-center mb-6">
            <div className="text-5xl mb-2">78</div>
            <h4 className="mb-4">Good Health</h4>
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#F44336]" />
                <span>3 High Risks</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#FFC107]" />
                <span>5 Moderate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white" />
                <span>12 Low</span>
              </div>
            </div>
          </div>
          <p className="text-center text-sm text-white/80">Last updated: Today at 2:34 PM</p>
        </div>
      </div>

      {/* Risk Filter Chips */}
      <div className="px-4 mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm transition-colors ${
                selectedFilter === filter.id
                  ? 'bg-[#2196F3] text-white'
                  : 'bg-white text-[#757575] border border-[#E0E0E0]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Risk Categories */}
      <div className="px-4 space-y-4">
        {categories.map((category) => {
          const Icon = category.icon;
          const isExpanded = expandedCategory === category.id;

          return (
            <div key={category.id} className="bg-white rounded-2xl overflow-hidden shadow-sm">
              {/* Category Header */}
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : category.id)}
                className="w-full p-4 flex items-center gap-3"
                style={{ backgroundColor: `${category.color}10` }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <Icon className="w-5 h-5" style={{ color: category.color }} />
                </div>
                <div className="flex-1 text-left">
                  <h4 className="text-[#424242]">{category.name}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-[#757575]">{category.count} conditions</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#757575] transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && category.diseases.length > 0 && (
                <div className="p-4 space-y-4">
                  {category.diseases.map((disease, idx) => (
                    <div key={idx} className="border-t border-[#E0E0E0] pt-4 first:border-0 first:pt-0">
                      {/* Disease Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5" style={{ color: category.color }} />
                          <h4>{disease.name}</h4>
                        </div>
                        <span
                          className="px-3 py-1 rounded-full text-xs text-white"
                          style={{ backgroundColor: disease.risk === 'HIGH' ? '#FF9800' : '#FFC107' }}
                        >
                          {disease.risk}
                        </span>
                      </div>

                      {/* Risk Percentage */}
                      <div className="mb-4">
                        <div className="flex items-baseline gap-2 mb-2">
                          <span className="text-3xl">{disease.percentage}%</span>
                          <span className="text-sm text-[#757575]">5-year risk</span>
                        </div>
                        
                        {/* Timeframe Buttons */}
                        <div className="flex gap-2 mb-4">
                          {['1Y', '5Y', '10Y', '20Y'].map((period) => (
                            <button
                              key={period}
                              className={`px-3 py-1 rounded-lg text-xs ${
                                period === '5Y'
                                  ? 'bg-[#2196F3] text-white'
                                  : 'bg-[#F5F5F5] text-[#757575]'
                              }`}
                            >
                              {period}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Contributing Factors */}
                      <div className="mb-4">
                        <p className="text-sm mb-3">Top Risk Factors</p>
                        <div className="space-y-2">
                          {disease.factors.map((factor, i) => (
                            <div key={i} className="flex items-center gap-3">
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-[#424242]">{factor.name}</span>
                                  <span className="text-xs text-[#757575]">{factor.impact}% impact</span>
                                </div>
                                <div className="h-1.5 bg-[#F5F5F5] rounded-full overflow-hidden">
                                  <div
                                    className="h-full rounded-full"
                                    style={{
                                      width: `${factor.impact}%`,
                                      backgroundColor: factor.impact > 70 ? '#F44336' : factor.impact > 50 ? '#FF9800' : '#FFC107'
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <Button className="flex-1 bg-[#2196F3] hover:bg-[#1565C0] text-white rounded-xl">
                          View Intervention Plan
                        </Button>
                        <Button variant="outline" className="flex-1 rounded-xl">
                          Learn More
                        </Button>
                      </div>

                      {/* Details Section */}
                      <details className="mt-4">
                        <summary className="text-sm text-[#2196F3] cursor-pointer">Show Details</summary>
                        <div className="mt-3 p-3 bg-[#F5F5F5] rounded-lg text-sm space-y-2">
                          <div className="flex justify-between">
                            <span className="text-[#757575]">Confidence Level</span>
                            <span className="text-[#424242]">87%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#757575]">Last Calculation</span>
                            <span className="text-[#424242]">Today</span>
                          </div>
                        </div>
                      </details>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Risk Trend Visualization */}
      <div className="px-4 mt-6">
        <h3 className="mb-4">6-Month Risk Trends</h3>
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={riskData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="month" stroke="#757575" fontSize={12} />
              <YAxis stroke="#757575" fontSize={12} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="cardio" stroke="#E91E63" name="Cardiovascular" strokeWidth={2} />
              <Line type="monotone" dataKey="diabetes" stroke="#FF9800" name="Diabetes" strokeWidth={2} />
              <Line type="monotone" dataKey="hypertension" stroke="#2196F3" name="Hypertension" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
