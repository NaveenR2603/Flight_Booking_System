import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { bookingApi } from "../../api/booking";
import { paymentApi } from "../../api/payment";

const PRIMARY = "#8b1c4a";

const StepPayment = ({ bookingData, prevStep, selectedFlight }) => {

  const navigate = useNavigate();

  const selectedSeats = bookingData.selectedSeats || [];

  const fare = bookingData.fare ?? bookingData.baseFare ?? 0;
  const seatFee = bookingData.seatPrice || selectedSeats.length * 300;
  const gst = Math.round((fare + bookingData.extras) * 0.05);

  const baseTotal =
    fare +
    bookingData.extras +
    seatFee +
    gst;

  const [paymentMode, setPaymentMode] = useState("card");
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoMsg, setPromoMsg] = useState("");

  const [loading, setLoading] = useState(false);

  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: ""
  });

  /* ---------- Promo ---------- */

  const applyPromo = () => {
    if (promo === "SKYHIGH50") {
      setDiscount(50);
      setPromoMsg("Promo applied successfully!");
    } else {
      setDiscount(0);
      setPromoMsg("Invalid promo code");
    }
  };

  /* ---------- Validation ---------- */

  const isCardValid =
    paymentMode === "upi" ||
    (card.number.length === 19 &&
    card.expiry.length === 5 &&
    card.cvv.length === 3 &&
    card.name.length > 2);

  /* ---------- Payment ---------- */

  const handlePayment = async () => {

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to complete booking");
      navigate("/login");
      return;
    }

    setLoading(true);

    try {
      const flightId = selectedFlight?.flightId;
      const seatId = selectedSeats[0]?.seatId || "1A";

      let pnr, bookingId;
      if (flightId) {
        console.log("Creating booking with flightId:", flightId, "seatId:", seatId);
        const booking = await bookingApi.create(flightId, seatId);
        pnr = booking.pnr;
        bookingId = booking.bookingId;
        console.log("Booking created:", pnr, bookingId);
        
        const paymentAmount = Math.round((baseTotal - discount) * 100) / 100; // Round to 2 decimals
        console.log("Processing payment for bookingId:", bookingId, "amount:", paymentAmount);
        await paymentApi.process(bookingId, paymentAmount);
        console.log("Payment processed successfully");
      } else {
        console.log("No flightId, using mock PNR");
        pnr = "MOCK" + Math.random().toString(36).slice(2, 10).toUpperCase();
      }

      const finalAmount = Math.round((baseTotal - discount) * 100) / 100;
      localStorage.setItem("bookingData", JSON.stringify({
        ...bookingData,
        paymentStatus: "SUCCESS",
        paidAmount: finalAmount,
        pnr,
        bookingId,
      }));

      navigate("/booking-success");
    } catch (err) {
      console.error("Payment error:", err);
      const errorData = err.response?.data;
      let errorMsg = "Payment failed";
      
      if (errorData) {
        if (typeof errorData === "string") {
          errorMsg = errorData;
        } else if (errorData.message) {
          errorMsg = errorData.message;
        } else if (errorData.error) {
          errorMsg = errorData.error;
        } else if (errorData.violations && Array.isArray(errorData.violations)) {
          errorMsg = errorData.violations.map(v => `${v.field}: ${v.message}`).join(", ");
        }
      } else if (err.message) {
        errorMsg = err.message;
      }
      
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  /* ---------- Helpers ---------- */

  const formatCardNumber = (value) =>
    value.replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();

  const formatExpiry = (value) => {
    const clean = value.replace(/\D/g, "").slice(0, 4);
    if (clean.length < 3) return clean;
    return clean.slice(0, 2) + "/" + clean.slice(2);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] py-12">

      {loading && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white px-8 py-6 rounded-xl shadow-xl text-center">
            <div className="animate-spin w-10 h-10 border-4 border-[#8b1c4a] border-t-transparent rounded-full mx-auto mb-3" />
            Processing Secure Payment...
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8 px-6">

        {/* ================= PAYMENT FORM ================= */}

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8">

          <h2 className="text-2xl font-bold text-[#8b1c4a] mb-6">
            Secure Payment
          </h2>

          {/* Payment Tabs */}

          <div className="flex gap-3 mb-6">

            {["card", "upi"].map(method => (

              <button
                key={method}
                onClick={() => setPaymentMode(method)}
                className={`px-5 py-2 rounded-lg border font-semibold capitalize
                ${paymentMode === method
                    ? "bg-[#8b1c4a] text-white"
                    : "bg-white"}`}
              >
                {method}
              </button>

            ))}

          </div>

          {/* CARD PAYMENT */}

          {paymentMode === "card" && (

            <div className="space-y-4">

              <input
                placeholder="Card Number"
                value={card.number}
                onChange={(e) =>
                  setCard({ ...card, number: formatCardNumber(e.target.value) })
                }
                className="border p-3 rounded-lg w-full tracking-widest"
              />

              <div className="grid grid-cols-2 gap-4">

                <input
                  placeholder="MM/YY"
                  value={card.expiry}
                  onChange={(e) =>
                    setCard({ ...card, expiry: formatExpiry(e.target.value) })
                  }
                  className="border p-3 rounded-lg"
                />

                <input
                  placeholder="CVV"
                  value={card.cvv}
                  onChange={(e) =>
                    setCard({
                      ...card,
                      cvv: e.target.value.replace(/\D/g, "").slice(0, 3)
                    })
                  }
                  className="border p-3 rounded-lg"
                />

              </div>

              <input
                placeholder="Card Holder Name"
                value={card.name}
                onChange={(e) =>
                  setCard({ ...card, name: e.target.value })
                }
                className="border p-3 rounded-lg w-full"
              />

            </div>
          )}

          {/* UPI PAYMENT */}

          {paymentMode === "upi" && (

            <input
              placeholder="example@upi"
              className="border p-3 rounded-lg w-full"
            />

          )}

          {/* PROMO */}

          <div className="mt-6">

            <p className="font-semibold mb-2">
              Promo Code
            </p>

            <div className="flex gap-3">

              <input
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Enter Code"
                className="border p-3 rounded-lg flex-1"
              />

              <button
                onClick={applyPromo}
                className="bg-[#8b1c4a] text-white px-6 rounded-lg"
              >
                Apply
              </button>

            </div>

            {promoMsg && (
              <p
                className={`mt-2 text-sm 
                ${discount ? "text-green-600" : "text-red-500"}`}
              >
                {promoMsg}
              </p>
            )}

          </div>

          {/* SECURITY */}

          <div className="mt-6 text-sm text-gray-500 flex items-center gap-2">
            🔒 PCI DSS Certified • 256-bit SSL Encrypted
          </div>

        </div>

        {/* ================= SUMMARY ================= */}

        <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 h-fit">

          <h3 className="font-bold text-lg mb-4">
            Fare Summary
          </h3>

          <div className="space-y-2 text-sm">

            <Row label="Base Fare" value={fare} />
            <Row label="Extras" value={bookingData.extras} />
            <Row label="Seat Fee" value={seatFee} />
            <Row label="GST (5%)" value={gst} />

            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Promo Discount</span>
                <span>-₹{discount}</span>
              </div>
            )}

          </div>

          <hr className="my-4" />

          <div className="flex justify-between font-bold text-lg">

            <span>Total Payable</span>
            <span className="text-green-600">
              ₹{baseTotal - discount}
            </span>

          </div>

          <div className="mt-6 space-y-3">

            {paymentMode === "card" && !isCardValid && (
              <p className="text-xs text-red-500 mb-2">
                Please fill all card details to proceed
              </p>
            )}

            <button
              disabled={loading || !isCardValid}
              onClick={handlePayment}
              className={`w-full py-3 rounded-lg text-white font-semibold transition
              ${!isCardValid
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700"}`}
            >
              {loading ? "Processing..." : "Pay Securely"}
            </button>

            <button
              onClick={prevStep}
              className="w-full border py-2 rounded-lg text-[#8b1c4a]"
            >
              Back
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

/* ===== Helper Row ===== */

const Row = ({ label, value }) => (
  <div className="flex justify-between">
    <span>{label}</span>
    <span>₹{value}</span>
  </div>
);

export default StepPayment;
