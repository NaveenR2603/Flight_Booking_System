import { useState, useMemo } from "react";
import {
  Wallet,
  IndianRupee,
  RefreshCw,
  Search,
  CreditCard,
} from "lucide-react";

// ------------------ STATIC DATA ------------------

const INITIAL_PAYMENTS = [
  {
    id: "PAY90231",
    bookingId: "BK10231",
    user: "Dilip G",
    method: "UPI",
    amount: 12436,
    date: "2026-01-18",
    status: "Success",
  },
  {
    id: "PAY90232",
    bookingId: "BK10232",
    user: "Arjun Kumar",
    method: "Card",
    amount: 8460,
    date: "2026-01-18",
    status: "Refunded",
  },
  {
    id: "PAY90233",
    bookingId: "BK10233",
    user: "Rahul Singh",
    method: "NetBanking",
    amount: 15620,
    date: "2026-01-19",
    status: "Pending",
  },
];

// ------------------ COMPONENT ------------------

const AdminPayments = () => {
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // ------------------ KPI CALCULATIONS ------------------

  const { totalRevenue, totalRefunds, pendingAmount } = useMemo(() => {
    const revenue = payments
      .filter((p) => p.status === "Success")
      .reduce((sum, p) => sum + p.amount, 0);

    const refunds = payments
      .filter((p) => p.status === "Refunded")
      .reduce((sum, p) => sum + p.amount, 0);

    const pending = payments
      .filter((p) => p.status === "Pending")
      .reduce((sum, p) => sum + p.amount, 0);

    return {
      totalRevenue: revenue,
      totalRefunds: refunds,
      pendingAmount: pending,
    };
  }, [payments]);

  // ------------------ FILTER LOGIC ------------------

  const filteredPayments = useMemo(() => {
    return payments.filter((p) => {
      const matchSearch =
        p.bookingId.toLowerCase().includes(search.toLowerCase()) ||
        p.user.toLowerCase().includes(search.toLowerCase());

      const matchFilter = filter === "All" || p.status === filter;

      return matchSearch && matchFilter;
    });
  }, [payments, search, filter]);

  // ------------------ REFUND HANDLER ------------------

  const handleRefund = (id) => {
    if (!window.confirm("Are you sure you want to process refund?")) return;

    setPayments((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: "Refunded" } : p
      )
    );
  };

  // ------------------ CURRENCY FORMATTER ------------------

  const formatCurrency = (value) =>
    `₹${value.toLocaleString("en-IN")}`;

  // ------------------ UI ------------------

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}

      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Payment Management
        </h2>
        <p className="text-sm text-gray-500">
          Track airline revenue, refunds & transactions
        </p>
      </div>

      {/* KPI CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <StatCard
          icon={<IndianRupee />}
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          bg="bg-green-100"
          color="text-green-600"
        />

        <StatCard
          icon={<RefreshCw />}
          title="Refunded Amount"
          value={formatCurrency(totalRefunds)}
          bg="bg-red-100"
          color="text-red-600"
        />

        <StatCard
          icon={<Wallet />}
          title="Pending Payments"
          value={formatCurrency(pendingAmount)}
          bg="bg-orange-100"
          color="text-orange-600"
        />

      </div>

      {/* FILTER BAR */}

      <div className="bg-white p-4 rounded-xl shadow flex flex-col md:flex-row gap-4 justify-between">

        <div className="flex items-center gap-2 border rounded-lg px-3 py-2 w-full md:w-72">
          <Search size={16} className="text-gray-400" />
          <input
            placeholder="Search booking or user"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none text-sm"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-lg px-3 py-2 w-full md:w-52 focus:ring-2 focus:ring-[#8b1c4a]"
        >
          <option value="All">All Status</option>
          <option value="Success">Success</option>
          <option value="Pending">Pending</option>
          <option value="Refunded">Refunded</option>
        </select>

      </div>

      {/* PAYMENTS TABLE */}

      <div className="bg-white rounded-xl shadow overflow-x-auto">

        <table className="w-full min-w-225">

          <thead className="bg-gray-100">
            <tr className="text-left text-sm text-gray-600">

              <th className="p-4">Payment ID</th>
              <th>Booking</th>
              <th>User</th>
              <th>Method</th>
              <th className="text-right">Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th className="text-center">Action</th>

            </tr>
          </thead>

          <tbody>

            {filteredPayments.map((p) => (

              <tr
                key={p.id}
                className="border-t hover:bg-gray-50 transition"
              >

                <td className="p-4 font-semibold text-gray-700">
                  {p.id}
                </td>

                <td>{p.bookingId}</td>

                <td>{p.user}</td>

                <td>
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit">
                    <CreditCard size={12} />
                    {p.method}
                  </span>
                </td>

                <td className="text-right font-semibold text-green-600">
                  {formatCurrency(p.amount)}
                </td>

                <td>{p.date}</td>

                <td>
                  <StatusBadge status={p.status} />
                </td>

                <td className="text-center">

                  {p.status === "Success" && (

                    <button
                      onClick={() => handleRefund(p.id)}
                      className="text-red-600 font-semibold hover:underline"
                    >
                      Refund
                    </button>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

// ------------------ REUSABLE COMPONENTS ------------------

const StatCard = ({ icon, title, value, bg, color }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow flex items-center gap-4 hover:shadow-lg transition">

      <div className={`${bg} p-3 rounded-lg ${color}`}>
        {icon}
      </div>

      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-xl font-bold text-gray-800">{value}</h3>
      </div>

    </div>
  );
};

const StatusBadge = ({ status }) => {

  const styles = {
    Success: "bg-green-100 text-green-700",
    Pending: "bg-orange-100 text-orange-700",
    Refunded: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`px-3 py-1 text-xs rounded-full font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
};

export default AdminPayments;
