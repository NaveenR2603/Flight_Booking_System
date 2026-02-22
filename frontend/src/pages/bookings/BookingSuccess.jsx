import { FaCheckCircle, FaPlaneDeparture } from "react-icons/fa";

const BookingSuccess = () => {

  const bookingData =
    JSON.parse(localStorage.getItem("bookingData")) || {};

  const seats =
    JSON.parse(localStorage.getItem("selectedSeats")) || [];

  const pnr = bookingData.pnr || "SKY" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex items-center justify-center px-4">

      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full p-8">
        <div className="text-center mb-8">

          <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-3" />

          <h1 className="text-2xl font-bold text-green-600">
            Booking Confirmed!
          </h1>

          <p className="text-gray-500 mt-1">
            Your flight ticket has been successfully booked
          </p>

          <div className="mt-4 text-sm">
            Booking Reference (PNR):
            <span className="font-bold text-[#8b1c4a] ml-2">
              {pnr}
            </span>
          </div>

        </div>
        <div className="border rounded-xl p-6 mb-6 bg-[#fafafa]">

          <div className="flex items-center gap-2 mb-4">

            <FaPlaneDeparture className="text-[#8b1c4a]" />

            <h2 className="font-semibold text-lg">
              Flight Details
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4 text-sm">

            <div>
              <p className="text-gray-500">From</p>
              <p className="font-semibold">
                {bookingData.from || "Delhi"}
              </p>
            </div>

            <div>
              <p className="text-gray-500">To</p>
              <p className="font-semibold">
                {bookingData.to || "Mumbai"}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Date</p>
              <p className="font-semibold">
                {bookingData.depart || "20 Feb 2026"}
              </p>
            </div>

          </div>

        </div>
        <div className="border rounded-xl p-6 mb-6">

          <h2 className="font-semibold text-lg mb-3">
            Passenger Details
          </h2>
          {bookingData.passengerDetails?.map((p, i) => (
            <div
              key={i}
              className="flex justify-between text-sm py-2 border-b last:border-none"
            >
              <span>
                {p.title} {p.fullName}
              </span>

              <span className="text-gray-500">
                {p.gender}
              </span>

            </div>

          ))}

        </div>
        <div className="border rounded-xl p-6 mb-6">

          <h2 className="font-semibold text-lg mb-2">
            Seat Information
          </h2>

          <p className="text-sm">
            Selected Seats:
            <span className="font-semibold ml-2">
              {seats.map(s => s.id).join(", ") || "Auto Assigned"}
            </span>
          </p>

        </div>
        <div className="border rounded-xl p-6 bg-green-50">

          <h2 className="font-semibold text-lg mb-2 text-green-700">
            Payment Successful
          </h2>

          <p className="text-sm text-green-600">
            Amount Paid Successfully via Secure Gateway
          </p>

        </div>
        <div className="mt-8 flex flex-col md:flex-row gap-4">

          <button
            onClick={() => window.print()}
            className="flex-1 bg-[#8b1c4a] text-white py-3 rounded-lg font-semibold"
          >
            Download Ticket
          </button>

          <button
            onClick={() => window.location.href = "/"}
            className="flex-1 border py-3 rounded-lg font-semibold text-[#8b1c4a]"
          >
            Back To Home
          </button>

        </div>
        <p className="text-xs text-gray-500 text-center mt-6">
          Confirmation email has been sent to your registered email address.
        </p>
        <button
          onClick={() => window.location.href = "/boarding-pass"}
          className="flex-1 bg-[#8b1c4a] text-white py-3 rounded-lg font-semibold justify-center"
        >
          View Boarding Pass
        </button>
      </div>
    </div>
  );
};

export default BookingSuccess;
