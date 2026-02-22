import { useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { color, motion } from "framer-motion";
import Footer from "./Footer";

const PRIMARY = "#8b1c4a";

const tripsData = [
  {
    title: "Tour Packages",
    desc: "Flight + Hotel + Return Packages",
    route: "/trips/packages",
    img: "/trips/packages.jpg",
  },
  {
    title: "Weekend Getaways",
    desc: "2-3 Day Short Trips",
    route: "/trips/weekend",
    img: "/trips/WeekEnd.webp",
  },
  {
    title: "Honeymoon Specials",
    desc: "Luxury Romantic Experiences",
    route: "/trips/honeymoon",
    img: "/trips/honeymoon.jpg",
  },
  {
    title: "Adventure Trips",
    desc: "Trekking, Safari, Water Sports",
    route: "/trips/adventure",
    img: "/trips/adventure.jpg",
  },
  {
    title: "Group Tours",
    desc: "Family & Corporate Travel",
    route: "/trips/group",
    img: "/trips/grouptours.jpg",
  },
  {
    title: "Custom Trip Planner",
    desc: "Build Your Own Trip",
    route: "/trips/custom",
    img: "/trips/customplanner.jpg",
  },
];

const Trips = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f5f7fa] pt-20 px-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <h1 className="text-4xl font-extrabold mb-3">
          Explore <span style={{ color: PRIMARY }}>Trips</span>
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          Choose from premium packages, weekend escapes, honeymoon tours and more.
        </p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {tripsData.map((trip, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            onClick={() => navigate(trip.route)}
            className="
              cursor-pointer rounded-2xl overflow-hidden
              bg-white shadow-xl group
            "
          >
            <div className="relative h-52 overflow-hidden">
              <img
                src={trip.img}
                alt={trip.title}
                className="
                  w-full h-full object-cover
                  group-hover:scale-110
                  transition duration-500
                "
              />

              <div className="absolute inset-0 bg-black/30"></div>
            </div>
            <div className="p-6">

              <h3
                className="text-xl font-bold mb-2"
                style={{ color: PRIMARY }}
              >
                {trip.title}
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                {trip.desc}
              </p>

              <button
                className="
                  text-sm font-semibold
                  border px-5 py-2 rounded-full
                  hover:text-white transition
                "
                style={{
                  borderColor: PRIMARY,
                  
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = PRIMARY;
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";

                }}
              >
                Explore Now
              </button>

            </div>
          </motion.div>
        ))}

      </div>
        <Footer/>
    </div>
  );
};

export default Trips;
