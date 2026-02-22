import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FaHeart, FaRegHeart, FaRedo, FaSearch,
  FaCalendarAlt, FaPlane, FaMapMarkerAlt,
  FaClock, FaCalendar
} from "react-icons/fa";

const PassengerBooking = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  
  // Sample passenger flight history data
  const [flights, setFlights] = useState([
    {
      pnr: "SH123K",
      name: "Marcus Holloway",
      depLocation: "Dhaka (DAC)",
      destLocation: "Cox's Bazar (CXB)",
      depDateTime: "20 March 2026, 20:00",
      destDateTime: "20 March 2026, 24:00",
      flightId: "PAK-524",
      flightName: "PIA",
      airlineLogo: "P",
      isFavorite: false,
      status: "Completed"
    },
    {
      pnr: "KL992P",
      name: "Marcus Holloway",
      depLocation: "Karachi (KHI)",
      destLocation: "Dubai (DXB)",
      depDateTime: "15 Jan 2026, 10:30",
      destDateTime: "15 Jan 2026, 13:45",
      flightId: "ARA-360",
      flightName: "Air Arabia",
      airlineLogo: "A",
      isFavorite: true,
      status: "Completed"
    },
    {
      pnr: "SG445M",
      name: "Marcus Holloway",
      depLocation: "Singapore (SIN)",
      destLocation: "Kuala Lumpur (KUL)",
      depDateTime: "10 Nov 2025, 14:20",
      destDateTime: "10 Nov 2025, 15:40",
      flightId: "MAS-112",
      flightName: "Malaysia Airlines",
      airlineLogo: "M",
      isFavorite: false,
      status: "Completed"
    },
    {
      pnr: "TH789L",
      name: "Marcus Holloway",
      depLocation: "Bangkok (BKK)",
      destLocation: "Phuket (HKT)",
      depDateTime: "05 Aug 2025, 08:15",
      destDateTime: "05 Aug 2025, 09:35",
      flightId: "THA-334",
      flightName: "Thai Airways",
      airlineLogo: "T",
      isFavorite: true,
      status: "Completed"
    },
    {
      pnr: "EM556R",
      name: "Marcus Holloway",
      depLocation: "Delhi (DEL)",
      destLocation: "Mumbai (BOM)",
      depDateTime: "22 Jun 2025, 18:45",
      destDateTime: "22 Jun 2025, 20:55",
      flightId: "IND-667",
      flightName: "IndiGo",
      airlineLogo: "I",
      isFavorite: false,
      status: "Cancelled"
    }
  ]);

  const filteredFlights = flights.filter(flight =>
    flight.pnr.toLowerCase().includes(searchTerm.toLowerCase()) ||
    flight.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    flight.depLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    flight.destLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    flight.flightId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFavorite = (pnr) => {
    setFlights(flights.map(flight => 
      flight.pnr === pnr ? { ...flight, isFavorite: !flight.isFavorite } : flight
    ));
  };

  const handleBookAgain = (flight) => {
    // Navigate to booking page with flight details
    navigate('/booking', { 
      state: { 
        from: flight.depLocation.split('(')[0].trim(),
        to: flight.destLocation.split('(')[0].trim()
      }
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      "Completed": { color: "bg-green-100 text-green-800", border: "border-green-200" },
      "Cancelled": { color: "bg-red-100 text-red-800", border: "border-red-200" },
      "Pending": { color: "bg-yellow-100 text-yellow-800", border: "border-yellow-200" }
    };
    
    const config = statusConfig[status] || statusConfig["Completed"];
    
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-bold ${config.color} ${config.border} border`}>
        {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking History</h1>
          <p className="text-gray-600">View and manage your past flight bookings</p>
        </div>

        {/* Search and Stats Bar */}
        <div className="mb-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by PNR, name, or destination..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200">
              <span className="text-sm font-medium text-gray-700">Total:</span>
              <span className="font-bold text-gray-900">{flights.length} flights</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-gray-200">
              <span className="text-sm font-medium text-gray-700">Favorites:</span>
              <span className="font-bold text-gray-900">{flights.filter(f => f.isFavorite).length}</span>
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-gray-50 border-b border-gray-200 px-6 py-4">
            <div className="col-span-1">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">PNR</span>
            </div>
            <div className="col-span-1">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</span>
            </div>
            <div className="col-span-2">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Departure</span>
            </div>
            <div className="col-span-2">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Destination</span>
            </div>
            <div className="col-span-2">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Date & Time</span>
            </div>
            <div className="col-span-1">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Flight</span>
            </div>
            <div className="col-span-1">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</span>
            </div>
            <div className="col-span-2">
              <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</span>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {filteredFlights.map((flight, index) => (
              <motion.div
                key={flight.pnr}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="grid grid-cols-12 px-6 py-5 hover:bg-gray-50/50 transition-colors duration-150 items-center"
              >
                {/* PNR Column */}
                <div className="col-span-1">
                  <div className="font-mono font-bold text-gray-900 tracking-tight">{flight.pnr}</div>
                </div>

                {/* Name Column */}
                <div className="col-span-1">
                  <div className="text-sm font-medium text-gray-900">{flight.name}</div>
                </div>

                {/* Departure Column */}
                <div className="col-span-2">
                  <div className="flex items-start gap-2">
                    <FaMapMarkerAlt className="text-red-500 mt-1" size={14} />
                    <div>
                      <div className="font-medium text-gray-900">{flight.depLocation.split('(')[0].trim()}</div>
                      <div className="text-xs text-gray-500">{flight.depLocation.split('(')[1]?.replace(')', '')}</div>
                    </div>
                  </div>
                </div>

                {/* Destination Column */}
                <div className="col-span-2">
                  <div className="flex items-start gap-2">
                    <FaMapMarkerAlt className="text-green-500 mt-1" size={14} />
                    <div>
                      <div className="font-medium text-gray-900">{flight.destLocation.split('(')[0].trim()}</div>
                      <div className="text-xs text-gray-500">{flight.destLocation.split('(')[1]?.replace(')', '')}</div>
                    </div>
                  </div>
                </div>

                {/* Date & Time Column */}
                <div className="col-span-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-gray-400" size={12} />
                      <span className="text-sm font-medium text-gray-900">{flight.depDateTime.split(',')[0]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaClock className="text-gray-400" size={12} />
                      <span className="text-sm text-gray-600">{flight.depDateTime.split(',')[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Flight Column */}
                <div className="col-span-1">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{flight.airlineLogo}</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{flight.flightName}</div>
                      <div className="text-xs text-gray-500">{flight.flightId}</div>
                    </div>
                  </div>
                </div>

                {/* Status Column */}
                <div className="col-span-1">
                  {getStatusBadge(flight.status)}
                </div>

                {/* Actions Column */}
                <div className="col-span-2 flex items-center gap-2">
                  <button
                    onClick={() => handleBookAgain(flight)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200 rounded-lg font-medium text-sm transition-colors duration-150"
                  >
                    <FaRedo size={12} />
                    Book Again
                  </button>
                  <button
                    onClick={() => toggleFavorite(flight.pnr)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gray-200 hover:border-red-200 hover:bg-red-50 transition-colors"
                  >
                    {flight.isFavorite ? (
                      <FaHeart className="text-red-500" />
                    ) : (
                      <FaRegHeart className="text-gray-400 hover:text-red-400" />
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredFlights.length === 0 && (
            <div className="py-16 text-center">
              <div className="text-gray-400 mb-3">No booking history found</div>
              <div className="text-gray-500 text-sm">
                {searchTerm ? "Try adjusting your search terms" : "You haven't booked any flights yet"}
              </div>
              {!searchTerm && (
                <button
                  onClick={() => navigate('/booking')}
                  className="mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
                >
                  Book Your First Flight
                </button>
              )}
            </div>
          )}
        </div>

        {/* Summary Footer */}
        <div className="mt-6 text-sm text-gray-500">
          Showing {filteredFlights.length} of {flights.length} bookings
        </div>
      </div>
    </div>
  );
};

export default PassengerBooking;