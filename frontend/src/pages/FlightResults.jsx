import { useLocation, useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import { useMemo, useState, useEffect } from "react";
import { flightApi } from "../api/flights";

const PRIMARY = "#8b1c4a";
const NAVBAR_HEIGHT = "80px";

/* ================= STATIC FLIGHT DATA (OUTSIDE COMPONENT) ================= */

const FLIGHTS = [
  {
    airline: "IndiGo",
    logo: "/airlines/indigo.png",
    departTime: "07:10",
    arriveTime: "08:15",
    duration: "1h 05m",
    stops: "Non Stop",
    price: 4685
  },
  {
    airline: "Air India",
    logo: "/airlines/airindia.png",
    departTime: "08:05",
    arriveTime: "09:10",
    duration: "1h 05m",
    stops: "Non Stop",
    price: 4887
  },
  {
    airline: "Vistara",
    logo: "/airlines/vistara.png",
    departTime: "09:40",
    arriveTime: "10:50",
    duration: "1h 10m",
    stops: "Non Stop",
    price: 5120
  },
  {
    airline: "Akasa Air",
    logo: "/airlines/akasa.png",
    departTime: "11:20",
    arriveTime: "12:30",
    duration: "1h 10m",
    stops: "Non Stop",
    price: 4999
  },
  {
    airline: "SpiceJet",
    logo: "/airlines/spicejet.png",
    departTime: "14:15",
    arriveTime: "15:25",
    duration: "1h 10m",
    stops: "Non Stop",
    price: 4750
  },
  {
    airline: "Go First",
    logo: "/airlines/gofirst.png",
    departTime: "17:40",
    arriveTime: "18:50",
    duration: "1h 10m",
    stops: "Non Stop",
    price: 5250
  }
];

const formatTime = (dt) => {
  if (!dt) return "00:00";
  const d = new Date(dt);
  return d.toTimeString().slice(0, 5);
};

const FlightResults = () => {

  const { state } = useLocation();
  const navigate = useNavigate();

  /* ================= STATES ================= */

  const [sortType, setSortType] = useState("cheapest");
  const [maxPrice, setMaxPrice] = useState(6000);
  const [selectedStops, setSelectedStops] = useState(["Non Stop"]);
  const [selectedAirlines, setSelectedAirlines] = useState([]);
  const [apiFlights, setApiFlights] = useState([]);
  const [connectingFlights, setConnectingFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [useApi, setUseApi] = useState(false);
  const [showConnections, setShowConnections] = useState(false);

  const allFlights = useMemo(() => {
    if (useApi && apiFlights.length > 0) {
      return apiFlights.map((f) => ({
        id: f.id,
        airline: "SkyHigh",
        logo: "/airlines/indigo.png",
        departTime: formatTime(f.departureTime),
        arriveTime: formatTime(f.arrivalTime),
        duration: "1h 05m",
        stops: "Non Stop",
        price: Math.round(f.basePrice),
      }));
    }
    return FLIGHTS;
  }, [useApi, apiFlights]);

  const extractCode = (val) => {
    if (!val) return val;
    const m = val.match(/\(([A-Z]{3})\)/);
    return m ? m[1] : val;
  };

  useEffect(() => {
    if (!state) {
      setLoading(false);
      return;
    }
    const { from, to, depart } = state;
    if (from && to && depart) {
      const source = extractCode(from);
      const destination = extractCode(to);
      
      // Search direct flights
      flightApi
        .search(source, destination, depart)
        .then((data) => {
          setApiFlights(data);
          setUseApi(true);
        })
        .catch(() => setUseApi(false));
      
      // Search connecting flights
      flightApi
        .searchWithConnections(source, destination, depart, true, 240)
        .then((data) => {
          setConnectingFlights(data.filter(c => c.segments.length > 1));
        })
        .catch(() => setConnectingFlights([]))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [state]);

  useEffect(() => {
    if (allFlights.length && !selectedAirlines.length) {
      setSelectedAirlines([...new Set(allFlights.map((f) => f.airline))]);
    }
  }, [allFlights]);

  /* ================= HELPERS ================= */

  const parseDuration = (time) => {
    const parts = time.replace("h", "").replace("m", "").split(" ");
    return parseInt(parts[0]) * 60 + parseInt(parts[1]);
  };

  const parseTimeToMinutes = (time) => {
    const [h, m] = time.split(":");
    return parseInt(h) * 60 + parseInt(m);
  };

  /* ================= FILTER + SORT ================= */

  const processedFlights = useMemo(() => {

    let filtered = allFlights.filter((flight) => {

      const priceCheck = flight.price <= maxPrice;
      const stopCheck = selectedStops.includes(flight.stops);
      const airlineCheck = selectedAirlines.length === 0 || selectedAirlines.includes(flight.airline);

      return priceCheck && stopCheck && airlineCheck;
    });

    if (sortType === "cheapest") {
      filtered.sort((a, b) => a.price - b.price);
    }

    if (sortType === "fastest") {
      filtered.sort(
        (a, b) =>
          parseDuration(a.duration) -
          parseDuration(b.duration)
      );
    }

    if (sortType === "early") {
      filtered.sort(
        (a, b) =>
          parseTimeToMinutes(a.departTime) -
          parseTimeToMinutes(b.departTime)
      );
    }

    return filtered;

  }, [sortType, maxPrice, selectedStops, selectedAirlines, allFlights]);

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="animate-spin w-12 h-12 border-4 border-[#8b1c4a] border-t-transparent rounded-full" />
        <p className="mt-4 text-gray-600">Searching flights...</p>
      </div>
    );
  }

  /* ================= SAFE GUARD ================= */

  if (!state) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-xl font-semibold mb-4">
          No Search Data Found
        </h2>

        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 rounded-lg text-white"
          style={{ backgroundColor: PRIMARY }}
        >
          Back To Home
        </button>
      </div>
    );
  }

  const {
    tripType,
    from,
    to,
    depart,
    returnDate,
    passengers,
    travelClass
  } = state;

  const totalPassengers =
    passengers.adults +
    passengers.children +
    passengers.infants;

  const handleBookNow = (flight) => {
    navigate("/booking", {
      state: {
        ...state,
        selectedFlight: { ...flight, flightId: flight.id || flight.flightNumber }
      }
    });
  };

  const handleBookConnecting = (connectingFlight) => {
    // For connecting flights, use the first segment's flightId
    const firstSegment = connectingFlight.segments[0];
    navigate("/booking", {
      state: {
        ...state,
        selectedFlight: { 
          id: firstSegment.flightId,
          flightId: firstSegment.flightId,
          flightNumber: firstSegment.flightNumber,
          price: connectingFlight.totalPrice,
          isConnecting: true,
          segments: connectingFlight.segments
        }
      }
    });
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  /* ================= UI ================= */

  return (
    <>
      <Navbar />

      <div
        className="bg-[#f5f7fb] min-h-screen pb-20"
        style={{ paddingTop: NAVBAR_HEIGHT }}
      >

        {/* TOP BAR */}

        <div className="bg-white shadow-sm sticky top-20 z-30">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">

            <div>
              <h1 className="font-bold">
                {from} → {to}
              </h1>
              <p className="text-sm text-gray-500">
                {depart}
                {tripType === "round" && ` • Return ${returnDate}`} •{" "}
                {totalPassengers} Traveller(s) • {travelClass}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div
                className="px-4 py-1 rounded-full text-white text-sm font-semibold"
                style={{ backgroundColor: PRIMARY }}
              >
                {processedFlights.length} Direct Flights
              </div>
              {connectingFlights.length > 0 && (
                <div
                  className="px-4 py-1 rounded-full text-sm font-semibold border-2"
                  style={{ 
                    backgroundColor: showConnections ? PRIMARY : "white",
                    color: showConnections ? "white" : PRIMARY,
                    borderColor: PRIMARY
                  }}
                >
                  {connectingFlights.length} Connecting Options
                </div>
              )}
            </div>

          </div>
        </div>

        {/* MAIN GRID */}

        <div className="max-w-7xl mx-auto px-6 mt-6 grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* FILTER PANEL */}

          <div className="bg-white rounded-xl shadow p-5 sticky top-40 h-fit">

            <h3 className="font-bold mb-4">Filters</h3>

            {/* Price */}

            <input
              type="range"
              min="4000"
              max="6000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#8b1c4a]"
            />

            <p className="text-xs mt-2">
              Up to ₹{maxPrice}
            </p>

            {/* Stops */}

            <div className="mt-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={selectedStops.includes("Non Stop")}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedStops(["Non Stop"]);
                    } else {
                      setSelectedStops([]);
                    }
                  }}
                />
                Non Stop
              </label>
            </div>

            {/* Airlines */}

            <div className="mt-4 space-y-1">

              {[...new Set(FLIGHTS.map(f => f.airline))].map((airline, i) => (

                <label key={i} className="flex items-center gap-2 text-sm">

                  <input
                    type="checkbox"
                    checked={selectedAirlines.includes(airline)}
                    onChange={(e) => {

                      if (e.target.checked) {
                        setSelectedAirlines([...selectedAirlines, airline]);
                      } else {
                        setSelectedAirlines(
                          selectedAirlines.filter(a => a !== airline)
                        );
                      }

                    }}
                  />

                  {airline}

                </label>

              ))}

            </div>

          </div>

          {/* RESULTS */}

          <div className="lg:col-span-3 space-y-4">

            {/* SORT BAR */}

            <div className="bg-white p-3 rounded-lg shadow flex justify-between items-center">
              <div className="flex gap-6">
                <button
                  onClick={() => setSortType("cheapest")}
                  className={sortType === "cheapest" ? "text-[#8b1c4a] font-bold" : ""}
                >
                  Cheapest
                </button>

                <button
                  onClick={() => setSortType("fastest")}
                  className={sortType === "fastest" ? "text-[#8b1c4a] font-bold" : ""}
                >
                  Fastest
                </button>

                <button
                  onClick={() => setSortType("early")}
                  className={sortType === "early" ? "text-[#8b1c4a] font-bold" : ""}
                >
                  Early Departure
                </button>
              </div>

              {connectingFlights.length > 0 && (
                <button
                  onClick={() => setShowConnections(!showConnections)}
                  className="text-sm px-4 py-1 rounded-lg border"
                  style={{
                    backgroundColor: showConnections ? PRIMARY : "white",
                    color: showConnections ? "white" : PRIMARY,
                    borderColor: PRIMARY
                  }}
                >
                  {showConnections ? "Show Direct Only" : "Show Connecting Flights"}
                </button>
              )}
            </div>

            {/* FLIGHT CARDS */}

            {!showConnections && processedFlights.map((flight, index) => (

  <motion.div
    key={index}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-6 rounded-xl shadow flex flex-col md:flex-row justify-between items-center gap-6"
  >

    {/* LEFT - Airline */}

    <div className="flex gap-4 items-center w-full md:w-1/4">
      <img
        src={flight.logo}
        alt={flight.airline}
        className="w-12 h-12 object-contain"
      />

      <div>
        <p className="font-semibold">{flight.airline}</p>
        <p className="text-xs text-gray-500">{flight.stops}</p>
      </div>
    </div>

    {/* CENTER - TIMING DETAILS */}

    <div className="flex items-center justify-between w-full md:w-2/4">

      {/* Departure */}

      <div className="text-center">
        <p className="text-lg font-bold">{flight.departTime}</p>
        <p className="text-xs text-gray-500">Departure</p>
      </div>

      {/* Duration + Stops */}

      <div className="flex flex-col items-center px-6">

        <p className="text-xs text-gray-500">{flight.duration}</p>

        <div className="w-20 h-0.5 bg-gray-300 my-1"></div>

        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={{
            backgroundColor: "#fce7f3",
            color: PRIMARY
          }}
        >
          {flight.stops}
        </span>

      </div>

      {/* Arrival */}

      <div className="text-center">
        <p className="text-lg font-bold">{flight.arriveTime}</p>
        <p className="text-xs text-gray-500">Arrival</p>
      </div>

    </div>

    {/* RIGHT - PRICE + ACTION */}

    <div className="text-right w-full md:w-1/4">

      <p className="text-xl font-bold mb-2">
        ₹{flight.price}
      </p>

      <button
        onClick={() => handleBookNow(flight)}
        className="px-5 py-2 rounded text-white font-semibold"
        style={{ backgroundColor: PRIMARY }}
      >
        Book Now
      </button>

    </div>

  </motion.div>

))}

            {/* CONNECTING FLIGHTS */}
            {showConnections && connectingFlights.map((connFlight, index) => (
              <motion.div
                key={`conn-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-xl shadow border-2"
                style={{ borderColor: PRIMARY }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                      Connecting via {connFlight.via}
                    </span>
                    <span className="text-xs text-gray-500">
                      {formatDuration(connFlight.layoverMinutes)} layover
                    </span>
                  </div>
                  <p className="text-xl font-bold text-[#8b1c4a]">
                    ₹{Math.round(connFlight.totalPrice)}
                  </p>
                </div>

                {connFlight.segments.map((segment, segIdx) => (
                  <div key={segIdx} className="mb-4 last:mb-0">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex gap-4 items-center flex-1">
                        <div className="text-center min-w-[80px]">
                          <p className="text-lg font-bold">{formatTime(segment.departureTime)}</p>
                          <p className="text-xs text-gray-500">{segment.source}</p>
                        </div>

                        <div className="flex flex-col items-center flex-1 px-4">
                          <p className="text-xs text-gray-500 mb-1">
                            {formatDuration(connFlight.totalDurationMinutes)}
                          </p>
                          <div className="w-full h-0.5 bg-gray-300"></div>
                          <p className="text-xs font-semibold mt-1 text-[#8b1c4a]">
                            {segment.flightNumber}
                          </p>
                        </div>

                        <div className="text-center min-w-[80px]">
                          <p className="text-lg font-bold">{formatTime(segment.arrivalTime)}</p>
                          <p className="text-xs text-gray-500">{segment.destination}</p>
                        </div>
                      </div>
                    </div>
                    {segIdx < connFlight.segments.length - 1 && (
                      <div className="flex items-center justify-center my-2">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                          <span>Layover at {connFlight.via}: {formatDuration(connFlight.layoverMinutes)}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => handleBookConnecting(connFlight)}
                    className="px-5 py-2 rounded text-white font-semibold"
                    style={{ backgroundColor: PRIMARY }}
                  >
                    Book Connecting Flight
                  </button>
                </div>
              </motion.div>
            ))}

            {showConnections && connectingFlights.length === 0 && (
              <div className="bg-white p-8 rounded-xl shadow text-center">
                <p className="text-gray-500">No connecting flights available</p>
              </div>
            )}

          </div>

        </div>

      </div>
    </>
  );
};

export default FlightResults;
