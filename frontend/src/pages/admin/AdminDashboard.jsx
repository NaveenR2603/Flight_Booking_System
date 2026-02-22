import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Users,
  AlertCircle,
} from "lucide-react";

const stats = [
  {
    title: "Today's Bookings",
    value: "128",
    change: "+12%",
    icon: Users,
    positive: true,
  },
  {
    title: "Revenue",
    value: "₹4,82,400",
    change: "+18%",
    icon: IndianRupee,
    positive: true,
  },
  {
    title: "Profit",
    value: "₹1,26,300",
    change: "+10%",
    icon: TrendingUp,
    positive: true,
  },
  {
    title: "Loss / Refunds",
    value: "₹24,200",
    change: "-4%",
    icon: AlertCircle,
    positive: false,
  },
];

const chartData = [
  { time: "6 AM", bookings: 10 },
  { time: "9 AM", bookings: 35 },
  { time: "12 PM", bookings: 60 },
  { time: "3 PM", bookings: 80 },
  { time: "6 PM", bookings: 110 },
  { time: "9 PM", bookings: 128 },
];

const topRoutes = [
  { route: "DEL → DXB", count: 42 },
  { route: "BLR → BOM", count: 38 },
  { route: "HYD → SIN", count: 26 },
  { route: "DEL → LHR", count: 19 },
];

const AdminDashboard = () => {
  return (
    <div className="space-y-8">

      {/* PAGE HEADER */}
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-500 text-sm">
          Real-time system overview & business performance
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {stats.map((item, idx) => {
          const Icon = item.icon;

          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border shadow-sm p-6 flex justify-between items-center hover:shadow-md transition"
            >

              <div>
                <p className="text-sm text-gray-500">{item.title}</p>

                <h2 className="text-2xl font-bold mt-1">
                  {item.value}
                </h2>

                <div
                  className={`flex items-center gap-1 mt-2 text-sm font-medium ${
                    item.positive ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {item.positive ? (
                    <TrendingUp size={16} />
                  ) : (
                    <TrendingDown size={16} />
                  )}
                  {item.change} Today
                </div>
              </div>

              <div
                className={`p-4 rounded-xl ${
                  item.positive
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-500"
                }`}
              >
                <Icon size={22} />
              </div>

            </div>
          );
        })}

      </div>

      {/* CHART + TOP ROUTES */}
      <div className="grid xl:grid-cols-3 gap-6">

        {/* BOOKING CHART */}
        <div className="xl:col-span-2 bg-white rounded-2xl border shadow-sm p-6">

          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-lg">
              Booking Activity Today
            </h3>

            <span className="bg-[#8b1c4a]/10 text-[#8b1c4a] px-3 py-1 text-xs rounded-full font-semibold">
              Live
            </span>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="bookings"
                stroke="#8b1c4a"
                strokeWidth={3}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>

        </div>

        {/* TOP ROUTES */}
        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <h3 className="font-semibold text-lg mb-4">
            Top Selling Routes
          </h3>

          <div className="space-y-3">

            {topRoutes.map((item, idx) => (

              <div
                key={idx}
                className="flex justify-between items-center border-b last:border-none pb-2"
              >
                <span className="font-medium text-gray-700">
                  {item.route}
                </span>

                <span className="bg-[#8b1c4a]/10 text-[#8b1c4a] px-3 py-1 rounded-full text-sm font-semibold">
                  {item.count}
                </span>
              </div>

            ))}

          </div>

        </div>

      </div>

      {/* SYSTEM METRICS */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* FLIGHT STATUS */}
        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <h3 className="font-semibold text-lg mb-3">
            Flight Status
          </h3>

          <div className="space-y-2 text-sm">

            <div className="flex justify-between">
              <span>Active Flights</span>
              <span className="font-semibold text-green-600">38</span>
            </div>

            <div className="flex justify-between">
              <span>Delayed Flights</span>
              <span className="font-semibold text-orange-500">3</span>
            </div>

            <div className="flex justify-between">
              <span>Cancelled Flights</span>
              <span className="font-semibold text-red-500">1</span>
            </div>

          </div>

        </div>

        {/* SEAT OCCUPANCY */}
        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <h3 className="font-semibold text-lg mb-3">
            Seat Occupancy
          </h3>

          <div className="space-y-3">

            {[
              { label: "Economy", value: 86 },
              { label: "Premium", value: 72 },
              { label: "Business", value: 64 },
            ].map((seat, idx) => (

              <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{seat.label}</span>
                  <span className="font-semibold">{seat.value}%</span>
                </div>

                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#8b1c4a]"
                    style={{ width: `${seat.value}%` }}
                  />
                </div>
              </div>

            ))}

          </div>

        </div>

        {/* SYSTEM HEALTH */}
        <div className="bg-white rounded-2xl border shadow-sm p-6">

          <h3 className="font-semibold text-lg mb-3">
            System Health
          </h3>

          <div className="space-y-2 text-sm font-medium">

            <div className="flex items-center gap-2 text-green-600">
              ✔ Payment Gateway Active
            </div>

            <div className="flex items-center gap-2 text-green-600">
              ✔ Booking Engine Stable
            </div>

            <div className="flex items-center gap-2 text-green-600">
              ✔ API Services Running
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
