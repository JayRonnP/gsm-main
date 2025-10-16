import React, { useState } from "react";
import {
  MapPin,
  AlertTriangle,
  Layers,
  ToggleRight,
  Search,
  Clock,
  Download,
  Info,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, Polygon } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix Leaflet default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function HazardMapUI() {
  const [activeLayer, setActiveLayer] = useState({
    flood: true,
    earthquake: true,
    evacuation: true,
    heatmap: false,
  });
  const [selectedHazard, setSelectedHazard] = useState("Flood");
  const [timeIndex, setTimeIndex] = useState(0);
  const [query, setQuery] = useState("");
  const [showInfoPanel, setShowInfoPanel] = useState(false);

  const toggleLayer = (key) =>
    setActiveLayer((s) => ({ ...s, [key]: !s[key] }));

  const summary = {
    Flood: { activeAlerts: 1, atRiskHH: 3420, severity: "Moderate" },
    Earthquake: { activeAlerts: 0, atRiskHH: 0, severity: "Low" },
  };

  const floodPolygons = [
    [
      [14.666, 120.970],
      [14.662, 120.972],
      [14.660, 120.976],
      [14.665, 120.978],
    ],
  ];

  const earthquakeMarkers = [
    { position: [14.657, 120.980], magnitude: 4.5, date: "2025-08-26" },
  ];

  const evacuationCenters = [
    { position: [14.659, 120.975], name: "Brgy Hall" },
    { position: [14.664, 120.974], name: "Daycare Center" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 text-gray-900 dark:text-gray-100">
      {/* Top banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="text-red-600 dark:text-red-400" />
          <div>
            <h1 className="text-2xl font-bold">Caloocan Hazard Map</h1>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Flood & Earthquake overview
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowInfoPanel((s) => !s)}
            className="flex items-center gap-2 bg-white dark:bg-gray-800 border px-3 py-2 rounded-lg shadow-sm text-sm"
            title="Legend & Info"
          >
            <Info /> Legend
          </button>

          <button className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 rounded-lg shadow-sm text-sm">
            <Download /> Export
          </button>
        </div>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* LEFT: Controls + Search + Layers */}
        <aside className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow p-4 sticky top-6 h-fit">
          {/* Search */}
          <div className="mb-4">
            <label className="block text-xs text-gray-500 dark:text-gray-300 mb-1">
              Search place / barangay
            </label>
            <div className="flex items-center gap-2">
              <Search className="text-gray-500 dark:text-gray-300" />
              <input
                className="flex-1 p-2 border rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="Search e.g., Brgy 176, Caloocan"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Layers */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold mb-2">Layers</h3>
            <div className="flex flex-col gap-2">
              {[
                { key: "flood", label: "Flood", color: "blue-600" },
                { key: "earthquake", label: "Earthquake", color: "red-600" },
                { key: "evacuation", label: "Evacuation Centers", color: "indigo-600" },
                { key: "heatmap", label: "Risk Heatmap", color: "orange-600" },
              ].map((layer) => (
                <label
                  key={layer.key}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <Layers className={`text-${layer.color}`} />
                    {layer.label}
                  </div>
                  <ToggleRight
                    className={`cursor-pointer ${
                      activeLayer[layer.key] ? "text-green-600" : "text-gray-400 dark:text-gray-300"
                    }`}
                    onClick={() => toggleLayer(layer.key)}
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Hazard buttons */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold mb-2">Hazard</h3>
            <div className="flex gap-2">
              {["Flood", "Earthquake"].map((h) => (
                <button
                  key={h}
                  onClick={() => setSelectedHazard(h)}
                  className={`px-3 py-2 rounded-lg text-sm ${
                    selectedHazard === h
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold mb-2">Timeline</h3>
            <div className="flex items-center gap-2">
              <Clock className="text-gray-500 dark:text-gray-300" />
              <input
                type="range"
                min={0}
                max={24}
                value={timeIndex}
                onChange={(e) => setTimeIndex(Number(e.target.value))}
                className="w-full"
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">
              Time step: {timeIndex}:00
            </p>
          </div>

          {/* Quick actions */}
          <div className="pt-3 border-t mt-3 border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-semibold mb-2">Quick actions</h3>
            <button className="w-full text-left px-3 py-2 rounded-lg bg-yellow-50 dark:bg-yellow-900 border hover:bg-yellow-100 dark:hover:bg-yellow-800 text-sm mb-2">
              Show historical floods
            </button>
            <button className="w-full text-left px-3 py-2 rounded-lg bg-red-50 dark:bg-red-900 border hover:bg-red-100 dark:hover:bg-red-800 text-sm">
              Show recent earthquakes
            </button>
          </div>
        </aside>

        {/* CENTER: Map canvas */}
        <main className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden relative">
          {/* Alert banner */}
          <div className="absolute top-4 left-4 z-10">
            <div className="flex items-center gap-3 bg-red-600 text-white px-4 py-2 rounded-lg shadow">
              <AlertTriangle /> Active Alert: Flood — Moderate
            </div>
          </div>

          <MapContainer
            center={[14.6596, 120.9771]}
            zoom={12}
            scrollWheelZoom={true}
            className="h-[60vh] md:h-[70vh] lg:h-[78vh] w-full"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />

            {activeLayer.flood &&
              floodPolygons.map((poly, idx) => (
                <Polygon key={idx} positions={poly} pathOptions={{ color: "blue", fillOpacity: 0.3 }} />
              ))}

            {activeLayer.earthquake &&
              earthquakeMarkers.map((eq, idx) => (
                <Marker key={idx} position={eq.position}>
                  <Popup>
                    Earthquake M{eq.magnitude} <br /> Date: {eq.date}
                  </Popup>
                </Marker>
              ))}

            {activeLayer.evacuation &&
              evacuationCenters.map((ev, idx) => (
                <Marker key={idx} position={ev.position}>
                  <Popup>{ev.name}</Popup>
                </Marker>
              ))}
          </MapContainer>

          {/* Bottom overlay */}
          <div className="p-3 md:p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-col md:flex-row items-start md:items-center gap-3 justify-between">
            <div className="flex items-center gap-4">
              <div className="text-sm">
                <b>{selectedHazard} summary</b>
                <div className="text-xs text-gray-600 dark:text-gray-300">
                  Alerts: {summary[selectedHazard].activeAlerts} • Severity: {summary[selectedHazard].severity}
                </div>
              </div>
              <div className="text-sm">
                <b>At-risk households</b>
                <div className="text-xs text-gray-600 dark:text-gray-300">
                  {summary[selectedHazard].atRiskHH.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs">
                <span className="w-3 h-3 bg-green-500 rounded-full inline-block" /> Low
                <span className="w-3 h-3 bg-yellow-400 rounded-full inline-block ml-2" /> Moderate
                <span className="w-3 h-3 bg-red-600 rounded-full inline-block ml-2" /> High
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-300">Map projection: WGS84</div>
            </div>
          </div>
        </main>

        {/* RIGHT: Info panel */}
        <aside className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow p-4">
          <h3 className="font-semibold text-lg mb-2">Details</h3>
          <div className="mb-3 text-sm text-gray-600 dark:text-gray-300">
            Select a marker or draw an area on the map to see detailed hazard info.
            <ul className="list-disc list-inside mt-2">
              <li>Selected location address / barangay</li>
              <li>Hazard intensity (flood depth / MMI)</li>
              <li>Nearby evacuation centers & capacity</li>
              <li>Recommended actions</li>
            </ul>
          </div>

          <div className="pt-2 border-t mt-2 border-gray-200 dark:border-gray-700">
            <h4 className="font-medium">Legend</h4>
            <div className="mt-2 text-sm">
              <div className="flex items-center justify-between">
                <span>Flood zone (inundation)</span>
                <span className="text-xs text-gray-600 dark:text-gray-300">shaded polygons</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span>Earthquake intensity</span>
                <span className="text-xs text-gray-600 dark:text-gray-300">colored points</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span>Evacuation centers</span>
                <span className="text-xs text-gray-600 dark:text-gray-300">pin markers</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t mt-3 border-gray-200 dark:border-gray-700">
            <h4 className="font-medium">Notes</h4>
            <p className="text-xs text-gray-500 dark:text-gray-300 mt-2">
              Data sources should include PAGASA (flood forecast), PHIVOLCS (earthquake intensity), local LGU evacuation lists, and historical flood footprints.
            </p>
          </div>
        </aside>
      </div>

      {/* Optional Info Panel modal */}
      {showInfoPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-xl w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">Legend & Layer Info</h3>
              <button
                onClick={() => setShowInfoPanel(false)}
                className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              >
                Close
              </button>
            </div>

            <div className="text-sm text-gray-700 dark:text-gray-300 space-y-3">
              <p><b>Flood:</b> polygon layers showing expected inundation by depth/return period. Use flood forecast (PAGASA) and historical inundation.</p>
              <p><b>Earthquake:</b> point layers for epicenters and MMI grid for intensity. Use PHIVOLCS shaking products.</p>
              <p><b>Risk Heatmap:</b> aggregated vulnerability (population density × hazard intensity × critical facilities).</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
