import { useState } from "react";
import { useNavigate } from "react-router-dom";

const VerifyOtp = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      setError("Enter a valid 6-digit OTP");
      return;
    }

    setError("");

    console.log("OTP verified:", otp);

    navigate("/reset-password");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-main px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-center text-[#8b1c4a]">
          Verify OTP
        </h1>

        <p className="text-sm text-gray-600 text-center mt-2 mb-6">
          Enter the OTP sent to your email or mobile
        </p>

        <form onSubmit={handleVerify} className="space-y-5">
          <input
            type="text"
            maxLength="6"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className={`w-full h-12 text-center text-lg tracking-widest rounded-xl border
              ${error ? "border-red-500" : "border-gray-300"}
              focus:outline-none focus:ring-2 focus:ring-[#8b1c4a]`}
          />

          {error && (
            <p className="text-xs text-red-500 text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[#8b1c4a] text-white
                       font-semibold hover:bg-[#7a194a] transition"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyOtp;
