import React, { useState, useEffect } from "react";
import { Waves, Activity, AlertTriangle, Cloud, Sun, CloudRain, CloudLightning, Wind, Thermometer, Droplets } from "lucide-react";

export default function EarlyWarningSystem() {
  const [activeTab, setActiveTab] = useState("Flood");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Weather API function
  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API delay for realistic experience
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Generate realistic demo weather data
      const weatherConditions = [
        { main: "Clear", description: "clear sky" },
        { main: "Clouds", description: "scattered clouds" },
        { main: "Rain", description: "light rain" },
        { main: "Thunderstorm", description: "thunderstorm" },
        { main: "Clouds", description: "broken clouds" }
      ];
      
      const randomCondition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
      
      const demoWeather = {
        location: {
          name: "Manila",
          country: "Philippines"
        },
        current: {
          temperature: Math.floor(Math.random() * 15) + 20,
          feels_like: Math.floor(Math.random() * 15) + 25,
          humidity: Math.floor(Math.random() * 40) + 50,
          wind_speed: parseFloat((Math.random() * 15 + 2).toFixed(1)),
          weather_condition: randomCondition.main,
          description: randomCondition.description
        },
        last_updated: Date.now() / 1000
      };
      
      setWeather(demoWeather);
      
    } catch (err) {
      console.error('Weather fetch error:', err);
      setError('Unable to fetch weather data');
      
      // Fallback data
      setWeather({
        location: { name: "Manila" },
        current: {
          temperature: 28,
          humidity: 75,
          feels_like: 32,
          wind_speed: 5.2,
          weather_condition: "Clouds",
          description: "scattered clouds"
        },
        last_updated: Date.now() / 1000
      });
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather on component mount and every 5 minutes
  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 5 * 60 * 1000); // 5 minutes
    return () => clearInterval(interval);
  }, []);

  // Weather icon mapping
  const getWeatherIcon = (weatherMain) => {
    const iconMap = {
      Clear: <Sun className="w-8 h-8 text-yellow-500" />,
      Clouds: <Cloud className="w-8 h-8 text-gray-500" />,
      Rain: <CloudRain className="w-8 h-8 text-blue-500" />,
      Thunderstorm: <CloudLightning className="w-8 h-8 text-purple-500" />,
      Snow: <Cloud className="w-8 h-8 text-blue-300" />,
      Mist: <Cloud className="w-8 h-8 text-gray-400" />,
      Fog: <Cloud className="w-8 h-8 text-gray-400" />,
      Haze: <Cloud className="w-8 h-8 text-gray-400" />,
    };
    return iconMap[weatherMain] || <Sun className="w-8 h-8 text-yellow-500" />;
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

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

      {/* 🌤️ Real-time Weather Section */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-gray-100">
          <Thermometer className="text-blue-500 dark:text-blue-400" /> Real-time Weather
        </h2>
        
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-gray-600 dark:text-gray-400">Loading weather data...</span>
          </div>
        ) : error ? (
          <div className="text-center py-8 text-red-500">
            <AlertTriangle className="w-8 h-8 mx-auto mb-2" />
            <p>{error}</p>
          </div>
        ) : weather ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Current Weather */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold">Current Weather</h3>
                {getWeatherIcon(weather.current.weather_condition)}
              </div>
              <div className="text-3xl font-bold mb-1">
                {Math.round(weather.current.temperature)}°C
              </div>
              <div className="text-sm opacity-90 capitalize">
                {weather.current.description}
              </div>
              <div className="text-xs opacity-75 mt-2">
                Feels like {Math.round(weather.current.feels_like)}°C
              </div>
            </div>

            {/* Location & Time */}
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Wind className="w-5 h-5" />
                <h3 className="font-semibold">Location</h3>
              </div>
              <div className="text-lg font-bold mb-1">{weather.location.name}</div>
              <div className="text-sm opacity-90">Last Updated</div>
              <div className="text-xs opacity-75">{formatTime(weather.last_updated)}</div>
            </div>

            {/* Humidity */}
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="w-5 h-5" />
                <h3 className="font-semibold">Humidity</h3>
              </div>
              <div className="text-3xl font-bold mb-1">{weather.current.humidity}%</div>
              <div className="text-sm opacity-90">Relative Humidity</div>
              <div className="text-xs opacity-75 mt-2">
                {weather.current.humidity > 80 ? "High humidity" : 
                 weather.current.humidity > 60 ? "Moderate humidity" : "Low humidity"}
              </div>
            </div>

            {/* Wind Speed */}
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Wind className="w-5 h-5" />
                <h3 className="font-semibold">Wind Speed</h3>
              </div>
              <div className="text-3xl font-bold mb-1">{weather.current.wind_speed} m/s</div>
              <div className="text-sm opacity-90">Wind Speed</div>
              <div className="text-xs opacity-75 mt-2">
                {weather.current.wind_speed > 10 ? "Strong winds" : 
                 weather.current.wind_speed > 5 ? "Moderate winds" : "Light winds"}
              </div>
            </div>
          </div>
        ) : null}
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
