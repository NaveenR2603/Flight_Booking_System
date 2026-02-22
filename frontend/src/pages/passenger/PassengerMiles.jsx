import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaStar, FaPlaneDeparture, FaCrown, FaGem, 
  FaHistory, FaChartLine, FaGift, FaInfoCircle, FaTimes, FaCheckCircle
} from "react-icons/fa";

const THEME = {
  maroon: "#8b1c4a",
  softBlack: "#1e293b",
  mutedText: "#64748b",
  lightText: "#94a3b8",
  emerald: "#10b981"
};

const PassengerMiles = () => {
  // --- STATE ---
  const [currentMiles, setCurrentMiles] = useState(12450);
  const [lifetimeMiles, setLifetimeMiles] = useState(142000);
  const [showPerks, setShowPerks] = useState(false);
  const [activities, setActivities] = useState([
    { id: 1, desc: "Flight SH-1029 (BOM-SIN)", date: "Jan 24, 2026", miles: 2400, type: "Earned" },
    { id: 2, desc: "Lounge Access Redemption", date: "Jan 20, 2026", miles: -1500, type: "Spent" },
    { id: 3, desc: "Credit Card Transfer", date: "Jan 12, 2026", miles: 5000, type: "Earned" },
  ]);



  const targetMiles = 20000;
  const progress = useMemo(() => Math.min((currentMiles / targetMiles) * 100, 100), [currentMiles]);
  const milesNeeded = Math.max(targetMiles - currentMiles, 0);
  const strokeDasharray = 553; 



  const handleRedeem = () => {
    if (currentMiles >= 1000) {
      const newActivity = {
        id: Date.now(),
        desc: "Instant Reward Redemption",
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        miles: -1000,
        type: "Spent"
      };
      setCurrentMiles(prev => prev - 1000);
      setActivities([newActivity, ...activities]);
    } else {
      alert("Insufficient miles! You need at least 1,000 miles to redeem rewards.");
    }
  };

  const removeActivity = (id) => {
    setActivities(activities.filter(a => a.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 relative" style={{ fontFamily: "'Inter', sans-serif" }}>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <motion.div layout className="lg:col-span-2 bg-white rounded-[3rem] p-8 md:p-12 border border-slate-100 shadow-xl flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
          <div className="relative w-56 h-56 flex-shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="112" cy="112" r="88" stroke="#f1f5f9" strokeWidth="12" fill="transparent" />
              <motion.circle 
                cx="112" cy="112" r="88" stroke={THEME.maroon} strokeWidth="12" fill="transparent" strokeLinecap="round"
                initial={{ strokeDashoffset: strokeDasharray }}
                animate={{ strokeDashoffset: strokeDasharray - (strokeDasharray * progress) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                style={{ strokeDasharray }}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <FaCrown className={`${progress >= 100 ? 'text-amber-400' : 'text-slate-300'} text-3xl mb-1 transition-colors`} />
              <span className="text-4xl font-black" style={{ color: THEME.softBlack }}>
                {progress >= 100 ? "Gold" : "Silver"}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Current Tier</span>
            </div>
          </div>

          <div className="flex-1 space-y-6 text-center md:text-left">
            <div>
              <motion.h2 
                key={currentMiles}
                initial={{ scale: 1.1, color: THEME.maroon }} animate={{ scale: 1, color: THEME.softBlack }}
                className="text-5xl font-black tracking-tighter"
              >
                {currentMiles.toLocaleString()} <span className="text-lg font-medium text-slate-400">Miles</span>
              </motion.h2>
              <p className="text-lg font-medium mt-2" style={{ color: THEME.mutedText }}>
                {milesNeeded > 0 ? (
                  <>Only <span className="text-[#8b1c4a] font-bold">{milesNeeded.toLocaleString()} miles</span> to Gold</>
                ) : (
                  <span className="text-emerald-600 font-bold italic underline decoration-emerald-200">Platinum Eligibility Unlocked!</span>
                )}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <motion.button 
                whileTap={{ scale: 0.95 }} 
                onClick={handleRedeem}
                className="px-8 py-4 bg-[#8b1c4a] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-lg shadow-maroon-100 hover:bg-black transition-colors"
              >
                Redeem 1,000
              </motion.button>
              <button 
                onClick={() => setShowPerks(true)}
                className="px-8 py-4 bg-slate-50 rounded-2xl text-[11px] font-black uppercase tracking-widest border border-slate-100 text-slate-500 hover:bg-slate-100 transition-colors"
              >
                Tier Perks
              </button>
            </div>
          </div>
        </motion.div>

        {/* LIFETIME STATS */}
        <div className="bg-[#8b1c4a] rounded-[3rem] p-10 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-60">Lifetime Distance</p>
            <h3 className="text-5xl font-black mt-2 tracking-tighter">{lifetimeMiles.toLocaleString()}</h3>
          </div>
          <div className="relative z-10 border-t border-white/10 pt-8 mt-10">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[11px] font-bold opacity-60 uppercase">Global Rank</span>
                <p className="text-3xl font-black italic">Top 5%</p>
              </div>
              <FaChartLine className="text-4xl opacity-50" />
            </div>
          </div>
          <FaPlaneDeparture className="absolute -right-10 -bottom-10 text-white/5 text-[14rem] -rotate-12" />
        </div>
      </div>

      {/* ACTIVITY & PRIVILEGES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-black flex items-center gap-4" style={{ color: THEME.softBlack }}>
              <FaHistory className="text-[#8b1c4a]" /> Activity Ledger
            </h3>
            <span className="text-[10px] font-bold bg-slate-100 px-3 py-1 rounded-full text-slate-500 uppercase">
              {activities.length} Transactions
            </span>
          </div>
          
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {activities.map((act) => (
                <motion.div 
                  key={act.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="group flex items-center justify-between p-5 bg-slate-50 rounded-3xl border border-transparent hover:border-slate-200 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${act.type === 'Earned' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>
                      {act.type === 'Earned' ? <FaCheckCircle /> : <FaStar />}
                    </div>
                    <div>
                      <p className="text-sm font-black" style={{ color: THEME.softBlack }}>{act.desc}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{act.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className={`font-black text-lg ${act.type === 'Earned' ? 'text-emerald-600' : 'text-slate-700'}`}>
                      {act.miles > 0 ? `+${act.miles.toLocaleString()}` : act.miles.toLocaleString()}
                    </p>
                    <button 
                      onClick={() => removeActivity(act.id)}
                      className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all"
                    >
                      <FaTimes size={12} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-black px-2" style={{ color: THEME.softBlack }}>Member Benefits</h3>
          <div className="grid gap-4">
            <BenefitItem icon={<FaGem />} title="Priority Boarding" desc="Zone 1 Access" />
            <BenefitItem icon={<FaGift />} title="Birthday Reward" desc="500 Bonus Miles" />
            <div className="p-8 bg-amber-50 rounded-[2.5rem] border border-amber-100 flex flex-col gap-4">
               <div className="flex items-center gap-3">
                 <FaInfoCircle className="text-amber-600" />
                 <span className="text-[11px] font-black uppercase tracking-widest text-amber-800">Status Tip</span>
               </div>
               <p className="text-sm font-medium text-amber-900 leading-relaxed">
                 You're in the top tier of Silver members. Reach Gold to unlock <strong>Unlimited Global Lounges</strong>.
               </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- TIER PERKS MODAL --- */}
      <AnimatePresence>
        {showPerks && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowPerks(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-[3rem] p-10 shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <h4 className="text-3xl font-black tracking-tighter">Tier Privileges</h4>
                <button onClick={() => setShowPerks(false)} className="text-slate-300 hover:text-black transition-colors"><FaTimes size={24}/></button>
              </div>
              
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Silver Benefits (Active)</p>
                  <ul className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-600">
                    <li className="flex items-center gap-2">✅ 10% Bonus Miles</li>
                    <li className="flex items-center gap-2">✅ Priority Waitlist</li>
                    <li className="flex items-center gap-2">✅ Extra 10kg Bag</li>
                    <li className="flex items-center gap-2">✅ Free Seat Selection</li>
                  </ul>
                </div>
                
                <div className="p-6 rounded-3xl bg-maroon-50 border border-maroon-100">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#8b1c4a] mb-4">Gold Benefits (Unlock at 20k)</p>
                  <ul className="grid grid-cols-2 gap-3 text-xs font-bold text-[#8b1c4a]">
                    <li className="flex items-center gap-2">✨ Global Lounge Access</li>
                    <li className="flex items-center gap-2">✨ 50% Bonus Miles</li>
                    <li className="flex items-center gap-2">✨ Guaranteed Seat</li>
                    <li className="flex items-center gap-2">✨ First Class Check-in</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const BenefitItem = ({ icon, title, desc }) => (
  <motion.div whileHover={{ x: 5 }} className="flex items-center gap-5 p-6 bg-white border border-slate-100 rounded-3xl shadow-sm cursor-pointer group">
    <div className="w-12 h-12 rounded-2xl bg-maroon-50 text-[#8b1c4a] flex items-center justify-center text-xl group-hover:bg-[#8b1c4a] group-hover:text-white transition-colors">{icon}</div>
    <div>
      <p className="text-sm font-black" style={{ color: THEME.softBlack }}>{title}</p>
      <p className="text-[10px] font-bold uppercase text-slate-400 mt-1">{desc}</p>
    </div>
  </motion.div>
);

export default PassengerMiles;