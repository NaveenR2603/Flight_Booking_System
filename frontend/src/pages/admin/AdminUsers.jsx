import { useState, useMemo } from "react";
import {
  RefreshCw,
  Search,
  CheckCircle2,
  XCircle,
  IndianRupee,
  CalendarDays,
  Filter,
} from "lucide-react";

// ---------------- MOCK API DATA ----------------

const REFUND_DATA = [
  {
    id: "RF1021",
    bookingId: "BK98312",
    user: "Dilip G",
    amount: 5600,
    reason: "Flight Cancelled",
    date: "2026-01-18",
    status: "Pending",
    priority: "High",
  },
  {
    id: "RF1022",
    bookingId: "BK98315",
    user: "Arjun Kumar",
    amount: 2200,
    reason: "Passenger No Show",
    date: "2026-01-17",
    status: "Approved",
    priority: "Normal",
  },
  {
    id: "RF1023",
    bookingId: "BK98318",
    user: "Rahul Singh",
    amount: 3400,
    reason: "Schedule Change",
    date: "2026-01-16",
    status: "Rejected",
    priority: "Low",
  },
];

// ---------------- COMPONENT ----------------

const AdminRefunds = () => {
  const [refunds, setRefunds] = useState(REFUND_DATA);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  // ---------------- KPI METRICS ----------------

  const metrics = useMemo(() => {
    const approved = refunds.filter((r) => r.status === "Approved");
    const pending = refunds.filter((r) => r.status === "Pending");

    return {
      totalRefunded: approved.reduce((a, b) => a + b.amount, 0),
      pendingCount: pending.length,
      highPriority: refunds.filter(
        (r) => r.priority === "High" && r.status === "Pending"
      ).length,
    };
  }, [refunds]);

  // ---------------- FILTERED DATA ----------------

  const filteredRefunds = useMemo(() => {
    return refunds.filter((r) => {
      const keywordMatch =
        r.bookingId.toLowerCase().includes(search.toLowerCase()) ||
        r.user.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || r.status === statusFilter;

      const dateMatch =
        !dateFilter || r.date === dateFilter;

      return keywordMatch && statusMatch && dateMatch;
    });
  }, [refunds, search, statusFilter, dateFilter]);

  // ---------------- ACTIONS ----------------

  const approveRefund = (id) => {
    if (!window.confirm("Approve this refund request?")) return;

    setRefunds((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: "Approved" } : r
      )
    );
  };

  const rejectRefund = (id) => {
    if (!window.confirm("Reject this refund request?")) return;

    setRefunds((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: "Rejected" } : r
      )
    );
  };

  const formatCurrency = (amount) =>
    `₹${amount.toLocaleString("en-IN")}`;

  // ---------------- UI ----------------

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      {/* HEADER */}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Refund Operations Center
          </h2>
          <p className="text-sm text-gray-500">
            Airline customer refund processing & dispute resolution
          </p>
        </div>

      </div>

      {/* METRICS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <MetricCard
          title="Total Refunded"
          value={formatCurrency(metrics.totalRefunded)}
          icon={<IndianRupee />}
          color="green"
        />

        <MetricCard
          title="Pending Requests"
          value={metrics.pendingCount}
          icon={<RefreshCw />}
          color="orange"
        />

        <MetricCard
          title="High Priority Queue"
          value={metrics.highPriority}
          icon={<Filter />}
          color="red"
        />

      </div>

      {/* FILTER BAR */}

      <div className="bg-white p-4 rounded-xl shadow flex flex-col lg:flex-row gap-4 items-center justify-between">

        <div className="flex flex-col sm:flex-row gap-3 w-full">

          <div className="flex items-center gap-2 border rounded-lg px-3 py-2 w-full sm:w-64">
            <Search size={16} className="text-gray-400" />
            <input
              placeholder="Booking ID or Passenger"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
            <CalendarDays size={16} className="text-gray-400" />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="outline-none text-sm"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>

      </div>

      {/* DATA TABLE */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full min-w-275">

            <thead className="bg-gray-100 sticky top-0 z-10">
              <tr className="text-sm text-gray-600 text-left">

                <th className="p-4">Refund ID</th>
                <th>Booking</th>
                <th>Passenger</th>
                <th className="text-right">Amount</th>
                <th>Reason</th>
                <th>Date</th>
                <th>Priority</th>
                <th>Status</th>
                <th className="text-center">Actions</th>

              </tr>
            </thead>

            <tbody>

              {filteredRefunds.map((r) => (

                <tr
                  key={r.id}
                  className="border-t hover:bg-gray-50 transition"
                >

                  <td className="p-4 font-semibold">{r.id}</td>
                  <td>{r.bookingId}</td>
                  <td>{r.user}</td>

                  <td className="text-right font-semibold text-green-600">
                    {formatCurrency(r.amount)}
                  </td>

                  <td>{r.reason}</td>
                  <td>{r.date}</td>

                  <td>
                    <PriorityBadge level={r.priority} />
                  </td>

                  <td>
                    <StatusBadge status={r.status} />
                  </td>

                  <td className="text-center">

                    {r.status === "Pending" && (

                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() => approveRefund(r.id)}
                          className="text-green-600 hover:text-green-800"
                          title="Approve Refund"
                        >
                          <CheckCircle2 size={18} />
                        </button>

                        <button
                          onClick={() => rejectRefund(r.id)}
                          className="text-red-600 hover:text-red-800"
                          title="Reject Refund"
                        >
                          <XCircle size={18} />
                        </button>

                      </div>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

// ---------------- COMPONENTS ----------------

const MetricCard = ({ title, value, icon, color }) => {

  const colors = {
    green: "bg-green-100 text-green-600",
    orange: "bg-orange-100 text-orange-600",
    red: "bg-red-100 text-red-600",
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4">

      <div className={`p-3 rounded-lg ${colors[color]}`}>
        {icon}
      </div>

      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-xl font-bold">{value}</h3>
      </div>

    </div>
  );
};

const StatusBadge = ({ status }) => {

  const styles = {
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-orange-100 text-orange-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
};

const PriorityBadge = ({ level }) => {

  const styles = {
    High: "bg-red-100 text-red-700",
    Normal: "bg-blue-100 text-blue-700",
    Low: "bg-gray-200 text-gray-700",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[level]}`}>
      {level}
    </span>
  );
};

export default AdminRefunds;
