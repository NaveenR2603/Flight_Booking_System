import { useState, useRef, useEffect } from "react";
import "../styles/home.css";
import { airports } from "../data/airports";
import { FaPlaneDeparture, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

import london from "../assets/destinations/london.jpg"
import guangzhou from "../assets/destinations/guangzhou.jpg"
import athens from "../assets/destinations/athens.jpg";
import amsterdam from "../assets/destinations/amsterdam.jpg";
import manchester from "../assets/destinations/Manchester.jpg"
import fujairah from "../assets/destinations/Fujairah.jpg"
import  krabi from "../assets/destinations/krabi.jpg"
import seychelles from "../assets/destinations/Seychelles.jpg"
import goa from "../assets/destinations/Goa.jpg"
import jaipur from "../assets/destinations/Jaipur.jpg"
import kochi from "../assets/destinations/kochi.jpg"
import udaipur from "../assets/destinations/udaipur.jpg"
import leh from "../assets/destinations/leh.jpg"
import varanasi from "../assets/destinations/varanasi.jpg"
import Footer from "./Footer";
import StatsSection from "./StatsSection";
import DocumentCarousel from "./DocumentCarousel";

const destinations = [
  { name: "London", image: london },
  { name: "Guangzhou", image: guangzhou },
  { name: "Athens", image: athens },
  { name: "Amsterdam", image: amsterdam },
  { name: "Manchester", image: manchester },
  { name: "Fujairah", image: fujairah },
  { name: "Krabi", image: krabi },
  { name: "Seychelles", image: seychelles },
  { name: "Goa", image: goa },
  { name: "Jaipur", image: jaipur },
  { name: "Kochi", image: kochi },
  { name: "Udaipur", image: udaipur },
  { name: "Leh", image: leh },
  { name: "Varanasi", image: varanasi }
];
const today = new Date().toISOString().split("T")[0];

const mostVisitedPlaces = [
  { name: "Dubai", image: "/Explore/Abudhabi.jpg" },
  { name: "London", image: london },
  { name: "Goa", image: goa },
  { name: "Kochi", image: "/Explore/kochi.jpg" },
  { name: "Bangkok", image: krabi },
  { name: "Delhi", image: "/Explore/Delhi.jpg"},
];

const destinedPlaces = [
  { name: "Seychelles", image: seychelles },
  { name: "Athens", image: athens },
  { name: "Leh", image: leh },
  { name: "Varanasi", image: varanasi },
  { name: "Paris", image: "/Explore/Paris.jpg" },
];


const Home = () => {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState("oneway");
  const [routes, setRoutes] = useState([
    { from: "", to: "", depart: "" },
  ]);
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [travelClass, setTravelClass] = useState("Economy");
  const [showPassengerBox, setShowPassengerBox] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const totalPassengers =
    passengers.adults + passengers.children + passengers.infants;
  const singleToRef = useRef(null);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const multiToRefs = useRef([]);

  const [singleTrip, setSingleTrip] = useState({
  from: "",
  to: "",
  depart: "",
  return: ""
});

  const addRoute = () => {
  if (routes.length >= 5) return;
  setRoutes([
    ...routes,
    { from: "", to: "", depart: "" }
  ]);
};

 const removeRoute = (index) => {
  if (routes.length === 1) return;

  setRoutes(routes.filter((_, i) => i !== index));
};

  const swapLocations = (index) => {
  const updated = [...routes];
  [updated[index].from, updated[index].to] = [
    updated[index].to,
    updated[index].from
  ];
  setRoutes(updated);
};

const filterFromAirportsMulti = (query) => {
  return airports.filter((a) =>
    `${a.city} (${a.code})`.toLowerCase().includes(query.toLowerCase())
  );
};

const filterToAirportsMulti = (query, fromValue) => {
  return airports.filter(
    (a) =>
      `${a.city} (${a.code})`.toLowerCase().includes(query.toLowerCase()) &&
      `${a.city} (${a.code})` !== fromValue
  );
};

const swapSingleTrip = () => {
  if (!singleTrip.from || !singleTrip.to) return;
  setSingleTrip({
    ...singleTrip,
    from: singleTrip.to,
    to: singleTrip.from
  });
};
const scrollRef = useRef(null);
  const scroll = (direction) => {
    scrollRef.current.scrollBy({
      left: direction === "right" ? 300 : -300,
      behavior: "smooth"
    });
  };

  useEffect(() => {
  const handleOutsideClose = (e) => {
    if (!e.target.closest(".airport-field")) {
      setActiveDropdown(null);
    }

    if (!e.target.closest(".passenger-field")) {
      setShowPassengerBox(false);
    }
  };
  document.addEventListener("click", handleOutsideClose);
  document.addEventListener("contextmenu", handleOutsideClose);
  return () => {
    document.removeEventListener("click", handleOutsideClose);
    document.removeEventListener("contextmenu", handleOutsideClose);
  };
}, []);

useEffect(() => {
  const escClose = (e) => {
    if (e.key === "Escape") {
      setActiveDropdown(null);
      setShowPassengerBox(false);
    }
  };

  window.addEventListener("keydown", escClose);
  return () => window.removeEventListener("keydown", escClose);
}, []);

const handleKeyNav = (e, list, onSelect) => {
  if (!list.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    setHighlightIndex((prev) =>
      prev < list.length - 1 ? prev + 1 : 0
    );
  }
  if (e.key === "ArrowUp") {
    e.preventDefault();
    setHighlightIndex((prev) =>
      prev > 0 ? prev - 1 : list.length - 1
    );
  }
  if (e.key === "Enter") {
    e.preventDefault();
    onSelect(list[highlightIndex]);
  }
};
const handleSearch = () => {
  const total = passengers.adults + passengers.children + passengers.infants;
  localStorage.setItem("passengers", total);
  localStorage.setItem("travelClass", travelClass);
  if (tripType !== "multicity") {
    if (!singleTrip.from || !singleTrip.to || !singleTrip.depart) {
      alert("Please fill all required fields");
      return;
    }
    if (singleTrip.depart < today) {
  alert("Please select a valid future departure date");
  return;
  }
    navigate("/flights", {
      state: {
        tripType,
        from: singleTrip.from,
        to: singleTrip.to,
        depart: singleTrip.depart,
        returnDate: singleTrip.return,
        passengers,
        travelClass
      }
    });

  } else {

    if (tripType === "multicity") {

  const validRoutes = routes.filter(
    r => r.from && r.to && r.depart
  );

  if (validRoutes.length < 2) {
    alert("Add at least 2 routes");
    return;
  }

  const invalidDate = validRoutes.some(
    (r) => r.depart < today
  );

  if (invalidDate) {
    alert("One or more routes have invalid past dates");
    return;
  }

  navigate("/results", {
    state: {
      tripType,
      routes: validRoutes,
      passengers,
      travelClass
    }
  });

  return;
    }
  }
};
const handleViewAll = () => {
  navigate("/explore");
};

  return (
       <div className="home-wrapper bg-[#f5f7fa] min-h-screen font-inter">
      <div className="relative bg-linear-to-r from-[#5a0f2f] via-[#8b1c4a] to-[#2a0a1a] pt-12 pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center relative z-10">
  <motion.div 
    initial={{ opacity: 0, x: -30 }}
    animate={{ opacity: 1, x: 0 }}
    className="text-white text-left"
  >
    <span className=" font-bold tracking-widest uppercase text-xs">
      Premium Flight Booking
    </span> 
    <h1 className="text-pink-300 text-4xl md:text-6xl font-extrabold leading-tight mt-4"  >
      Fly Beyond Limits with <br />
      <span className="text-white">SkyHigh</span>
    </h1>
    {/* <p className="text-white/90 mt-6 text-lg max-w-lg leading-relaxed">
      Experience seamless travel with smarter routes and world-class service. 
      Discover your next destination with the touch of a button.
    </p> */}
  </motion.div>
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className="hidden lg:flex items-center justify-end h-full"
  >
    <img 
      src="/Explore/flight.png" 
      alt="SkyHigh Flight" 
      className="w-full max-w-xl -mr-16 object-contain drop-shadow-2xl"
    />
  </motion.div>
</div>
      </div>
        <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
          <div className="trip-type flex gap-6 mb-4 border-b border-gray-50 pb-3">
          {["oneway", "round", "multicity"].map((type) => (
          <label className="radio-option" key={type}>
          <input
          type="radio"
          name="tripType"
          checked={tripType === type}
          onChange={() => setTripType(type)}
          />
        <span className="custom-radio"></span>
        <span className="radio-text">
          {type === "oneway"
          ? "One Way"
          : type === "round"
          ? "Round Trip"
          : "Multi City"}
        </span>
      </label>
      ))}
      </div>
        {tripType !== "multicity" && (
          <div className={`search-row single ${tripType}`}>
            <div className="from-to-group">
                <div className="field">
                  <div className="field airport-field"
                   onClick={(e) => e.stopPropagation()}
                  >
                  <span className="label">From</span>
                  <input
                  placeholder="Select City/Airport"
                    value={singleTrip.from}
                    onFocus={() => setActiveDropdown("single-from")}
                    onChange={(e) => {
                      setSingleTrip({
                        ...singleTrip,
                        from: e.target.value,
                      });
                    }}
                  />
                  {activeDropdown === "single-from" && (
                  <ul className="airport-dropdown"
                   onClick={(e) => e.stopPropagation()}
                  >
                    {airports.map((a,index) => (
                      <li
                          key={a.code}
                          className={index === highlightIndex ? "active" : ""}
                          onClick={() => {
                            setSingleTrip({
                              ...singleTrip,
                              from: `${a.city} (${a.code})`,
                              to: ""
                            });

                            setActiveDropdown("single-to");

                            setTimeout(() => {
                              singleToRef.current?.focus();
                            }, 0);
                          }}
                        >
                        <FaPlaneDeparture className="airport-icon" />
                        <div className="airport-text">
                          <strong>{a.city} ({a.code})</strong>
                          <span>{a.name}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                </div>
                </div>
                <button
                  type="button"
                  className="swap-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    swapSingleTrip();
                  }}
                >
                  ⇄
                </button>
                <div className="field">
                  <div className="field airport-field"
                   onClick={(e) => e.stopPropagation()}
                  >
                  <span className="label">To</span>
                  <input
                  placeholder="Select City/Airport"
                    ref={singleToRef}
                    value={singleTrip.to}
                    onFocus={() => setActiveDropdown("single-to")}
                    onKeyDown={(e) =>
                      handleKeyNav(
                        e,
                        airports.filter((a) => {
                          const label = `${a.city} (${a.code})`;
                          return (
                            label.toLowerCase().includes(singleTrip.to.toLowerCase()) &&
                            label !== singleTrip.from
                          );
                        }),
                        (selected) => {
                          setSingleTrip({
                            ...singleTrip,
                            to: `${selected.city} (${selected.code})`
                          });
                          setActiveDropdown(null);
                        }
                      )
                    }
                    onChange={(e) =>
                      setSingleTrip({ ...singleTrip, to: e.target.value })
                    }
                  />
                  {activeDropdown === "single-to" && singleTrip.from && (
                  <ul className="airport-dropdown"
                   onClick={(e) => e.stopPropagation()}
                  >
                    {airports
                      .filter((a) => {
                        const label = `${a.city} (${a.code})`;
                        return (
                          label.toLowerCase().includes(singleTrip.to.toLowerCase()) &&
                          label !== singleTrip.from
                        );
                      })
                      .map((a) => (
                        <li
                          key={a.code}
                          onClick={() => {
                            setSingleTrip({
                              ...singleTrip,
                              to: `${a.city} (${a.code})`
                            });
                            setActiveDropdown(null);
                          }}
                        >
                          <FaPlaneDeparture className="airport-icon" />
                          <div className="airport-text">
                            <strong>{a.city} ({a.code})</strong>
                            <span>{a.name}</span>
                          </div>
                        </li>
                      ))}
                  </ul>
                )}
                </div>
                </div>
              </div>
            <div className="field">
              <span className="label">Departure</span>
              <input
              type="date"
              min={today}
              value={singleTrip.depart}
              onChange={(e) => {
                const selectedDate = e.target.value;

                setSingleTrip({
                  ...singleTrip,
                  depart: selectedDate,
                  return: singleTrip.return && singleTrip.return < selectedDate
                    ? ""
                    : singleTrip.return
                });
              }}
            />
            </div>
            {tripType === "round" && (
              <div className="field">
                <span className="label">Return</span>
                <input
                type="date"
                min={singleTrip.depart || today}
                value={singleTrip.return}
                onChange={(e) =>
                  setSingleTrip({ ...singleTrip, return: e.target.value })
                }
              />
              </div>
            )}
            <div
              className="field passenger-field"
              onClick={() => setShowPassengerBox(!showPassengerBox)}
            >
              <span className="label">Travellers & Class</span>
              <input
                readOnly
                value={`${totalPassengers} Passenger${
                  totalPassengers > 1 ? "s" : ""
                }, ${travelClass}`}
              />
              {showPassengerBox && (
                <div
                  className="passenger-box"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="section">
                    <h4>Passengers</h4>
                    {[
                      { key: "adults", label: "Adults", note: " 12+ years" },
                      { key: "children", label: "Children", note: " 2–11 years" },
                      { key: "infants", label: "Infants", note: " Below 2 years" },
                    ].map(({ key, label, note }) => (
                      <div className="row" key={key}>
                        <div className="row-left">
                          <span className="title">{label}</span>
                          <span className="sub">{note}</span>
                        </div>

                        <div className="counter">
                          <button
                            onClick={() =>
                              setPassengers({
                                ...passengers,
                                [key]: Math.max(0, passengers[key] - 1),
                              })
                            }
                          >
                            −
                          </button>
                          <span className="count">{passengers[key]}</span>
                          <button
                            onClick={() =>
                              setPassengers({
                                ...passengers,
                                [key]: passengers[key] + 1,
                              })
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="section">
                    <h4>Class</h4>
                    {[
                      "Economy",
                      "Premium Economy",
                      "Business",
                      "First Class",
                    ].map((cls) => (
                      <label className="class-row" key={cls}>
                        <input
                          type="radio"
                          checked={travelClass === cls}
                          onChange={() => setTravelClass(cls)}
                        />
                        <span>{cls}</span>
                      </label>
                    ))}
                  </div>
                  <button
                    className="done-btn"
                    onClick={() => setShowPassengerBox(false)}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
            <button className="search-btn small" onClick={handleSearch}>Search</button>
          </div>
        )}
        {tripType === "multicity" && (
          <>
            {routes.map((route, index) => (
              <div className="search-row multi" key={index}>
                <div className="from-to-group">
                  <div className="field">
                    <div className="field airport-field">
                    <span className="label">From</span>
                    <input
                    placeholder="Select City/Airport"
                      value={route.from}
                      onFocus={() => setActiveDropdown(`from-${index}`)}
                      onChange={(e) => {
                        const updated = [...routes];
                        updated[index].from = e.target.value;
                        updated[index].to = ""; 
                        setRoutes(updated);
                        setActiveDropdown(`from-${index}`);
                      }}
                    />
                    {activeDropdown === `from-${index}` && (
                    <ul className="airport-dropdown">
                      {filterFromAirportsMulti(route.from).map((a) => (
                        <li
                            key={a.code}
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={() => {
                              const updated = [...routes];
                              updated[index].from = `${a.city} (${a.code})`;
                              updated[index].to = "";
                              setRoutes(updated);
                              setActiveDropdown(`to-${index}`);
                              setTimeout(() => {
                                multiToRefs.current[index]?.focus();
                              }, 0);
                            }}
                          >
                          <FaPlaneDeparture className="airport-icon" />
                          <div className="airport-text">
                            <strong>{a.city} ({a.code})</strong>
                            <span>{a.name}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                  </div>
                  </div>
                  <button
                    type="button"
                    className="swap-btn"
                    onClick={() => swapLocations(index)}
                  >
                    ⇄
                  </button>
                  <div className="field">
                    <div className="field airport-field"
                    onMouseDown={(e) => e.stopPropagation()}
                    >
                    <span className="label">To</span>
                    <input
                    placeholder="Select City/Airport"
                      ref={(el) => (multiToRefs.current[index] = el)}
                      value={route.to}
                      onFocus={() => setActiveDropdown(`to-${index}`)}
                      onChange={(e) => {
                        const updated = [...routes];
                        updated[index].to = e.target.value;
                        setRoutes(updated);
                        setActiveDropdown(`to-${index}`);
                      }}
                    />
                    {activeDropdown === `to-${index}` && (
                    <ul className="airport-dropdown">
                      {filterToAirportsMulti(route.to, route.from).map((a) => (
                        <li
                            key={a.code}
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={() => {
                              const updated = [...routes];
                              updated[index].to = `${a.city} (${a.code})`;
                              setRoutes(updated);
                              setActiveDropdown(null); 
                            }}
                          >
                          <FaPlaneDeparture className="airport-icon" />
                          <div className="airport-text">
                            <strong>{a.city} ({a.code})</strong>
                            <span>{a.name}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                  </div>
                  </div>
                </div>
                <div className="field">
                  <span className="label">Departure</span>
                <input
                  type="date"
                  min={today}
                  value={route.depart}
                  onChange={(e) => {
                    const updated = [...routes];
                    updated[index].depart = e.target.value;
                    setRoutes(updated);
                  }}
                />
                </div>
                <div className="remove-btn">
                  {routes.length > 1 && (
                    <button onClick={() => removeRoute(index)}>−</button>
                  )}
                </div>
              </div>
            ))}
            <div className="multi-actions">
              <button className="add-route search-btn small" onClick={addRoute} disabled={routes.length >= 5}>
                + Add flight
              </button>
              <button className="search-btn small" onClick={handleSearch}><span>Search</span></button>
            </div>
          </>
        )}
      </div>
    </div>
      <section className="destinations-section">
        <div className="dest-header">
          <h2>New Destinations</h2>
          <button className="view-all"
          onClick={handleViewAll}
          >View All</button>
        </div>
        <div className="dest-wrapper">
          <button className="scroll-btn left" onClick={() => scroll("left")}>
            <FaChevronLeft />
          </button>
          <div className="dest-scroll" ref={scrollRef}>
            {destinations.map((d, i) => (
              <div className="dest-card" key={i}>
                <div className="image-wrap">
                  <img src={d.image} alt={d.name}/>
                  {d.isNew && <span className="new-badge">New</span>}
                </div>
                <p>{d.name}</p>
              </div>
            ))}
          </div>
          <button className="scroll-btn right" onClick={() => scroll("right")}>
            <FaChevronRight />
          </button>
        </div>
      </section>
      <section className="destination-rail">
  <h2 className="rail-title">Most Visited Places</h2>
  <div className="rail-container">
    {mostVisitedPlaces.map((place, index) => (
      <div className="rail-card" key={index}>
        <img src={place.image} alt={place.name} />
        <div className="rail-name">
          {place.name}
        </div>
      </div>
    ))}
  </div>
</section>
<section className="destination-rail">
  <h2 className="rail-title">Destined Visited Places</h2>
  <div className="rail-container">
    {destinedPlaces.map((place, index) => (
      <div className="rail-card" key={index}>
        <img src={place.image} alt={place.name} />
        <div className="rail-name">
          {place.name}
        </div>
      </div>
    ))}
  </div>
</section>
      <DocumentCarousel />
      <StatsSection/>
      <Footer/>
    </div>
  );
};

export default Home;