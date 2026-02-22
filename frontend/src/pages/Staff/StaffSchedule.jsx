import React, { useState } from 'react';

const StaffSchedule = () => {
  const SOFT_BLACK = "#1e293b"; 
  const MUTED_TEXT = "#64748b"; 
  const LIGHT_TEXT = "#94a3b8"; 
  const PRIMARY_MAROON = "#8b1c4a";
  const [schedule] = useState([
    { id: 'AA-102', destination: 'Dubai (DXB)', time: '08:30', gate: 'B12', type: 'International', aircraft: 'B777' },
    { id: 'BA-440', destination: 'Paris (CDG)', time: '09:15', gate: 'A04', type: 'Regional', aircraft: 'A320' },
    { id: 'QR-008', destination: 'Doha (DOH)', time: '10:05', gate: 'C10', type: 'International', aircraft: 'A350' },
    { id: 'LH-119', destination: 'Munich (MUC)', time: '11:45', gate: 'B02', type: 'Regional', aircraft: 'A321' },
  ]);

  return (
    <div className="p-8 min-h-full bg-slate-50/50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: SOFT_BLACK }}>
            Flight Master Schedule
          </h1>
          <p className="text-sm font-medium mt-1" style={{ color: MUTED_TEXT }}>
            Daily departures and gate assignments for <span className="font-bold">29 Jan 2026</span>
          </p>
        </div>
        
        <div className="flex gap-3">
          <input 
            type="date" 
            className="border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 transition-all font-medium text-sm"
            style={{ color: SOFT_BLACK, focusRingColor: PRIMARY_MAROON }}
            defaultValue="2026-01-29"
          />
          <button 
            className="px-6 py-2.5 rounded-xl font-extrabold text-[10px] uppercase tracking-widest text-white transition-all shadow-lg shadow-maroon-100/50 hover:brightness-110 active:scale-95"
            style={{ backgroundColor: PRIMARY_MAROON }}
          >
            Add Flight
          </button>
        </div>
      </div>
      <div className="rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden bg-white">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr className="text-[10px] font-extrabold uppercase tracking-[0.15em]" style={{ color: LIGHT_TEXT }}>
              <th className="px-8 py-5">Time</th>
              <th className="px-8 py-5">Flight No.</th>
              <th className="px-8 py-5">Destination</th>
              <th className="px-8 py-5">Gate</th>
              <th className="px-8 py-5">Aircraft</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {schedule.map((flight) => (
              <tr key={flight.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-5 font-black text-lg tracking-tighter" style={{ color: SOFT_BLACK }}>
                  {flight.time}
                </td>
                <td className="px-8 py-5 font-mono font-bold text-sm" style={{ color: PRIMARY_MAROON }}>
                  {flight.id}
                </td>
                <td className="px-8 py-5">
                  <div className="font-bold text-sm" style={{ color: SOFT_BLACK }}>{flight.destination}</div>
                  <div className="text-[10px] font-bold uppercase tracking-tight" style={{ color: LIGHT_TEXT }}>{flight.type}</div>
                </td>
                <td className="px-8 py-5">
                  <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-600 font-black text-xs">
                    {flight.gate}
                  </span>
                </td>
                <td className="px-8 py-5 text-xs font-bold" style={{ color: MUTED_TEXT }}>
                  {flight.aircraft}
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="text-[10px] font-black uppercase tracking-widest hover:underline px-2" style={{ color: PRIMARY_MAROON }}>
                    Edit
                  </button>
                  <button className="text-[10px] font-black uppercase tracking-widest hover:underline px-2" style={{ color: MUTED_TEXT }}>
                    Manifest
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8 p-6 rounded-[2rem] flex flex-col md:flex-row justify-between items-center gap-4 border border-slate-100 bg-white">
        <span className="text-xs font-bold" style={{ color: MUTED_TEXT }}>
          Showing <strong style={{ color: SOFT_BLACK }}>{schedule.length}</strong> active flights for current sector.
        </span>
        <div className="flex gap-6">
          <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest" style={{ color: SOFT_BLACK }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#16a34a' }}></span>
            Operational
          </span>
          <span className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest" style={{ color: SOFT_BLACK }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#d97706' }}></span>
            Gate Conflict
          </span>
        </div>
      </div>
    </div>
  );
};

export default StaffSchedule;