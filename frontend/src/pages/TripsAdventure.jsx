// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Mountain,
  MapPin,
  CalendarDays,
  Users,
  Star,
  Flame,
} from "lucide-react";

const PRIMARY = "#8b1c4a"; 

const adventurePackages = [
  {
    place: "Manali Trek",
    price: "₹18,000",
    duration: "5 Days",
    img: "/trips/adventure/manali.jpg",
    rating: "4.8",
    level: "Moderate",
  },
  {
    place: "Leh Bike Expedition",
    price: "₹28,000",
    duration: "7 Days",
    img: "/trips/adventure/leh.jpg",
    rating: "4.9",
    level: "Hard",
  },
  {
    place: "Rishikesh River Rafting",
    price: "₹9,500",
    duration: "2 Days",
    img: "/trips/adventure/rishikesh.jpg",
    rating: "4.7",
    level: "Easy",
  },
  {
    place: "Spiti Valley Expedition",
    price: "₹32,000",
    duration: "8 Days",
    img: "/trips/adventure/spiti.jpg",
    rating: "4.9",
    level: "Extreme",
  },
];

const TripsAdventure = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f3f7f6]">
      <div className="relative h-[75vh]">
        <img
          src="/trips/adventure/banner.jpg"
          alt="Adventure Banner"
          className="w-full h-full object-cover"
        />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6"
        >
          <Flame size={54} className="mb-4 text-orange-400" />
          <h1 className="text-5xl font-extrabold mb-4">
            Adventure Awaits You
          </h1>

          <p className="text-lg max-w-xl text-white/90">
            Discover thrilling expeditions, extreme sports and unforgettable journeys.
          </p>
        </motion.div>
      </div>
      <div className="bg-white shadow py-6 px-10 flex justify-between items-center flex-wrap gap-4">

        <div className="flex gap-4">

          {["All", "Easy", "Moderate", "Hard", "Extreme"].map((item, i) => (
            <button
              key={i}
              className="px-5 py-2 border rounded-full hover:bg-[#8b1c4a] hover:text-white transition"
              style={{ borderColor: PRIMARY }}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          className="px-6 py-2 rounded-full text-white font-semibold"
          style={{ background: PRIMARY }}
        >
          Explore All Adventures
        </button>
      </div>
      <div className="px-10 py-20">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-14"
        >
          Popular <span style={{ color: PRIMARY }}>Adventure Packages</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {adventurePackages.map((trip, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl relative"
            >
              <div className="relative h-52">
                <img
                  src={trip.img}
                  alt={trip.place}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-bold">
                  {trip.level}
                </div>

                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold">
                  <Star size={14} color={PRIMARY} />
                  {trip.rating}
                </div>
              </div>
              <div className="p-6">
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: PRIMARY }}
                >
                  {trip.place}
                </h3>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                  <MapPin size={16} />
                  India
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                  <CalendarDays size={16} />
                  {trip.duration}
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <Users size={16} />
                  Group Adventure
                </div>

                <div className="flex justify-between items-center">

                  <div>
                    <p className="text-xs text-gray-400">
                      Starting From
                    </p>
                    <p className="text-lg font-bold">
                      {trip.price}
                    </p>
                  </div>

                  <button
                  onClick={() =>
                      navigate("/confirm-trip", {
                        state: { adventurePackage: trip },
                      })
                    }
                    className="px-5 py-2 rounded-full text-white font-semibold"
                    style={{ background: PRIMARY }}
                  >
                    Book Now
                  </button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
      <div className="bg-white py-20">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-12"
        >
          Why Choose <span style={{ color: PRIMARY }}>SkyHigh Adventures</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 px-10 text-center">

          <motion.div whileHover={{ y: -6 }}>
            <Mountain size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Certified Guides
            </h3>
            <p className="text-gray-500 text-sm">
              Professional instructors with safety certifications.
            </p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }}>
            <Flame size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Extreme Experiences
            </h3>
            <p className="text-gray-500 text-sm">
              Trekking, rafting, biking and mountaineering tours.
            </p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }}>
            <Users size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Group Friendly
            </h3>
            <p className="text-gray-500 text-sm">
              Special discounts for teams and corporate groups.
            </p>
          </motion.div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-linear-to-r from-[#8b1c4a] to-[#8b1c4a] text-white py-14 text-center"
      >

        <h2 className="text-3xl font-bold mb-4">
          Ready For Your Next Adventure?
        </h2>

        <p className="mb-6 text-white/90">
          Join thousands of explorers booking thrill trips with SkyHigh.
        </p>
        <button className="bg-white text-[#8b1c4a] px-10 py-3 rounded-full font-bold hover:scale-105 transition">
          Explore All Adventures
        </button>
      </motion.div>
    </div>
  );
};

export default TripsAdventure;
