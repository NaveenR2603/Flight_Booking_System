import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaSuitcaseRolling,
  FaTicketAlt,
  FaStar,
  FaHistory,
  FaSearch,
  FaEllipsisH,
  FaExclamationTriangle,
  FaCheckCircle
} from "react-icons/fa";
import { bookingApi } from "../../api/booking";

const PassengerDashboard = () => {
  const [flights, setFlights] = useState([
    { id: "SH-204", pnr: "SH12345", flight: "SkyHigh Air", dep: "MAA", arr: "SIN", depTime: "10:15 AM", arrTime: "02:30 PM", date: "Feb 15, 2026", status: "Confirmed" },
    { id: "SH-992", pnr: "SH12346", flight: "SkyHigh Air", dep: "MAA", arr: "DXB", depTime: "08:00 PM", arrTime: "11:45 PM", date: "Mar 10, 2026", status: "Scheduled" },
    { id: "SH-441", pnr: "SH12347", flight: "SkyHigh Air", dep: "BLR", arr: "BOM", depTime: "06:30 AM", arrTime: "08:15 AM", date: "Apr 05, 2026", status: "Delayed" },
    { id: "SH-102", pnr: "SH12348", flight: "SkyHigh Air", dep: "DEL", arr: "MAA", depTime: "11:00 AM", arrTime: "01:20 PM", date: "May 12, 2026", status: "Confirmed" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
  const [selectedFlightId, setSelectedFlightId] = useState(null);
  const [selectedFlightPnr, setSelectedFlightPnr] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [cancelResult, setCancelResult] = useState(null);

  const openCancelModal = (id, pnr) => {
    setSelectedFlightId(id);
    setSelectedFlightPnr(pnr);
    setIsModalOpen(true);
  };

  const confirmCancel = async () => {
    if (!selectedFlightPnr) {
      alert("PNR not found");
      return;
    }

    setCancelling(true);
    try {
      const result = await bookingApi.cancel(selectedFlightPnr);
      setCancelResult(result);
      setIsModalOpen(false);
      setIsRefundModalOpen(true);
      
      // Update flight status in local state
      setFlights(flights.map(f => 
        f.id === selectedFlightId ? { ...f, status: "Cancelled" } : f
      ));
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || "Cancellation failed";
      alert(typeof msg === "string" ? msg : "Cancellation failed");
    } finally {
      setCancelling(false);
      setSelectedFlightId(null);
      setSelectedFlightPnr(null);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Confirmed": return "bg-green-50 text-green-600 border-green-100";
      case "Scheduled": return "bg-amber-50 text-amber-600 border-amber-100";
      case "Delayed": return "bg-orange-50 text-orange-600 border-orange-100";
      default: return "bg-slate-50 text-slate-600 border-slate-100";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans text-slate-900 relative">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-sm text-slate-500 font-medium">Welcome back, Dilip dilip</p>
          </div>
        </header>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Active Trips", val: flights.length.toString().padStart(2, '0'), icon: <FaSuitcaseRolling /> },
            { label: "Total Bookings", val: "18", icon: <FaHistory /> },
            { label: "Vouchers", val: "02", icon: <FaTicketAlt /> },
            { label: "Tier Points", val: "850", icon: <FaStar /> },
          ].map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-40">
              <div className="flex justify-between items-center text-slate-400">
                <span className="text-[12px] font-bold uppercase tracking-widest">{s.label}</span>
                <span className="text-slate-200">{s.icon}</span>
              </div>
              <p className="text-4xl font-black text-slate-900">{s.val}</p>
            </div>
          ))}
        </div>

        {/* TABLE SECTION */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <h2 className="text-xl font-bold text-slate-900">Upcoming Flights</h2>
            <div className="relative w-full md:w-72">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-3" />
              <input 
                type="text" 
                placeholder="Search flights..." 
                className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 text-left uppercase tracking-wider">Flight</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 text-left uppercase tracking-wider">Route</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 text-left uppercase tracking-wider">Departure Time</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 text-left uppercase tracking-wider">Arrival Time</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 text-left uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 text-left uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 text-right uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <AnimatePresence>
                    {flights.map((f) => (
                      <motion.tr 
                        key={f.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="hover:bg-slate-50/30 transition-colors"
                      >
                        <td className="px-6 py-5">
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-700">{f.flight}</span>
                            <span className="text-[10px] font-bold text-slate-400 tracking-tighter">{f.id}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-sm font-bold text-slate-600">{f.dep} → {f.arr}</span>
                        </td>
                        <td className="px-6 py-5 text-sm font-medium text-slate-600">{f.depTime}</td>
                        <td className="px-6 py-5 text-sm font-medium text-slate-600">{f.arrTime}</td>
                        <td className="px-6 py-5 text-sm font-medium text-slate-600">{f.date}</td>
                        <td className="px-6 py-5">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${getStatusStyle(f.status)}`}>
                            {f.status}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <div className="flex items-center gap-3 justify-end">
                            {/* Conditional Rendering: Only show Cancel if not Delayed */}
                            {f.status !== "Delayed" && (
                              <button 
                                onClick={() => openCancelModal(f.id, f.pnr)}
                                className="px-3 py-1.5 bg-red-50 text-red-500 text-[10px] font-bold uppercase rounded border border-red-100 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                              >
                                Cancel
                              </button>
                            )}
                            <button className="text-slate-300 hover:text-slate-600">
                              <FaEllipsisH size={14} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
              {flights.length === 0 && (
                <div className="p-20 text-center text-slate-400 font-bold uppercase tracking-widest text-xs">
                  No Upcoming Flights
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CONFIRMATION POPUP */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center space-y-6 border border-slate-100"
            >
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
                <FaExclamationTriangle size={28} />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-slate-900">Confirm Cancellation</h3>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  Confirm cancellation for flight <span className="text-slate-900 font-bold">#{selectedFlightId}</span>?
                </p>
              </div>
              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  disabled={cancelling}
                  className="flex-1 px-4 py-3 bg-slate-100 text-slate-600 text-[11px] font-black uppercase rounded-xl hover:bg-slate-200 transition-colors disabled:opacity-50"
                >
                  Go Back
                </button>
                <button 
                  onClick={confirmCancel}
                  disabled={cancelling}
                  className="flex-1 px-4 py-3 bg-red-500 text-white text-[11px] font-black uppercase rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20 disabled:opacity-50"
                >
                  {cancelling ? "Cancelling..." : "Yes, Cancel"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* REFUND RESULT MODAL */}
      <AnimatePresence>
        {isRefundModalOpen && cancelResult && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6 border border-slate-100"
            >
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto text-green-500">
                <FaCheckCircle size={28} />
              </div>
              <div className="space-y-2 text-center">
                <h3 className="text-xl font-black text-slate-900">Booking Cancelled</h3>
                <p className="text-sm text-slate-500">
                  PNR: <span className="font-bold text-slate-900">{cancelResult.pnr}</span>
                </p>
              </div>

              {cancelResult.refundProcessed ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
                  <p className="text-sm font-semibold text-green-800">Refund Processed</p>
                  <p className="text-lg font-bold text-green-700">
                    ₹{cancelResult.refundAmount.toFixed(2)}
                  </p>
                  <p className="text-xs text-green-600">
                    Refund Payment ID: {cancelResult.refundPaymentId}
                  </p>
                  <p className="text-xs text-green-600 mt-2">
                    Refund will be processed within 5-7 business days.
                  </p>
                </div>
              ) : (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    No refund - booking was not paid or already cancelled.
                  </p>
                </div>
              )}

              <button 
                onClick={() => {
                  setIsRefundModalOpen(false);
                  setCancelResult(null);
                }}
                className="w-full px-4 py-3 bg-[#8b1c4a] text-white text-[11px] font-black uppercase rounded-xl hover:bg-[#6f153a] transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PassengerDashboard;