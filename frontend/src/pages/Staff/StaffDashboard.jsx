import React, { useState } from 'react';
import { 
  FaUsers, FaCheckCircle, FaExclamationTriangle, FaPlane, 
  FaSearch, FaHistory, FaBolt, FaTicketAlt, FaTimesCircle, FaChevronDown 
} from 'react-icons/fa';

const StaffDashboard = () => {
  const [flights, setFlights] = useState([
    { id: 'AA-102', dest: 'Dubai', time: '08:30', arr: '12:30 PM', date: 'Feb 15, 2026', status: 'Boarding', paxCount: 124 },
    { id: 'BA-440', dest: 'Paris', time: '09:15', arr: '01:45 PM', date: 'Mar 10, 2026', status: 'On-Time', paxCount: 88 },
    { id: 'QR-008', dest: 'Doha', time: '10:05', arr: '02:15 PM', date: 'Apr 05, 2026', status: 'Delayed', paxCount: 210 },
  ]);

  const [ticketInput, setTicketInput] = useState("");
  const [verifyStatus, setVerifyStatus] = useState(null);

  // --- NEW STATE FOR UPDATE MODAL ---
  const [showModal, setShowModal] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [tempStatus, setTempStatus] = useState("");
  const [isConfirming, setIsConfirming] = useState(false);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Boarding': return "bg-emerald-50 text-emerald-600 border border-emerald-100";
      case 'Delayed': return "bg-orange-50 text-orange-600 border border-orange-100";
      case 'Canceled': return "bg-rose-50 text-rose-600 border border-rose-100";
      case 'On-Time': return "bg-blue-50 text-blue-600 border border-blue-100";
      default: return "bg-slate-50 text-slate-600 border border-slate-100";
    }
  };

  const handleUpdateClick = (flight) => {
    setSelectedFlight(flight);
    setTempStatus(flight.status);
    setShowModal(true);
    setIsConfirming(false);
  };

  const handleFinalSave = () => {
    setFlights(flights.map(f => 
      f.id === selectedFlight.id ? { ...f, status: tempStatus } : f
    ));
    setShowModal(false);
  };

  return (
    <div className="p-8 lg:p-12 bg-[#FCFCFD] min-h-screen font-sans relative">
      
      {/* POPUP MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-8 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900">
                {isConfirming ? "Confirm Change" : "Update Status"}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-slate-300 hover:text-slate-500 transition-colors">
                <FaTimesCircle size={20} />
              </button>
            </div>

            {!isConfirming ? (
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Target Flight</label>
                  <p className="font-bold text-slate-700">{selectedFlight?.id} to {selectedFlight?.dest}</p>
                </div>

                <div className="relative">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Select New Tag</label>
                  <div className="relative">
                    <select 
                      value={tempStatus}
                      onChange={(e) => setTempStatus(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 appearance-none font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#8E1E57]/10"
                    >
                      <option value="On-Time">On-Time</option>
                      <option value="Boarding">Boarding</option>
                      <option value="Delayed">Delayed</option>
                      <option value="Canceled">Canceled</option>
                    </select>
                    <FaChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={12} />
                  </div>
                </div>

                <button 
                  onClick={() => setIsConfirming(true)}
                  className="w-full py-4 rounded-2xl bg-slate-900 text-white text-[11px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg"
                >
                  Proceed to Update
                </button>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaExclamationTriangle size={24} />
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Are you sure you want to change status to <span className="font-bold text-slate-900">{tempStatus}</span>? This will reflect on passenger monitors immediately.
                </p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setIsConfirming(false)}
                    className="flex-1 py-4 rounded-2xl bg-slate-100 text-slate-500 text-[11px] font-bold uppercase tracking-widest hover:bg-slate-200 transition-all"
                  >
                    Back
                  </button>
                  <button 
                    onClick={handleFinalSave}
                    className="flex-1 py-4 rounded-2xl bg-[#8E1E57] text-white text-[11px] font-bold uppercase tracking-widest hover:bg-[#7A194A] transition-all shadow-lg shadow-[#8E1E57]/20"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* HEADER AREA */}
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 font-medium mt-1">Operational Overview • Terminal 03</p>
        </div>
        <div className="text-right pb-1">
          <p className="text-2xl font-bold text-slate-900 tabular-nums">23:41</p>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Local Time (IST)</p>
        </div>
      </header>

      {/* STAT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: "Active Flights", val: "03", icon: <FaPlane /> },
          { label: "Total Passengers", val: "422", icon: <FaUsers /> },
          { label: "On-Time Rate", val: "92%", icon: <FaHistory /> },
          { label: "Critical Alerts", val: "01", icon: <FaBolt />, alert: true },
        ].map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-[24px] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex flex-col justify-between h-44">
            <div className="flex justify-between items-center">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{card.label}</span>
              <span className="text-slate-200 text-lg">{card.icon}</span>
            </div>
            <p className={`text-4xl font-bold ${card.alert ? 'text-[#8E1E57]' : 'text-slate-900'}`}>{card.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* TABLE SECTION */}
        <div className="lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-800">Next Departures</h2>
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 text-xs" />
              <input 
                type="text" 
                placeholder="Search flights..." 
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm w-64 focus:outline-none focus:ring-2 focus:ring-[#8E1E57]/5 transition-all"
              />
            </div>
          </div>

          <div className="bg-white rounded-[24px] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
                  <th className="px-8 py-5">Flight</th>
                  <th className="px-6 py-5">Destination</th>
                  <th className="px-6 py-5">Dep Time</th>
                  <th className="px-6 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {flights.map((f) => (
                  <tr key={f.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="font-bold text-slate-900">SkyHigh Air</div>
                      <div className="text-[11px] text-slate-400 font-bold">{f.id}</div>
                    </td>
                    <td className="px-6 py-6 font-bold text-slate-700">{f.dest}</td>
                    <td className="px-6 py-6 text-slate-500 font-medium">{f.time}</td>
                    <td className="px-6 py-6">
                      <span className={`text-[10px] font-bold px-3 py-1 rounded-lg uppercase tracking-wider ${getStatusStyle(f.status)}`}>
                        {f.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button 
                        onClick={() => handleUpdateClick(f)}
                        className="text-[10px] font-bold text-red-500 hover:text-red-700 uppercase tracking-widest border border-red-100 px-3 py-1 rounded-md transition-colors"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SIDE WIDGETS */}
        <div className="space-y-6">
          <div className={`rounded-[32px] p-8 text-white shadow-xl transition-all duration-500 ${
            verifyStatus === 'success' ? 'bg-emerald-600' : 'bg-slate-900'
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-widest opacity-60 mb-6">Security Portal</h3>
            <div className="space-y-6">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-2xl">
                <FaTicketAlt />
              </div>
              <p className="text-sm font-medium leading-relaxed">Scan boarding pass or enter Passenger ID.</p>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={ticketInput}
                  onChange={(e) => setTicketInput(e.target.value)}
                  placeholder="ID #SH-102"
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:bg-white/10 transition-all font-mono"
                />
                <button 
                  onClick={() => setVerifyStatus('success')}
                  className="bg-[#8E1E57] hover:bg-[#7A194A] p-4 rounded-2xl transition-all"
                >
                  <FaCheckCircle />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[24px] border border-slate-100 p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <div className="flex items-center gap-2 mb-4 text-[#8E1E57]">
              <FaExclamationTriangle size={14} />
              <h3 className="text-xs font-bold uppercase tracking-widest">Shift Handover</h3>
            </div>
            <p className="text-sm text-slate-500 font-medium mb-6">You have 45 minutes remaining.</p>
            <button className="w-full py-4 rounded-2xl border border-[#8E1E57] text-[#8E1E57] text-[11px] font-bold uppercase tracking-widest hover:bg-[#8E1E57]/5 transition-all">
              Initiate Handover
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;