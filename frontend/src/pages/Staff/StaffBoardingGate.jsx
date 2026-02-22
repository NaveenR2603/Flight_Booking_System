import React, { useState, useEffect } from 'react';
import { 
  FaCheckCircle, FaTimesCircle, FaPlaneDeparture, 
  FaBarcode, FaUserAlt, FaShieldAlt, FaChevronDown 
} from 'react-icons/fa';

const StaffBoardingGate = () => {
  const [passengers, setPassengers] = useState([
    { id: 'P1', name: 'Marcus Holloway', seat: '08C', zone: 2, pnr: 'SH123K', status: 'PENDING' },
    { id: 'P2', name: 'Sitara Dhawan', seat: '12A', zone: 1, pnr: 'KL992P', status: 'PENDING' },
    { id: 'P3', name: 'Josh Sauchak', seat: '22F', zone: 3, pnr: 'JS441Z', status: 'PENDING' },
  ]);

  const [selectedFlight, setSelectedFlight] = useState("SH-402 (LHR)");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pnrInput, setPnrInput] = useState("");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleVerify = (e) => {
    e.preventDefault();
    const currentInput = pnrInput.toUpperCase();
    setIsModalOpen(false);
    setPnrInput("");

    setTimeout(() => {
      const passengerIndex = passengers.findIndex(p => p.pnr.toUpperCase() === currentInput);
      if (passengerIndex !== -1) {
        setPassengers(prev => prev.map((p, i) => 
          i === passengerIndex ? { ...p, status: 'SUCCESS' } : p
        ));
        setToast({ type: 'SUCCESS', message: 'Security Clearance Granted' });
      } else {
        setToast({ type: 'ERROR', message: 'PNR Validation Failed' });
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-slate-800 relative">
      
      {/* PROFESSIONAL TOAST */}
      {toast && (
        <div className={`fixed top-8 left-1/2 -translate-x-1/2 z-[120] px-6 py-3 rounded shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300 ${
          toast.type === 'SUCCESS' ? 'bg-emerald-800 text-white' : 'bg-[#800000] text-white'
        }`}>
          {toast.type === 'SUCCESS' ? <FaCheckCircle size={16} /> : <FaTimesCircle size={16} />}
          <span className="font-bold text-xs uppercase tracking-[0.15em]">{toast.message}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <header className="flex justify-between items-center px-12 py-10 bg-white border-b border-slate-100">
        {/* TOP LEFT TITLE */}
        <div className="flex flex-col">
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-widest leading-none">
                Boarding Pass Verification
            </h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-1">
                Gate 14B • Terminal 5
            </p>
        </div>
        
        {/* TOP RIGHT ACTIONS */}
        <div className="flex items-center gap-4">
          <div className="relative group">
            <select 
              value={selectedFlight}
              onChange={(e) => setSelectedFlight(e.target.value)}
              className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-3 pl-5 pr-12 rounded font-bold text-[11px] tracking-widest uppercase focus:outline-none focus:ring-1 focus:ring-[#800000] cursor-pointer"
            >
              <option>SH-402 (LHR)</option>
              <option>SH-119 (DXB)</option>
              <option>SH-882 (JFK)</option>
            </select>
            <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none size-2" />
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[#800000] hover:bg-black text-white px-10 py-3 rounded font-bold text-[11px] transition-all tracking-[0.2em] uppercase shadow-sm"
          >
            Gate Verification
          </button>
        </div>
      </header>

      {/* STACKED LIST */}  
      <main className="max-w-5xl mx-auto py-12 px-6 space-y-6">
        {passengers.map((p) => (
          <div 
            key={p.id} 
            className={`relative flex w-full h-36 bg-white rounded-xl shadow-sm border-l-[12px] transition-all duration-500 overflow-hidden ${
              p.status === 'SUCCESS' ? 'ring-2 ring-emerald-500 border-emerald-500 translate-x-2' : 'border-[#800000]'
            }`}
          >
            {/* 1. MAIN TICKET SECTION */}
            <div className="flex-[3] flex items-center p-8 relative">
              <div className={`mr-8 p-4 rounded-full transition-colors ${p.status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-300'}`}>
                <FaUserAlt size={24} />
              </div>

              <div className="flex-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Passenger Name</p>
                <h3 className="text-2xl font-bold text-slate-800 tracking-tight uppercase leading-none">{p.name}</h3>
              </div>

              <div className="flex gap-12 mr-8">
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Seat</p>
                  <p className="text-xl font-black text-slate-700 leading-none">{p.seat}</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Zone</p>
                  <p className="text-xl font-black text-slate-700 leading-none">{p.zone}</p>
                </div>
              </div>

              {/* Ticket Notches */}
              <div className="absolute -right-3 top-[-12px] w-6 h-6 bg-[#FDFDFD] rounded-full border border-slate-200"></div>
              <div className="absolute -right-3 bottom-[-12px] w-6 h-6 bg-[#FDFDFD] rounded-full border border-slate-200"></div>
            </div>

            {/* 2. DASHED SEPARATOR */}
            <div className="w-[2px] border-l-2 border-dashed border-slate-200 h-full relative"></div>

            {/* 3. STUB SECTION */}
            <div className={`flex-1 flex flex-col items-center justify-center p-6 gap-3 transition-colors ${
              p.status === 'SUCCESS' ? 'bg-emerald-50/50' : 'bg-slate-50/30'
            }`}>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Verification</p>
              
              {p.status === 'SUCCESS' ? (
                <div className="flex flex-col items-center animate-in zoom-in duration-300">
                  <FaCheckCircle className="text-emerald-600 text-3xl mb-1" />
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-tighter">Cleared</span>
                </div>
              ) : (
                <div className="flex flex-col items-center opacity-40">
                  <FaBarcode size={40} className="mb-1 text-slate-400" />
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Awaiting</span>
                </div>
              )}

              <div className="mt-2 text-center">
                <p className="text-[9px] font-bold text-slate-300 uppercase tracking-tighter">Ref No.</p>
                <p className={`text-xs font-mono font-bold ${p.status === 'SUCCESS' ? 'text-slate-800' : 'text-slate-200'}`}>
                    {p.status === 'SUCCESS' ? p.pnr : 'XXXXXX'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-md shadow-2xl overflow-hidden border border-slate-200">
            <div className="bg-slate-50 px-8 py-6 border-b border-slate-100 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#800000]/10 rounded-full flex items-center justify-center text-[#800000]">
                    <FaShieldAlt size={18} />
                </div>
                <div>
                    <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest">Passenger Audit</h2>
                    <p className="text-[10px] text-slate-500 font-medium uppercase tracking-tight">{selectedFlight} Protocol</p>
                </div>
            </div>

            <form onSubmit={handleVerify} className="p-8">
              <div className="mb-8 text-center">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3">
                    Reference Number (PNR)
                </label>
                <input 
                  autoFocus
                  type="text"
                  placeholder="X X X X X X"
                  value={pnrInput}
                  onChange={(e) => setPnrInput(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded p-4 font-mono text-center text-2xl tracking-[0.4em] focus:border-[#800000] outline-none transition-all uppercase text-slate-700"
                />
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  type="submit"
                  disabled={!pnrInput}
                  className="w-full py-4 bg-[#800000] text-white font-bold text-[11px] tracking-[0.2em] hover:bg-black disabled:opacity-20 transition-all uppercase rounded"
                >
                  Authorize Boarding
                </button>
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="w-full py-2 text-[10px] font-bold tracking-widest text-slate-400 hover:text-[#800000] transition-colors uppercase"
                >
                  Cancel Access
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffBoardingGate;