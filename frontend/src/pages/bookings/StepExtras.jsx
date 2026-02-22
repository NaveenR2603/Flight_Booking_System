import { useState } from "react";
import { ShieldCheck, RefreshCcw, Star } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const PRIMARY = "#8b1c4a";

const StepExtras = ({ bookingData, setBookingData, nextStep, prevStep }) => {

  const [selected, setSelected] = useState(bookingData.extras || 0);
  const [loading, setLoading] = useState(false);

  const passengerCount = bookingData.passengers || 1;

  const extrasOptions = [
    {
      id: "standard",
      title: "Standard Protection",
      price: 0,
      description: "Basic airline fare rules apply",
      badge: null,
      icon: ShieldCheck,
      features: [
        "Standard airline cancellation charges",
        "Date change with penalty",
        "Standard baggage rules",
      ],
    },
    {
      id: "flexiplus",
      title: "Flexi Plus Protection",
      price: 1616,
      description: "Recommended for flexible travelers",
      badge: "Most Popular",
      icon: RefreshCcw,
      features: [
        "Unlimited free date change",
        "Zero cancellation penalty window",
        "Priority airline support",
        "Refund protection insurance",
        "Seat rescheduling waiver",
      ],
    },
  ];

  const handleSelect = (price) => {
    setSelected(price);
    setBookingData({
      ...bookingData,
      extras: price
    });
  };

  const handleContinue = () => {

    if (loading) return;

    setLoading(true);

    setTimeout(() => {
      nextStep();
      setLoading(false);
    }, 300);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">

      {/* HEADER */}

      <div className="border-b pb-6 mb-8">
        <h2 className="text-2xl font-bold text-[#8b1c4a]">
          Travel Protection & Flexibility
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Protect your trip against unexpected changes and cancellations
        </p>
      </div>

      {/* OPTIONS */}

      <div className="grid md:grid-cols-2 gap-8">

        {extrasOptions.map((item, index) => {

          const Icon = item.icon;
          const isActive = selected === item.price;

          return (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleSelect(item.price)}
              className={`
                relative rounded-xl border p-7 cursor-pointer
                transition-all duration-300
                ${isActive
                  ? "border-[#8b1c4a] bg-[#fff5f9] shadow-xl scale-[1.02]"
                  : "bg-[#fafafa] hover:border-gray-400 hover:shadow"}
              `}
            >

              {/* BADGE */}

              {item.badge && (
                <div className="absolute -top-3 right-4 bg-[#8b1c4a] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1 shadow">
                  <Star size={12} /> {item.badge}
                </div>
              )}

              {/* TITLE */}

              <div className="flex justify-between items-start mb-5">

                <div className="flex items-center gap-3">
                  <div className="bg-[#8b1c4a]/10 p-2 rounded-lg">
                    <Icon className="text-[#8b1c4a]" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xl font-bold text-[#8b1c4a]">
                    ₹{item.price}
                  </p>
                  {item.price !== 0 && (
                    <p className="text-xs text-gray-500">
                      per passenger
                    </p>
                  )}
                </div>

              </div>

              {/* FEATURES */}

              <ul className="space-y-3 text-sm">

                {item.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-green-500 font-bold">✓</span>
                    <span className="text-gray-700">{f}</span>
                  </li>
                ))}

              </ul>

              {/* SELECTED STATE */}

              {isActive && (
                <div className="mt-6 text-sm font-semibold text-green-600 flex items-center gap-2">
                  ✓ Selected
                </div>
              )}

            </motion.div>

          );
        })}

      </div>

      {/* PRICE SUMMARY */}

      {selected !== 0 && (
        <div className="mt-10 bg-[#f9fbfd] border rounded-lg p-5">

          <h4 className="font-semibold mb-3">
            Protection Price Summary
          </h4>

          <div className="flex justify-between text-sm mb-1">
            <span>Per Passenger</span>
            <span>₹{selected}</span>
          </div>

          <div className="flex justify-between text-sm mb-1">
            <span>Passengers</span>
            <span>{passengerCount}</span>
          </div>

          <div className="flex justify-between font-semibold border-t pt-2 mt-2">
            <span>Total Protection Fee</span>
            <span>₹{selected * passengerCount}</span>
          </div>

        </div>
      )}

      {/* ACTION BAR */}

      <div className="flex justify-between items-center mt-12 border-t pt-6">

        <button
          onClick={prevStep}
          className="px-7 py-2 border rounded-lg font-medium hover:bg-gray-50"
          style={{ color: PRIMARY }}
        >
          Back
        </button>

        <button
          onClick={handleContinue}
          disabled={loading}
          className={`px-10 py-3 rounded-lg text-white font-semibold transition
          ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          style={{ backgroundColor: PRIMARY }}
        >
          {loading ? "Processing..." : "Continue to Seat Selection"}
        </button>

      </div>

    </div>
  );
};

export default StepExtras;
