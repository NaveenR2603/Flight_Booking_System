import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";

import StepFare from "./StepFare";
import StepDetails from "./StepDetails";
import StepExtras from "./StepExtras";
import StepSeat from "./SeatSelection";
import StepPayment from "./StepPayment";
import StickyFareSummary from "./StickyFareSummary";

const steps = [
  "Choose Fare",
  "Your Details",
  "Extras",
  "Select Seat",
  "Check & Pay",
];

const PRIMARY = "#8b1c4a";

const BookingFlow = () => {

  const { state: locationState } = useLocation();
  const selectedFlight = locationState?.selectedFlight;

  const [currentStep, setCurrentStep] = useState(0);

  const [bookingData, setBookingData] = useState({
    baseFare: 12436,
    passengers: 1,          // ✅ passenger count
    passengerDetails: [],   // ✅ store traveler info
    extras: 0,
    seatPrice: 0,
  });

  const nextStep = () => {
  setCurrentStep(prev => {
    const next = prev + 1;

    console.log("STEP CHANGE:", prev, "→", next);

    return Math.min(next, steps.length - 1);
  });
};


  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="min-h-screen bg-[#f9fbfd]">

      <Navbar />

      <div className="pt-20">

        {/* STEP PROGRESS BAR */}

        <div className="bg-white shadow-sm px-10 py-6">

          <div className="max-w-7xl mx-auto flex justify-between relative">

            {steps.map((label, index) => {

              const completed = index < currentStep;
              const active = index === currentStep;

              return (
                <div key={index} className="flex-1 text-center relative">

                  {index !== 0 && (
                    <div
                      className={`absolute top-4 h-0.75 
                      ${completed ? "bg-green-500" : "bg-gray-300"}`}
                      style={{
                        left: "-50%",
                        width: "100%",
                        zIndex: 0
                      }}
                    />
                  )}

                  <div
                    className="relative z-10 mx-auto w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{
                      backgroundColor: completed
                        ? "#22c55e"
                        : active
                          ? PRIMARY
                          : "#d1d5db",
                      color: completed || active ? "#fff" : "#374151",
                    }}
                  >
                    {completed ? "✓" : index + 1}
                  </div>

                  <p
                    className={`mt-2 text-sm font-semibold
                    ${completed || active
                        ? "text-[#8b1c4a]"
                        : "text-gray-400"}`}
                  >
                    {label}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

        {/* MAIN CONTENT */}

        <div className="max-w-7xl mx-auto px-8 py-8 grid lg:grid-cols-3 gap-8">

          {/* LEFT CONTENT */}

          <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">

            {currentStep === 0 && (
              <StepFare
                bookingData={bookingData}
                setBookingData={setBookingData}
                nextStep={nextStep}
              />
            )}

            {currentStep === 1 && (
              <StepDetails
                bookingData={bookingData}
                setBookingData={setBookingData}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}

            {currentStep === 2 && (
              <StepExtras
                bookingData={bookingData}
                setBookingData={setBookingData}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}

            {currentStep === 3 && (
              <StepSeat
                bookingData={bookingData}
                setBookingData={setBookingData}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}

            {currentStep === 4 && (
              <StepPayment
                bookingData={bookingData}
                prevStep={prevStep}
                selectedFlight={selectedFlight}
              />
            )}

          </div>

          <StickyFareSummary
            bookingData={bookingData}
            currentStep={currentStep}
          />

        </div>

      </div>

    </div>
  );
};

export default BookingFlow;
