// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Building2,
  Bus,
  Star,
  CalendarDays,
  BadgeCheck,
} from "lucide-react";

const PRIMARY = "#8b1c4a";

const groupPackages = [
  {
    title: "Corporate Offsite Retreat",
    price: "₹24,000 / person",
    duration: "3 Days",
    capacity: "20-50 People",
    img: "/trips/group/corporate.jpg",
    rating: "4.8",
    type: "Corporate",
  },
  {
    title: "Family Holiday Package",
    price: "₹18,000 / person",
    duration: "4 Days",
    capacity: "10-25 People",
    img: "/trips/group/family.jpg",
    rating: "4.7",
    type: "Family",
  },
  {
    title: "College Tour Program",
    price: "₹12,000 / person",
    duration: "2 Days",
    capacity: "30-100 People",
    img: "/trips/group/college.jpg",
    rating: "4.6",
    type: "Education",
  },
  {
    title: "Religious Group Yatra",
    price: "₹9,000 / person",
    duration: "3 Days",
    capacity: "25-60 People",
    img: "/trips/group/religious.jpg",
    rating: "4.9",
    type: "Spiritual",
  },
];

const TripsGroup = () => {
  const navigate =useNavigate();
  return (
    <div className="min-h-screen bg-[#f7f4f5]">
      <div className="relative h-[70vh]">

        <img
          src="/trips/group/banner.jpg"
          alt="Group Tours"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6"
        >

          <Users size={54} className="mb-4" />

          <h1 className="text-5xl font-extrabold mb-3">
            Group Travel Made Easy
          </h1>

          <p className="max-w-xl text-white/90 text-lg">
            Corporate events, family tours, educational trips & spiritual journeys.
          </p>

        </motion.div>

      </div>
      <div className="bg-white py-6 px-10 flex justify-between items-center flex-wrap gap-4 shadow">

        <div className="flex gap-4">

          {["All", "Corporate", "Family", "Education", "Spiritual"].map(
            (item, i) => (
              <button
                key={i}
                className="px-5 py-2 border rounded-full hover:text-white transition"
                style={{ borderColor: PRIMARY }}
                onMouseEnter={(e) => {
                  e.target.style.background = PRIMARY;
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                }}
              >
                {item}
              </button>
            )
          )}

        </div>

        <button
          className="px-6 py-2 rounded-full text-white font-semibold"
          style={{ background: PRIMARY }}
        >
          Request Custom Quote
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
          Popular <span style={{ color: PRIMARY }}>Group Packages</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {groupPackages.map((trip, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="relative h-52">

                <img
                  src={trip.img}
                  alt={trip.title}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />

                <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-bold">
                  {trip.type}
                </div>

                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold">
                  <Star size={14} color={PRIMARY} />
                  {trip.rating}
                </div>

              </div>
              <div className="p-6">

                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: PRIMARY }}
                >
                  {trip.title}
                </h3>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                  <CalendarDays size={16} />
                  {trip.duration}
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                  <Users size={16} />
                  {trip.capacity}
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                  <Bus size={16} />
                  Transport Included
                </div>

                <div className="flex justify-between items-center">

                  <div>
                    <p className="text-xs text-gray-400">
                      Starting From
                    </p>
                    <p className="font-bold text-lg">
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
                    Book Group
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
          Why Choose <span style={{ color: PRIMARY }}>SkyHigh Group Travel</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 px-10 text-center">

          <motion.div whileHover={{ y: -6 }}>
            <Building2 size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Corporate Expertise
            </h3>
            <p className="text-gray-500 text-sm">
              Specialized planning for enterprise-level tours.
            </p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }}>
            <BadgeCheck size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Trusted Partners
            </h3>
            <p className="text-gray-500 text-sm">
              Verified hotels, transport and tour providers.
            </p>
          </motion.div>

          <motion.div whileHover={{ y: -6 }}>
            <Users size={36} color={PRIMARY} className="mx-auto mb-4" />
            <h3 className="font-bold text-lg mb-2">
              Dedicated Manager
            </h3>
            <p className="text-gray-500 text-sm">
              Personal travel coordinator for every group.
            </p>
          </motion.div>

        </div>

      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-linear-to-r from-[#8b1c4a] to-[#5a0f2f] text-white py-16 text-center"
      >

        <h2 className="text-3xl font-bold mb-4">
          Planning A Group Trip?
        </h2>

        <p className="mb-6 text-white/90">
          Get customized packages with best price guarantee.
        </p>

        <button className="bg-white text-[#8b1c4a] px-10 py-3 rounded-full font-bold hover:scale-105 transition">
          Get Custom Quote
        </button>

      </motion.div>

    </div>
  );
};

export default TripsGroup;
