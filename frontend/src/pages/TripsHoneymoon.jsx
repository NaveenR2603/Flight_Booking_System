// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Heart, Star, CalendarDays, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PRIMARY = "#8b1c4a";

const honeymoonPackages = [
  {
    place: "Maldives",
    price: "₹1,25,000",
    duration: "5 Days / 4 Nights",
    img: "/trips/mal-honey.webp",
    rating: "4.9",
    tag: "Luxury",
  },
  {
    place: "Bali",
    price: "₹89,999",
    duration: "6 Days / 5 Nights",
    img: "/trips/bali-honey.jpg",
    rating: "4.8",
    tag: "Romantic",
  },
  {
    place: "Paris",
    price: "₹1,45,000",
    duration: "5 Days / 4 Nights",
    img: "/trips/paris-honey.jpg",
    rating: "4.9",
    tag: "Dream City",
  },
  {
    place: "Switzerland",
    price: "₹1,75,000",
    duration: "7 Days / 6 Nights",
    img: "/trips/switzerland-honey.webp",
    rating: "4.8",
    tag: "Premium",
  },
];

const TripsHoneymoon = () => {
  const navigate=useNavigate();
  return (
    <div className="min-h-screen bg-[#f7f5f7]">
      <div className="relative h-[75vh]">

        <img
          src="/trips/honey.jpg"
          alt="Honeymoon Banner"
          className="w-full h-full object-cover"
        />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6"
        >

          <Heart size={48} color="#ffb6c1" className="mb-4" />

          <h1 className="text-5xl font-extrabold mb-4">
            Honeymoon Special Packages
          </h1>

          <p className="text-lg max-w-xl text-white/90">
            Celebrate love with unforgettable romantic destinations curated specially for couples.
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
          Popular <span style={{ color: PRIMARY }}>Honeymoon Destinations</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {honeymoonPackages.map((trip, index) => (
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
                  {trip.tag}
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
                  <CalendarDays size={16} />
                  {trip.duration}
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <Users size={16} />
                  Couple Package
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
                        state: { selectedPackage: trip },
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
          Why Couples Love <span style={{ color: PRIMARY }}>SkyHigh</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 px-10 text-center">

          <motion.div whileHover={{ y: -6 }}>
            <Heart size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Romantic Experiences
            </h3>
            <p className="text-gray-500 text-sm">
              Candlelight dinners, beach stays and private villas included.
            </p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }}>
            <Star size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Premium Resorts
            </h3>
            <p className="text-gray-500 text-sm">
              Handpicked 4★ and 5★ luxury resorts.
            </p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }}>
            <Users size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Couple Friendly Support
            </h3>
            <p className="text-gray-500 text-sm">
              Dedicated relationship travel planners.
            </p>
          </motion.div>

        </div>

      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-linear-to-r from-[#8b1c4a] to-[#5a0f2f] text-white py-14 text-center"
      >

        <h2 className="text-3xl font-bold mb-4">
          Start Your Forever Journey Today
        </h2>

        <p className="mb-6 text-white/90">
          Book your dream honeymoon with exclusive couple discounts.
        </p>

        <button className="bg-white text-[#8b1c4a] px-10 py-3 rounded-full font-bold hover:scale-105 transition">
          View All Packages
        </button>

      </motion.div>

    </div>
  );
};

export default TripsHoneymoon;
