import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Activity, Bluetooth, Bell, Lock } from "lucide-react";
import { useState } from "react";

export function OnboardingPermissions({ onComplete }: { onComplete: () => void }) {
  const [permissions, setPermissions] = useState({
    health: true,
    bluetooth: true,
    notifications: true
  });

  const permissionCards = [
    {
      id: 'health',
      icon: Activity,
      title: 'Health Data Access',
      description: 'Access health and fitness data',
      color: '#2196F3'
    },
    {
      id: 'bluetooth',
      icon: Bluetooth,
      title: 'Bluetooth Devices',
      description: 'Connect medical devices',
      color: '#00BCD4'
    },
    {
      id: 'notifications',
      icon: Bell,
      title: 'Notifications',
      description: 'Send health alerts and reminders',
      color: '#FF9800'
    }
  ];

  return (
    <div className="h-screen w-full bg-white flex flex-col">
      {/* Header */}
      <div className="p-6 pb-4">
        <h2 className="mb-2">We Need Your Permission</h2>
        <p className="text-[#757575]">To provide accurate predictions</p>
      </div>

      {/* Permission Cards */}
      <div className="flex-1 px-6 space-y-4 overflow-y-auto">
        {permissionCards.map((perm) => {
          const Icon = perm.icon;
          return (
            <div
              key={perm.id}
              className="p-4 rounded-2xl border-2 border-[#E0E0E0] bg-white"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${perm.color}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color: perm.color }} />
                </div>
                <div className="flex-1">
                  <h4 className="mb-1">{perm.title}</h4>
                  <p className="text-[#757575]">{perm.description}</p>
                </div>
                <Switch
                  checked={permissions[perm.id as keyof typeof permissions]}
                  onCheckedChange={(checked) =>
                    setPermissions({ ...permissions, [perm.id]: checked })
                  }
                />
              </div>
            </div>
          );
        })}

        {/* Privacy Statement */}
        <div className="mt-8 p-4 rounded-2xl bg-[#F5F5F5]">
          <p className="text-[#757575] text-center mb-4">
            Your data is encrypted and never shared
          </p>
          <div className="flex items-center justify-center gap-2">
            <Lock className="w-4 h-4 text-[#4CAF50]" />
            <span className="text-[#4CAF50]">HIPAA Compliant</span>
          </div>
        </div>

        <button className="w-full text-[#2196F3] text-center py-2">
          Learn more about privacy
        </button>
      </div>

      {/* Bottom Button */}
      <div className="p-6">
        <Button
          onClick={onComplete}
          className="w-full h-12 bg-[#2196F3] hover:bg-[#1565C0] text-white rounded-xl"
        >
          Allow Access
        </Button>
      </div>
    </div>
  );
}
