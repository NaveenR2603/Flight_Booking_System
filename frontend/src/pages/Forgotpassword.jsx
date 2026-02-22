import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Forgotpassword = () => {
  const navigate = useNavigate();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!value.trim()) {
      setError("Email or mobile number is required");
      return;
    }

    setError("");
    console.log("Send OTP to:", value);
    navigate("/verify-otp");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-main px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-center text-[#8b1c4a]">
          Forgot Password
        </h1>

        <p className="text-sm text-gray-600 text-center mt-2 mb-6">
          Enter your registered email or mobile number
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">
              Email / Mobile Number
            </label>
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className={`w-full h-12 px-4 rounded-xl border
                ${error ? "border-red-500" : "border-gray-300"}
                focus:outline-none focus:ring-2 focus:ring-[#8b1c4a]`}
            />
            {error && (
              <p className="text-xs text-red-500 mt-1">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-full bg-[#8b1c4a] text-white
                       font-semibold hover:bg-[#7a194a] transition"
          >
            Send Reset Link
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Remember your password?{" "}
          <NavLink
            to="/login"
            className="font-semibold text-[#8b1c4a] hover:underline"
          >
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
};
export default Forgotpassword;
