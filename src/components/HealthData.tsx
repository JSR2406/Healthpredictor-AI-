import { ArrowLeft, Filter, ChevronDown, TrendingUp, Plus, X } from "lucide-react";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { useState } from "react";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function HealthData() {
  const [selectedMetric, setSelectedMetric] = useState("Heart Rate");
  const [chartType, setChartType] = useState<"line" | "bar" | "area">("line");
  const [showAddEntry, setShowAddEntry] = useState(false);

  const metrics = [
    "All", "Vitals", "Activity", "Sleep", "Nutrition", "Labs", "Medications"
  ];

  const heartRateData = [
    { time: '6am', value: 58, baseline: 65 },
    { time: '9am', value: 72, baseline: 65 },
    { time: '12pm', value: 68, baseline: 65 },
    { time: '3pm', value: 75, baseline: 65 },
    { time: '6pm', value: 82, baseline: 65 },
    { time: '9pm', value: 64, baseline: 65 }
  ];

  const measurements = [
    {
      date: "Oct 8",
      time: "2:34 PM",
      value: "72 bpm",
      source: "Apple Watch",
      status: "Normal",
      icon: "❤️"
    },
    {
      date: "Oct 8",
      time: "9:15 AM",
      value: "68 bpm",
      source: "Apple Watch",
      status: "Normal",
      icon: "❤️"
    },
    {
      date: "Oct 7",
      time: "6:45 PM",
      value: "89 bpm",
      source: "Apple Watch",
      status: "High",
      icon: "❤️"
    },
    {
      date: "Oct 7",
      time: "2:20 PM",
      value: "70 bpm",
      source: "Apple Watch",
      status: "Normal",
      icon: "❤️"
    },
    {
      date: "Oct 7",
      time: "8:30 AM",
      value: "65 bpm",
      source: "Manual Entry",
      status: "Normal",
      icon: "❤️"
    }
  ];

  const insights = [
    {
      icon: "📈",
      text: "Your resting heart rate has improved by 5% this month",
      badge: "Positive trend",
      bgColor: "#E8F5E9"
    },
    {
      icon: "ℹ️",
      text: "You're in the healthy range for your age group",
      badge: "Normal",
      bgColor: "#E3F2FD"
    }
  ];

  const renderChart = () => {
    const commonProps = {
      data: heartRateData,
      margin: { top: 5, right: 5, left: -20, bottom: 5 }
    };

    switch (chartType) {
      case "bar":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="time" stroke="#757575" fontSize={12} />
              <YAxis stroke="#757575" fontSize={12} />
              <Tooltip />
              <Bar dataKey="value" fill="#2196F3" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case "area":
        return (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart {...commonProps}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2196F3" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#2196F3" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="time" stroke="#757575" fontSize={12} />
              <YAxis stroke="#757575" fontSize={12} />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke="#2196F3" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
              <Area type="monotone" dataKey="baseline" stroke="#E0E0E0" strokeDasharray="5 5" fill="none" />
            </AreaChart>
          </ResponsiveContainer>
        );
      default:
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart {...commonProps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="time" stroke="#757575" fontSize={12} />
              <YAxis stroke="#757575" fontSize={12} domain={[50, 90]} />
              <Tooltip />
              <defs>
                <linearGradient id="normalRange" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4CAF50" stopOpacity={0.1} />
                  <stop offset="100%" stopColor="#4CAF50" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <Area dataKey="baseline" fill="url(#normalRange)" stroke="none" />
              <Line type="monotone" dataKey="baseline" stroke="#E0E0E0" strokeDasharray="5 5" dot={false} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#2196F3" 
                strokeWidth={3}
                dot={{ fill: '#2196F3', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-6">
      {/* Header */}
      <div className="bg-white sticky top-0 z-10 shadow-sm">
        <div className="px-4 py-4 flex items-center justify-between">
          <ArrowLeft className="w-6 h-6 text-[#424242]" />
          <h3>Health Data</h3>
          <Filter className="w-6 h-6 text-[#424242]" />
        </div>
        
        {/* Date Range Picker */}
        <div className="px-4 pb-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E0E0E0] bg-white">
            <span className="text-sm">This Week</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metric Selector */}
      <div className="bg-white border-b border-[#E0E0E0] sticky top-[116px] z-10">
        <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide">
          {metrics.map((metric) => (
            <button
              key={metric}
              onClick={() => setSelectedMetric(metric)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm transition-colors ${
                selectedMetric === metric
                  ? 'bg-[#2196F3] text-white'
                  : 'bg-[#F5F5F5] text-[#757575]'
              }`}
            >
              {metric}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Chart Area */}
      <div className="px-4 pt-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex items-center justify-between mb-4">
            <h4>{selectedMetric}</h4>
            <div className="flex gap-2">
              {[
                { type: "line" as const, icon: "📈" },
                { type: "bar" as const, icon: "📊" },
                { type: "area" as const, icon: "📉" }
              ].map((chart) => (
                <button
                  key={chart.type}
                  onClick={() => setChartType(chart.type)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    chartType === chart.type ? 'bg-[#E3F2FD]' : 'bg-[#F5F5F5]'
                  }`}
                >
                  {chart.icon}
                </button>
              ))}
            </div>
          </div>
          {renderChart()}
        </div>

        {/* Metric Statistics */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { label: "Current", value: "72", unit: "bpm" },
            { label: "Average", value: "68", unit: "bpm" },
            { label: "Lowest", value: "54", unit: "bpm" },
            { label: "Highest", value: "89", unit: "bpm" }
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl p-3 shadow-sm text-center">
              <p className="text-xs text-[#757575] mb-1">{stat.label}</p>
              <p className="text-lg mb-0">{stat.value}</p>
              <p className="text-xs text-[#757575]">{stat.unit}</p>
            </div>
          ))}
        </div>

        {/* Data Insights */}
        <div className="mb-6">
          <h4 className="mb-4">Insights</h4>
          <div className="space-y-3">
            {insights.map((insight, i) => (
              <div
                key={i}
                className="rounded-xl p-4"
                style={{ backgroundColor: insight.bgColor }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{insight.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm text-[#424242] mb-2">{insight.text}</p>
                    <span className="inline-block px-2 py-1 rounded-full bg-white/50 text-xs">
                      {insight.badge}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Measurements */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4>Recent Measurements</h4>
            <button className="text-[#2196F3] text-sm">View All</button>
          </div>
          <div className="space-y-2">
            {measurements.map((measurement, i) => (
              <Sheet key={i}>
                <SheetTrigger asChild>
                  <button className="w-full bg-white rounded-xl p-4 shadow-sm flex items-center gap-3 hover:bg-[#F5F5F5] transition-colors">
                    <div className="text-center">
                      <p className="text-sm">{measurement.date}</p>
                      <p className="text-xs text-[#757575]">{measurement.time}</p>
                    </div>
                    <div className="w-px h-12 bg-[#E0E0E0]" />
                    <div className="flex-1 flex items-center gap-3">
                      <span className="text-2xl">{measurement.icon}</span>
                      <div>
                        <p className="text-sm">{measurement.value}</p>
                        <p className="text-xs text-[#757575]">{measurement.source}</p>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs ${
                      measurement.status === 'Normal' 
                        ? 'bg-[#4CAF50]/10 text-[#4CAF50]' 
                        : 'bg-[#FF9800]/10 text-[#FF9800]'
                    }`}>
                      {measurement.status}
                    </div>
                    <ChevronDown className="w-5 h-5 text-[#BDBDBD] -rotate-90" />
                  </button>
                </SheetTrigger>

                {/* Detailed View Modal */}
                <SheetContent side="right" className="w-full sm:max-w-md">
                  <SheetHeader>
                    <SheetTitle>Heart Rate Measurement</SheetTitle>
                  </SheetHeader>
                  
                  <div className="mt-6 space-y-6">
                    <div className="text-center p-6 bg-[#E3F2FD] rounded-2xl">
                      <div className="text-5xl mb-2">{measurement.value.split(' ')[0]}</div>
                      <p className="text-[#757575]">bpm</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between p-3 bg-[#F5F5F5] rounded-xl">
                        <span className="text-[#757575]">Date & Time</span>
                        <span className="text-[#424242]">{measurement.date}, {measurement.time}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-[#F5F5F5] rounded-xl">
                        <span className="text-[#757575]">Source</span>
                        <span className="text-[#424242]">{measurement.source}</span>
                      </div>
                      <div className="flex justify-between p-3 bg-[#F5F5F5] rounded-xl">
                        <span className="text-[#757575]">Status</span>
                        <span className={measurement.status === 'Normal' ? 'text-[#4CAF50]' : 'text-[#FF9800]'}>
                          {measurement.status}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-3">Related Metrics</h4>
                      <p className="text-sm text-[#757575] mb-2">At the same time:</p>
                      <div className="space-y-2">
                        <div className="flex justify-between p-3 bg-[#F5F5F5] rounded-xl">
                          <span className="text-sm">Blood Pressure</span>
                          <span className="text-sm">120/80 mmHg</span>
                        </div>
                        <div className="flex justify-between p-3 bg-[#F5F5F5] rounded-xl">
                          <span className="text-sm">Steps</span>
                          <span className="text-sm">3,452</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 rounded-xl">
                        Edit
                      </Button>
                      <Button variant="destructive" className="flex-1 rounded-xl">
                        Delete
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            ))}
          </div>
          <button className="w-full mt-3 py-2 text-[#2196F3] text-sm">
            Load More
          </button>
        </div>
      </div>

      {/* Manual Entry FAB */}
      <Sheet open={showAddEntry} onOpenChange={setShowAddEntry}>
        <SheetTrigger asChild>
          <button
            className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-[#2196F3] shadow-2xl flex items-center justify-center hover:bg-[#1565C0] transition-colors"
          >
            <Plus className="w-6 h-6 text-white" />
          </button>
        </SheetTrigger>

        <SheetContent side="bottom" className="rounded-t-3xl">
          <div className="max-w-md mx-auto pb-6">
            <div className="w-12 h-1 bg-[#E0E0E0] rounded-full mx-auto mb-6" />
            <SheetHeader>
              <SheetTitle>Add Heart Rate Measurement</SheetTitle>
            </SheetHeader>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block mb-2 text-sm">Value (bpm)</label>
                <Input
                  type="number"
                  placeholder="Enter heart rate"
                  className="h-14 rounded-xl bg-[#F5F5F5] border-0"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">Date & Time</label>
                <Input
                  type="datetime-local"
                  className="h-14 rounded-xl bg-[#F5F5F5] border-0"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">Notes (Optional)</label>
                <Textarea
                  placeholder="Add any notes..."
                  className="rounded-xl bg-[#F5F5F5] border-0"
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowAddEntry(false)}
                  className="flex-1 h-12 rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => setShowAddEntry(false)}
                  className="flex-1 h-12 bg-[#2196F3] hover:bg-[#1565C0] text-white rounded-xl"
                >
                  Save
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
