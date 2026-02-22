import { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Users,
  Wallet,
  Hotel,
  Plane,
  CheckCircle,
  X
} from "lucide-react";

const PRIMARY = "#8b1c4a";
const SOFT_BLACK = "#1f2937";

const TripsCustom = () => {

  const [step, setStep] = useState(1);
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    destination: "",
    startDate: "",
    endDate: "",
    travelers: 2,
    budget: "Medium",
    hotel: "3 Star",
    transport: "Flight",
  });

  const validateStepOne = () => {
    if (
      !form.destination.trim() ||
      !form.startDate ||
      !form.endDate ||
      form.travelers < 1
    ) {
      setError("Please fill all trip details correctly.");
      return false;
    }
    setError("");
    return true;
  };

  const nextStep = () => {
    if (step === 1 && !validateStepOne()) return;
    setStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setError("");
    setStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    if (!validateStepOne()) {
      setStep(1);
      return;
    }
    setShowPopup(true);
  };

  return (
    <div className="min-h-screen bg-[#f7f4f5] pt-20 px-6">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold mb-3">
          Build Your <span style={{ color: PRIMARY }}>Custom Trip</span>
        </h1>
        <p className="text-gray-500">
          Design your journey in 3 simple steps
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto mb-10">

        <div className="flex justify-between text-sm mb-2 text-gray-500">
          <span>Trip Details</span>
          <span>Preferences</span>
          <span>Review</span>
        </div>

        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            animate={{
              width: step === 1 ? "33%" : step === 2 ? "66%" : "100%",
            }}
            className="h-full"
            style={{ background: PRIMARY }}
          />
        </div>

      </div>

      <motion.div
        layout
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8"
      >

        <AnimatePresence mode="wait">

          {/* STEP 1 */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >

              <h2 className="text-xl font-bold mb-6">
                Trip Information
              </h2>

              {error && (
                <div className="mb-4 bg-red-50 text-red-600 text-sm p-3 rounded-xl">
                  {error}
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">

                <InputField
                  label="Destination"
                  value={form.destination}
                  placeholder="Goa, Maldives, Paris..."
                  onChange={(e) =>
                    setForm({ ...form, destination: e.target.value })
                  }
                />

                <InputField
                  label="Travelers"
                  type="number"
                  value={form.travelers}
                  min="1"
                  onChange={(e) =>
                    setForm({ ...form, travelers: Number(e.target.value) })
                  }
                />

                <InputField
                  label="Start Date"
                  type="date"
                  value={form.startDate}
                  onChange={(e) =>
                    setForm({ ...form, startDate: e.target.value })
                  }
                />

                <InputField
                  label="End Date"
                  type="date"
                  value={form.endDate}
                  onChange={(e) =>
                    setForm({ ...form, endDate: e.target.value })
                  }
                />

              </div>

            </motion.div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >

              <h2 className="text-xl font-bold mb-6">
                Travel Preferences
              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                <SelectField
                  label="Budget Range"
                  value={form.budget}
                  options={["Low", "Medium", "Premium"]}
                  onChange={(e) =>
                    setForm({ ...form, budget: e.target.value })
                  }
                />

                <SelectField
                  label="Hotel Category"
                  value={form.hotel}
                  options={["3 Star", "4 Star", "5 Star"]}
                  onChange={(e) =>
                    setForm({ ...form, hotel: e.target.value })
                  }
                />

                <SelectField
                  label="Transport Mode"
                  value={form.transport}
                  options={["Flight", "Train", "Bus"]}
                  onChange={(e) =>
                    setForm({ ...form, transport: e.target.value })
                  }
                />

              </div>

            </motion.div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >

              <h2 className="text-xl font-bold mb-6">
                Review Your Trip
              </h2>

              <div className="grid md:grid-cols-2 gap-4 text-sm">

                <ReviewRow icon={<MapPin />} value={form.destination} />
                <ReviewRow icon={<Users />} value={`${form.travelers} Travelers`} />
                <ReviewRow icon={<CalendarDays />} value={`${form.startDate} → ${form.endDate}`} />
                <ReviewRow icon={<Wallet />} value={`Budget: ${form.budget}`} />
                <ReviewRow icon={<Hotel />} value={`Hotel: ${form.hotel}`} />
                <ReviewRow icon={<Plane />} value={`Transport: ${form.transport}`} />

              </div>

              <div className="mt-8 p-4 bg-green-50 rounded-xl flex items-center gap-3 text-green-700">
                <CheckCircle />
                Your request will be sent to our trip expert team.
              </div>

            </motion.div>
          )}

        </AnimatePresence>

        {/* NAVIGATION BUTTONS */}
        <div className="flex justify-between mt-10">

          {step > 1 && (
            <button
              onClick={prevStep}
              className="px-6 py-2 border rounded-full"
            >
              Back
            </button>
          )}

          {step < 3 ? (
            <button
              onClick={nextStep}
              className="ml-auto px-8 py-2 rounded-full text-white font-semibold"
              style={{ background: PRIMARY }}
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="ml-auto px-8 py-2 rounded-full text-white font-semibold"
              style={{ background: PRIMARY }}
            >
              Submit Trip Request
            </button>
          )}

        </div>

      </motion.div>

      {/* SUCCESS POPUP */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8 }}
              className="bg-white rounded-2xl p-8 w-[90%] max-w-md text-center shadow-xl"
            >
              <div className="flex justify-end">
                <X
                  className="cursor-pointer text-gray-400"
                  onClick={() => setShowPopup(false)}
                />
              </div>

              <CheckCircle size={50} className="mx-auto text-green-600 mb-4" />

              <h3 className="text-xl font-bold mb-2" style={{ color: SOFT_BLACK }}>
                Trip Request Sent!
              </h3>

              <p className="text-sm text-gray-500 mb-6">
                Our travel expert will contact you shortly with best offers.
              </p>

              <button
                onClick={() => setShowPopup(false)}
                className="px-6 py-2 rounded-full text-white font-semibold"
                style={{ background: PRIMARY }}
              >
                Done
              </button>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

const InputField = ({ label, ...props }) => (
  <div>
    <label className="text-sm font-semibold">{label}</label>
    <input
      {...props}
      className="w-full border p-3 rounded-xl mt-1 focus:outline-none focus:ring-2 focus:ring-[#8b1c4a]/30"
    />
  </div>
);

const SelectField = ({ label, options, ...props }) => (
  <div>
    <label className="text-sm font-semibold">{label}</label>
    <select
      {...props}
      className="w-full border p-3 rounded-xl mt-1 focus:outline-none focus:ring-2 focus:ring-[#8b1c4a]/30"
    >
      {options.map((opt) => (
        <option key={opt}>{opt}</option>
      ))}
    </select>
  </div>
);

const ReviewRow = ({ icon, value }) => (
  <div className="flex items-center gap-3 text-sm">
    <span style={{ color: PRIMARY }}>{icon}</span>
    {value}
  </div>
);

export default TripsCustom;
