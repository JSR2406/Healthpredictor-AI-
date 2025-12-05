import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import { 
  User, 
  Mail, 
  Phone, 
  Heart, 
  Shield, 
  FileText,
  Download,
  Trash2,
  Bell,
  Smartphone,
  Stethoscope,
  Globe,
  Sun,
  HelpCircle,
  MessageSquare,
  Bug,
  Lightbulb,
  Star,
  ChevronRight,
  Trophy,
  Target,
  TrendingUp,
  Lock,
  LogOut,
  Camera
} from "lucide-react";
import { useState } from "react";

export function Profile() {
  const [notifications, setNotifications] = useState({
    push: true,
    riskAlerts: true,
    healthTips: true,
    medication: true,
    goals: true,
    weeklySummary: true,
    email: false
  });

  const [preferences, setPreferences] = useState({
    units: "Imperial",
    language: "English",
    timeFormat: "12-hour",
    theme: "Auto",
    haptic: true
  });

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-8">
      {/* Header */}
      <div className="h-48 bg-gradient-to-br from-[#2196F3] to-[#E3F2FD] relative">
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
          <div className="relative mb-3">
            <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center">
              <User className="w-16 h-16 text-[#BDBDBD]" />
            </div>
            <button className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-[#2196F3] flex items-center justify-center border-4 border-white">
              <Camera className="w-4 h-4 text-white" />
            </button>
          </div>
          <h3 className="text-white mb-1">John Smith</h3>
          <Badge className="bg-white/20 text-white border-white/30">
            78 - Good Health
          </Badge>
          <p className="text-white/80 text-sm mt-2">Member since Oct 2024</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-4 -mt-8 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white p-4 rounded-2xl text-center" style={{ boxShadow: 'var(--shadow-level-2)' }}>
            <Trophy className="w-6 h-6 text-[#FF9800] mx-auto mb-2" />
            <div className="mb-1">47</div>
            <p className="text-xs text-[#757575]">Days Active</p>
          </div>
          <div className="bg-white p-4 rounded-2xl text-center" style={{ boxShadow: 'var(--shadow-level-2)' }}>
            <Target className="w-6 h-6 text-[#4CAF50] mx-auto mb-2" />
            <div className="mb-1">12</div>
            <p className="text-xs text-[#757575]">Goals Met</p>
          </div>
          <div className="bg-white p-4 rounded-2xl text-center" style={{ boxShadow: 'var(--shadow-level-2)' }}>
            <TrendingUp className="w-6 h-6 text-[#2196F3] mx-auto mb-2" />
            <div className="mb-1">5%</div>
            <p className="text-xs text-[#757575]">Improved</p>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="px-4 mb-6">
        <h4 className="mb-3 text-[#424242]">Personal Information</h4>
        <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-level-2)' }}>
          <MenuItem 
            icon={<User className="w-5 h-5" />}
            label="Basic Information"
            value="John Smith, Male, 45"
          />
          <Divider />
          <MenuItem 
            icon={<Mail className="w-5 h-5" />}
            label="Contact Details"
            value="john@email.com"
          />
          <Divider />
          <MenuItem 
            icon={<Phone className="w-5 h-5" />}
            label="Emergency Contact"
            value="Jane Smith"
          />
          <Divider />
          <MenuItem 
            icon={<Heart className="w-5 h-5" />}
            label="Health Background"
            value="Blood type, Allergies, Medications"
          />
        </div>
      </div>

      {/* Account Settings */}
      <div className="px-4 mb-6">
        <h4 className="mb-3 text-[#424242]">Account Settings</h4>
        <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-level-2)' }}>
          <div className="p-4 flex items-center justify-between">
            <div>
              <p className="mb-1">Email</p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#757575]">john@email.com</span>
                <Badge className="bg-[#4CAF50] text-white text-xs rounded-full">Verified</Badge>
              </div>
            </div>
            <Button size="sm" variant="outline">Change</Button>
          </div>
          <Divider />
          <div className="p-4 flex items-center justify-between">
            <div>
              <p className="mb-1">Password</p>
              <span className="text-sm text-[#757575]">••••••••</span>
            </div>
            <Button size="sm" variant="outline">Change</Button>
          </div>
          <Divider />
          <div className="p-4 flex items-center justify-between">
            <div>
              <p className="mb-1">Two-Factor Authentication</p>
              <Badge variant="outline" className="text-xs">Recommended</Badge>
            </div>
            <Switch />
          </div>
        </div>
      </div>

      {/* Privacy & Security */}
      <div className="px-4 mb-6">
        <h4 className="mb-3 text-[#424242]">Privacy & Security</h4>
        <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-level-2)' }}>
          <MenuItem 
            icon={<Shield className="w-5 h-5" />}
            label="Data Sharing Preferences"
            value="Customize what you share"
          />
          <Divider />
          <MenuItem 
            icon={<FileText className="w-5 h-5" />}
            label="Privacy Policy"
          />
          <Divider />
          <MenuItem 
            icon={<FileText className="w-5 h-5" />}
            label="Terms of Service"
          />
          <Divider />
          <MenuItem 
            icon={<Download className="w-5 h-5" />}
            label="Download My Data"
            value="Export all your health data"
            action={<Button size="sm" variant="outline">Request</Button>}
          />
          <Divider />
          <MenuItem 
            icon={<Trash2 className="w-5 h-5 text-[#F44336]" />}
            label="Delete Account"
            labelColor="text-[#F44336]"
          />
        </div>
      </div>

      {/* Notifications */}
      <div className="px-4 mb-6">
        <h4 className="mb-3 text-[#424242]">Notifications</h4>
        <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-level-2)' }}>
          <ToggleItem 
            label="Push Notifications"
            description="Enable push notifications"
            checked={notifications.push}
            onChange={(checked) => setNotifications({...notifications, push: checked})}
          />
          <Divider />
          <ToggleItem 
            label="Risk Alerts"
            description="Get notified when risks change"
            checked={notifications.riskAlerts}
            onChange={(checked) => setNotifications({...notifications, riskAlerts: checked})}
          />
          <Divider />
          <ToggleItem 
            label="Daily Health Tips"
            checked={notifications.healthTips}
            onChange={(checked) => setNotifications({...notifications, healthTips: checked})}
          />
          <Divider />
          <ToggleItem 
            label="Medication Reminders"
            checked={notifications.medication}
            onChange={(checked) => setNotifications({...notifications, medication: checked})}
          />
          <Divider />
          <ToggleItem 
            label="Goal Achievements"
            checked={notifications.goals}
            onChange={(checked) => setNotifications({...notifications, goals: checked})}
          />
          <Divider />
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="mb-1">Weekly Summary</p>
                <p className="text-sm text-[#757575]">Monday 9:00 AM</p>
              </div>
              <Switch 
                checked={notifications.weeklySummary}
                onCheckedChange={(checked) => setNotifications({...notifications, weeklySummary: checked})}
              />
            </div>
          </div>
          <Divider />
          <ToggleItem 
            label="Email Notifications"
            description="Receive email updates"
            checked={notifications.email}
            onChange={(checked) => setNotifications({...notifications, email: checked})}
          />
        </div>
      </div>

      {/* Connected Services */}
      <div className="px-4 mb-6">
        <h4 className="mb-3 text-[#424242]">Connected Services</h4>
        <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-level-2)' }}>
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-[#757575]" />
              <div>
                <p className="mb-1">Health Apps</p>
                <span className="text-sm text-[#4CAF50]">Connected</span>
              </div>
            </div>
            <Button size="sm" variant="outline">Manage</Button>
          </div>
          <Divider />
          <MenuItem 
            icon={<Smartphone className="w-5 h-5" />}
            label="Fitness Trackers"
            value="3 devices"
          />
          <Divider />
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Stethoscope className="w-5 h-5 text-[#757575]" />
              <div>
                <p className="mb-1">Share with Healthcare Provider</p>
                <span className="text-sm text-[#757575]">Not connected</span>
              </div>
            </div>
            <Button size="sm" className="bg-[#2196F3]">Connect</Button>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="px-4 mb-6">
        <h4 className="mb-3 text-[#424242]">Preferences</h4>
        <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-level-2)' }}>
          <MenuItem 
            icon={<Globe className="w-5 h-5" />}
            label="Measurement Units"
            value={preferences.units}
          />
          <Divider />
          <MenuItem 
            icon={<Globe className="w-5 h-5" />}
            label="Language"
            value={preferences.language}
          />
          <Divider />
          <MenuItem 
            icon={<Globe className="w-5 h-5" />}
            label="Time Format"
            value={preferences.timeFormat}
          />
          <Divider />
          <MenuItem 
            icon={<Sun className="w-5 h-5" />}
            label="Theme"
            value={preferences.theme}
          />
          <Divider />
          <ToggleItem 
            label="Haptic Feedback"
            description="Vibration feedback"
            checked={preferences.haptic}
            onChange={(checked) => setPreferences({...preferences, haptic: checked})}
          />
        </div>
      </div>

      {/* Support & Help */}
      <div className="px-4 mb-6">
        <h4 className="mb-3 text-[#424242]">Support & Help</h4>
        <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-level-2)' }}>
          <MenuItem 
            icon={<HelpCircle className="w-5 h-5" />}
            label="Help Center & FAQs"
          />
          <Divider />
          <MenuItem 
            icon={<MessageSquare className="w-5 h-5" />}
            label="Contact Support"
          />
          <Divider />
          <MenuItem 
            icon={<Bug className="w-5 h-5" />}
            label="Report a Bug"
          />
          <Divider />
          <MenuItem 
            icon={<Lightbulb className="w-5 h-5" />}
            label="Suggest a Feature"
          />
          <Divider />
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-[#FF9800]" />
              <div>
                <p className="mb-1">Rate on App Store</p>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-4 h-4 text-[#FF9800]" fill="#FF9800" />
                  ))}
                </div>
              </div>
            </div>
            <Button size="sm" variant="outline">Rate Now</Button>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="px-4 mb-6">
        <h4 className="mb-3 text-[#424242]">About</h4>
        <div className="bg-white rounded-2xl overflow-hidden" style={{ boxShadow: 'var(--shadow-level-2)' }}>
          <div className="p-4 flex items-center justify-between">
            <div>
              <p className="mb-1">App Version</p>
              <span className="text-sm text-[#757575]">1.0.0 (Build 234)</span>
            </div>
            <Button size="sm" variant="link" className="text-[#2196F3]">Check for updates</Button>
          </div>
          <Divider />
          <MenuItem 
            icon={<FileText className="w-5 h-5" />}
            label="What's New"
            badge={<Badge className="bg-[#2196F3] text-white text-xs">NEW</Badge>}
          />
          <Divider />
          <MenuItem 
            icon={<Lock className="w-5 h-5" />}
            label="Legal Information"
          />
          <Divider />
          <MenuItem 
            icon={<FileText className="w-5 h-5" />}
            label="Open Source Licenses"
          />
        </div>
      </div>

      {/* Sign Out */}
      <div className="px-4 mb-6">
        <button className="w-full bg-white p-4 rounded-2xl flex items-center justify-center gap-2 text-[#F44336]" style={{ boxShadow: 'var(--shadow-level-2)' }}>
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}

function MenuItem({ 
  icon, 
  label, 
  value, 
  action,
  badge,
  labelColor = "text-foreground" 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value?: string;
  action?: React.ReactNode;
  badge?: React.ReactNode;
  labelColor?: string;
}) {
  return (
    <button className="w-full p-4 flex items-center gap-3 hover:bg-[#F5F5F5] transition-colors">
      <div className="text-[#757575]">{icon}</div>
      <div className="flex-1 text-left">
        <div className="flex items-center gap-2">
          <p className={`mb-0.5 ${labelColor}`}>{label}</p>
          {badge}
        </div>
        {value && <p className="text-sm text-[#757575]">{value}</p>}
      </div>
      {action ? action : <ChevronRight className="w-5 h-5 text-[#BDBDBD]" />}
    </button>
  );
}

function ToggleItem({ 
  label, 
  description, 
  checked, 
  onChange 
}: { 
  label: string; 
  description?: string; 
  checked: boolean; 
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="p-4 flex items-center justify-between">
      <div>
        <p className="mb-0.5">{label}</p>
        {description && <p className="text-sm text-[#757575]">{description}</p>}
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-[#E0E0E0] mx-4" />;
}