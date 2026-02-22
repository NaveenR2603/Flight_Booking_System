import { useState } from "react";
import { Eye, XCircle, Search, Ticket, Users, IndianRupee } from "lucide-react";

const initialBookings = [
  {
    id: "BK10291",
    customer: "Dilip G",
    route: "DEL → DXB",
    date: "2026-02-10",
    passengers: 2,
    amount: 28450,
    status: "Confirmed",
    payment: "Paid",
  },
  {
    id: "BK10292",
    customer: "Arjun Kumar",
    route: "MAA → SIN",
    date: "2026-02-11",
    passengers: 1,
    amount: 19420,
    status: "Pending",
    payment: "Processing",
  },
];

const AdminBookings = () => {

  const [bookings, setBookings] = useState(initialBookings);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);

  // ================= FILTER =================

  const filteredBookings = bookings.filter((b) => {

    const searchMatch =
      b.customer.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());

    const statusMatch = filter === "All" || b.status === filter;

    return searchMatch && statusMatch;
  });

  // ================= KPI =================

  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (b) => b.status === "Confirmed"
  ).length;

  const totalRevenue = bookings.reduce(
    (acc, b) => acc + (b.status === "Confirmed" ? b.amount : 0),
    0
  );

  // ================= ACTIONS =================

  const cancelBooking = (id) => {

    if (!window.confirm("Cancel this booking?")) return;

    setBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, status: "Cancelled", payment: "Refunded" }
          : b
      )
    );
  };

  return (

    <div className="p-6 max-w-350 mx-auto space-y-6">

      {/* ================= HEADER ================= */}

      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Ticket size={22} />
            Booking Management
          </h2>

          <p className="text-gray-500 text-sm">
            Monitor reservations, passengers & revenue flow
          </p>
        </div>

      </div>

      {/* ================= KPI CARDS ================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

        <StatCard
          title="Total Bookings"
          value={totalBookings}
          icon={<Ticket size={18} />}
        />

        <StatCard
          title="Confirmed Tickets"
          value={confirmedBookings}
          icon={<Users size={18} />}
        />

        <StatCard
          title="Total Revenue"
          value={`₹ ${totalRevenue.toLocaleString("en-IN")}`}
          icon={<IndianRupee size={18} />}
        />

      </div>

      {/* ================= TOOLBAR ================= */}

      <div className="bg-white rounded-xl shadow border p-4">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div className="flex gap-3">

            <div className="relative">

              <Search
                size={16}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                placeholder="Search booking ID or customer..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border pl-9 pr-4 py-2 rounded-lg w-64 focus:ring-2 focus:ring-[#8b1c4a]/30 outline-none"
              />

            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#8b1c4a]/30 outline-none"
            >
              <option>All</option>
              <option>Confirmed</option>
              <option>Pending</option>
              <option>Cancelled</option>
            </select>

          </div>

          <p className="text-sm text-gray-500">
            Showing {filteredBookings.length} bookings
          </p>

        </div>

      </div>

      {/* ================= TABLE ================= */}

      <div className="bg-white rounded-xl shadow border overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-gray-50 border-b">

            <tr className="text-left text-gray-600">

              <th className="px-6 py-4">Booking ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Route</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-center">Passengers</th>
              <th className="px-6 py-4 text-right">Amount</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-center">Payment</th>
              <th className="px-6 py-4 text-center">Action</th>

            </tr>

          </thead>

          <tbody>

            {filteredBookings.map((b) => (

              <tr
                key={b.id}
                className="border-b hover:bg-gray-50 transition"
              >

                <td className="px-6 py-4 font-semibold">
                  {b.id}
                </td>

                <td className="px-6 py-4">
                  {b.customer}
                </td>

                <td className="px-6 py-4">
                  {b.route}
                </td>

                <td className="px-6 py-4">
                  {b.date}
                </td>

                <td className="px-6 py-4 text-center">
                  {b.passengers}
                </td>

                <td className="px-6 py-4 text-right font-semibold text-green-600">
                  ₹ {b.amount.toLocaleString("en-IN")}
                </td>

                <td className="px-6 py-4 text-center">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold
                      ${
                        b.status === "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : b.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                  >
                    {b.status}
                  </span>

                </td>

                <td className="px-6 py-4 text-center">

                  <span
                    className={`text-xs font-semibold
                      ${
                        b.payment === "Paid"
                          ? "text-green-600"
                          : b.payment === "Processing"
                          ? "text-orange-600"
                          : "text-red-600"
                      }`}
                  >
                    {b.payment}
                  </span>

                </td>

                <td className="px-6 py-4">

                  <div className="flex justify-center gap-4">

                    <button
                      onClick={() => setSelectedBooking(b)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Eye size={18} />
                    </button>

                    {b.status !== "Cancelled" && (

                      <button
                        onClick={() => cancelBooking(b.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <XCircle size={18} />
                      </button>

                    )}

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* ================= DETAILS MODAL ================= */}

      {selectedBooking && (

        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-white rounded-xl p-6 w-full max-w-md space-y-4">

            <h3 className="font-bold text-lg">
              Booking Details
            </h3>

            <div className="text-sm space-y-2">

              <Detail label="Booking ID" value={selectedBooking.id} />
              <Detail label="Customer" value={selectedBooking.customer} />
              <Detail label="Route" value={selectedBooking.route} />
              <Detail label="Passengers" value={selectedBooking.passengers} />
              <Detail
                label="Total Amount"
                value={`₹ ${selectedBooking.amount.toLocaleString("en-IN")}`}
              />
              <Detail label="Status" value={selectedBooking.status} />
              <Detail label="Payment" value={selectedBooking.payment} />

            </div>

            <div className="flex justify-end pt-3">

              <button
                onClick={() => setSelectedBooking(null)}
                className="px-4 py-2 bg-[#8b1c4a] text-white rounded hover:bg-[#6f153a]"
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

// ================= KPI CARD =================

const StatCard = ({ title, value, icon }) => (

  <div className="bg-white border rounded-xl p-5 shadow-sm">

    <div className="flex justify-between items-center">

      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <div className="text-[#8b1c4a]">
        {icon}
      </div>

    </div>

    <h3 className="text-2xl font-bold mt-2">
      {value}
    </h3>

  </div>
);

// ================= MODAL DETAIL LINE =================

const Detail = ({ label, value }) => (

  <div className="flex justify-between">

    <span className="text-gray-500">
      {label}
    </span>

    <span className="font-medium">
      {value}
    </span>

  </div>
);

export default AdminBookings;
