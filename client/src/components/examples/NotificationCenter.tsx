import NotificationCenter from "../NotificationCenter";
import { useState } from "react";

export default function NotificationCenterExample() {
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      type: "training" as const,
      title: "New Training Assigned",
      message: "Password Security Best Practices module is now available",
      time: "5 minutes ago",
      read: false,
    },
    {
      id: "2",
      type: "policy" as const,
      title: "Policy Update",
      message: "Data Protection Policy v2.1 requires your acknowledgment",
      time: "1 hour ago",
      read: false,
    },
    {
      id: "3",
      type: "achievement" as const,
      title: "Achievement Unlocked!",
      message: "You've completed 5 training modules this month",
      time: "2 hours ago",
      read: true,
    },
    {
      id: "4",
      type: "alert" as const,
      title: "Security Alert",
      message: "Phishing simulation test will start tomorrow",
      time: "1 day ago",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="p-6 flex justify-end">
      <NotificationCenter
        notifications={notifications}
        unreadCount={unreadCount}
        onMarkAsRead={handleMarkAsRead}
        onMarkAllAsRead={handleMarkAllAsRead}
      />
    </div>
  );
}
