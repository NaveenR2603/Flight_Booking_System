import { useState } from "react";

const initialFlights = [
  {
    id: 1,
    flightNo: "AI-202",
    from: "DEL",
    to: "DXB",
    departure: "10:30",
    arrival: "14:20",
    aircraft: "A320 Neo",
    seats: 180,
    price: 12499,
    status: "Active",
  },
  {
    id: 2,
    flightNo: "6E-412",
    from: "BLR",
    to: "BOM",
    departure: "08:15",
    arrival: "09:50",
    aircraft: "A321",
    seats: 220,
    price: 5299,
    status: "Delayed",
  },
];

const AdminFlights = () => {
  const [flights, setFlights] = useState(initialFlights);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editFlight, setEditFlight] = useState(null);

  const [form, setForm] = useState({
    flightNo: "",
    from: "",
    to: "",
    departure: "",
    arrival: "",
    aircraft: "",
    seats: "",
    price: "",
    status: "Active",
  });

  // FILTER
  const filteredFlights = flights.filter((f) =>
    f.flightNo.toLowerCase().includes(search.toLowerCase()) ||
    f.from.toLowerCase().includes(search.toLowerCase()) ||
    f.to.toLowerCase().includes(search.toLowerCase())
  );

  // STATS
  const activeCount = flights.filter(f => f.status === "Active").length;
  const delayedCount = flights.filter(f => f.status === "Delayed").length;
  const cancelledCount = flights.filter(f => f.status === "Cancelled").length;

  // SAVE
  const handleSave = () => {
    if (!form.flightNo || !form.from || !form.to) {
      alert("Fill required fields");
      return;
    }

    if (editFlight) {
      setFlights(prev =>
        prev.map((f) =>
          f.id === editFlight.id ? { ...form, id: editFlight.id } : f
        )
      );
    } else {
      setFlights(prev => [
        ...prev,
        { ...form, id: crypto.randomUUID() },
      ]);
    }

    resetForm();
  };

  // DELETE
  const handleDelete = (id) => {
    if (window.confirm("Delete this flight?")) {
      setFlights(prev => prev.filter((f) => f.id !== id));
    }
  };

  const resetForm = () => {
    setForm({
      flightNo: "",
      from: "",
      to: "",
      departure: "",
      arrival: "",
      aircraft: "",
      seats: "",
      price: "",
      status: "Active",
    });

    setEditFlight(null);
    setShowModal(false);
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Flight Management
          </h2>
          <p className="text-gray-500 text-sm">
            Manage routes, schedules, aircraft and pricing
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#8b1c4a] hover:bg-[#74143e] transition text-white px-5 py-2 rounded-lg font-medium shadow"
        >
          + Add Flight
        </button>

      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active Flights</p>
          <h3 className="text-2xl font-bold text-green-600 mt-1">
            {activeCount}
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <p className="text-sm text-gray-500">Delayed Flights</p>
          <h3 className="text-2xl font-bold text-orange-500 mt-1">
            {delayedCount}
          </h3>
        </div>

        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <p className="text-sm text-gray-500">Cancelled Flights</p>
          <h3 className="text-2xl font-bold text-red-500 mt-1">
            {cancelledCount}
          </h3>
        </div>

      </div>

      {/* TOOLBAR */}
      <div className="bg-white p-4 rounded-xl border shadow-sm flex justify-between items-center">

        <input
          placeholder="Search by flight or route..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-lg w-72 focus:outline-none focus:ring-2 focus:ring-[#8b1c4a]/30"
        />

        <span className="text-sm text-gray-500">
          Showing {filteredFlights.length} flights
        </span>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-gray-100 sticky top-0 z-10">
            <tr className="text-gray-600">
              <th className="p-4 text-left">Flight</th>
              <th>Route</th>
              <th>Schedule</th>
              <th>Aircraft</th>
              <th>Seats</th>
              <th>Price</th>
              <th>Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredFlights.map((f, index) => (

              <tr
                key={f.id}
                className={`border-t hover:bg-gray-50 ${index % 2 === 0 && "bg-gray-50/40"}`}
              >

                <td className="p-4 font-semibold">
                  {f.flightNo}
                </td>

                <td className="text-center">
                  {f.from} → {f.to}
                </td>

                <td className="text-center">
                  {f.departure} - {f.arrival}
                </td>

                <td className="text-center">
                  {f.aircraft}
                </td>

                <td className="text-center">
                  {f.seats}
                </td>

                <td className="text-center font-semibold text-green-600">
                  ₹{f.price.toLocaleString()}
                </td>

                <td className="text-center">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold
                      ${
                        f.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : f.status === "Delayed"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-red-100 text-red-700"
                      }
                    `}
                  >
                    {f.status}
                  </span>

                </td>

                <td className="p-3 text-center space-x-3">

                  <button
                    onClick={() => {
                      setEditFlight(f);
                      setForm(f);
                      setShowModal(true);
                    }}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(f.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white rounded-xl p-6 w-full max-w-lg space-y-5">

            <h3 className="text-lg font-bold">
              {editFlight ? "Edit Flight" : "Add New Flight"}
            </h3>

            <div className="grid grid-cols-2 gap-3">

              {[
                ["flightNo", "Flight No"],
                ["from", "From"],
                ["to", "To"],
                ["departure", "Departure"],
                ["arrival", "Arrival"],
                ["aircraft", "Aircraft"],
                ["seats", "Seats"],
                ["price", "Price"],
              ].map(([key, label]) => (

                <input
                  key={key}
                  placeholder={label}
                  value={form[key]}
                  onChange={(e) =>
                    setForm({ ...form, [key]: e.target.value })
                  }
                  className="border px-3 py-2 rounded focus:ring-2 focus:ring-[#8b1c4a]/30 outline-none"
                />

              ))}

              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
                className="border px-3 py-2 rounded col-span-2"
              >
                <option>Active</option>
                <option>Delayed</option>
                <option>Cancelled</option>
              </select>

            </div>

            <div className="flex justify-end gap-3 pt-3">

              <button
                onClick={resetForm}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="px-5 py-2 bg-[#8b1c4a] hover:bg-[#74143e] transition text-white rounded"
              >
                Save Flight
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default AdminFlights;
