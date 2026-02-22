import { Routes, Route, Navigate } from "react-router-dom";
import PassengerLayout from "../layouts/PassengerLayout";
import PassengerDashboard from "../pages/passenger/PassengerDashboard";
import PassengerBooking from "../pages/passenger/PassengerBookings";
import PassengerSupport from "../pages/passenger/PassengerSupport";
import PassengerRefund from "../pages/passenger/PassengerRefund";
import PassengerMiles from "../pages/passenger/PassengerMiles";
import PassengerProfile from "../pages/passenger/PassengerProfile";


const PassengerRoutes = () => {
  return (
    <Routes>
      <Route element={<PassengerLayout />}>


        <Route index element={<Navigate to="/passenger/dashboard" replace />} />
        
        <Route path="dashboard" element={<PassengerDashboard />} /> 
        <Route path="bookings" element={<PassengerBooking />} />


         <Route path="support" element={<PassengerSupport />} />
          <Route path="Refund" element={<PassengerRefund />} />
          <Route path="Miles" element={<PassengerMiles />} />
          <Route path="Profile" element={<PassengerProfile />} />


        <Route path="*" element={<Navigate to="/passenger/dashboard" replace />} />
      </Route>
    </Routes>
  );
};

export default PassengerRoutes;