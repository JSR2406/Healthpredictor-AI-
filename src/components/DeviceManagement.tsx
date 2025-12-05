import { ArrowLeft, Plus, Bluetooth, Activity, Heart, Droplet, Scale, Thermometer, Watch, MoreVertical, Battery, Signal, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Switch } from "./ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useState } from "react";

export function DeviceManagement() {
  const [isScanning, setIsScanning] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<any>(null);

  const connectedDevices = [
    {
      id: 1,
      name: "Omron BP Monitor",
      type: "Blood Pressure Monitor",
      status: "Connected",
      lastSync: "2 minutes ago",
      battery: 87,
      icon: Activity,
      color: "#2196F3",
      bgColor: "#E8F5E9"
    },
    {
      id: 2,
      name: "Withings Body+",
      type: "Smart Scale",
      status: "Connected",
      lastSync: "This morning",
      battery: 62,
      icon: Scale,
      color: "#9C27B0",
      bgColor: "#F3E5F5"
    },
    {
      id: 3,
      name: "Apple Watch Series 8",
      type: "Smart Watch",
      status: "Syncing...",
      lastSync: "Real-time",
      battery: 95,
      icon: Watch,
      color: "#F44336",
      bgColor: "#FFEBEE",
      syncing: true
    }
  ];

  const availableDevices = [
    {
      name: "Accu-Chek Guide",
      type: "Glucose Meter",
      signal: "Strong",
      distance: "Nearby",
      icon: Droplet
    },
    {
      name: "Fitbit Charge 5",
      type: "Fitness Tracker",
      signal: "Medium",
      distance: "Nearby",
      icon: Activity
    }
  ];

  const supportedDevices = [
    { name: "Heart Rate Monitors", icon: Heart, supported: true },
    { name: "Blood Pressure", icon: Activity, supported: true },
    { name: "Glucose Meters", icon: Droplet, supported: true },
    { name: "Weight Scales", icon: Scale, supported: true },
    { name: "Pulse Oximeters", icon: Activity, supported: true },
    { name: "Thermometers", icon: Thermometer, supported: true },
    { name: "Fitness Trackers", icon: Activity, supported: true },
    { name: "Smart Watches", icon: Watch, supported: true }
  ];

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-6">
      {/* Header */}
      <div className="bg-white sticky top-0 z-10 shadow-sm px-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <ArrowLeft className="w-6 h-6 text-[#424242]" />
          <h3>My Devices</h3>
          <Button size="icon" variant="ghost" className="rounded-full">
            <Plus className="w-6 h-6 text-[#2196F3]" />
          </Button>
        </div>
        <p className="text-sm text-[#757575]">Connected health devices</p>
      </div>

      {/* Connected Devices */}
      <div className="px-4 pt-6">
        <p className="text-sm mb-4">Connected Devices ({connectedDevices.length})</p>
        <div className="space-y-3">
          {connectedDevices.map((device) => {
            const Icon = device.icon;
            return (
              <Sheet key={device.id}>
                <SheetTrigger asChild>
                  <button
                    onClick={() => setSelectedDevice(device)}
                    className="w-full bg-white rounded-2xl p-4 shadow-sm border-2 transition-all hover:border-[#2196F3]"
                    style={{ 
                      backgroundColor: device.bgColor,
                      borderColor: device.status === 'Connected' ? '#4CAF50' : '#E0E0E0'
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-[60px] h-[60px] rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${device.color}15` }}
                      >
                        <Icon className="w-8 h-8" style={{ color: device.color }} />
                      </div>
                      
                      <div className="flex-1 text-left">
                        <h4 className="mb-1">{device.name}</h4>
                        <p className="text-sm text-[#757575] mb-1">{device.type}</p>
                        <div className="flex items-center gap-2">
                          {device.syncing ? (
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full bg-[#2196F3] animate-pulse" />
                              <span className="text-xs text-[#2196F3]">Syncing...</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 rounded-full bg-[#4CAF50]" />
                              <span className="text-xs text-[#4CAF50]">Connected</span>
                            </div>
                          )}
                          <span className="text-xs text-[#757575]">• {device.lastSync}</span>
                        </div>
                        <div className="flex items-center gap-1 mt-1">
                          <Battery className="w-3 h-3 text-[#757575]" />
                          <span className="text-xs text-[#757575]">{device.battery}%</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <MoreVertical className="w-5 h-5 text-[#BDBDBD]" />
                        <ArrowLeft className="w-5 h-5 text-[#BDBDBD] rotate-180" />
                      </div>
                    </div>
                  </button>
                </SheetTrigger>

                {/* Device Details Sheet */}
                <SheetContent side="bottom" className="rounded-t-3xl">
                  <div className="max-w-md mx-auto">
                    <div className="w-12 h-1 bg-[#E0E0E0] rounded-full mx-auto mb-6" />
                    <SheetHeader>
                      <SheetTitle>{device.name}</SheetTitle>
                    </SheetHeader>

                    <Tabs defaultValue="overview" className="mt-6">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="data">Data</TabsTrigger>
                        <TabsTrigger value="settings">Settings</TabsTrigger>
                      </TabsList>

                      <TabsContent value="overview" className="space-y-4 mt-4">
                        <div
                          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
                          style={{ backgroundColor: `${device.color}15` }}
                        >
                          <Icon className="w-10 h-10" style={{ color: device.color }} />
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex justify-between p-3 bg-[#F5F5F5] rounded-xl">
                            <span className="text-[#757575]">Model</span>
                            <span className="text-[#424242]">{device.name}</span>
                          </div>
                          <div className="flex justify-between p-3 bg-[#F5F5F5] rounded-xl">
                            <span className="text-[#757575]">Battery</span>
                            <span className="text-[#424242]">{device.battery}%</span>
                          </div>
                          <div className="flex justify-between p-3 bg-[#F5F5F5] rounded-xl">
                            <span className="text-[#757575]">Last Sync</span>
                            <span className="text-[#424242]">{device.lastSync}</span>
                          </div>
                          <div className="flex justify-between p-3 bg-[#F5F5F5] rounded-xl">
                            <span className="text-[#757575]">Total Readings</span>
                            <span className="text-[#424242]">247</span>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="data" className="mt-4">
                        <div className="space-y-2">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="p-3 bg-[#F5F5F5] rounded-xl flex items-center justify-between">
                              <div>
                                <p className="text-sm">120/80 mmHg</p>
                                <p className="text-xs text-[#757575]">Oct 8, 2:30 PM</p>
                              </div>
                              <div className="px-2 py-1 rounded-full bg-[#4CAF50]/10">
                                <span className="text-xs text-[#4CAF50]">Normal</span>
                              </div>
                            </div>
                          ))}
                          <button className="w-full text-[#2196F3] text-sm py-2">View All Data</button>
                        </div>
                      </TabsContent>

                      <TabsContent value="settings" className="mt-4">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-3 bg-[#F5F5F5] rounded-xl">
                            <span className="text-[#424242]">Auto-sync</span>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between p-3 bg-[#F5F5F5] rounded-xl">
                            <span className="text-[#424242]">Notifications</span>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between p-3 bg-[#F5F5F5] rounded-xl">
                            <span className="text-[#424242]">Background sync</span>
                            <Switch defaultChecked />
                          </div>
                          <Button className="w-full bg-[#2196F3] hover:bg-[#1565C0] text-white rounded-xl mt-4">
                            Update Firmware
                          </Button>
                          <Button variant="destructive" className="w-full rounded-xl">
                            Forget Device
                          </Button>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                </SheetContent>
              </Sheet>
            );
          })}
        </div>
      </div>

      {/* Available Devices */}
      <div className="px-4 pt-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm">Available Devices</p>
          <Button
            size="sm"
            variant="outline"
            onClick={handleScan}
            className="rounded-lg"
          >
            {isScanning ? (
              <>
                <div className="w-4 h-4 border-2 border-[#2196F3] border-t-transparent rounded-full animate-spin mr-2" />
                Scanning...
              </>
            ) : (
              <>
                <Bluetooth className="w-4 h-4 mr-2" />
                Scan
              </>
            )}
          </Button>
        </div>

        {availableDevices.length > 0 ? (
          <div className="space-y-3">
            {availableDevices.map((device, i) => {
              const Icon = device.icon;
              return (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-[#E0E0E0]">
                  <div className="flex items-center gap-4">
                    <div className="w-[60px] h-[60px] rounded-full bg-[#F5F5F5] flex items-center justify-center">
                      <Bluetooth className="w-8 h-8 text-[#757575]" />
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="mb-1">{device.name}</h4>
                      <p className="text-sm text-[#757575] mb-1">{device.type}</p>
                      <div className="flex items-center gap-2">
                        <Signal className="w-3 h-3 text-[#4CAF50]" />
                        <span className="text-xs text-[#757575]">{device.signal} • {device.distance}</span>
                      </div>
                    </div>

                    <Button size="sm" className="bg-[#2196F3] hover:bg-[#1565C0] text-white rounded-lg">
                      Connect
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
            <Bluetooth className="w-12 h-12 text-[#BDBDBD] mx-auto mb-3" />
            <h4 className="mb-2">No devices found</h4>
            <p className="text-sm text-[#757575] mb-4">
              Make sure your device is turned on and in pairing mode
            </p>
            <Button variant="outline" onClick={handleScan} className="rounded-lg">
              Scan Again
            </Button>
          </div>
        )}
      </div>

      {/* Supported Devices */}
      <div className="px-4 pt-6">
        <p className="text-sm mb-4">Supported Devices</p>
        <div className="grid grid-cols-2 gap-3">
          {supportedDevices.map((device, i) => {
            const Icon = device.icon;
            return (
              <div
                key={i}
                className="bg-[#F5F5F5] rounded-2xl p-4 flex flex-col items-center justify-center h-[100px] relative"
              >
                <Icon className="w-8 h-8 text-[#757575] mb-2" />
                <span className="text-xs text-center text-[#757575]">{device.name}</span>
                {device.supported && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#4CAF50] flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
