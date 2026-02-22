import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaWallet, FaPlus, FaArrowUp, FaArrowDown, 
  FaHistory, FaGift, FaCreditCard, FaChevronRight 
} from "react-icons/fa";

const PassengerWallet = () => {
  // --- INTERACTIVE STATE ---
  const [balance, setBalance] = useState(48250);
  const [filter, setFilter] = useState("All");
  const [transactions, setTransactions] = useState([
    { id: "TX102", type: "Debit", label: "Flight Booking SH-1029", date: "Jan 24, 2026", amount: 12400, category: "Travel" },
    { id: "TX101", type: "Credit", label: "Refund - Meal Cancelled", date: "Jan 20, 2026", amount: 450, category: "Refund" },
    { id: "TX100", type: "Credit", label: "Monthly Miles Bonus", date: "Jan 01, 2026", amount: 2000, category: "Rewards" },
  ]);

  // --- ACCOUNT ACTIONS LOGIC ---
  const handleAddMoney = () => {
    const amountToAdd = 5000;
    const newTx = {
      id: `TX${Math.floor(Math.random() * 1000)}`,
      type: "Credit",
      label: "Wallet Top-up",
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      amount: amountToAdd,
      category: "Deposit"
    };
    setBalance(prev => prev + amountToAdd);
    setTransactions([newTx, ...transactions]);
  };

  const handleRedeemReward = () => {
    const cost = 1500;
    if (balance < cost) return alert("Insufficient Balance");
    
    const newTx = {
      id: `TX${Math.floor(Math.random() * 1000)}`,
      type: "Debit",
      label: "Reward Center Purchase",
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      amount: cost,
      category: "Rewards"
    };
    setBalance(prev => prev - cost);
    setTransactions([newTx, ...transactions]);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* DYNAMIC WALLET CARD */}
        <motion.div 
          whileHover={{ scale: 1.01 }}
          className="lg:col-span-2 bg-gradient-to-br from-[#1e1e1e] via-[#2d2d2d] to-[#0a0a0a] rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden h-80 flex flex-col justify-between border border-white/5"
        >
          <div className="relative z-10 flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#8b1c4a] flex items-center justify-center text-white text-xs">
                <FaWallet />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">SkyHigh Wallet</span>
            </div>
            <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Priority Member</p>
          </div>

          <div className="relative z-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-1">Available Balance</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-light text-white">₹</span>
              <motion.h2 
                key={balance}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl font-black tracking-tighter text-white"
              >
                {balance.toLocaleString()}<span className="text-white/40 text-3xl">.00</span>
              </motion.h2>
            </div>
          </div>

          <div className="relative z-10 flex justify-between items-end border-t border-white/10 pt-6">
            <div className="flex gap-10">
              <div>
                <p className="text-[9px] font-medium text-white/30 uppercase tracking-widest">Card Holder</p>
                <p className="text-xs font-bold text-white tracking-widest uppercase">Dhilip Kumar</p>
              </div>
              <div>
                <p className="text-[9px] font-medium text-white/30 uppercase tracking-widest">Valid Thru</p>
                <p className="text-xs font-bold text-white uppercase">12 / 29</p>
              </div>
            </div>
            <div className="w-12 h-8 bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-md opacity-80" />
          </div>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#8b1c4a]/10 rounded-full blur-[80px] -mr-20 -mt-20" />
        </motion.div>

        {/* ACCOUNT ACTIONS (NOW WORKING) */}
        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-200 flex flex-col justify-between shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-black text-slate-900 uppercase text-[10px] tracking-widest">Account Actions</h3>
              <FaCreditCard className="text-slate-300" />
            </div>
            
            <button 
              onClick={handleAddMoney}
              className="w-full bg-[#8b1c4a] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-black active:scale-95 transition-all shadow-lg shadow-maroon-100"
            >
              <FaPlus /> Add ₹5,000
            </button>
            
            <button 
              onClick={handleRedeemReward}
              className="w-full bg-slate-50 text-slate-600 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 border border-slate-100 hover:bg-slate-100 active:scale-95 transition-all"
            >
              <FaGift /> Rewards Center
            </button>
          </div>
          
          <div className="mt-8 bg-maroon-50/50 p-5 rounded-3xl border border-maroon-100/50">
            <div className="flex justify-between items-center mb-2">
              <p className="text-[10px] font-black text-maroon-900 uppercase">Miles Program</p>
              <span className="text-[10px] font-black text-maroon-700">70%</span>
            </div>
            <div className="w-full h-1.5 bg-white rounded-full overflow-hidden">
              <div className="h-full bg-[#8b1c4a]" style={{ width: "70%" }} />
            </div>
            <p className="text-[9px] font-bold text-slate-400 mt-2 uppercase">Silver to Gold Status</p>
          </div>
        </div>
      </div>

      {/* RECENT ACTIVITY WITH LIVE FILTERS */}
      <div className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tighter">Recent Activity</h3>
            <p className="text-xs font-medium text-slate-400 mt-1">Total Logs: {transactions.length}</p>
          </div>
          
          <div className="flex bg-slate-100/50 p-1 rounded-xl border border-slate-200/50">
            {["All", "Credit", "Debit"].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === type ? "bg-white text-maroon-900 shadow-md" : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {transactions
              .filter(t => filter === "All" || t.type === filter)
              .map((tx) => (
                <motion.div 
                  layout
                  key={tx.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:border-maroon-200 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      tx.type === 'Credit' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {tx.type === 'Credit' ? <FaArrowDown size={12} /> : <FaArrowUp size={12} />}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">{tx.label}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">{tx.date} • {tx.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-black text-sm ${tx.type === 'Credit' ? 'text-emerald-600' : 'text-slate-900'}`}>
                      {tx.type === 'Credit' ? '+' : '-'} ₹{tx.amount.toLocaleString()}
                    </p>
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">{tx.category}</p>
                  </div>
                </motion.div>
              ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PassengerWallet;