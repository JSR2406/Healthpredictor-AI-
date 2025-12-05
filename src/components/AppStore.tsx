import { Heart, Activity, Shield, Smartphone, LineChart, Users, Star, Download, Play } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export function AppStore() {
  return (
    <div className="min-h-screen bg-white">
      {/* App Icon Section */}
      <div className="bg-gradient-to-b from-[#F5F5F5] to-white p-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6">App Store Presence</h2>
          
          {/* App Icon */}
          <div className="flex items-start gap-8 mb-8">
            <div className="flex-shrink-0">
              <div 
                className="w-40 h-40 rounded-[44px] bg-gradient-to-br from-[#2196F3] to-[#1565C0] flex items-center justify-center relative overflow-hidden"
                style={{ boxShadow: '0 10px 40px rgba(33, 150, 243, 0.3)' }}
              >
                {/* Circuit pattern background */}
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full">
                    <circle cx="70" cy="30" r="2" fill="white" />
                    <circle cx="110" cy="50" r="2" fill="white" />
                    <circle cx="90" cy="90" r="2" fill="white" />
                    <circle cx="50" cy="110" r="2" fill="white" />
                    <line x1="70" y1="30" x2="110" y2="50" stroke="white" strokeWidth="1" />
                    <line x1="110" y1="50" x2="90" y2="90" stroke="white" strokeWidth="1" />
                    <line x1="90" y1="90" x2="50" y2="110" stroke="white" strokeWidth="1" />
                  </svg>
                </div>
                
                {/* Main heart icon */}
                <div className="relative">
                  <Heart className="w-24 h-24 text-white" fill="white" strokeWidth={0} />
                  {/* Pulse wave overlay */}
                  <svg className="absolute inset-0 w-24 h-24" style={{ top: '12px', left: '0' }}>
                    <path 
                      d="M 10,48 L 30,48 L 35,35 L 40,60 L 45,48 L 86,48" 
                      stroke="#E3F2FD" 
                      strokeWidth="3" 
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-center text-xs text-[#757575] mt-2">1024x1024px App Icon</p>
            </div>

            <div className="flex-1">
              <div className="mb-6">
                <h1 className="mb-2">Synergy</h1>
                <p className="text-[#757575] mb-4">Predict & Prevent Disease with AI</p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-[#FF9800]" fill="#FF9800" />
                    ))}
                    <span className="ml-2">4.8</span>
                  </div>
                  <span className="text-[#757575]">•</span>
                  <span className="text-[#757575]">100K+ Users</span>
                  <span className="text-[#757575]">•</span>
                  <Badge>Health & Fitness</Badge>
                </div>
                <div className="flex gap-3">
                  <Button className="bg-[#2196F3] hover:bg-[#1565C0]">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                  <Button variant="outline">
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Screenshots Section */}
      <div className="py-8 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto px-8">
          <h3 className="mb-6">App Screenshots</h3>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {[
              { title: "Your Health Dashboard", subtitle: "Real-time monitoring & insights" },
              { title: "50+ Disease Predictions", subtitle: "Science-based risk scores" },
              { title: "Connect Any Device", subtitle: "Apple Watch, Fitbit & more" },
              { title: "Personalized Actions", subtitle: "AI-powered recommendations" },
              { title: "Track Your Progress", subtitle: "Beautiful visualizations" },
              { title: "Share with Doctors", subtitle: "Export & collaborate" }
            ].map((screenshot, idx) => (
              <div key={idx} className="flex-shrink-0">
                <div className="w-64 h-[550px] bg-gradient-to-b from-[#2196F3] to-[#1565C0] rounded-[28px] p-1 relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                  <div className="relative h-full bg-white rounded-[24px] overflow-hidden">
                    {/* Status bar */}
                    <div className="h-12 bg-white flex items-center justify-center border-b border-[#E0E0E0]">
                      <div className="w-24 h-6 bg-black rounded-full"></div>
                    </div>
                    
                    {/* Content placeholder */}
                    <div className="p-4 flex flex-col items-center justify-center h-full">
                      {idx === 0 && <Heart className="w-16 h-16 text-[#2196F3] mb-4" />}
                      {idx === 1 && <Activity className="w-16 h-16 text-[#E91E63] mb-4" />}
                      {idx === 2 && <Smartphone className="w-16 h-16 text-[#4CAF50] mb-4" />}
                      {idx === 3 && <Shield className="w-16 h-16 text-[#FF9800] mb-4" />}
                      {idx === 4 && <LineChart className="w-16 h-16 text-[#673AB7] mb-4" />}
                      {idx === 5 && <Users className="w-16 h-16 text-[#00BCD4] mb-4" />}
                      
                      <div className="text-center">
                        <h4 className="mb-2">{screenshot.title}</h4>
                        <p className="text-sm text-[#757575]">{screenshot.subtitle}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Description Section */}
      <div className="py-12">
        <div className="max-w-4xl mx-auto px-8">
          <h3 className="mb-6">About Synergy</h3>
          <div className="prose max-w-none">
            <p className="mb-4">
              Synergy uses advanced artificial intelligence to predict your risk of 50+ diseases up to 20 years in advance. 
              Get personalized insights, connect your devices, and take action to improve your health before problems arise.
            </p>

            <h4 className="mb-4">Key Features</h4>
            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { icon: Activity, title: "50+ Disease Risk Predictions", desc: "Comprehensive health forecasting" },
                { icon: Heart, title: "Real-Time Monitoring", desc: "24/7 health data analysis" },
                { icon: Shield, title: "Personalized Action Plans", desc: "Tailored health interventions" },
                { icon: Smartphone, title: "Multi-Device Integration", desc: "Sync all your health devices" },
                { icon: LineChart, title: "AI-Powered Insights", desc: "Machine learning predictions" },
                { icon: Users, title: "HIPAA Compliant", desc: "Your data is secure & private" }
              ].map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <div key={idx} className="flex gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#2196F3]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#2196F3]" />
                    </div>
                    <div>
                      <h5>{feature.title}</h5>
                      <p className="text-sm text-[#757575]">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <h4 className="mb-4">Disease Predictions</h4>
            <div className="bg-[#F5F5F5] rounded-2xl p-6 mb-8">
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {[
                  "✓ Cardiovascular Disease",
                  "✓ Type 2 Diabetes",
                  "✓ Various Cancers",
                  "✓ Alzheimer's & Dementia",
                  "✓ Hypertension",
                  "✓ Stroke",
                  "✓ Kidney Disease",
                  "✓ Liver Disease",
                  "✓ Osteoporosis",
                  "✓ And 40+ more..."
                ].map((disease, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-[#4CAF50]">✓</span>
                    <span>{disease.replace('✓ ', '')}</span>
                  </div>
                ))}
              </div>
            </div>

            <h4 className="mb-4">How It Works</h4>
            <div className="grid grid-cols-4 gap-4 mb-8">
              {[
                { num: "1", title: "Connect", desc: "Link your health devices" },
                { num: "2", title: "Analyze", desc: "AI analyzes your data 24/7" },
                { num: "3", title: "Predict", desc: "Get personalized risk scores" },
                { num: "4", title: "Act", desc: "Follow recommendations" }
              ].map((step, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-[#2196F3] text-white flex items-center justify-center mx-auto mb-3" style={{ fontSize: '24px', fontWeight: '700' }}>
                    {step.num}
                  </div>
                  <h5 className="mb-1">{step.title}</h5>
                  <p className="text-sm text-[#757575]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Social Proof */}
      <div className="py-12 bg-[#F5F5F5]">
        <div className="max-w-4xl mx-auto px-8">
          <h3 className="mb-6 text-center">Trusted by Thousands</h3>
          <div className="grid grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-4xl mb-2">100K+</div>
              <p className="text-[#757575]">Active Users</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">4.8★</div>
              <p className="text-[#757575]">Average Rating</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">50M+</div>
              <p className="text-[#757575]">Data Points Analyzed</p>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { name: "Sarah M.", quote: "Synergy helped me reduce my diabetes risk by 15% in just 6 months!", rating: 5 },
              { name: "John D.", quote: "The AI predictions are incredibly accurate. My doctor was impressed!", rating: 5 }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6" style={{ boxShadow: 'var(--shadow-level-2)' }}>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#FF9800]" fill="#FF9800" />
                  ))}
                </div>
                <p className="mb-4">"{testimonial.quote}"</p>
                <span className="text-sm text-[#757575]">- {testimonial.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Download CTA */}
      <div className="py-12 bg-gradient-to-r from-[#2196F3] to-[#1565C0] text-white">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-white mb-4">Start Your Health Journey Today</h2>
          <p className="text-white/90 mb-8">Download Synergy and take control of your health</p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-white text-[#2196F3] hover:bg-white/90">
              <Download className="w-5 h-5 mr-2" />
              App Store
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Play className="w-5 h-5 mr-2" />
              Google Play
            </Button>
          </div>
        </div>
      </div>

      {/* What's New */}
      <div className="py-12 bg-white border-t border-[#E0E0E0]">
        <div className="max-w-4xl mx-auto px-8">
          <h3 className="mb-6">What's New in Version 1.0.0</h3>
          <div className="space-y-4">
            <div>
              <h5 className="mb-2">✨ New Features</h5>
              <ul className="space-y-2 text-[#757575]">
                <li>• Predict risk for 50+ diseases</li>
                <li>• Connect unlimited health devices</li>
                <li>• Real-time health monitoring</li>
                <li>• Personalized action plans</li>
                <li>• Beautiful data visualizations</li>
              </ul>
            </div>
            <div>
              <h5 className="mb-2">🐛 Bug Fixes</h5>
              <ul className="space-y-2 text-[#757575]">
                <li>• Improved sync reliability</li>
                <li>• Enhanced battery performance</li>
                <li>• Fixed rare crash on startup</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
