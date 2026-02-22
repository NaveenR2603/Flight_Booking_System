import React, { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  FaThLarge, FaPlaneDeparture, FaClipboardList, FaTicketAlt,
  FaSearch, FaChartBar, FaUserCircle, FaSignOutAlt, FaChevronLeft, FaChevronRight 
} from 'react-icons/fa';

const StaffLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { name: 'Dashboard', path: '/staff/dashboard', icon: FaThLarge },


    { name: 'Manifest', path: '/staff/manifest', icon: FaClipboardList },
    { name: 'Boarding', path: '/staff/boarding', icon: FaTicketAlt },
  

  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-[#1E293B]">
      {/* SIDEBAR */}
      <aside
        className={`bg-white border-r border-slate-100 flex flex-col shrink-0 transition-all duration-300 relative
          ${collapsed ? "w-20" : "w-64"}
        `}
      >
        {/* TOP SECTION: Logo & Internal Toggle */}
        <div className="h-20 flex items-center justify-between px-6">
          {!collapsed && (
            <span className="text-xl font-bold tracking-tighter text-[#7A194A] transition-opacity duration-300">
              SKY HIGH
            </span>
          )}
          
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`p-1.5 rounded-lg border border-slate-100 bg-white text-slate-400 hover:text-[#8E1E57] hover:bg-slate-50 transition-all
              ${collapsed ? "mx-auto" : ""}
            `}
          >
            {collapsed ? <FaChevronRight size={14} /> : <FaChevronLeft size={14} />}
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-3 space-y-1 mt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-semibold text-sm
                  ${collapsed ? "justify-center" : ""}
                  ${
                    isActive
                      ? "bg-[#FDF2F7] text-[#8E1E57] shadow-sm"
                      : "text-slate-500 hover:bg-slate-50 hover:text-[#1E293B]"
                  }
                `}
              >
                <Icon size={18} />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* PROFILE & LOGOUT SECTION */}
        <div className="p-4 border-t border-slate-50 space-y-2">
          <Link
            to="/staff/profile"
            className={`flex items-center gap-3 px-2 py-2 rounded-2xl transition-all hover:bg-slate-50
              ${collapsed ? "justify-center" : ""}
              ${location.pathname === "/staff/profile" ? "bg-slate-50" : ""}
            `}
          >
            <div className="w-10 h-10 shrink-0 rounded-full bg-white border-2 border-[#FDF2F7] flex items-center justify-center shadow-sm overflow-hidden">
              <img
                src="https://ui-avatars.com/api/?name=Staff+Member&background=FDF2F7&color=8E1E57&bold=true"
                alt="Staff Profile"
              />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">Staff User</p>
                <p className="text-[8px] font-black text-[#8E1E57] uppercase tracking-widest truncate">
                  Ground Crew
                </p>
              </div>
            )}
          </Link>

          <button
            onClick={() => navigate("/login")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all font-bold text-sm
              ${collapsed ? "justify-center" : ""}
            `}
          >
            <FaSignOutAlt size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <main className="flex-1 overflow-y-auto">


            <Outlet />
      

        </main>
      </div>
    </div>
  );
};

export default StaffLayout;