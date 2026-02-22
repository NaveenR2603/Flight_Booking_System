import { useState } from "react";
import { Plus, Trash2, Edit, Search, Plane } from "lucide-react";

const AdminAircraft = () => {

  const [aircrafts, setAircrafts] = useState([
    {
      id: 1,
      model: "Airbus A320 Neo",
      code: "A320-NEO",
      economy: 150,
      business: 20,
      first: 8,
      status: "Active",
    },
    {
      id: 2,
      model: "Boeing 787 Dreamliner",
      code: "B787",
      economy: 220,
      business: 30,
      first: 10,
      status: "Maintenance",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [formData, setFormData] = useState({
    id: null,
    model: "",
    code: "",
    economy: "",
    business: "",
    first: "",
    status: "Active",
  });

  // ================= KPI =================

  const totalFleet = aircrafts.length;
  const activeFleet = aircrafts.filter(a => a.status === "Active").length;
  const maintenanceFleet = aircrafts.filter(a => a.status === "Maintenance").length;

  const totalSeats = aircrafts.reduce(
    (acc, a) => acc + Number(a.economy) + Number(a.business) + Number(a.first),
    0
  );

  // ================= FILTER =================

  const filteredAircrafts = aircrafts.filter(a => {
    const searchMatch =
      a.model.toLowerCase().includes(search.toLowerCase()) ||
      a.code.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "All" || a.status === statusFilter;

    return searchMatch && statusMatch;
  });

  // ================= CRUD =================

  const openAdd = () => {
    setFormData({
      id: null,
      model: "",
      code: "",
      economy: "",
      business: "",
      first: "",
      status: "Active",
    });
    setEditMode(false);
    setShowForm(true);
  };

  const openEdit = (aircraft) => {
    setFormData(aircraft);
    setEditMode(true);
    setShowForm(true);
  };

  const saveAircraft = () => {

    if (!formData.model || !formData.code) {
      alert("Aircraft Model & Code required");
      return;
    }

    if (editMode) {
      setAircrafts(
        aircrafts.map(a =>
          a.id === formData.id ? formData : a
        )
      );
    } else {
      setAircrafts([
        ...aircrafts,
        { ...formData, id: crypto.randomUUID() },
      ]);
    }

    setShowForm(false);
  };

  const deleteAircraft = (id) => {
    if (window.confirm("Delete aircraft?")) {
      setAircrafts(aircrafts.filter(a => a.id !== id));
    }
  };

  return (

    <div className="p-6 max-w-350 mx-auto space-y-6">

      {/* ================= HEADER ================= */}

      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Plane size={22} /> Aircraft Fleet Management
          </h2>
          <p className="text-gray-500 text-sm">
            Manage aircraft inventory, seat configuration & availability
          </p>
        </div>

        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-[#8b1c4a] hover:bg-[#73163d] text-white px-5 py-2 rounded-lg shadow"
        >
          <Plus size={18} />
          Add Aircraft
        </button>

      </div>

      {/* ================= KPI GRID ================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        <StatCard title="Total Fleet" value={totalFleet} />
        <StatCard title="Active Aircraft" value={activeFleet} />
        <StatCard title="Maintenance" value={maintenanceFleet} />
        <StatCard title="Total Seats" value={totalSeats} />

      </div>

      {/* ================= TOOLBAR ================= */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div className="flex gap-3">

          <div className="relative">
            <Search size={16} className="absolute left-3 top-3 text-gray-400" />
            <input
              placeholder="Search aircraft..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border pl-9 pr-4 py-2 rounded-lg w-64 focus:ring-2 focus:ring-[#8b1c4a]/30 outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#8b1c4a]/30 outline-none"
          >
            <option>All</option>
            <option>Active</option>
            <option>Maintenance</option>
          </select>

        </div>

        <p className="text-sm text-gray-500">
          Showing {filteredAircrafts.length} aircrafts
        </p>

      </div>

      {/* ================= TABLE ================= */}

      <div className="bg-white rounded-xl shadow border overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-gray-50 border-b">
            <tr className="text-left text-gray-600">

              <th className="px-6 py-4">Aircraft</th>
              <th className="px-6 py-4">Code</th>
              <th className="px-6 py-4">Seat Configuration</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>

            </tr>
          </thead>

          <tbody>

            {filteredAircrafts.map((a) => {

              const total =
                Number(a.economy) +
                Number(a.business) +
                Number(a.first);

              return (

                <tr
                  key={a.id}
                  className="border-b hover:bg-gray-50 transition"
                >

                  <td className="px-6 py-4 font-semibold">
                    {a.model}
                    <p className="text-xs text-gray-500">
                      Total Seats: {total}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    {a.code}
                  </td>

                  <td className="px-6 py-4">
                    Eco {a.economy} | Bus {a.business} | First {a.first}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${
                          a.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                    >
                      {a.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-4">

                      <button
                        onClick={() => openEdit(a)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit size={18} />
                      </button>

                      <button
                        onClick={() => deleteAircraft(a.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>

                </tr>
              );
            })}

          </tbody>

        </table>

      </div>

      {/* ================= MODAL ================= */}

      {showForm && (

        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-white rounded-xl p-6 w-full max-w-xl space-y-4">

            <h3 className="text-lg font-bold">
              {editMode ? "Edit Aircraft" : "Add Aircraft"}
            </h3>

            <div className="grid grid-cols-2 gap-4">

              {[
                ["model", "Aircraft Model"],
                ["code", "Aircraft Code"],
                ["economy", "Economy Seats"],
                ["business", "Business Seats"],
                ["first", "First Class Seats"],
              ].map(([key, label]) => (

                <input
                  key={key}
                  type={key.includes("Seats") ? "number" : "text"}
                  placeholder={label}
                  value={formData[key]}
                  onChange={(e) =>
                    setFormData({ ...formData, [key]: e.target.value })
                  }
                  className="border p-2 rounded focus:ring-2 focus:ring-[#8b1c4a]/30 outline-none"
                />

              ))}

              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
                className="border p-2 rounded col-span-2"
              >
                <option>Active</option>
                <option>Maintenance</option>
              </select>

            </div>

            <div className="flex justify-end gap-3 pt-4">

              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={saveAircraft}
                className="px-5 py-2 bg-[#8b1c4a] text-white rounded"
              >
                Save Aircraft
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

// ================= KPI CARD COMPONENT =================

const StatCard = ({ title, value }) => (
  <div className="bg-white border rounded-xl p-5 shadow-sm">
    <p className="text-gray-500 text-sm">{title}</p>
    <h3 className="text-2xl font-bold mt-1">{value}</h3>
  </div>
);

export default AdminAircraft;
