import React, { useState } from "react";
import { Waves, Activity, AlertTriangle } from "lucide-react";

export default function EarlyWarningSystem() {
  const [activeTab, setActiveTab] = useState("Flood");

  // Alerts for each disaster
  const alerts = {
    Flood: [
      {
        level: "Green",
        message: "No immediate flood threat. Stay alert for updates.",
        color: "bg-green-500 dark:bg-green-600",
        icon: <Waves className="w-6 h-6 text-white" />,
        updated: "10:15 AM",
      },
      {
        level: "Yellow",
        message: "Moderate flood risk. Prepare for possible evacuation.",
        color: "bg-yellow-400 dark:bg-yellow-500",
        icon: <Waves className="w-6 h-6 text-white" />,
        updated: "10:30 AM",
      },
      {
        level: "Red",
        message: "Severe flooding expected! Evacuate to higher ground immediately.",
        color: "bg-red-500 dark:bg-red-600",
        icon: <Waves className="w-6 h-6 text-white" />,
        updated: "10:45 AM",
      },
    ],
    Earthquake: [
      {
        level: "Green",
        message: "No earthquake activity detected.",
        color: "bg-green-500 dark:bg-green-600",
        icon: <Activity className="w-6 h-6 text-white" />,
        updated: "9:00 AM",
      },
      {
        level: "Yellow",
        message: "Mild tremors reported. Be prepared for aftershocks.",
        color: "bg-yellow-400 dark:bg-yellow-500",
        icon: <Activity className="w-6 h-6 text-white" />,
        updated: "9:20 AM",
      },
      {
        level: "Red",
        message: "Strong earthquake detected! Evacuate to open areas immediately.",
        color: "bg-red-500 dark:bg-red-600",
        icon: <Activity className="w-6 h-6 text-white" />,
        updated: "9:45 AM",
      },
    ],
  };

  const priority = { Red: 3, Yellow: 2, Green: 1 };
  const allAlerts = [...alerts.Flood, ...alerts.Earthquake];
  const mostCritical = allAlerts.reduce((prev, curr) =>
    priority[curr.level] > priority[prev.level] ? curr : prev
  );

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100">
      {/* 🔴 Live Status Banner */}
      <div
        className={`flex items-center gap-3 p-4 mb-6 rounded-xl shadow-md ${mostCritical.color}`}
      >
        <AlertTriangle className="w-6 h-6" />
        <div>
          <h3 className="font-bold text-lg">
            Current Active Alert – {mostCritical.level}
          </h3>
          <p className="text-sm">{mostCritical.message}</p>
          <p className="text-xs opacity-90 mt-1">
            Last updated: {mostCritical.updated}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-gray-100">
          <AlertTriangle className="text-red-500 dark:text-red-400" /> Early Warning Alerts
        </h2>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab("Flood")}
            className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${
              activeTab === "Flood"
                ? "bg-blue-600 dark:bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            }`}
          >
            <Waves /> Flood
          </button>
          <button
            onClick={() => setActiveTab("Earthquake")}
            className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${
              activeTab === "Earthquake"
                ? "bg-red-600 dark:bg-red-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            }`}
          >
            <Activity /> Earthquake
          </button>
        </div>

        {/* Alerts Display */}
        <div className="space-y-4">
          {alerts[activeTab].map((a, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 p-4 rounded-xl shadow-md text-white ${a.color}`}
            >
              <div className="flex-shrink-0">{a.icon}</div>
              <div>
                <h3 className="font-bold text-lg">
                  {activeTab} Alert – {a.level}
                </h3>
                <p className="text-sm">{a.message}</p>
                <p className="text-xs opacity-90 mt-1">
                  Last updated: {a.updated}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
