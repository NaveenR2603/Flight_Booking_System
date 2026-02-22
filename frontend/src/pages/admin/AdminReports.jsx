import { useMemo } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  IndianRupee,
  TrendingUp,
  Plane,
  RefreshCw,
} from "lucide-react";

// ---------------- MOCK BUSINESS DATA ----------------

const revenueData = [
  { month: "Jan", revenue: 420000 },
  { month: "Feb", revenue: 510000 },
  { month: "Mar", revenue: 470000 },
  { month: "Apr", revenue: 590000 },
  { month: "May", revenue: 630000 },
];

const bookingTrend = [
  { day: "Mon", bookings: 120 },
  { day: "Tue", bookings: 150 },
  { day: "Wed", bookings: 110 },
  { day: "Thu", bookings: 180 },
  { day: "Fri", bookings: 230 },
  { day: "Sat", bookings: 260 },
  { day: "Sun", bookings: 200 },
];

const paymentSplit = [
  { name: "UPI", value: 45 },
  { name: "Card", value: 35 },
  { name: "NetBanking", value: 20 },
];

const routePerformance = [
  { route: "DEL → DXB", load: 88 },
  { route: "BLR → SIN", load: 92 },
  { route: "MAA → BOM", load: 74 },
  { route: "DEL → LHR", load: 81 },
];

// ---------------- COLORS ----------------

const PIE_COLORS = ["#8b1c4a", "#f97316", "#0ea5e9"];

// ---------------- COMPONENT ----------------

const AdminReports = () => {

  // ---------------- KPI AGGREGATION ----------------

  const metrics = useMemo(() => {

    const totalRevenue = revenueData.reduce(
      (sum, r) => sum + r.revenue,
      0
    );

    const totalBookings = bookingTrend.reduce(
      (sum, b) => sum + b.bookings,
      0
    );

    const avgLoadFactor =
      routePerformance.reduce((a, b) => a + b.load, 0) /
      routePerformance.length;

    return {
      totalRevenue,
      totalBookings,
      avgLoadFactor: avgLoadFactor.toFixed(1),
      refundRate: 4.3, // normally from backend
    };

  }, []);

  const formatCurrency = (val) =>
    `₹${val.toLocaleString("en-IN")}`;

  // ---------------- UI ----------------

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

      {/* HEADER */}

      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Airline Business Intelligence
        </h2>
        <p className="text-gray-500 text-sm">
          Revenue, demand and performance analytics
        </p>
      </div>

      {/* KPI CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        <Metric
          title="Total Revenue"
          value={formatCurrency(metrics.totalRevenue)}
          icon={<IndianRupee />}
          color="green"
        />

        <Metric
          title="Total Bookings"
          value={metrics.totalBookings}
          icon={<TrendingUp />}
          color="blue"
        />

        <Metric
          title="Avg Load Factor"
          value={`${metrics.avgLoadFactor}%`}
          icon={<Plane />}
          color="orange"
        />

        <Metric
          title="Refund Rate"
          value={`${metrics.refundRate}%`}
          icon={<RefreshCw />}
          color="red"
        />

      </div>

      {/* CHARTS GRID */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Revenue Chart */}

        <Card title="Monthly Revenue Trend">

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>

              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(v) => formatCurrency(v)} />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#8b1c4a"
                strokeWidth={3}
                dot={{ r: 4 }}
              />

            </LineChart>
          </ResponsiveContainer>

        </Card>

        {/* Booking Volume */}

        <Card title="Weekly Booking Demand">

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={bookingTrend}>

              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />

              <Bar
                dataKey="bookings"
                fill="#8b1c4a"
                radius={[6, 6, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>

        </Card>

        {/* Payment Pie */}

        <Card title="Payment Method Distribution">

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>

              <Pie
                data={paymentSplit}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                label
              >
                {paymentSplit.map((_, index) => (
                  <Cell
                    key={index}
                    fill={PIE_COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />

            </PieChart>
          </ResponsiveContainer>

        </Card>

        {/* Route Performance */}

        <Card title="Route Load Factor (%)">

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={routePerformance} layout="vertical">

              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="route" />
              <Tooltip />

              <Bar
                dataKey="load"
                fill="#8b1c4a"
                radius={[0, 6, 6, 0]}
              />

            </BarChart>
          </ResponsiveContainer>

        </Card>

      </div>

    </div>
  );
};

// ---------------- UI COMPONENTS ----------------

const Metric = ({ title, value, icon, color }) => {

  const colors = {
    green: "bg-green-100 text-green-600",
    blue: "bg-blue-100 text-blue-600",
    orange: "bg-orange-100 text-orange-600",
    red: "bg-red-100 text-red-600",
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow flex gap-4 items-center">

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

const Card = ({ title, children }) => {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
};

export default AdminReports;
