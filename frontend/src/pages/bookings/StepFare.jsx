import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const StepFare = ({ bookingData, setBookingData, nextStep }) => {

  const [selectedFare, setSelectedFare] = useState(null);
  const [loading, setLoading] = useState(false);

  const fares = [
    {
      id: "saver",
      name: "Saver",
      price: 11373,
      tag: "Cheapest",
      highlight: false,
      features: ["Cabin Bag 7kg", "No Meals", "Non-Refundable"],
    },
    {
      id: "flex",
      name: "Flex",
      price: 12436,
      tag: "Recommended",
      highlight: true,
      features: ["Cabin + 15kg Check-in", "Free Meal", "Low Cancellation Fee"],
    },
    {
      id: "premium",
      name: "Premium",
      price: 14364,
      tag: "Premium",
      highlight: false,
      features: ["Priority Boarding", "Extra Legroom", "Fully Refundable"],
    },
  ];

  const handleSelect = (fare) => {

    if (loading) return;

    setLoading(true);
    setSelectedFare(fare.id);

    setTimeout(() => {
      setBookingData({
        ...bookingData,
        baseFare: fare.price,
        fareType: fare.name
      });

      nextStep();
      setLoading(false);
    }, 350); // airline-style micro delay
  };

  return (
    <div className="max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-[#8b1c4a]">
          Select Your Fare Type
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Choose flexibility level that fits your travel needs
        </p>
      </div>

      {/* Fare Cards */}
      <div className="grid md:grid-cols-3 gap-8">

        {fares.map((fare, i) => {

          const isActive = selectedFare === fare.id;

          return (

            <motion.div
              key={fare.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-xl border overflow-hidden bg-white
              ${fare.highlight ? "border-green-500 shadow-xl" : "border-gray-200"}
              ${isActive ? "ring-2 ring-[#8b1c4a]" : ""}
              `}
            >

              {/* Badge */}
              <div
                className={`absolute top-4 right-4 text-xs px-3 py-1 rounded-full font-semibold
                ${fare.highlight
                    ? "bg-green-100 text-green-700"
                    : "bg-[#8b1c4a]/10 text-[#8b1c4a]"}`}
              >
                {fare.tag}
              </div>

              {/* Card Content */}
              <div className="p-6 flex flex-col h-full">

                <h3 className="font-bold text-lg mb-2">
                  {fare.name} Fare
                </h3>

                <p className="text-3xl font-bold text-[#8b1c4a] mb-4">
                  ₹{fare.price.toLocaleString()}
                </p>

                <ul className="space-y-2 text-sm text-gray-600 flex-1">
                  {fare.features.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-green-500 font-bold">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  disabled={loading}
                  onClick={() => handleSelect(fare)}
                  className={`mt-6 w-full py-3 rounded-lg font-semibold transition
                  ${fare.highlight
                      ? "bg-green-600 hover:bg-green-700 text-white"
                      : "bg-[#8b1c4a] hover:bg-[#73163d] text-white"}
                  ${loading && isActive ? "opacity-70 cursor-not-allowed" : ""}
                  `}
                >
                  {isActive && loading ? "Processing..." : "Select Fare"}
                </button>

              </div>

            </motion.div>

          );
        })}

      </div>

      {/* Trust Footer */}
      <div className="mt-10 text-center text-xs text-gray-400">
        PCI DSS Secured · No Hidden Charges · Free Fare Hold 10 Minutes · Airline Certified
      </div>

    </div>
  );
};

export default StepFare;
