import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

// --- EXISTING IMPORTS ---
import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Trips from "./pages/Trips";
import Support from "./pages/Support";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Forgotpassword from "./pages/Forgotpassword";
import ResetPassword from "./pages/ResetPassword";
import VerifyOtp from "./pages/VerifyOtp";
import BookingFlow from "./pages/bookings/BookingFlow";
import FlightResults from "./pages/FlightResults";
import Explore from "./pages/Explore";
import Intro from "./pages/Intro";
import TripsWeekend from "./pages/TripsWeekend";
import TripsAdventure from "./pages/TripsAdventure";
import TripsCustom from "./pages/TripsCustom";
import TripsHoneymoon from "./pages/TripsHoneymoon";
import TripsGroup from "./pages/TripsGroup";
import TripsPackages from "./pages/TripsPackages";
import PassengerRoutes from "./routes/PassengerRoutes";
import BookingSuccess from "./pages/bookings/BookingSuccess";
import BoardingPass from "./pages/bookings/BoardingPass";
import AdminRoutes from "./routes/AdminRoutes";
import StaffRoutes from "./routes/StaffRoutes";
import ConfirmationTrips from "./pages/ConfirmationTrips";
import HotelPayment from "./pages/HotelPayment";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/hotel-payment" element={<HotelPayment />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/trips/packages" element={<TripsPackages />} />
          <Route path="/trips/weekend" element={<TripsWeekend />} />
          <Route path="/trips/honeymoon" element={<TripsHoneymoon />} />
          <Route path="/trips/adventure" element={<TripsAdventure />} />
          <Route path="/trips/group" element={<TripsGroup />} />
          <Route path="/trips/custom" element={<TripsCustom />} />
           <Route path="/confirm-trip" element={<ConfirmationTrips />} />
          <Route path="/support" element={<Support />} />
        </Route>
        
        <Route path="/intro" element={<Intro/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<Forgotpassword />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/booking" element={<BookingFlow />} />
        <Route path="/flights" element={<FlightResults />} />
        <Route path="/explore" element={<Explore/>}/>


       <Route path="/booking-success" element={<BookingSuccess />} />
       <Route path="/boarding-pass" element={<BoardingPass />} />
       
       <Route path="/passenger/*" element={<PassengerRoutes />} />
       <Route path="/admin/*" element={<AdminRoutes/>}/>
       <Route path="/staff/*" element={<StaffRoutes/>}/>


      </Routes>
    </BrowserRouter>
  );
}



export default App;


