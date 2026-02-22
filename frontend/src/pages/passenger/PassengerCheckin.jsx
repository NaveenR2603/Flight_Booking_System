import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaPlane, FaQrcode, FaPrint, FaDownload, 
  FaCheckCircle, FaUserCheck, FaIdCard, FaSuitcase 
} from "react-icons/fa";

// SOFT THEME COLORS
const COLORS = {
  primary: "#8b1c4a",
  textMain: "#1e293b", // Softer Slate-800 instead of black
  textMuted: "#64748b", // Slate-500
  textLight: "#94a3b8", // Slate-400
  bgSurface: "#f8fafc",
  border: "#e2e8f0"
};

const PassengerCheckin = () => {
  const [step, setStep] = useState(1);
  const [pnr, setPnr] = useState("");
  const [lastName, setLastName] = useState("");

  const handleNext = (e) => {
    e.preventDefault();
    setStep(prev => prev + 1);
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4" style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* 1. STEP PROGRESS TRACKER */}
      <div className="flex items-center gap-4 mb-12">
        {[1, 2, 3].map((num) => (
          <React.Fragment key={num}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-500 ${
              step >= num ? 'bg-[#8b1c4a] text-white' : 'bg-slate-200 text-slate-400'
            }`}>
              {step > num ? <FaCheckCircle /> : num}
            </div>
            {num < 3 && <div className={`w-12 h-[2px] ${step > num ? 'bg-[#8b1c4a]' : 'bg-slate-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-xl bg-white rounded-[3rem] p-10 md:p-14 shadow-2xl shadow-slate-200/40 border border-slate-50"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold tracking-tighter" style={{ color: COLORS.textMain }}>Web Check-in</h2>
              <p className="font-medium mt-2" style={{ color: COLORS.textMuted }}>Find your booking to start your journey.</p>
            </div>

            <form onSubmit={handleNext} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] ml-2" style={{ color: COLORS.textLight }}>PNR / Booking Reference</label>
                <input 
                  required value={pnr} onChange={(e) => setPnr(e.target.value)}
                  placeholder="e.g. SKY123" 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#8b1c4a] outline-none font-bold uppercase text-slate-700 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] ml-2" style={{ color: COLORS.textLight }}>Last Name</label>
                <input 
                  required value={lastName} onChange={(e) => setLastName(e.target.value)}
                  placeholder="e.g. Sharma" 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#8b1c4a] outline-none font-bold text-slate-700 transition-all"
                />
              </div>
              <button className="w-full bg-[#8b1c4a] text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-xl shadow-maroon-100">
                Search Booking
              </button>
            </form>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl bg-white rounded-[3rem] p-10 shadow-xl border border-slate-50"
          >
            <h3 className="text-xl font-bold mb-6" style={{ color: COLORS.textMain }}>Confirm Passenger</h3>
            <div className="p-6 bg-slate-50 rounded-3xl flex items-center justify-between border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#8b1c4a] shadow-sm"><FaUserCheck /></div>
                <div>
                  <p className="font-bold" style={{ color: COLORS.textMain }}>{lastName.toUpperCase() || "SHARMA"}, ARJUN</p>
                  <p className="text-[10px] font-bold uppercase" style={{ color: COLORS.textLight }}>Seat: 14A • Business</p>
                </div>
              </div>
              <input type="checkbox" checked className="accent-[#8b1c4a] w-5 h-5 cursor-pointer" readOnly />
            </div>
            
            <div className="mt-8 p-6 border-2 border-dashed border-slate-100 rounded-3xl flex items-center gap-4 text-slate-400">
              <FaSuitcase />
              <p className="text-xs font-medium italic">I declare that I am not carrying any prohibited items in my baggage.</p>
            </div>

            <button onClick={handleNext} className="w-full mt-8 bg-[#8b1c4a] text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all">
              Confirm & Generate Pass
            </button>
          </motion.div>
        )}

        {step === 3 && <BoardingPassView pnr={pnr} />}
      </AnimatePresence>
    </div>
  );
};

// --- SUB-COMPONENT: REFINED BOARDING PASS ---
const BoardingPassView = ({ pnr }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-4xl space-y-6">
    <div className="flex justify-between items-center px-6">
      <h2 className="text-2xl font-bold" style={{ color: COLORS.textMain }}>Your Boarding Pass</h2>
      <div className="flex gap-2">
        <button className="flex items-center gap-2 px-6 py-2 bg-white border border-slate-200 rounded-full text-[10px] font-bold uppercase hover:bg-slate-50 transition-colors" style={{ color: COLORS.textMuted }}><FaDownload /> Save</button>
        <button className="flex items-center gap-2 px-6 py-2 bg-[#8b1c4a] text-white rounded-full text-[10px] font-bold uppercase shadow-lg hover:brightness-110" onClick={() => window.print()}><FaPrint /> Print</button>
      </div>
    </div>

    {/* THE TICKET DESIGN */}
    <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row relative group border border-slate-100">
      {/* Left: Journey Info */}
      <div className="flex-1 p-12 border-r-2 border-dashed border-slate-100 relative">
        <div className="flex justify-between items-start mb-12">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-maroon-700 uppercase tracking-widest">Economy Class</p>
            <h4 className="text-3xl font-black tracking-tighter italic" style={{ color: COLORS.textMain }}>SKY<span style={{ color: COLORS.textLight }}>HIGH</span></h4>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase" style={{ color: COLORS.textLight }}>Flight Number</p>
            <p className="text-xl font-bold" style={{ color: COLORS.textMain }}>SH-1029</p>
          </div>
        </div>

        <div className="flex items-center gap-12 mb-12">
          <div className="flex-1">
            <p className="text-5xl font-black tracking-tighter" style={{ color: COLORS.textMain }}>MAA</p>
            <p className="text-[10px] font-bold uppercase mt-1" style={{ color: COLORS.textMuted }}>Chennai</p>
          </div>
          <div className="flex flex-col items-center">
            <FaPlane className="rotate-90" style={{ color: COLORS.border }} />
            <div className="w-16 h-[2px] mt-2" style={{ backgroundColor: COLORS.bgSurface }} />
          </div>
          <div className="flex-1 text-right">
            <p className="text-5xl font-black tracking-tighter" style={{ color: COLORS.textMain }}>SIN</p>
            <p className="text-[10px] font-bold uppercase mt-1" style={{ color: COLORS.textMuted }}>Singapore</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          <PassDetail label="Date" value="12 FEB 26" />
          <PassDetail label="Boarding" value="07:45 AM" />
          <PassDetail label="Gate" value="B4" />
          <PassDetail label="Seat" value="14A" />
        </div>
        
        {/* Ticket Cutout Effects */}
        <div className="absolute top-1/2 -left-4 w-8 h-8 bg-slate-50 rounded-full -translate-y-1/2" />
      </div>

      {/* Right: Security & QR */}
      <div className="w-full md:w-80 bg-slate-50 p-12 flex flex-col items-center justify-center border-l border-slate-100 relative">
        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm mb-6 border border-slate-200">
          <FaQrcode size={120} style={{ color: COLORS.textMain }} />
        </div>
        <p className="text-[10px] font-bold uppercase tracking-widest mb-4" style={{ color: COLORS.textMuted }}>PNR: {pnr || "SKY123"}</p>
        <div className="w-full py-3 bg-white rounded-2xl border border-slate-200 text-center">
           <p className="text-[10px] font-bold uppercase" style={{ color: COLORS.textLight }}>Sequence</p>
           <p className="text-sm font-bold" style={{ color: COLORS.textMain }}>#042</p>
        </div>
        {/* Ticket Cutout Effects */}
        <div className="absolute top-1/2 -right-4 w-8 h-8 bg-slate-50 rounded-full -translate-y-1/2" />
      </div>
    </div>
  </motion.div>
);

const PassDetail = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-[9px] font-bold uppercase tracking-widest" style={{ color: COLORS.textLight }}>{label}</p>
    <p className="text-sm font-bold" style={{ color: COLORS.textMuted }}>{value}</p>
  </div>
);

export default PassengerCheckin;