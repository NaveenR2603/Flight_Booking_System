import { useState } from "react";
import { FaPlane, FaChair } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";


const TOTAL_ROWS = 22;
const EXIT_ROWS = [9, 15];

const SEAT_LAYOUT = ["A", "B", "C", "", "D", "E", "F"];

const OCCUPIED = ["2A", "3C", "5D", "7B", "10E", "14F", "18C"];

const BASE_PRICE = 250;

// ================= ENTERPRISE CABIN CONFIG =================

const CABINS = {
  "First Class": {
    start: 1,
    end: 3,
    color: "bg-purple-600",
    multiplier: 3,
    seatWidth: "w-[52px]",
    legroom: "Extra Large"
  },
  "Business": {
    start: 4,
    end: 7,
    color: "bg-indigo-600",
    multiplier: 2.2,
    seatWidth: "w-[44px]",
    legroom: "Large"
  },
  "Premium Economy": {
    start: 8,
    end: 12,
    color: "bg-blue-600",
    multiplier: 1.6,
    seatWidth: "w-[38px]",
    legroom: "Medium"
  },
  "Economy": {
    start: 13,
    end: 22,
    color: "bg-green-600",
    multiplier: 1,
    seatWidth: "w-[32px]",
    legroom: "Standard"
  }
};

// ================= HELPERS =================

const getSeatType = (col) => {
  if (["A", "F"].includes(col)) return "Window";
  if (["C", "D"].includes(col)) return "Aisle";
  return "Middle";
};

const getCabin = (row) =>
  Object.keys(CABINS).find((c) => {
    const { start, end } = CABINS[c];
    return row >= start && row <= end;
  });

// ================= COMPONENT =================

