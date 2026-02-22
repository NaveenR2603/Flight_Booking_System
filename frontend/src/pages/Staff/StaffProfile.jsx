import React from 'react';

const StaffProfile = () => {
  const SOFT_BLACK = "#1e293b"; 
  const MUTED_TEXT = "#64748b"; 
  const LIGHT_TEXT = "#94a3b8"; 
  const PRIMARY_MAROON = "#8b1c4a";

  const staffMember = {
    name: "Officer Jenkins",
    role: "Senior Gate Supervisor",
    id: "EMP-99283",
    assignedTerminal: "Terminal 3",
    assignedGate: "B12",
    shift: "Morning (06:00 - 14:00)",
    email: "jenkins.a@airline.com"
  };

  return (
    <div className="p-8 min-h-full bg-slate-50/50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-8 mb-10">
          <div 
            className="w-24 h-24 rounded-[2rem] flex items-center justify-center text-3xl font-extrabold text-white shadow-xl shadow-maroon-100"
            style={{ backgroundColor: PRIMARY_MAROON }}
          >
            AJ
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: SOFT_BLACK }}>
              {staffMember.name}
            </h1>
            <p className="text-lg font-bold uppercase tracking-widest text-[11px] mt-1" style={{ color: PRIMARY_MAROON }}>
              {staffMember.role}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h2 className="text-[10px] font-extrabold uppercase tracking-[0.2em] mb-6" style={{ color: LIGHT_TEXT }}>
                Personal Information
              </h2>
              <div className="grid grid-cols-2 gap-y-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-tight mb-1" style={{ color: MUTED_TEXT }}>Employee ID</p>
                  <p className="font-mono font-bold text-lg" style={{ color: SOFT_BLACK }}>{staffMember.id}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-tight mb-1" style={{ color: MUTED_TEXT }}>Email Address</p>
                  <p className="font-semibold text-sm" style={{ color: SOFT_BLACK }}>{staffMember.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h2 className="text-[10px] font-extrabold uppercase tracking-[0.2em] mb-6" style={{ color: LIGHT_TEXT }}>
                Deployment Details
              </h2>
              <div className="grid grid-cols-2 gap-y-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-tight mb-1" style={{ color: MUTED_TEXT }}>Current Terminal</p>
                  <p className="font-extrabold" style={{ color: SOFT_BLACK }}>{staffMember.assignedTerminal}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-tight mb-1" style={{ color: MUTED_TEXT }}>Active Gate</p>
                  <p className="font-black text-2xl tracking-tighter" style={{ color: PRIMARY_MAROON }}>{staffMember.assignedGate}</p>
                </div>
                <div className="col-span-2 pt-4 border-t border-slate-50">
                  <p className="text-[10px] font-bold uppercase tracking-tight mb-1" style={{ color: MUTED_TEXT }}>Shift Schedule</p>
                  <p className="font-semibold text-sm" style={{ color: SOFT_BLACK }}>{staffMember.shift}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <h2 className="text-[10px] font-extrabold uppercase tracking-[0.2em] mb-6" style={{ color: LIGHT_TEXT }}>
                Portal Settings
              </h2>
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold" style={{ color: SOFT_BLACK }}>Dark Mode</span>
                  <div className="w-10 h-5 bg-slate-100 rounded-full border border-slate-200"></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold" style={{ color: SOFT_BLACK }}>Sound Alerts</span>
                  <div className="w-10 h-5 bg-green-500 rounded-full relative p-1 cursor-pointer">
                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
              
              <button 
                className="w-full mt-8 py-3 rounded-xl font-extrabold text-[10px] uppercase tracking-widest border-2 transition-all hover:bg-slate-50"
                style={{ borderColor: PRIMARY_MAROON, color: PRIMARY_MAROON }}
              >
                Change Password
              </button>
            </div>

            <div 
              className="p-8 rounded-[2.5rem] text-center shadow-lg shadow-slate-200/50" 
              style={{ backgroundColor: SOFT_BLACK, color: 'white' }}
            >
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-50 mb-3">Need Technical Support?</p>
              <p className="font-extrabold text-sm underline decoration-maroon-500 underline-offset-4 cursor-pointer hover:text-maroon-200 transition-colors">Contact IT Helpdesk</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StaffProfile;