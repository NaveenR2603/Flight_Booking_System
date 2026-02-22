// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { MapPin, CalendarDays, Users, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PRIMARY = "#8b1c4a";

const weekendTrips = [
  {
    city: "Goa",
    price: "₹8,999",
    duration: "3 Days / 2 Nights",
    img: "/Explore/Goa.jpg",
    rating: "4.8",
  },
  {
    city: "Coorg",
    price: "₹6,499",
    duration: "2 Days / 1 Night",
    img: "/trips/coorg.jpg",
    rating: "4.6",
  },
  {
    city: "Ooty",
    price: "₹7,200",
    duration: "3 Days / 2 Nights",
    img: "/trips/Ooty-hill.avif",
    rating: "4.7",
  },
  {
    city: "Pondicherry",
    price: "₹6,999",
    duration: "2 Days / 1 Night",
    img: "/trips/pondi.jpg",
    rating: "4.5",
  },
];

const TripsWeekend = () => {
  const navigate=useNavigate();
  return (
    <div className="min-h-screen">
      <div className="relative h-[70vh]">

        <img
          src="/trips/weekend.avif"
          className="w-full h-full object-cover"
          alt="Weekend Trips"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6"
        >
          <h1 className="text-5xl font-extrabold mb-4">
            Weekend Getaways
          </h1>

          <p className="text-lg max-w-xl text-white/90">
            Short breaks. Big memories. Discover perfect weekend escapes curated for you.
          </p>
        </motion.div>

      </div>
      <div className="px-10 py-20">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-14"
        >
          Popular <span style={{ color: PRIMARY }}>Weekend Packages</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {weekendTrips.map((trip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.04 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">

                <img
                  src={trip.img}
                  alt={trip.city}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />

                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold">
                  <Star size={14} color={PRIMARY} />
                  {trip.rating}
                </div>

              </div>
              <div className="p-5">

                <h3
                  className="text-xl font-bold mb-1"
                  style={{ color: PRIMARY }}
                >
                  {trip.city}
                </h3>

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <CalendarDays size={16} />
                  {trip.duration}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                  <Users size={16} />
                  2 Adults Included
                </div>

                <div className="flex items-center justify-between">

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
                        state: { selectedPackage: trip },
                      })
                    }
                    className="px-5 py-2 rounded-full text-white text-sm font-semibold"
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
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-12"
        >
          Why Choose Our <span style={{ color: PRIMARY }}>Weekend Trips</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 px-10 text-center">

          <motion.div whileHover={{ y: -6 }}>
            <MapPin size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Handpicked Locations
            </h3>
            <p className="text-gray-500 text-sm">
              Top tourist destinations curated by travel experts.
            </p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }}>
            <CalendarDays size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Flexible Dates
            </h3>
            <p className="text-gray-500 text-sm">
              Choose weekend slots that fit your schedule.
            </p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }}>
            <Users size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Couple & Family Friendly
            </h3>
            <p className="text-gray-500 text-sm">
              Perfect packages for couples, friends and families.
            </p>
          </motion.div>
        </div>

      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-linear-to-r from-[#8b1c4a] to-[#5a0f2f] text-white py-14 text-center"
      >

        <h2 className="text-3xl font-bold mb-4">
          Ready For Your Weekend Escape?
        </h2>

        <p className="mb-6 text-white/90">
          Book now and enjoy exclusive SkyHigh travel deals.
        </p>

        <button className="bg-white text-[#8b1c4a] px-10 py-3 rounded-full font-bold hover:scale-105 transition">
          Explore Deals
        </button>

      </motion.div>

    </div>
  );
};

export default TripsWeekend;
