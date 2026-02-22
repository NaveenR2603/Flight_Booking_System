import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const PRIMARY = "#8b1c4a";
const SOFT_BLACK = "#1e293b";

const ConfirmationTrips = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [form, setForm] = useState({
    name: "",
    members: 1,
    phone: "",
    email: "",
    budget: state?.price || "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.email) {
      alert("Please fill all required fields");
      return;
    }

    navigate("/payment", {
      state: {
        ...form,
        destination: state?.destination,
        days: state?.days,
      },
    });
  };

  return (
    <div
      className="min-h-screen p-10"
      style={{ background: "#f6f7fb", fontFamily: "Inter, sans-serif" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-10"
      >
        <h1
          className="text-3xl font-black mb-2"
          style={{ color: SOFT_BLACK }}
        >
          Trip Confirmation
        </h1>

        <p className="text-slate-500 mb-8">
          Review your trip details and continue to payment
        </p>

        {/* Trip Summary */}
        <div className="bg-slate-50 p-6 rounded-2xl mb-8">
          <p className="font-bold text-slate-800">
            Destination: {state?.destination}
          </p>
          <p className="text-slate-600">{state?.days}</p>
          <p className="text-lg font-black text-[#8b1c4a] mt-2">
            ₹ {state?.price}
          </p>
        </div>

        {/* Passenger Form */}
        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="text-sm font-semibold">Full Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-xl"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Total Members</label>
            <input
              type="number"
              min="1"
              name="members"
              value={form.members}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-xl"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Phone *</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-xl"
              placeholder="Mobile number"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Email *</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-xl"
              placeholder="Email address"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-semibold">Budget</label>
            <input
              name="budget"
              value={form.budget}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-xl"
              placeholder="Trip Budget"
            />
          </div>

        </div>

        {/* Continue Button */}
        <div className="mt-10 flex justify-end">
          <button
            onClick={handleSubmit}
            className="px-10 py-3 rounded-full text-white font-bold tracking-wide shadow-lg hover:scale-105 transition"
            style={{ background: PRIMARY }}
          >
            Continue To Payment
          </button>
        </div>

      </motion.div>
    </div>
  );
};

export default ConfirmationTrips;
