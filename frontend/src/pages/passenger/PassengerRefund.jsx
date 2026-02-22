import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaUndo, FaCheckCircle, FaClock, 
  FaInfoCircle, FaFileInvoiceDollar, FaChevronRight, FaPlaneSlash,
  FaArrowLeft, FaReceipt
} from "react-icons/fa";

const PassengerRefund = () => {
  const [activeTab, setActiveTab] = useState("Status"); 
  const [pnr, setPnr] = useState("");
  const PRIMARY = "#8b1c4a";
  const SOFT_BLACK = "#1e293b"; 
  const MUTED_TEXT = "#64748b"; 
  const LIGHT_TEXT = "#94a3b8"; 

  const refundHistory = [
    { id: "RFD-9921", pnr: "SH7721", amount: "8,400", date: "Jan 12, 2026", status: "Completed", method: "SkyHigh Wallet" },
    { id: "RFD-8842", pnr: "SH1029", amount: "12,400", date: "Jan 28, 2026", status: "In Progress", method: "Original Payment" },
  ];

  const handleRequest = (e) => {
    e.preventDefault();
    setActiveTab("Breakdown");
  };

  return (
    <div className="space-y-10" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter italic" style={{ color: SOFT_BLACK }}>
            REFUND <span className="not-italic uppercase text-3xl" style={{ color: PRIMARY }}>Portal</span>
          </h1>
          <p className="font-medium mt-2" style={{ color: MUTED_TEXT }}>Manage your cancellations and track reverse payments.</p>
        </div>
        
        <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          {["Status", "Request"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeTab === tab || (activeTab === "Breakdown" && tab === "Request")
                  ? "text-white shadow-lg shadow-maroon-100" 
                  : "text-slate-400 hover:text-slate-600"
              }`}
              style={{
                backgroundColor: (activeTab === tab || (activeTab === "Breakdown" && tab === "Request")) ? PRIMARY : "transparent"
              }}
            >
              {tab === "Status" ? "Track History" : "New Request"}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "Status" && (
          <motion.div 
            key="status" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="grid gap-4"
          >
            {refundHistory.map((refund) => (
              <div key={refund.id} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-xl group-hover:bg-maroon-50 transition-colors" style={{ color: PRIMARY }}>
                      <FaUndo />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest leading-none mb-1" style={{ color: LIGHT_TEXT }}>ID: {refund.id}</p>
                      <h3 className="font-bold text-lg" style={{ color: SOFT_BLACK }}>PNR: {refund.pnr}</h3>
                    </div>
                  </div>

                  <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8 w-full border-t lg:border-t-0 lg:border-x border-slate-50 pt-8 lg:pt-0 lg:px-12">
                    <DataPoint label="Refund Total" value={`₹${refund.amount}`} softBlack={SOFT_BLACK} lightText={LIGHT_TEXT} />
                    <DataPoint label="Method" value={refund.method} softBlack={SOFT_BLACK} lightText={LIGHT_TEXT} />
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: LIGHT_TEXT }}>Status</p>
                      <span className={`flex items-center gap-1.5 text-[10px] font-bold uppercase ${
                        refund.status === 'Completed' ? 'text-green-600' : 'text-blue-600'
                      }`}>
                        {refund.status === 'Completed' ? <FaCheckCircle /> : <FaClock className="animate-spin" style={{ animationDuration: '3s' }} />}
                        {refund.status}
                      </span>
                    </div>
                  </div>

                  <button className="hidden md:block p-4 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-maroon-50 transition-all" style={{ color: LIGHT_TEXT }}>
                    <FaChevronRight className="group-hover:text-[#8b1c4a]" />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === "Request" && (
          <motion.div 
            key="request" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm">
              <h3 className="text-xl font-bold mb-8" style={{ color: SOFT_BLACK }}>Initiate Refund</h3>
              <form onSubmit={handleRequest} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InputGroup label="PNR Number" placeholder="e.g. SKY992" value={pnr} onChange={(e) => setPnr(e.target.value.toUpperCase())} primary={PRIMARY} />
                  <InputGroup label="Last Name" placeholder="e.g. SHARMA" primary={PRIMARY} />
                </div>
                <div className="p-6 bg-rose-50 rounded-3xl border border-rose-100 flex gap-4">
                  <FaPlaneSlash className="text-rose-600 mt-1 shrink-0" />
                  <p className="text-[11px] font-bold text-rose-800 leading-relaxed uppercase tracking-tight">
                    By proceeding, your ticket will be cancelled. Refund eligibility depends on your fare type (Economy/Business).
                  </p>
                </div>
                <button type="submit" className="w-full text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-xl shadow-maroon-100/30" style={{ backgroundColor: PRIMARY }}>
                  Calculate Refund Amount
                </button>
              </form>
            </div>
            <PolicyCard primary={PRIMARY} softBlack={SOFT_BLACK} />
          </motion.div>
        )}

        {activeTab === "Breakdown" && (
          <motion.div 
            key="breakdown" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto w-full bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="p-8 text-white flex justify-between items-center" style={{ backgroundColor: SOFT_BLACK }}>
              <div>
                <button onClick={() => setActiveTab("Request")} className="text-white/50 hover:text-white flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest mb-2 transition-colors">
                  <FaArrowLeft /> Edit Request
                </button>
                <h3 className="text-2xl font-bold tracking-tighter italic">Refund <span style={{ color: PRIMARY }} className="not-italic">Summary</span></h3>
              </div>
              <FaReceipt className="text-4xl text-white/10" />
            </div>

            <div className="p-10 space-y-4">
              <BreakdownRow label="Base Fare Paid" value="₹12,400" softBlack={SOFT_BLACK} />
              <BreakdownRow label="Tax & Surcharges" value="₹1,200" softBlack={SOFT_BLACK} />
              <div className="h-[1px] bg-slate-100 my-4" />
              <BreakdownRow label="Cancellation Fee" value="-₹3,000" highlight softBlack={SOFT_BLACK} />
              <BreakdownRow label="Service Fee" value="-₹250" highlight softBlack={SOFT_BLACK} />
              
              <div className="mt-8 p-6 bg-maroon-50 rounded-3xl border border-maroon-100 flex justify-between items-center">
                <span className="font-bold uppercase tracking-widest text-xs" style={{ color: PRIMARY }}>Total Refund</span>
                <span className="text-3xl font-bold italic" style={{ color: SOFT_BLACK }}>₹10,350</span>
              </div>

              <button className="w-full mt-6 text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-lg" style={{ backgroundColor: PRIMARY }}>
                Confirm Cancellation
              </button>
              <p className="text-center text-[9px] font-bold uppercase tracking-widest mt-4" style={{ color: LIGHT_TEXT }}>Money will be credited to your original payment mode</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DataPoint = ({ label, value, softBlack, lightText }) => (
  <div className="space-y-1">
    <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: lightText }}>{label}</p>
    <p className="text-sm font-bold leading-none" style={{ color: softBlack }}>{value}</p>
  </div>
);

const InputGroup = ({ label, placeholder, value, onChange, primary }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-2">{label}</label>
    <input 
      required type="text" placeholder={placeholder} value={value} onChange={onChange}
      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none font-bold transition-all placeholder:font-medium placeholder:text-slate-300 focus:border-maroon-200"
      style={{ focusRingColor: primary }}
    />
  </div>
);

const PolicyCard = ({ primary, softBlack }) => (
  <div className="rounded-[2.5rem] p-8 relative overflow-hidden flex flex-col justify-between text-white" style={{ backgroundColor: softBlack }}>
    <div className="relative z-10">
      <h4 className="text-lg font-bold mb-4 flex items-center gap-2 tracking-tight">
        <FaInfoCircle style={{ color: primary }} /> Refund Policy
      </h4>
      <ul className="text-[10px] space-y-4 opacity-80 font-bold uppercase tracking-[0.1em]">
        <li className="flex gap-2 underline underline-offset-4" style={{ decorationColor: primary }}>Free cancellation within 24 hours.</li>
        <li>Instant credits to SkyHigh Wallet.</li>
        <li>5-7 days for Banking partners.</li>
      </ul>
    </div>
    <div className="mt-10 relative z-10">
      <p className="text-[9px] font-medium opacity-40 leading-relaxed uppercase">SkyHigh is committed to fair pricing. Terms and conditions apply based on international aviation laws.</p>
    </div>
    <FaFileInvoiceDollar className="absolute -right-6 -bottom-6 text-white/5 text-[10rem] rotate-12" />
  </div>
);

const BreakdownRow = ({ label, value, highlight, softBlack }) => (
  <div className="flex justify-between items-center py-1">
    <span className="text-xs font-bold text-slate-500 uppercase tracking-tight">{label}</span>
    <span className={`text-sm font-bold ${highlight ? 'text-rose-600' : ''}`} style={{ color: highlight ? '' : softBlack }}>{value}</span>
  </div>
);

export default PassengerRefund;