import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaUserCircle, FaPassport, FaUtensils, FaChair, 
  FaShieldAlt, FaSave, FaCamera, FaCheckCircle 
} from "react-icons/fa";

const PassengerProfile = () => {
  const [activeTab, setActiveTab] = useState("Personal");
  const SOFT_BLACK = "#1e293b"; 
  const PRIMARY = "#8b1c4a";
  const MUTED_TEXT = "#64748b"; 
  const LIGHT_TEXT = "#94a3b8"; 

  const tabs = [
    { name: "Personal", icon: <FaUserCircle /> },
    { name: "Documents", icon: <FaPassport /> },
    { name: "Preferences", icon: <FaUtensils /> },
    { name: "Security", icon: <FaShieldAlt /> }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20 font-semibold" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-10">
        <div className="relative group">
          <div className="w-32 h-32 rounded-[2.5rem] bg-slate-100 flex items-center justify-center text-slate-300 text-6xl border-4 border-white shadow-xl overflow-hidden">
             <img 
               src="https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun" 
               alt="Profile" 
               className="w-full h-full object-cover"
             />
          </div>
          <button className="absolute -bottom-2 -right-2 text-white p-3 rounded-2xl shadow-lg hover:scale-110 transition-transform" style={{ backgroundColor: PRIMARY }}>
            <FaCamera size={14} />
          </button>
        </div>

        <div className="text-center md:text-left flex-1">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <h1 className="text-3xl font-bold tracking-tighter" style={{ color: SOFT_BLACK }}>Dhilp Kumar</h1>
            <FaCheckCircle className="text-blue-500" title="Verified Profile" />
          </div>
          <p className="font-medium" style={{ color: MUTED_TEXT }}>dhilp.kumar@skyhigh.com • +91 98765 43210</p>
          <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
            <span className="px-4 py-1.5 bg-maroon-50 rounded-full text-[10px] font-bold uppercase tracking-widest" style={{ color: PRIMARY }}>Premium Member</span>
            <span className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase tracking-widest italic">Member since 2024</span>
          </div>
        </div>
      </div>
      <div className="flex bg-slate-200/50 p-1.5 rounded-3xl w-fit mx-auto md:mx-0">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${
              activeTab === tab.name ? "bg-white shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
            style={{ color: activeTab === tab.name ? PRIMARY : "" }}
          >
            {tab.icon} {tab.name}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm"
        >
          {activeTab === "Personal" && <PersonalInfoForm softBlack={SOFT_BLACK} lightText={LIGHT_TEXT} />}
          {activeTab === "Documents" && <DocumentForm softBlack={SOFT_BLACK} lightText={LIGHT_TEXT} />}
          {activeTab === "Preferences" && <TravelPreferences softBlack={SOFT_BLACK} lightText={LIGHT_TEXT} primary={PRIMARY} />}
          {activeTab === "Security" && <SecurityForm softBlack={SOFT_BLACK} lightText={LIGHT_TEXT} primary={PRIMARY} />}

          <div className="mt-12 pt-8 border-t border-slate-50 flex justify-end">
            <button className="text-white px-10 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-xl shadow-maroon-100/30 flex items-center gap-3" style={{ backgroundColor: PRIMARY }}>
              <FaSave /> Save Changes
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const PersonalInfoForm = ({ softBlack, lightText }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    <InputGroup label="First Name" value="Dhilp" softBlack={softBlack} lightText={lightText} />
    <InputGroup label="Last Name" value="Kumar" softBlack={softBlack} lightText={lightText} />
    <InputGroup label="Date of Birth" value="1992-05-15" type="date" softBlack={softBlack} lightText={lightText} />
    <InputGroup label="Gender" value="Male" softBlack={softBlack} lightText={lightText} />
  </div>
);

const DocumentForm = ({ softBlack, lightText }) => (
  <div className="space-y-8">
    <div className="p-6 bg-blue-50 border border-blue-100 rounded-3xl flex items-start gap-4">
      <FaPassport className="text-blue-600 text-xl mt-1" />
      <div>
        <p className="text-xs font-bold text-blue-900 uppercase">Passport Details</p>
        <p className="text-[11px] text-blue-700 mt-1 font-medium">Required for international flight bookings.</p>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <InputGroup label="Passport Number" value="L8829011" softBlack={softBlack} lightText={lightText} />
      <InputGroup label="Expiry Date" value="2032-12-31" type="date" softBlack={softBlack} lightText={lightText} />
    </div>
  </div>
);

const TravelPreferences = ({ softBlack, lightText, primary }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
    <div className="space-y-6">
      <h4 className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2" style={{ color: lightText }}>
        <FaUtensils /> Meal Preference
      </h4>
      <div className="flex flex-wrap gap-3">
        {["Vegetarian", "Non-Veg", "Vegan", "Halal"].map(meal => (
          <button key={meal} className={`px-5 py-3 rounded-2xl text-xs font-bold border transition-all ${meal === 'Vegetarian' ? 'bg-maroon-50 border-maroon-200' : 'bg-slate-50 border-slate-100 text-slate-500'}`} style={{ color: meal === 'Vegetarian' ? primary : '' }}>
            {meal}
          </button>
        ))}
      </div>
    </div>
    <div className="space-y-6">
      <h4 className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2" style={{ color: lightText }}>
        <FaChair /> Seat Preference
      </h4>
      <div className="flex flex-wrap gap-3">
        {["Window", "Aisle", "Extra Legroom"].map(seat => (
          <button key={seat} className={`px-5 py-3 rounded-2xl text-xs font-bold border transition-all ${seat === 'Aisle' ? 'bg-maroon-50 border-maroon-200' : 'bg-slate-50 border-slate-100 text-slate-500'}`} style={{ color: seat === 'Aisle' ? primary : '' }}>
            {seat}
          </button>
        ))}
      </div>
    </div>
  </div>
);

const SecurityForm = ({ softBlack, lightText, primary }) => (
  <div className="space-y-8 max-w-md">
    <InputGroup label="Current Password" type="password" placeholder="••••••••" softBlack={softBlack} lightText={lightText} />
    <InputGroup label="New Password" type="password" placeholder="••••••••" softBlack={softBlack} lightText={lightText} />
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
      <span className="text-sm font-bold text-slate-700">Two-Factor Authentication</span>
      <div className="w-12 h-6 rounded-full relative p-1 cursor-pointer" style={{ backgroundColor: primary }}>
        <div className="absolute right-1 w-4 h-4 bg-white rounded-full shadow-sm" />
      </div>
    </div>
  </div>
);

const InputGroup = ({ label, value, type = "text", placeholder, softBlack, lightText }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-bold uppercase tracking-widest ml-2" style={{ color: lightText }}>{label}</label>
    <input 
      type={type} 
      defaultValue={value}
      placeholder={placeholder}
      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#8b1c4a] outline-none font-bold transition-all placeholder:text-slate-300"
      style={{ color: softBlack }}
    />
  </div>
);

export default PassengerProfile;