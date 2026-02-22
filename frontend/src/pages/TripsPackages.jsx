import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaPlaneDeparture, FaHotel, FaPlaneArrival } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const PRIMARY = "#8b1c4a";

const packagesData = [
  {
    id: "PK1001",
    title: "Maldives Luxury Escape",
    location: "Maldives",
    duration: "5 Days / 4 Nights",
    price: 18500,
    type: "Premium",
    image: "/trips/maldives_resort.jpg",
    includes: ["Flight", "Hotel", "Return"],
  },
  {
    id: "PK1002",
    title: "Dubai Shopping Tour",
    location: "Dubai",
    duration: "4 Days / 3 Nights",
    price: 9800,
    type: "Normal",
    image: "/trips/Dubai-Shopping-Tour.jpg",
    includes: ["Flight", "Hotel", "Return"],
  },
  {
    id: "PK1003",
    title: "Goa Beach Holiday",
    location: "Goa",
    duration: "3 Days / 2 Nights",
    price: 5500,
    type: "Budget",
    image: "/trips/goa-beach.webp",
    includes: ["Flight", "Hotel", "Return"],
  },
  {
    id: "PK1004",
    title: "Paris Romantic Getaway",
    location: "Paris",
    duration: "6 Days / 5 Nights",
    price: 20000,
    type: "Premium",
    image: "/trips/paris-gateway.jpg",
    includes: ["Flight", "Hotel", "Return"],
  },
  {
    id: "PK1005",
    title: "Thailand Adventure",
    location: "Thailand",
    duration: "5 Days / 4 Nights",
    price: 9000,
    type: "Normal",
    image: "/trips/thailand-adv.webp",
    includes: ["Flight", "Hotel", "Return"],
  },
  {
    id: "PK1006",
    title: "Ooty Hill Station",
    location: "Ooty",
    duration: "2 Days / 1 Night",
    price: 4200,
    type: "Budget",
    image: "/trips/Ooty-hill.avif",
    includes: ["Flight", "Hotel", "Return"],
  },
];

const TripsPackages = () => {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [sortOrder, setSortOrder] = useState("");
  const navigate = useNavigate();


  const filteredPackages = packagesData
    .filter((pkg) =>
      pkg.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((pkg) =>
      filterType === "All" ? true : pkg.type === filterType
    )
    .sort((a, b) => {
      if (sortOrder === "low") return a.price - b.price;
      if (sortOrder === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#f7f5f7] px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-bold">
          Travel <span style={{ color: PRIMARY }}>Packages</span>
        </h1>
        <p className="text-gray-500 mt-2">
          Book complete flight + hotel packages at best prices
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="
          bg-white shadow-lg rounded-xl
          p-4 flex flex-wrap gap-4
          justify-between items-center mb-10
        "
      >
        <input
          type="text"
          placeholder="Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            border rounded-lg px-4 py-2
            focus:outline-none w-full sm:w-60
          "
        />
        <select
          onChange={(e) => setFilterType(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="All">All Packages</option>
          <option value="Premium">Premium</option>
          <option value="Normal">Normal</option>
          <option value="Budget">Budget</option>
        </select>
        <select
          onChange={(e) => setSortOrder(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Sort Price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>

      </motion.div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {filteredPackages.map((pkg) => (

          <motion.div
            key={pkg.id}
            whileHover={{ scale: 1.03 }}
            className="
              bg-white rounded-xl
              shadow-lg overflow-hidden
              flex flex-col
            "
          >
            <div className="h-48 overflow-hidden">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">

              <h3 className="font-bold text-lg mb-1">{pkg.title}</h3>
              <p className="text-gray-500 text-sm">{pkg.location}</p>

              <p className="mt-2 text-sm font-semibold">
                {pkg.duration}
              </p>
              <div className="flex gap-4 mt-3 text-sm">

                <span className="flex items-center gap-1">
                  <FaPlaneDeparture /> Flight
                </span>

                <span className="flex items-center gap-1">
                  <FaHotel /> Hotel
                </span>

                <span className="flex items-center gap-1">
                  <FaPlaneArrival /> Return
                </span>

              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-500">Starting From</p>
                <h2
                  className="text-2xl font-bold"
                  style={{ color: PRIMARY }}
                >
                  ₹ {pkg.price.toLocaleString()}
                </h2>
                <p className="text-xs text-gray-400">
                  Per person (Taxes Included)
                </p>
              </div>
              <button
                  onClick={() =>
                  navigate("/confirm-trip", {
                    state: { packageDetails: pkg },
                  })
                }
                className="
                  mt-auto py-2 rounded-lg
                  text-white font-semibold
                  hover:opacity-90 transition
                "
                style={{ background: PRIMARY }}
              >
                Book Package
              </button>

            </div>

          </motion.div>

        ))}

      </div>
      {filteredPackages.length === 0 && (
        <p className="text-center text-gray-500 mt-20">
          No packages found
        </p>
      )}

    </div>
  );
};

export default TripsPackages;
