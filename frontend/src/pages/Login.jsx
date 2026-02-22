import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useGoogleLogin } from "@react-oauth/google";
import { motion, AnimatePresence } from "framer-motion";
import { authApi, getRoleFromToken } from "../api/auth";

const gradientStyle = {
  background:
    "linear-gradient(135deg, #5a0f2f 0%, #8b1c4a 55%, #f3c6d7 100%)",
  color: "#ffffff",
  boxShadow:
    "inset 0 3px 6px rgba(255,255,255,0.25), inset 0 -4px 8px rgba(0,0,0,0.35), 0 10px 22px rgba(0,0,0,0.25)",
  transition: "all 0.3s ease",
};

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    identifier: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEmail = (value) => /\S+@\S+\.\S+/.test(value);
  const isMobile = (value) => /^[6-9]\d{9}$/.test(value);

  const validate = () => {
    const newErrors = {};

    if (!form.identifier) {
      newErrors.identifier = "Email or mobile is required";
    } else if (!isEmail(form.identifier) && !isMobile(form.identifier)) {
      newErrors.identifier = "Enter valid email or mobile";
    }

    if (!form.password) {
      newErrors.password = "Password required";
    } else if (form.password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const email = form.identifier.includes("@") ? form.identifier : null;
      if (!email) {
        setErrorMsg("Please use email to login");
        setIsSubmitting(false);
        return;
      }
      
      const response = await authApi.login(email, form.password);
      const accessToken = response.accessToken;
      const refreshToken = response.refreshToken;
      
      // Store tokens based on remember me preference
      if (rememberMe) {
        // Store in localStorage for persistent login
        localStorage.setItem("token", accessToken);
        if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
      } else {
        // Store in sessionStorage for session-only login
        sessionStorage.setItem("token", accessToken);
        if (refreshToken) sessionStorage.setItem("refreshToken", refreshToken);
      }
      
      // Always store role in localStorage for app-wide access
      const role = getRoleFromToken(accessToken);
      localStorage.setItem("role", role);

      // Show success message briefly before navigation
      setSuccessMsg("Login successful! Redirecting...");
      
      // Small delay for user feedback, then navigate
      setTimeout(() => {
        if (role === "ADMIN") {
          navigate("/admin/");
        } else if (role === "STAFF") {
          navigate("/staff");
        } else {
          navigate("/passenger/layout");
        }
      }, 500);
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || "Invalid email or password";
      setErrorMsg(typeof msg === "string" ? msg : "Invalid email or password");
      setIsSubmitting(false);
    }
  };

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const role = localStorage.getItem("role");
    
    if (token && role) {
      // User is already logged in, redirect based on role
      if (role === "ADMIN") {
        navigate("/admin/", { replace: true });
      } else if (role === "STAFF") {
        navigate("/staff", { replace: true });
      } else {
        navigate("/passenger/layout", { replace: true });
      }
    }
  }, [navigate]);

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        setIsSubmitting(true);
        setErrorMsg("");
        setSuccessMsg("");
        
        // Get user info from Google
        const userInfoResponse = await fetch(`https://www.googleapis.com/oauth2/v2/userinfo`, {
          headers: {
            Authorization: `Bearer ${tokenResponse.access_token}`,
          },
        });
        
        if (!userInfoResponse.ok) {
          throw new Error("Failed to fetch Google user info");
        }
        
        const googleUser = await userInfoResponse.json();
        
        // Authenticate with backend using Google OAuth
        const response = await authApi.googleAuth(googleUser);
        
        // Store tokens
        if (rememberMe) {
          localStorage.setItem("token", response.accessToken);
          if (response.refreshToken) {
            localStorage.setItem("refreshToken", response.refreshToken);
          }
        } else {
          sessionStorage.setItem("token", response.accessToken);
          if (response.refreshToken) {
            sessionStorage.setItem("refreshToken", response.refreshToken);
          }
        }
        
        const role = getRoleFromToken(response.accessToken) || "USER";
        localStorage.setItem("role", role);
        
        setSuccessMsg("Google login successful! Redirecting...");
        setTimeout(() => {
          if (role === "ADMIN") {
            navigate("/admin/");
          } else if (role === "STAFF") {
            navigate("/staff");
          } else {
            navigate("/passenger/layout");
          }
        }, 500);
      } catch (err) {
        const msg = err.response?.data?.message || err.message || "Google authentication failed";
        setErrorMsg(typeof msg === "string" ? msg : "Google authentication failed");
        setIsSubmitting(false);
      }
    },
    onError: (error) => {
      setErrorMsg("Google authentication failed. Please try again.");
      console.error("Google OAuth error:", error);
    },
  });

  return (
    <motion.div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/Explore/login-bg.jpg')",
      }}
      initial={{ scale: 1.05 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.2 }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs"></div>
      <AnimatePresence>
        {errorMsg && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 20, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-500/90 text-white px-6 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2"
          >
            <span>⚠️</span>
            <span>{errorMsg}</span>
          </motion.div>
        )}
        {successMsg && (
          <motion.div
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 20, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-500/90 text-white px-6 py-3 rounded-xl shadow-lg z-50 flex items-center gap-2"
          >
            <span>✓</span>
            <span>{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 min-h-screen flex items-center justify-center">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 w-full max-w-7xl px-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center text-center text-white"
          >
            <h1 className="text-5xl font-extrabold leading-tight mb-6 text-white">
              EXPLORE SKYHIGH<br /> 
            </h1>

            <p className="text-lg text-white/90 mb-4">
              Where Your Dream Destinations Become Reality.
            </p>

            <p className="text-white/70 max-w-md">
              Embark on a journey where every corner of the world is within
              your reach. Book flights, manage trips and experience premium
              travel with SkyHigh.
            </p>
          </motion.div>
          <div className="flex items-center justify-center">

            <motion.div
              initial={{ opacity: 0, x: 80, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                w-full max-w-md
                p-8 rounded-3xl
                bg-white/20
                backdrop-blur-xl
                border border-white/30
                shadow-2xl
              "
            >
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-white tracking-wide">
                  SKY HIGH
                </h1>
                <p className="text-white/80 text-sm mt-1">
                  Flight Booking Platform
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-sm font-semibold text-white">
                    Email / Mobile
                  </label>
                  <input
                    type="text"
                    value={form.identifier}
                    onChange={(e) =>
                      setForm({ ...form, identifier: e.target.value })
                    }
                    className="w-full h-12 px-4 mt-1 rounded-xl bg-white/90 outline-none"
                  />
                  {errors.identifier && (
                    <p className="text-xs text-red-300 mt-1">
                      {errors.identifier}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-sm font-semibold text-white">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                      }
                      className="w-full h-12 px-4 mt-1 pr-12 rounded-xl bg-white/90 outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>

                  {errors.password && (
                    <p className="text-xs text-red-300 mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>
                <div className="flex items-center justify-between text-sm text-white">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    Remember me
                  </label>

                  <NavLink to="/forgot-password">
                    Forgot password?
                  </NavLink>
                </div>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  disabled={isSubmitting}
                  style={gradientStyle}
                  className="w-full h-12 rounded-full font-semibold text-lg shadow-xl"
                >
                  {isSubmitting ? "Logging in..." : "SIGN IN"}
                </motion.button>
              </form>
              <div className="flex items-center my-6">
                <div className="flex-1 h-px bg-white/40"></div>
                <span className="px-4 text-white text-sm">OR</span>
                <div className="flex-1 h-px bg-white/40"></div>
              </div>
              <motion.button
                onClick={handleGoogleLogin}
                disabled={isSubmitting}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="
                  w-full h-11 rounded-xl
                  bg-white
                  flex items-center justify-center gap-3
                  shadow-lg
                  font-semibold
                  disabled:opacity-50
                "
              >
                <span className="text-2xl font-black bg-[linear-gradient(to_right,var(--color-red-500),var(--color-yellow-400),var(--color-green-400),var(--color-blue-500))] bg-clip-text text-transparent">
                   G
                </span>
                {isSubmitting ? "Signing in..." : "Sign in with Google"}
              </motion.button>
              <p className="text-center text-sm text-white mt-6">
                New user?{" "}
                <NavLink to="/signup" className="font-semibold text-white">
                  Create Account
                </NavLink>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Login;
