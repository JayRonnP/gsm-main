import React, { useState } from "react";
import { Building2, MapPin, Search, PlusCircle, X } from "lucide-react";

export default function EvacuationAreasAdmin() {
  const [search, setSearch] = useState("");
  const [activeRegion, setActiveRegion] = useState("All");
  const [showCrudModal, setShowCrudModal] = useState(false);
  const [evacuationData, setEvacuationData] = useState({
    "South Caloocan": [
      { barangay: "Brgy 4", centers: ["Daycare Center"] },
      { barangay: "Brgy 12", centers: ["Shell House"] },
      { barangay: "Brgy 17 & 19", centers: ["Caloocan Central ES", "Covered Court"] },
      { barangay: "Brgy 28", centers: ["Barangay Hall"] },
      { barangay: "Brgy 29", centers: ["Barangay Hall"] },
      { barangay: "Brgy 33", centers: ["Barangay Hall"] },
      { barangay: "Brgy 34", centers: ["Barangay Hall"] },
      { barangay: "Brgy 35", centers: ["Bulwagan"] },
      { barangay: "Brgy 36", centers: ["Bo Obrero ES"] },
      { barangay: "Brgy 56", centers: ["Barangay Hall 3rd Floor"] },
      { barangay: "Brgy 118", centers: ["Barangay Hall"] },
      { barangay: "Brgy 119", centers: ["Bagong Silangan ES"] },
      { barangay: "Brgy 120", centers: ["Daycare Center"] },
      { barangay: "Brgy 160", centers: ["Multi Purpose Hall", "Headquarters"] },
      { barangay: "Brgy 163", centers: ["Lucas Cuadra"] },
    ],
    "North Caloocan": [
      { barangay: "Brgy 164", centers: ["Evacuation Center", "Talipapa HS"] },
      { barangay: "Brgy 165", centers: ["Gremville Chapel"] },
      { barangay: "Brgy 166", centers: ["Covered Court", "Tamara Lane"] },
      { barangay: "Brgy 167", centers: ["Llano ES"] },
      { barangay: "Brgy 168", centers: ["Maranao CDC"] },
      { barangay: "Brgy 169", centers: ["Barangay Session Hall"] },
      { barangay: "Brgy 170", centers: ["Ground Floor & CDC"] },
      { barangay: "Brgy 172", centers: ["Barangay 172 Gym"] },
      { barangay: "Brgy 175", centers: ["Libis Court"] },
      { barangay: "Brgy 176", centers: ["Pag Asa ES", "Kalayaan ES", "Sunbeam CDC", "Church Ph9", "Cayetano Bagong Silang"] },
      { barangay: "Brgy 177", centers: ["Barangay Hall / Kalupawa Chapel"] },
      { barangay: "Brgy 178", centers: ["CADES"] },
      { barangay: "Brgy 179", centers: ["BADAC Building"] },
      { barangay: "Brgy 180", centers: ["Barangay Hall"] },
      { barangay: "Brgy 181", centers: ["Pangarap Court"] },
      { barangay: "Brgy 183", centers: ["Court"] },
      { barangay: "Brgy 184", centers: ["Barangay Hall"] },
      { barangay: "Brgy 185", centers: ["Manuel L Quezon ES"] },
      { barangay: "Brgy 186", centers: ["T.E Court"] },
      { barangay: "Brgy 187", centers: ["San Roque Barangay Hall"] },
      { barangay: "Brgy 188", centers: ["Barangay Hall 3rd Floor", "Ph 12 Covered Court"] },
    ],
  });

  const [newBarangay, setNewBarangay] = useState("");
  const [newBarangayRegion, setNewBarangayRegion] = useState("South Caloocan");
  const [newCenterName, setNewCenterName] = useState("");

  const filterAreas = (areas) =>
    areas.filter(
      (a) =>
        a.barangay.toLowerCase().includes(search.toLowerCase()) ||
        a.centers.some((c) => c.toLowerCase().includes(search.toLowerCase()))
    );

  const regionsToShow =
    activeRegion === "All"
      ? Object.entries(evacuationData)
      : [[activeRegion, evacuationData[activeRegion]]];

  const addCenter = (region, barangay, centerName) => {
    setEvacuationData((prev) => {
      const newData = { ...prev };
      const brgyObj = newData[region].find((b) => b.barangay === barangay);
      if (brgyObj) brgyObj.centers.push(centerName);
      return newData;
    });
  };

  const deleteCenter = (region, barangay, centerName) => {
    setEvacuationData((prev) => {
      const newData = { ...prev };
      const brgyObj = newData[region].find((b) => b.barangay === barangay);
      if (brgyObj)
        brgyObj.centers = brgyObj.centers.filter((c) => c !== centerName);
      return newData;
    });
  };

  const addBarangay = () => {
    if (newBarangay.trim() === "" || newCenterName.trim() === "") return;
    setEvacuationData((prev) => {
      const newData = { ...prev };
      if (!newData[newBarangayRegion]) newData[newBarangayRegion] = [];
      newData[newBarangayRegion].push({
        barangay: newBarangay.trim(),
        centers: [newCenterName.trim()],
      });
      return newData;
    });
    setNewBarangay("");
    setNewCenterName("");
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100">
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 relative">
        <button
          onClick={() => setShowCrudModal(true)}
          className="absolute top-6 right-6 flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition"
        >
          <PlusCircle className="w-5 h-5" />
          Manage Evacuation Areas
        </button>

        <h1 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <MapPin className="text-blue-600" /> Evacuation Areas – Admin Panel
        </h1>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 w-full md:w-2/3">
            <Search className="text-gray-500 dark:text-gray-300" />
            <input
              type="text"
              placeholder="Search barangay or evacuation center..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-2 border rounded-lg focus:ring focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto justify-center">
            {["All", "South Caloocan", "North Caloocan"].map((region) => (
              <button
                key={region}
                onClick={() => setActiveRegion(region)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  activeRegion === region
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {regionsToShow.map(([region, areas]) => (
          <div key={region} className="mb-8">
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">{region}</h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filterAreas(areas).map((area, i) => (
                <div
                  key={i}
                  className="p-4 bg-blue-50 dark:bg-blue-900 rounded-xl shadow-sm border border-blue-200 dark:border-blue-700"
                >
                  <h3 className="font-bold text-lg flex items-center gap-2 mb-2">
                    <Building2 className="text-blue-600" /> {area.barangay}
                  </h3>
                  <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 text-sm">
                    {area.centers.map((c, j) => (
                      <li key={j}>{c}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}

        {showCrudModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-2xl p-6 relative">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">Manage Evacuation Areas</h3>
                <button
                  onClick={() => setShowCrudModal(false)}
                  className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
                >
                  <X />
                </button>
              </div>

              <div className="text-sm space-y-4 max-h-[60vh] overflow-y-auto">
                {/* Add Barangay */}
                <div className="p-3 border rounded bg-gray-50 dark:bg-gray-700">
                  <h4 className="font-medium mb-2">Add New Barangay</h4>
                  <div className="flex gap-2 mb-2">
                    <select
                      value={newBarangayRegion}
                      onChange={(e) => setNewBarangayRegion(e.target.value)}
                      className="p-1 border rounded bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100"
                    >
                      {["South Caloocan", "North Caloocan"].map((region) => (
                        <option key={region}>{region}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Barangay name"
                      value={newBarangay}
                      onChange={(e) => setNewBarangay(e.target.value)}
                      className="flex-1 p-1 border rounded bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100"
                    />
                    <input
                      type="text"
                      placeholder="First center name"
                      value={newCenterName}
                      onChange={(e) => setNewCenterName(e.target.value)}
                      className="flex-1 p-1 border rounded bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100"
                    />
                    <button
                      onClick={addBarangay}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Editable List */}
                {Object.entries(evacuationData).map(([region, areas]) => (
                  <div key={region} className="mb-4">
                    <h4 className="font-medium mb-2">{region}</h4>
                    {areas.map((area, idx) => (
                      <div key={idx} className="mb-2 border p-2 rounded bg-gray-50 dark:bg-gray-700">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium">{area.barangay}</span>
                        </div>
                        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 text-sm">
                          {area.centers.map((c, j) => (
                            <li key={j} className="flex justify-between items-center">
                              {c}
                              <button
                                onClick={() => deleteCenter(region, area.barangay, c)}
                                className="text-red-500 text-xs ml-2 hover:underline"
                              >
                                Delete
                              </button>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-2 flex gap-2">
                          <input
                            type="text"
                            placeholder="New center name"
                            className="flex-1 p-1 border rounded bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100"
                            id={`new-${region}-${area.barangay}`}
                          />
                          <button
                            onClick={() => {
                              const input = document.getElementById(`new-${region}-${area.barangay}`);
                              if (input.value.trim() !== "") {
                                addCenter(region, area.barangay, input.value.trim());
                                input.value = "";
                              }
                            }}
                            className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
