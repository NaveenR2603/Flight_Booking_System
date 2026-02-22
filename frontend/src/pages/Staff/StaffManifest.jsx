import React, { useState } from 'react';

const StaffManifest = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const SOFT_BLACK = "#1e293b"; 
  const MUTED_TEXT = "#64748b"; 
  const LIGHT_TEXT = "#94a3b8"; 
  const PRIMARY_MAROON = "#8b1c4a";

  const [passengers] = useState([
    { id: 1, name: "John Doe", seat: "12A", pnr: "AX729", status: "Boarded", type: "First" },
    { id: 2, name: "Jane Smith", seat: "14C", pnr: "BY910", status: "Checked-in", type: "Economy" },
    { id: 3, name: "Robert Ross", seat: "02B", pnr: "CZ112", status: "No-show", type: "Business" },
    { id: 4, name: "Emily Blunt", seat: "22F", pnr: "DK334", status: "Boarded", type: "Economy" },
    { id: 5, name: "Michael Scott", seat: "05D", pnr: "ES556", status: "Checked-in", type: "Business" },
  ]);

  const filteredPassengers = passengers.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.seat.includes(searchTerm.toUpperCase())
  );

  return (
    <div className="p-8 min-h-full bg-slate-50/30" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: SOFT_BLACK }}>
            Flight Manifest: <span style={{ color: PRIMARY_MAROON }}>AA-102</span>
          </h1>
          <p className="text-sm font-medium" style={{ color: MUTED_TEXT }}>
            London (LHR) to Dubai (DXB) • 248 Passengers Total
          </p>
        </div>
        <div className="relative">
          <input 
            type="text"
            placeholder="Search Name or Seat..."
            className="pl-10 pr-4 py-2.5 w-72 rounded-xl border border-slate-200 outline-none focus:ring-2 transition-all text-sm font-medium"
            style={{ focusRingColor: PRIMARY_MAROON, color: SOFT_BLACK }}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-3 top-3 opacity-40">🔍</span>
        </div>
      </div>
      <div className="rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden bg-white">
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr className="text-[10px] uppercase tracking-[0.15em] font-extrabold" style={{ color: LIGHT_TEXT }}>
              <th className="px-6 py-5">Seat</th>
              <th className="px-6 py-5">Passenger Name</th>
              <th className="px-6 py-5">PNR</th>
              <th className="px-6 py-5">Class</th>
              <th className="px-6 py-5 text-center">Status</th>
              <th className="px-6 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredPassengers.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-mono font-bold text-lg" style={{ color: SOFT_BLACK }}>
                  {p.seat}
                </td>
                <td className="px-6 py-4">
                  <div className="font-extrabold text-sm" style={{ color: SOFT_BLACK }}>{p.name}</div>
                  <div className="text-[10px] uppercase font-bold tracking-tight" style={{ color: LIGHT_TEXT }}>ID Verified</div>
                </td>
                <td className="px-6 py-4 font-mono text-sm tracking-widest" style={{ color: MUTED_TEXT }}>{p.pnr}</td>
                <td className="px-6 py-4 text-xs font-bold uppercase tracking-wide" style={{ color: SOFT_BLACK }}>{p.type}</td>
                <td className="px-6 py-4 text-center">
                  <span 
                    className="inline-block px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest"
                    style={{ 
                      backgroundColor: 
                        p.status === 'Boarded' ? '#f0fdf4' : 
                        p.status === 'Checked-in' ? '#eff6ff' : '#fef2f2',
                      color: 
                        p.status === 'Boarded' ? '#16a34a' : 
                        p.status === 'Checked-in' ? '#2563eb' : '#dc2626'
                    }}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-[10px] font-extrabold uppercase tracking-widest hover:opacity-70 px-2 transition-opacity" style={{ color: PRIMARY_MAROON }}>
                    Offload
                  </button>
                  <button className="text-[10px] font-extrabold uppercase tracking-widest hover:opacity-70 px-2 transition-opacity" style={{ color: MUTED_TEXT }}>
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 flex gap-8 text-[10px] font-extrabold uppercase tracking-[0.2em]" style={{ color: LIGHT_TEXT }}>
        <p>Checked: <span style={{ color: SOFT_BLACK }}>210</span></p>
        <p>Boarded: <span style={{ color: SOFT_BLACK }}>198</span></p>
        <p>Missing: <span style={{ color: '#dc2626' }}>12</span></p>
      </div>
    </div>
  );
};

export default StaffManifest;