import { Routes, Route } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminFlights from "../pages/admin/AdminFlights";
import AdminBookings from "../pages/admin/AdminBookings";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminAircraft from "../pages/admin/AdminAircraft";
import AdminPayments from "../pages/admin/AdminPayments";
import AdminRefunds from "../pages/admin/AdminRefunds";
import AdminReports from "../pages/admin/AdminReports";
import AdminSettings from "../pages/admin/AdminSettings";
import AdminNotifications from "../pages/admin/notifications/pages/AdminNotifications";
import AdminOffers from "../pages/admin/offers/pages/AdminOffers";

const AdminRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="flights" element={<AdminFlights />} />
        <Route path="aircraft" element={<AdminAircraft />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="refunds" element={<AdminRefunds />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="settings" element={<AdminSettings />} /> 
        <Route path="notifications" element={<AdminNotifications />} />
        <Route path="offers" element={<AdminOffers />} />
      </Route>
    </Routes>
  );
};

export default AdminRoutes;
