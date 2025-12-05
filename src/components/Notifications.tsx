import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  AlertTriangle, 
  Info, 
  Bell, 
  Trophy,
  Heart,
  Activity,
  Calendar,
  Trash2,
  Check
} from "lucide-react";
import { useState } from "react";

interface Notification {
  id: string;
  type: "alert" | "update" | "reminder" | "achievement";
  icon: typeof AlertTriangle;
  iconColor: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionLabel?: string;
}

export function Notifications({ onClose }: { onClose?: () => void }) {
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "alerts">("all");
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "alert",
      icon: AlertTriangle,
      iconColor: "#F44336",
      title: "Blood Pressure Spike Detected",
      message: "Your BP was 145/95 at 2:34 PM",
      time: "2 hours ago",
      read: false,
      actionLabel: "View Details"
    },
    {
      id: "2",
      type: "update",
      icon: Info,
      iconColor: "#2196F3",
      title: "Risk Score Updated",
      message: "Your cardiovascular risk decreased to 21.3%",
      time: "5 hours ago",
      read: false
    },
    {
      id: "3",
      type: "reminder",
      icon: Bell,
      iconColor: "#FF9800",
      title: "Medication Reminder",
      message: "Time to take Lisinopril",
      time: "6 hours ago",
      read: false,
      actionLabel: "Mark as Taken"
    },
    {
      id: "4",
      type: "achievement",
      icon: Trophy,
      iconColor: "#FFD700",
      title: "Goal Achieved!",
      message: "You reached 10,000 steps for 7 days",
      time: "1 day ago",
      read: true
    },
    {
      id: "5",
      type: "update",
      icon: Heart,
      iconColor: "#E91E63",
      title: "Heart Rate Alert",
      message: "Resting heart rate improved by 5 bpm",
      time: "1 day ago",
      read: true
    },
    {
      id: "6",
      type: "reminder",
      icon: Calendar,
      iconColor: "#673AB7",
      title: "Screening Reminder",
      message: "Annual checkup is due next week",
      time: "2 days ago",
      read: true,
      actionLabel: "Schedule"
    },
    {
      id: "7",
      type: "update",
      icon: Activity,
      iconColor: "#4CAF50",
      title: "Weekly Summary Ready",
      message: "Your health summary for this week is available",
      time: "3 days ago",
      read: true
    }
  ]);

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === "unread") return !n.read;
    if (activeTab === "alerts") return n.type === "alert";
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[#E0E0E0]">
        <div className="flex items-center justify-between mb-4">
          <h2>Notifications</h2>
          {notifications.length > 0 && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearAll}
              className="text-[#F44336]"
            >
              Clear All
            </Button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <TabButton
            active={activeTab === "all"}
            onClick={() => setActiveTab("all")}
            label="All"
            count={notifications.length}
          />
          <TabButton
            active={activeTab === "unread"}
            onClick={() => setActiveTab("unread")}
            label="Unread"
            count={unreadCount}
          />
          <TabButton
            active={activeTab === "alerts"}
            onClick={() => setActiveTab("alerts")}
            label="Alerts"
            count={notifications.filter(n => n.type === "alert").length}
          />
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {filteredNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="w-32 h-32 rounded-full bg-[#F5F5F5] flex items-center justify-center mb-4">
              <Bell className="w-16 h-16 text-[#BDBDBD]" />
            </div>
            <h3 className="mb-2 text-[#424242]">No notifications</h3>
            <p className="text-[#757575] text-center">
              You're all caught up! Check back later for updates.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E0E0E0]">
            {filteredNotifications.map((notification) => {
              const Icon = notification.icon;
              
              return (
                <div
                  key={notification.id}
                  className={`p-4 transition-colors ${
                    !notification.read ? 'bg-[#E3F2FD]' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${notification.iconColor}15` }}
                    >
                      <Icon 
                        className="w-5 h-5" 
                        style={{ color: notification.iconColor }}
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h5 className="flex-1">{notification.title}</h5>
                        {!notification.read && (
                          <div className="w-2 h-2 rounded-full bg-[#2196F3] flex-shrink-0 mt-1.5" />
                        )}
                      </div>
                      <p className="text-[#757575] mb-2">{notification.message}</p>
                      <p className="text-xs text-[#BDBDBD] mb-3">{notification.time}</p>

                      {/* Actions */}
                      <div className="flex gap-2">
                        {notification.actionLabel && (
                          <Button 
                            size="sm" 
                            className="bg-[#2196F3] hover:bg-[#1565C0] h-8"
                          >
                            {notification.actionLabel}
                          </Button>
                        )}
                        {!notification.read && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => markAsRead(notification.id)}
                            className="h-8"
                          >
                            <Check className="w-3 h-3 mr-1" />
                            Mark Read
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => deleteNotification(notification.id)}
                          className="h-8 text-[#F44336] hover:text-[#F44336] hover:bg-[#F44336]/10"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function TabButton({ 
  active, 
  onClick, 
  label, 
  count 
}: { 
  active: boolean; 
  onClick: () => void; 
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full transition-colors ${
        active
          ? 'bg-[#2196F3] text-white'
          : 'bg-[#F5F5F5] text-[#757575] hover:bg-[#E0E0E0]'
      }`}
    >
      {label} {count > 0 && `(${count})`}
    </button>
  );
}