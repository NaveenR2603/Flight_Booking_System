import { Routes, Route, Navigate } from "react-router-dom";

// Standardizing to Capital "Staff" to match your physical folder structure
import StaffLayout from "../layouts/StaffLayout"; 


import StaffDashboard from "../pages/staff/StaffDashboard";
import StaffManifest from "../pages/Staff/StaffManifest";
import StaffBoardingGate from "../pages/Staff/StaffBoardingGate";
import StaffProfile from "../pages/Staff/StaffProfile";


const StaffRoutes = () => {
  return (
    <Routes>


      <Route element={<StaffLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        
        <Route path="dashboard" element={<StaffDashboard />} />
        <Route path="manifest" element={<StaffManifest />} />
        <Route path="boarding" element={<StaffBoardingGate />} />
        <Route path="profile" element={<StaffProfile />} />
        
        
      </Route>

      <Route path="*" element={
        <div className="flex flex-col items-center justify-center h-screen bg-[#F8FAFC] text-[#1E293B]">
          <h1 className="text-4xl font-bold">404</h1>
          <p className="mt-2 text-slate-500">Staff page not found.</p>
        </div>
      } />
    </Routes>
  );
};

export default StaffRoutes;