import React, { useState } from 'react';

const StaffFlightStatus = () => {
  const [currentStatus, setCurrentStatus] = useState('On-Time');
  const [isUpdating, setIsUpdating] = useState(false);
  const SOFT_BLACK = "#1e293b"; 
  const MUTED_TEXT = "#64748b"; 
  const LIGHT_TEXT = "#94a3b8"; 
  const PRIMARY_MAROON = "#8b1c4a";

  const statuses = [
    { label: 'On-Time', color: '#16a34a', bg: '#f0fdf4' }, 
    { label: 'Delayed', color: '#d97706', bg: '#fffbeb' }, 
    { label: 'Cancelled', color: '#dc2626', bg: '#fef2f2' }, 
  ];

  const handleStatusChange = (status) => {
    setIsUpdating(true);
    setTimeout(() => {
      setCurrentStatus(status);
      setIsUpdating(false);
    }, 600);
  };

  return (
    <div 
      className="p-8 min-h-full bg-slate-50/50" 
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight mb-2" style={{ color: SOFT_BLACK }}>
            Flight Status Control
          </h1>
          <p className="font-medium" style={{ color: MUTED_TEXT }}>
            Manual override for Flight <span className="font-bold" style={{ color: PRIMARY_MAROON }}>AA-102</span>
          </p>
        </div>
        <div 
          className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-slate-100 mb-8 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-2" style={{ backgroundColor: PRIMARY_MAROON }} />
          
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] mb-6" style={{ color: LIGHT_TEXT }}>
            Current Live Status
          </p>
          
          <div 
            className="inline-block px-10 py-4 rounded-2xl text-5xl font-extrabold tracking-tighter transition-all duration-500"
            style={{ 
              backgroundColor: statuses.find(s => s.label === currentStatus).bg,
              color: statuses.find(s => s.label === currentStatus).color,
              transform: isUpdating ? 'scale(0.95)' : 'scale(1)',
              opacity: isUpdating ? 0.5 : 1
            }}
          >
            {currentStatus.toUpperCase()}
          </div>
          
          <p className="mt-8 text-xs font-medium italic" style={{ color: LIGHT_TEXT }}>
            Last modified by Dispatch • 20:14 Local Time
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statuses.map((s) => (
            <button
              key={s.label}
              onClick={() => handleStatusChange(s.label)}
              disabled={isUpdating}
              className="group relative p-8 rounded-3xl border-2 bg-white transition-all hover:shadow-md active:scale-95 disabled:opacity-50"
              style={{ 
                borderColor: currentStatus === s.label ? PRIMARY_MAROON : '#f1f5f9',
              }}
            >
              <div className="text-3xl mb-3">
                {s.label === 'On-Time' ? '✅' : s.label === 'Delayed' ? '⏳' : '🚫'}
              </div>
              <span className="block font-extrabold text-sm uppercase tracking-wider" style={{ color: SOFT_BLACK }}>
                {s.label}
              </span>
              {currentStatus === s.label && (
                <div 
                  className="absolute top-4 right-4 w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: PRIMARY_MAROON }}
                />
              )}
            </button>
          ))}
        </div>
        {currentStatus === 'Delayed' && (
          <div 
            className="mt-8 p-8 rounded-[2rem] border border-slate-100 bg-white animate-in fade-in slide-in-from-top-4"
          >
            <h3 className="font-extrabold text-sm uppercase tracking-widest mb-4" style={{ color: SOFT_BLACK }}>
              Log Delay Reason
            </h3>
            <textarea 
              className="w-full p-5 rounded-2xl border border-slate-200 outline-none focus:ring-2 transition-all font-medium text-sm"
              style={{ color: SOFT_BLACK }}
              placeholder="Enter reason code (e.g., Weather, Technical, Late Arrival)..."
            />
            <button 
              className="mt-4 w-full py-4 rounded-xl text-white font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-maroon-100/20"
              style={{ backgroundColor: PRIMARY_MAROON }}
            >
              Update Flight Log
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default StaffFlightStatus;