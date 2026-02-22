import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const PRIMARY = "#8b1c4a";

const HotelPayment = () => {

  const { state } = useLocation();
  const navigate = useNavigate();

  const hotel = state?.hotel;

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [processing, setProcessing] = useState(false);

  if (!hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">
          Invalid Booking Session
        </h2>
      </div>
    );
  }

  const handlePayment = () => {

    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      alert("Payment Successful! Booking Confirmed ✅");
      navigate("/");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f6f8fb] flex justify-center items-center p-6">

      <div className="bg-white max-w-5xl w-full grid md:grid-cols-2 gap-8 p-8 rounded-2xl shadow-lg">

        {/* LEFT - PAYMENT */}

        <div>

          <h2 className="text-2xl font-bold mb-6 text-[#8b1c4a]">
            Payment Details
          </h2>

          {/* PAYMENT METHODS */}

          <div className="space-y-3 mb-6">

            {["card", "upi", "netbanking"].map((type) => (

              <label
                key={type}
                className={`flex items-center gap-3 border p-4 rounded-lg cursor-pointer
                ${paymentMethod === type
                    ? "border-[#8b1c4a] bg-[#fff1f6]"
                    : "border-gray-300"}`}
              >
                <input
                  type="radio"
                  checked={paymentMethod === type}
                  onChange={() => setPaymentMethod(type)}
                />

                <span className="capitalize font-medium">
                  {type === "card" ? "Credit / Debit Card" : type}
                </span>

              </label>

            ))}

          </div>

          {/* CARD FORM */}

          {paymentMethod === "card" && (

            <div className="space-y-4">

              <input
                placeholder="Card Number"
                className="w-full border p-3 rounded-lg"
              />

              <div className="grid grid-cols-2 gap-4">

                <input
                  placeholder="MM/YY"
                  className="border p-3 rounded-lg"
                />

                <input
                  placeholder="CVV"
                  className="border p-3 rounded-lg"
                />

              </div>

              <input
                placeholder="Card Holder Name"
                className="w-full border p-3 rounded-lg"
              />

            </div>

          )}

          {/* PAY BUTTON */}

          <motion.button
            onClick={handlePayment}
            disabled={processing}
            whileTap={{ scale: 0.95 }}
            className="
              mt-6 w-full py-3 rounded-xl text-white font-semibold
              bg-[#8b1c4a] hover:bg-[#74153f]
            "
          >
            {processing ? "Processing..." : "Pay Now"}
          </motion.button>

        </div>

        {/* RIGHT - ORDER SUMMARY */}

        <div className="bg-[#fafafa] p-6 rounded-xl border">

          <h3 className="text-xl font-bold mb-4">
            Booking Summary
          </h3>

          <img
            src={hotel.image}
            alt=""
            className="rounded-lg h-40 w-full object-cover mb-4"
          />

          <p className="font-semibold">
            {hotel.name}
          </p>

          <p className="text-sm text-gray-600">
            {hotel.rooms}
          </p>

          <div className="mt-4 space-y-2 text-sm">

            <div className="flex justify-between">
              <span>Night Price</span>
              <span>₹{hotel.nightPrice}</span>
            </div>

            <div className="flex justify-between">
              <span>Taxes</span>
              <span>₹1,200</span>
            </div>

            <hr />

            <div className="flex justify-between font-bold text-green-600">
              <span>Total</span>
              <span>₹{hotel.totalPrice}</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default HotelPayment;
