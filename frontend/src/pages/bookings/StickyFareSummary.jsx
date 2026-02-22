import React, { useMemo } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const PRIMARY = "#8b1c4a";

const StickyFareSummary = ({ bookingData, currentStep }) => {

  const {
    baseFare = 0,
    extras = 0,
    seatPrice = 0,
    passengers = 1
  } = bookingData;

  const {
    baseTotal,
    seatTotal,
    extrasTotal,
    airportFee,
    gst,
    grandTotal
  } = useMemo(() => {

    const baseTotal = baseFare * passengers;

    const seatTotal = seatPrice; 
    // seatPrice already aggregated in seat selection step

    const extrasTotal = extras * passengers;

    const airportFee = Math.round(baseTotal * 0.05); // Airport usage fee (5%)

    const gst = Math.round((baseTotal + airportFee) * 0.12); // Govt tax (12%)

    const grandTotal =
      baseTotal +
      seatTotal +
      extrasTotal +
      airportFee +
      gst;

    return {
      baseTotal,
      seatTotal,
      extrasTotal,
      airportFee,
      gst,
      grandTotal
    };

  }, [baseFare, seatPrice, extras, passengers]);

  /* ================= CURRENCY FORMAT ================= */

  const format = (amount) =>
    amount.toLocaleString("en-IN");

  return (

    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      className="sticky top-24 h-fit bg-white rounded-xl shadow-xl border p-6"
    >

      {/* HEADER */}

      <div className="flex justify-between items-center mb-4">

        <h3 className="text-lg font-bold text-[#8b1c4a]">
          Fare Summary
        </h3>

        <span className="text-xs text-gray-400">
          Incl. taxes
        </span>

      </div>

      {/* BREAKDOWN */}

      <div className="space-y-3 text-sm">

        <div className="flex justify-between">
          <span>
            Base Fare × {passengers}
          </span>
          <span>₹ {format(baseTotal)}</span>
        </div>

        <div className="flex justify-between">
          <span>Airport Fee</span>
          <span>₹ {format(airportFee)}</span>
        </div>

        <div className="flex justify-between">
          <span>Government Taxes (GST)</span>
          <span>₹ {format(gst)}</span>
        </div>

        {extrasTotal > 0 && (
          <div className="flex justify-between">
            <span>
              Flexibility Protection × {passengers}
            </span>
            <span>₹ {format(extrasTotal)}</span>
          </div>
        )}

        {seatTotal > 0 && (
          <div className="flex justify-between">
            <span>Seat Selection</span>
            <span>₹ {format(seatTotal)}</span>
          </div>
        )}

        <hr className="my-3" />

        {/* TOTAL */}

        <div className="flex justify-between font-bold text-lg">

          <span>Total Payable</span>

          <span className="text-green-600">
            ₹ {format(grandTotal)}
          </span>

        </div>

      </div>

      {/* STEP STATUS */}

      <div className="mt-6">

        <div
          className={`text-center py-2 rounded-lg text-sm font-semibold
          ${currentStep === 4
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"}`}
        >

          {currentStep === 4
            ? "Ready For Secure Payment"
            : "Complete Booking Steps"}

        </div>

      </div>

      {/* DISCLAIMER */}

      <div className="mt-4 text-xs text-gray-400 leading-relaxed">

        Final amount may vary based on seat availability,
        fare rules and airline surcharges.

      </div>

    </motion.div>

  );
};

export default StickyFareSummary;
