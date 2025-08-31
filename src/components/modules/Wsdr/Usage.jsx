import React from "react";
import { ShieldCheck, Info } from "lucide-react";
import { Waves, Mountain, Activity } from "lucide-react"; // Icons for hazards

export default function EarlyWarningInfo() {
  const guidelines = [
    "Prepare an emergency bag with water, food, medicine, and important documents.",
    "Identify the nearest evacuation centers in your community.",
    "Stay tuned to official announcements and advisories.",
    "Follow evacuation orders and authorities’ instructions.",
    "Avoid spreading unverified information during disasters."
  ];

  const advisories = [
    {
      type: "Storm Surge",
      icon: <Waves className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
      details: "Move to higher ground immediately. Avoid coastal and low-lying areas."
    },
    {
      type: "Volcanic Ashfall",
      icon: <Mountain className="w-8 h-8 text-gray-600 dark:text-gray-400" />,
      details: "Wear face masks, goggles, and stay indoors. Seal windows and doors."
    },
    {
      type: "Tsunami",
      icon: <Activity className="w-8 h-8 text-red-600 dark:text-red-400" />,
      details: "Evacuate to higher ground without delay. Stay away from beaches and river mouths."
    }
  ];

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen space-y-6 text-gray-900 dark:text-gray-100">
      {/* Safety Guidelines Section */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-green-700 dark:text-green-400">
          <ShieldCheck /> Safety Guidelines
        </h2>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
          {guidelines.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </div>

      {/* Hazard-Specific Advisories */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-700 dark:text-blue-400">
          <Info /> Hazard-Specific Advisories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {advisories.map((h, i) => (
            <div
              key={i}
              className="p-4 border rounded-xl bg-blue-50 dark:bg-gray-700 hover:shadow-lg transition flex flex-col items-start space-y-2"
            >
              <div className="flex items-center gap-2">
                {h.icon}
                <h3 className="font-semibold text-lg">{h.type}</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 text-sm">{h.details}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
