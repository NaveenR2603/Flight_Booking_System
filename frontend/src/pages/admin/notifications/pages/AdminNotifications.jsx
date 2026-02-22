import { useState } from "react";
import {
  Bell,
  AlertTriangle,
  CheckCircle,
  Search,
  Plus,
  Trash2,
  X
} from "lucide-react";

const PRIMARY = "#8b1c4a";

const AdminNotifications = () => {

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Flight Delay Alert",
      message: "Flight AI-203 delayed by 45 minutes (DEL → DXB)",
      priority: "High",
      status: "Unread",
      time: "10:15 AM"
    },
    {
      id: 2,
      title: "Payment Successful",
      message: "Payment ₹12,436 received from booking BK10291",
      priority: "Medium",
      status: "Read",
      time: "09:40 AM"
    },
    {
      id: 3,
      title: "New Booking",
      message: "New booking confirmed for BOM → SIN",
      priority: "Low",
      status: "Unread",
      time: "08:20 AM"
    }
  ]);

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    title: "",
    message: "",
    priority: "Low"
  });

  const createNotification = () => {

    if (!form.title || !form.message) return;

    setNotifications([
      {
        id: Date.now(),
        ...form,
        status: "Unread",
        time: "Just Now"
      },
      ...notifications
    ]);

    setShowModal(false);
    setForm({ title: "", message: "", priority: "Low" });
  };

  const markRead = (id) => {
    setNotifications(
      notifications.map(n =>
        n.id === id ? { ...n, status: "Read" } : n
      )
    );
  };
  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };
  const filtered = notifications.filter(n => {

    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.message.toLowerCase().includes(search.toLowerCase());

    const matchTab =
      activeTab === "All" ||
      (activeTab === "Unread" && n.status === "Unread") ||
      (activeTab === "High" && n.priority === "High");

    return matchSearch && matchTab;
  });

  const total = notifications.length;
  const unread = notifications.filter(n => n.status === "Unread").length;
  const high = notifications.filter(n => n.priority === "High").length;

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>
          <h2 className="text-2xl font-bold">Notification Center</h2>
          <p className="text-sm text-gray-500">
            Monitor system alerts and airline activities
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#8b1c4a] text-white px-5 py-2 rounded-lg shadow"
        >
          <Plus size={18} /> Create Notification
        </button>

      </div>
      <div className="grid md:grid-cols-3 gap-5">

        <StatCard title="Total Alerts" value={total} icon={<Bell />} />
        <StatCard title="Unread Alerts" value={unread} icon={<CheckCircle />} />
        <StatCard title="High Priority" value={high} icon={<AlertTriangle />} />

      </div>
      <div className="bg-white p-4 rounded-xl shadow flex flex-wrap gap-4 justify-between items-center">

        <div className="flex gap-3">

          {["All", "Unread", "High"].map(tab => (

            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium
                ${activeTab === tab
                  ? "bg-[#8b1c4a] text-white"
                  : "bg-gray-100"}`}
            >
              {tab}
            </button>

          ))}

        </div>

        <div className="relative">

          <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />

          <input
            placeholder="Search notifications..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border rounded-lg pl-10 pr-4 py-2 text-sm"
          />

        </div>

      </div>
      <div className="space-y-4">

        {filtered.map(n => (

          <div
            key={n.id}
            className={`bg-white p-5 rounded-xl shadow flex justify-between items-start
              ${n.status === "Unread" ? "border-l-4 border-[#8b1c4a]" : ""}`}
          >

            <div className="space-y-1">

              <div className="flex items-center gap-3">

                <h4 className="font-semibold">{n.title}</h4>

                <span className={`text-xs px-3 py-1 rounded-full
                  ${n.priority === "High"
                    ? "bg-red-100 text-red-700"
                    : n.priority === "Medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"}`}>

                  {n.priority}

                </span>

              </div>

              <p className="text-sm text-gray-600">{n.message}</p>
              <p className="text-xs text-gray-400">{n.time}</p>

            </div>

            <div className="flex gap-3">

              {n.status === "Unread" && (

                <button
                  onClick={() => markRead(n.id)}
                  className="text-green-600 hover:text-green-800"
                  title="Mark Read"
                >
                  <CheckCircle size={18} />
                </button>

              )}

              <button
                onClick={() => deleteNotification(n.id)}
                className="text-red-500 hover:text-red-700"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>

            </div>

          </div>

        ))}

      </div>
      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl w-full max-w-md space-y-4">

            <div className="flex justify-between">
              <h3 className="font-bold">Create Notification</h3>
              <X className="cursor-pointer" onClick={() => setShowModal(false)} />
            </div>

            <input
              placeholder="Title"
              className="border p-2 rounded w-full"
              onChange={e => setForm({ ...form, title: e.target.value })}
            />

            <textarea
              placeholder="Message"
              className="border p-2 rounded w-full"
              onChange={e => setForm({ ...form, message: e.target.value })}
            />

            <select
              className="border p-2 rounded w-full"
              onChange={e => setForm({ ...form, priority: e.target.value })}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button
              onClick={createNotification}
              className="bg-[#8b1c4a] text-white w-full py-2 rounded"
            >
              Send Notification
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

const StatCard = ({ title, value, icon }) => (

  <div className="bg-white p-5 rounded-xl shadow flex justify-between items-center">

    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-xl font-bold mt-1">{value}</h3>
    </div>

    <div className="bg-[#8b1c4a]/10 p-3 rounded-lg text-[#8b1c4a]">
      {icon}
    </div>

  </div>
);

export default AdminNotifications;