export default function SeatSelection({
  bookingData,
  setBookingData,
  nextStep
}) {


  const passengers =
    Number(localStorage.getItem("passengers")) || 1;

  const selectedClass =
    localStorage.getItem("travelClass") || "Economy";

  const [activePassenger, setActivePassenger] = useState(1);
  const [seatMap, setSeatMap] = useState({});
  const [hoverSeat, setHoverSeat] = useState(null);

  // ================= SELECT =================

  const handleSeatSelect = (seatId, row, col) => {

    const cabin = getCabin(row);

    if (OCCUPIED.includes(seatId)) return;

    if (cabin !== selectedClass) {
      alert(`Only ${selectedClass} cabin allowed`);
      return;
    }

    if (
      Object.values(seatMap).some(
        (s) => s.seatId === seatId
      )
    )
      return;

    const type = getSeatType(col);

    let price = BASE_PRICE;

    if (type === "Window") price += 120;
    if (type === "Aisle") price += 80;
    if (EXIT_ROWS.includes(row)) price += 150;

    price = Math.round(
      price * CABINS[cabin].multiplier
    );

    const updated = {
      ...seatMap,
      [activePassenger]: {
        seatId,
        cabin,
        price,
        type
      }
    };

    setSeatMap(updated);

    if (activePassenger < passengers)
      setActivePassenger((p) => p + 1);
  };

  const total = Object.values(seatMap).reduce(
    (s, v) => s + v.price,
    0
  );

  const handleContinue = () => {

  if (Object.keys(seatMap).length !== passengers) {
    alert("Please assign seats for all passengers");
    return;
  }

  const selectedSeats = Object.values(seatMap);

  const seatTotal = selectedSeats.reduce(
    (sum, seat) => sum + seat.price,
    0
  );

  setBookingData({
    ...bookingData,
    selectedSeats,
    seatPrice: seatTotal
  });

  nextStep();
};


  return (

    <div className="min-h-screen bg-linear-to-b from-sky-100 to-white">

      {/* HEADER */}

      <div className="bg-white shadow p-4 flex justify-between items-center">

        <div className="flex items-center gap-2">
          <FaPlane className="text-blue-600" />
          <span className="font-semibold">
            Seat Selection — {selectedClass}
          </span>
        </div>

        <div className="font-semibold">
          Passenger {activePassenger}/{passengers}
        </div>

      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-6 p-6">

        {/* ================= AIRCRAFT ================= */}

        <div className="lg:col-span-2">

          {/* Aircraft Nose */}

          {/* ================= AIRCRAFT FRAME ================= */}

<div className="flex justify-center">

  <div className="relative w-full max-w-105">

    {/* ===== NOSE CONE ===== */}

    <div className="relative flex justify-center">

      <div
        className="
        w-70 h-22.5
        bg-white
        rounded-t-[140px]
        shadow-xl
        border
        "
      />

      {/* Cockpit Window */}

      <div
        className="
        absolute top-8
        w-14 h-6
        bg-sky-200
        rounded-full
        opacity-70
        "
      />

    </div>

    {/* ===== FRONT CONNECTOR ===== */}

    <div
      className="
      mx-auto
      w-[320px]
      h-6
      bg-white
      shadow-inner
      rounded-b-[60%]
      "
    />

    {/* ===== MAIN CABIN BODY ===== */}

    <div
      className="
      bg-white
      shadow-2xl
      px-6 py-6
      rounded-xl
      border
      "
    >

            {Array.from({ length: TOTAL_ROWS }).map((_, i) => {

              const row = i + 1;
              const cabin = getCabin(row);
              const allowed = cabin === selectedClass;

              return (

                <div key={row} className="mb-2">

                  {/* Cabin Divider */}

                  {Object.values(CABINS).some(
                    (c) => c.start === row
                  ) && (

                      <div className="text-center text-xs font-bold text-gray-500 mb-2">

                        {cabin.toUpperCase()} CABIN

                      </div>
                    )}

                  <div className="flex items-center gap-2">

                    <span className="w-6 text-xs text-gray-400">
                      {row}
                    </span>

                    {SEAT_LAYOUT.map((col, idx) => {

                      if (!col)
                        return <div key={idx} className="w-6" />;

                      const seatId = `${row}${col}`;
                      const occupied = OCCUPIED.includes(seatId);

                      const selected = Object.values(seatMap)
                        .some((s) => s.seatId === seatId);

                      const seatType = getSeatType(col);

                      return (

                        <div key={seatId} className="relative">

                          <motion.button
                            whileTap={{ scale: 0.85 }}
                            onMouseEnter={() =>
                              setHoverSeat({
                                seatId,
                                row,
                                col,
                                cabin,
                                type: seatType
                              })
                            }
                            onMouseLeave={() => setHoverSeat(null)}
                            onClick={() =>
                              handleSeatSelect(seatId, row, col)
                            }
                            disabled={occupied || !allowed}
                            className={`
                              h-9 ${CABINS[cabin].seatWidth}
                              rounded-md text-xs font-bold transition
                              ${occupied && "bg-red-400 text-white"}
                              ${selected && "bg-green-500 text-white"}
                              ${!occupied && allowed && !selected &&
                              "bg-gray-200 hover:bg-blue-600 hover:text-white"}
                              ${!allowed && "opacity-30 cursor-not-allowed"}
                            `}
                          >
                            {col}
                          </motion.button>

                          {/* TOOLTIP */}

                          {hoverSeat?.seatId === seatId && (

                            <div className="absolute z-50 -top-20 left-1/2 -translate-x-1/2 bg-black text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">

                              <div className="font-semibold">
                                Seat {seatId}
                              </div>

                              <div>{cabin}</div>
                              <div>{seatType}</div>

                              <div>
                                Legroom: {CABINS[cabin].legroom}
                              </div>

                            </div>
                          )}

                        </div>

                      );

                    })}

                  </div>

                </div>

              );

            })}

              </div>

    {/* ===== REAR CONNECTOR ===== */}

    <div
      className="
      mx-auto
      w-[320px]
      h-6
      bg-white
      shadow-inner
      rounded-t-[60%]
      "
    />

    {/* ===== TAIL CONE ===== */}

    <div className="relative flex justify-center">

      <div
        className="
        w-65 h-17.5
        bg-white
        rounded-b-[130px]
        shadow-xl
        border
        "
      />

    </div>

  </div>

</div>


          {/* Aircraft Tail */}

          <div className="mx-auto w-56 h-10 bg-white rounded-b-full shadow-md mt-2" />

        </div>

        {/* ================= SUMMARY ================= */}

        <div className="bg-white shadow-lg rounded-xl p-6 sticky top-24 h-fit">

          <h3 className="font-semibold mb-4">
            Seat Summary
          </h3>

          {Object.entries(seatMap).map(([p, s]) => (

            <div key={p} className="flex justify-between text-sm mb-2">

              <span>P{p}</span>
              <span>{s.seatId}</span>

            </div>

          ))}

          <hr className="my-3" />

          <div className="flex justify-between font-bold text-lg">

            <span>Total</span>
            <span className="text-green-600">
              ₹ {total}
            </span>

          </div>

          <button
            onClick={handleContinue}
            disabled={Object.keys(seatMap).length !== passengers}
            className={`
              w-full mt-4 py-3 rounded-lg font-semibold
              ${Object.keys(seatMap).length === passengers
                ? "bg-[#8b1c4a] text-white hover:bg-[#72153d]"
                : "bg-gray-300 text-gray-500"}
            `}
          >
            Continue To Payment
          </button>

        </div>

      </div>

    </div>

  );
}
