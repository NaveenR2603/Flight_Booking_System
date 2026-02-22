
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const HotelCard = ({ hotel }) => {

  const navigate = useNavigate();

  const handleBooking = () => {
    navigate("/hotel-payment", {
      state: {
        hotel
      }
    });
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -8 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden"
    >
      <img
        src={hotel.image}
        alt={hotel.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">

        <h3 className="text-lg font-bold text-gray-800">
          {hotel.name}
        </h3>

        <p className="text-sm text-gray-600 mt-1">
          🛏 {hotel.rooms}
        </p>

        <div className="mt-3 space-y-1">

          <p className="text-sm text-gray-700">
            🌙 Night:
            <span className="font-semibold ml-1">
              ₹{hotel.nightPrice}
            </span>
          </p>

          <p className="text-sm text-gray-700">
            💰 Total:
            <span className="font-semibold ml-1">
              ₹{hotel.totalPrice}
            </span>
          </p>

        </div>

        <motion.button
          onClick={handleBooking}
          whileTap={{ scale: 0.95 }}
          className="
            w-full mt-4 py-2 rounded-full
            bg-linear-to-r from-[#5a0f2f] via-[#8b1c4a] to-[#a64d79]
            text-white font-semibold shadow-md
          "
        >
          Book Now
        </motion.button>

      </div>

    </motion.div>
  );
};

const Hotels = () => {
  const premiumHotels = [
    { name: "Sky Palace Hotel", nightPrice: "15,000", totalPrice: "18,000", rooms: "3 Sleeper Room", image: "/Hotels/premium4.jpg" },
    { name: "Royal Grand Stay", nightPrice: "18,000", totalPrice: "20,000", rooms: "2 Sleeper Room", image: "/Hotels/premium2.avif" },
    { name: "Elite Crown Resort", nightPrice: "20,000", totalPrice: "22,000", rooms: "3 Sleeper Room", image: "/Hotels/premium3.webp" },
  ];
  const mediumHotels = [
    { name: "Comfort Inn", nightPrice: "8,000", totalPrice: "9,000", rooms: "2 Sleeper Room", image: "/Hotels/medium1.avif" },
    { name: "Urban Nest", nightPrice: "9,000", totalPrice: "10,000", rooms: "3 Sleeper Room", image: "/Hotels/medium2.jpeg" },
    { name: "City View Stay", nightPrice: "10,000", totalPrice: "11,000", rooms: "2 Sleeper Room", image: "/Hotels/medium3.jpg" },
  ];
  const lowHotels = [
    { name: "Budget Lodge", nightPrice: "4,000", totalPrice: "5,000", rooms: "2 Sleeper Room", image: "/Hotels/low1.webp" },
    { name: "Traveler Rest", nightPrice: "5,000", totalPrice: "6,000", rooms: "3 Sleeper Room", image: "/Hotels/low2.jpg" },
    { name: "Easy Stay", nightPrice: "6,000", totalPrice: "7,000", rooms: "2 Sleeper Room", image: "/Hotels/low3.webp" },
  ];
  
  return (
    <div className="min-h-screen bg-[#f5f7fa]">
      <div className="relative z-10 px-6 py-16 space-y-20">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-extrabold text-center text-primary"
        >
          Book Your Perfect Hotel
        </motion.h1>
        {[
          { title: "🌟 Premium Hotels", data: premiumHotels },
          { title: "⭐ Standard Hotels", data: mediumHotels },
          { title: "💰 Budget Hotels", data: lowHotels },
        ].map((section, idx) => (
          <section key={idx}>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              {section.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {section.data.map((hotel, index) => (
                <HotelCard key={index} hotel={hotel} />
              ))}
            </div>
          </section>
        ))}
        

      </div>
    </div>
  );
};

export default Hotels;