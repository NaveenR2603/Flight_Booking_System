import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaPlane, FaHistory, FaCalendarCheck, FaSearch, 
  FaFileInvoice, FaChevronDown, FaTicketAlt, FaTimes
} from "react-icons/fa";

const THEME = {
  primary: "#8E1E57",
  primaryHover: "#7A194A",
  secondary: "#2f3338",
  bgMain: "#F8FAFC",
  bgCard: "#FFFFFF",
  textPrimary: "#1E293B",
  textSecondary: "#64748B",
  success: "#15803D",
  border: "#E2E8F0",
};

const PassengerTrips = () => {
  const [activeTab, setActiveTab] = useState("Upcoming");
  const [searchQuery, setSearchQuery] = useState("");

  const allTrips = [
    {
      id: "6E-2041",
      type: "Upcoming",
      from: "Chennai", fCode: "MAA",
      to: "Singapore", tCode: "SIN",
      date: "Feb 12, 2026",
      time: "08:30 AM",
      status: "On Time",
      progress: 0, 
      gate: "B4",
      seat: "14A",
      price: "25,700"
    },
    {
      id: "6E-5512",
      type: "History",
      from: "Mumbai", fCode: "BOM",
      to: "Dubai", tCode: "DXB",
      date: "Dec 15, 2025",
      time: "10:15 PM",
      status: "Completed",
      progress: 100,
      gate: "A1",
      seat: "02C",
      price: "18,400"
    }
  ];

  // WORKING: Search & Tab Filtering Logic
  const filteredTrips = useMemo(() => {
    return allTrips.filter(trip => {
      const matchesTab = trip.type === activeTab;
      const matchesSearch = 
        trip.from.toLowerCase().includes(searchQuery.toLowerCase()) || 
        trip.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  // WORKING: Action Handlers
  const handleAction = (type, tripId) => {
    if (type === 'Manage') {
      alert(`Redirecting to Manage Booking for: ${tripId}`);
      // window.location.href = `/manage/${tripId}`;
    } else {
      alert(`Generating PDF Invoice for: ${tripId}...`);
    }
  };

  return (
    <div className="min-h-screen p-6 md:p-12 font-sans selection:bg-pink-100" style={{ backgroundColor: THEME.bgMain, color: THEME.textPrimary }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* Header Section */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-5xl font-black tracking-tight" 
              style={{ color: THEME.secondary }}
            >
              My Journeys
            </motion.h1>
            <p className="font-medium mt-2 text-lg" style={{ color: THEME.textSecondary }}>
              Manage your sky-high adventures.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center">
            {/* WORKING: Search Bar */}
            <div className="relative w-full sm:w-80 group">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 transition-colors group-focus-within:text-pink-600" style={{ color: THEME.textSecondary }} />
              <input 
                type="text"
                value={searchQuery}
                placeholder="Search city or PNR..."
                className="w-full pl-12 pr-10 py-3.5 border rounded-2xl text-sm outline-none transition-all shadow-sm focus:ring-4"
                style={{ 
                    backgroundColor: THEME.bgCard, 
                    borderColor: THEME.border,
                    '--tw-ring-color': THEME.primary + '15' 
                }}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <FaTimes />
                </button>
              )}
            </div>
            
            {/* WORKING: Tabs */}
            <div className="flex p-1.5 rounded-2xl border bg-white" style={{ borderColor: THEME.border }}>
              {["Upcoming", "History"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-8 py-2.5 rounded-xl text-xs font-black transition-all ${
                    activeTab === tab ? "text-white" : ""
                  }`}
                  style={{ color: activeTab === tab ? "#FFF" : THEME.textSecondary }}
                >
                  {activeTab === tab && (
                    <motion.div 
                      layoutId="tab-bg" 
                      className="absolute inset-0 shadow-md"
                      style={{ backgroundColor: THEME.primary, borderRadius: '10px' }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {tab === "Upcoming" ? <FaCalendarCheck /> : <FaHistory />} {tab}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Trips List */}
        <div className="grid gap-6">
          <AnimatePresence mode="popLayout">
            {filteredTrips.length > 0 ? (
              filteredTrips.map((trip) => (
                <TripCard 
                  key={trip.id} 
                  trip={trip} 
                  onAction={(type) => handleAction(type, trip.id)} 
                />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0, scale: 0.9 }}
                className="py-32 text-center rounded-[3rem] border-2 border-dashed"
                style={{ backgroundColor: THEME.bgCard, borderColor: THEME.border }}
              >
                <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaPlane className="text-slate-400 text-xl" />
                </div>
                <p className="font-black uppercase tracking-widest text-sm" style={{ color: THEME.textSecondary }}>
                    No flights found for "{searchQuery}"
                </p>
                <button 
                  onClick={() => setSearchQuery("")}
                  className="mt-4 text-xs font-bold underline"
                  style={{ color: THEME.primary }}
                >
                  Clear Search
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const TripCard = ({ trip, onAction }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, borderColor: THEME.primary + '40' }}
      className="rounded-[2.5rem] border p-8 md:p-10 shadow-sm transition-all group bg-white"
      style={{ borderColor: THEME.border }}
    >
      <div className="flex flex-col xl:flex-row items-center justify-between gap-10">
        {/* Route Info */}
        <div className="flex items-center gap-8 md:gap-14">
          <div className="text-center">
            <h3 className="text-4xl font-black tabular-nums" style={{ color: THEME.textPrimary }}>{trip.fCode}</h3>
            <p className="text-[11px] font-bold uppercase mt-1 tracking-widest opacity-60">{trip.from}</p>
          </div>

          <div className="flex flex-col items-center min-w-[120px] md:min-w-[180px]">
            <motion.div
                animate={trip.type === 'Upcoming' ? { x: [0, 5, 0] } : {}}
                transition={{ repeat: Infinity, duration: 3 }}
            >
                <FaPlane 
                    className={`rotate-90 text-2xl mb-3`} 
                    style={{ color: THEME.primary }}
                />
            </motion.div>
            <div className="w-full h-[3px] relative rounded-full bg-slate-100 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }} 
                animate={{ width: `${trip.progress}%` }} 
                className="absolute h-full"
                style={{ backgroundColor: THEME.primary }}
              />
            </div>
            <p className="text-[10px] font-black uppercase mt-3 tracking-widest text-slate-400">{trip.id}</p>
          </div>

          <div className="text-center">
            <h3 className="text-4xl font-black tabular-nums" style={{ color: THEME.textPrimary }}>{trip.tCode}</h3>
            <p className="text-[11px] font-bold uppercase mt-1 tracking-widest opacity-60">{trip.to}</p>
          </div>
        </div>

        {/* Flight Details */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8 w-full border-t xl:border-t-0 xl:border-x pt-8 xl:pt-0 xl:px-12" style={{ borderColor: '#F1F5F9' }}>
          <InfoCell label="Date & Time" value={`${trip.date}`} subValue={trip.time} />
          <InfoCell label="Gate / Seat" value={trip.gate} subValue={`Seat ${trip.seat}`} />
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-black uppercase tracking-widest mb-2 text-slate-400">Status</span>
            <span className={`text-[10px] font-black px-4 py-1.5 rounded-full w-fit shadow-sm`}
              style={{ 
                backgroundColor: trip.status === 'Completed' ? '#DCFCE7' : '#F1F5F9',
                color: trip.status === 'Completed' ? THEME.success : THEME.primary
              }}
            >
              {trip.status}
            </span>
          </div>
        </div>

        {/* WORKING: Actions Buttons */}
        <div className="flex flex-col gap-3 w-full xl:w-auto">
          {trip.type === "Upcoming" ? (
            <button 
              onClick={() => onAction('Manage')}
              className="w-full bg-[#8E1E57] hover:bg-[#7A194A] text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all shadow-lg shadow-pink-100 active:scale-95"
            >
              Manage Booking
            </button>
          ) : (
            <button 
              onClick={() => onAction('Invoice')}
              className="w-full bg-[#2f3338] hover:bg-black text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <FaFileInvoice /> Get Invoice
            </button>
          )}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity"
          >
            {isOpen ? 'Close' : 'View Details'} <FaChevronDown className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Expandable Section */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-8 pt-8 border-t flex flex-wrap gap-10" style={{ borderColor: '#F1F5F9' }}>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-50 rounded-xl"><FaTicketAlt className="text-pink-600" /></div>
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Fare Paid</p>
                        <p className="font-black text-lg">₹{trip.price}</p>
                    </div>
                </div>
                <div className="flex-1 min-w-[200px] p-4 bg-slate-50 rounded-2xl border border-slate-100 italic text-sm text-slate-500">
                    "Please ensure you carry a digital copy of your boarding pass at the gate {trip.gate}."
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const InfoCell = ({ label, value, subValue }) => (
  <div className="flex flex-col justify-center">
    <p className="text-[10px] font-black uppercase tracking-widest mb-1 text-slate-400">{label}</p>
    <p className="text-sm font-black text-slate-800">{value}</p>
    {subValue && <p className="text-[11px] font-medium text-slate-500">{subValue}</p>}
  </div>
);

export default PassengerTrips;