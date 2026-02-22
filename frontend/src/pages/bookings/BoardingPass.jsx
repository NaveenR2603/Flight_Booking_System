import { QRCodeCanvas } from "qrcode.react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaPlaneDeparture } from "react-icons/fa";


const BoardingPass = () => {

  const bookingData =
    JSON.parse(localStorage.getItem("bookingData")) || {};

  const seats =
    JSON.parse(localStorage.getItem("selectedSeats")) || [];
  
  // eslint-disable-next-line react-hooks/purity
  const pnr = "SKY" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="min-h-screen bg-linear-to-br from-[#5a0f2f] to-[#8b1c4a] flex items-center justify-center p-4">

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
      >
        <div className="bg-[#8b1c4a] text-white p-5">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-bold text-lg">SkyHigh Airways</h2>
              <p className="text-xs opacity-80">
                Boarding Pass
              </p>
            </div>

            <FaPlaneDeparture size={28} />
          </div>
        </div>
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-gray-500 text-xs">FROM</p>
              <p className="font-bold text-lg">
                {bookingData.from || "DEL"}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-400">
                ✈ Direct
              </p>
              <div className="w-20 h-px bg-gray-300 my-1"></div>
            </div>
            <div>
              <p className="text-gray-500 text-xs">TO</p>
              <p className="font-bold text-lg">
                {bookingData.to || "BOM"}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm mb-4">
            <div>
              <p className="text-gray-400">Passenger</p>
              <p className="font-semibold">
                {bookingData.passengerDetails?.[0]?.fullName || "Dilip G"}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Seat</p>
              <p className="font-semibold">
                {seats.map(s => s.id).join(", ") || "Auto"}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Date</p>
              <p className="font-semibold">
                {bookingData.depart || "20 FEB"}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Gate</p>
              <p className="font-semibold">
                A12
              </p>
            </div>

            <div>
              <p className="text-gray-400">Boarding</p>
              <p className="font-semibold">
                08:30 AM
              </p>
            </div>

            <div>
              <p className="text-gray-400">PNR</p>
              <p className="font-semibold">
                {pnr}
              </p>
            </div>

          </div>
          <div className="flex justify-center my-6">

            <QRCodeCanvas
              value={`${pnr}-${bookingData.from}-${bookingData.to}`}
              size={160}
              bgColor="#ffffff"
              fgColor="#8b1c4a"
              level="H"
            />
          </div>
          <div className="text-center text-xs text-gray-500">

            Please arrive at gate 30 minutes before boarding time.
            <br />
            Valid government ID required.
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default BoardingPass;
