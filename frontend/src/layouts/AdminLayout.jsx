import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Plane,
  Map,
  Users,
  CreditCard,
  BarChart2,
  Settings,
  LogOut,
  Menu,
  Bell,
  UserCircle,
  Tag
} from "lucide-react";

const PRIMARY = "#8b1c4a";

const menuItems = [
  { name: "Dashboard", path: "/admin", icon: <LayoutDashboard size={20} /> },
  { name: "Flights", path: "/admin/flights", icon: <Plane size={20} /> },
  { name: "Aircraft", path: "/admin/aircraft", icon: <Map size={20} /> },
  { name: "Bookings", path: "/admin/bookings", icon: <CreditCard size={20} /> },
  { name: "Payments", path: "/admin/payments", icon: <CreditCard size={20} /> },
  { name: "Refunds", path: "/admin/refunds", icon: <CreditCard size={20} /> },
  { name: "Users", path: "/admin/users", icon: <Users size={20} /> },
  { name: "Reports", path: "/admin/reports", icon: <BarChart2 size={20} /> },
  { name: "Notifications", path: "/admin/notifications", icon: <Bell size={20} /> },
  { name: "Offers", path: "/admin/offers", icon: <Tag size={20} /> },
  { name: "Settings", path: "/admin/settings", icon: <Settings size={20} /> },
];

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("adminToken"); 
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-[#f6f7fb]">
      <motion.aside
        animate={{ width: collapsed ? 80 : 260 }}
        transition={{ duration: 0.25 }}
        className="bg-white fixed left-0 top-0 bottom-0 z-30 border-r shadow-sm flex flex-col"
      >
        <div className="h-16 flex items-center justify-between px-5 border-b">

          {!collapsed && (
            <h2
              className="font-bold text-lg tracking-wide"
              style={{ color: PRIMARY }}
            >
              Airline Admin
            </h2>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-500 hover:text-black"
          >
            <Menu size={20} />
          </button>

        </div>
        <nav className="flex-1 py-4 space-y-1 overflow-y-auto">

          {menuItems.map((item, index) => (

            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 mx-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                 ${isActive
                  ? "bg-[#8b1c4a]/10 text-[#8b1c4a]"
                  : "text-gray-600 hover:bg-gray-100"}`
              }
            >

              {item.icon}

              {!collapsed && <span>{item.name}</span>}

            </NavLink>

          ))}

        </nav>
        <div className="p-4 border-t">

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full text-gray-600 hover:text-red-600 transition font-medium"
          >
            <LogOut size={18} />
            {!collapsed && "Logout"}
          </button>

        </div>

      </motion.aside>
      <motion.main
        animate={{ marginLeft: collapsed ? 80 : 260 }}
        transition={{ duration: 0.25 }}
        className="flex-1 flex flex-col min-h-screen"
      >
        <header className="h-16 bg-white border-b shadow-sm sticky top-0 z-20 flex items-center justify-between px-6">

          <h1
            className="font-semibold text-lg"
            style={{ color: PRIMARY }}
          >
            Airline Management Panel
          </h1>

          <div className="flex items-center gap-5">
            <div className="relative cursor-pointer text-gray-600 hover:text-black">

              <Bell size={20} />

              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full px-1.5">
                3
              </span>

            </div>
            <div className="flex items-center gap-2 cursor-pointer">

              <UserCircle size={26} className="text-gray-600" />

              <span className="text-sm font-medium text-gray-700">
                Admin
              </span>

            </div>

          </div>

        </header>
        <div className="p-6 flex-1">
          <Outlet />
        </div>

      </motion.main>

    </div>
  );
};

export default AdminLayout;
