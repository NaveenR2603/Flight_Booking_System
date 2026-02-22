import { useState } from "react";
import { airports } from "../data/airports";
import { FaChevronRight ,FaChevronLeft} from "react-icons/fa";

const PRIMARY = "#8b1c4a";
const gradientStyle = {
  background: "linear-gradient(135deg, #5a0f2f 0%, #8b1c4a 55%, #f3c6d7 100%)",
  color: "#ffffff",
  boxShadow:
    "inset 0 3px 6px rgba(255,255,255,0.25), inset 0 -4px 8px rgba(0,0,0,0.35), 0 10px 22px rgba(0,0,0,0.25)",
};
const cardShadow = (index) => ({
  boxShadow: `0 ${10 + index}px ${28 + index}px rgba(0,0,0,0.18)`,
});

const ITEMS_PER_PAGE = 6;

const Explore = () => {
  const [activeTab, setActiveTab] = useState("domestic");
  const [page, setPage] = useState(0);

  const domestic = airports.filter(a => a.country === "India");
  const international = airports.filter(a => a.country !== "India");
  const all = airports;

  const getPlaces = () => {
    if (activeTab === "domestic") return domestic;
    if (activeTab === "international") return international;
    return all;
  };

  const places = getPlaces();
  const totalPages = Math.ceil(places.length / ITEMS_PER_PAGE);
  const startIndex = page * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentPlaces = places.slice(startIndex, endIndex);

  const handleNext = () => {
    if (page < totalPages - 1) setPage(page + 1);
  };

  const handlePrev = () => {
    if (page > 0) setPage(page - 1);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setPage(0);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] px-10 py-10">
      <div className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: PRIMARY }}>
            Explore Destinations
          </h1>
          <p className="text-gray-500 mt-2">
            Discover popular domestic and international destinations
          </p>
        </div>
        <div className="flex gap-4 mt-6 md:mt-0">
          {["domestic", "international", "all"].map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className="px-7 py-3 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1"
              style={
                activeTab === tab
                  ? gradientStyle
                  : {
                      background: "#ffffff",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.12)",
                      color: PRIMARY,
                    }
              }
            >
              {tab === "domestic" ? "Domestic" : tab === "international" ? "International" : "All"}
            </button>
          ))}
        </div>
      </div>
      <div className="relative max-w-7xl mx-auto">
        {page > 0 && (
            <button
              onClick={handlePrev}
              className="absolute top-1/2 -left-6 transform -translate-y-1/2 z-10 p-4 rounded-full shadow transition-all duration-300 hover:bg-[#8b1c4a] hover:text-white active:bg-[#5a0f2f]"
              style={{ fontSize: "1 rem" }}
            >
              <FaChevronLeft />
            </button>
          )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
          {currentPlaces.map((place, index) => (
            <div
              key={place.code}
              className="bg-white rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2"
              style={cardShadow(index % 6)}
            >
              <div className="h-64 w-full overflow-hidden">
                <img
                  src={place.image}
                  alt={place.city}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="px-6 py-6 flex flex-col items-center">
                <button
                  className="w-full py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-1"
                  style={gradientStyle}
                >
                  {place.city}
                </button>
                <p className="mt-2 text-xs text-gray-500">{place.country}</p>
              </div>
            </div>
          ))}
        </div>
        {page < totalPages - 1 && (
          <button
            onClick={handleNext}
            className="absolute top-1/2 -right-6 transform -translate-y-1/2 z-10 p-4 rounded-full shadow transition-all duration-300 hover:bg-[#8b1c4a] hover:text-white active:bg-[#5a0f2f]"
            style={{ fontSize: "1 rem" }}
          >
           <FaChevronRight />
          </button>
        )}
      </div>
    </div>
  );
};
export default Explore;
