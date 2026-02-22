import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useGoogleLogin } from "@react-oauth/google";
import { motion, AnimatePresence } from "framer-motion";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { authApi, getRoleFromToken } from "../api/auth";


const gradientStyle = {
  background: "linear-gradient(135deg, #5a0f2f 0%, #8b1c4a 55%, #f3c6d7 100%)",
  color: "#ffffff",
  boxShadow:
    "inset 0 3px 6px rgba(255,255,255,0.25), inset 0 -4px 8px rgba(0,0,0,0.35), 0 10px 22px rgba(0,0,0,0.25)",
  transition: "all 0.3s ease",
};

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required";
    } else {
      // Ensure name has at least first name
      const nameParts = form.name.trim().split(/\s+/);
      if (nameParts.length === 0 || nameParts[0].length === 0) {
        newErrors.name = "Please enter your name";
      }
    }

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter valid email address";
    }

    if (!form.phone) {
     newErrors.phone = "Phone number required";
    }
    
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 8) {
      newErrors.password = "Minimum 8 characters required";
    } else if (form.password.length > 72) {
      newErrors.password = "Password must be less than 72 characters";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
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
      // Prepare registration data
      const registrationData = {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      };
      
      console.log("Attempting registration with:", {
        email: registrationData.email,
        name: registrationData.name,
        passwordLength: registrationData.password.length,
      });
      
      await authApi.register(registrationData);
      setSuccessMsg("Account created successfully! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      console.error("Registration error:", err);
      console.error("Error response:", err.response?.data);
      console.error("Error status:", err.response?.status);
      
      let errorMessage = "Registration failed";
      
      if (err.response) {
        // Backend returned an error response
        const data = err.response.data;
        
        // Handle validation errors with violations array (Spring Boot format)
        if (data.violations && Array.isArray(data.violations) && data.violations.length > 0) {
          const violationMessages = data.violations.map(v => 
            v.message || `${v.field}: ${v.message || "Invalid value"}`
          );
          errorMessage = violationMessages.join(". ");
        } 
        // Handle simple message
        else if (data.message) {
          errorMessage = data.message;
        } 
        // Handle error field
        else if (data.error) {
          errorMessage = data.error + (data.message ? `: ${data.message}` : "");
        } 
        // Handle status-specific errors
        else if (err.response.status === 400) {
          errorMessage = "Invalid registration data. Please check all fields.";
        } else if (err.response.status === 409) {
          errorMessage = "Email already registered";
        } else if (typeof data === "string") {
          errorMessage = data;
        }
      } else if (err.request) {
        // Network error - backend is not reachable
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8080";
        errorMessage = `Cannot connect to backend at ${apiUrl}. Please ensure:
        1. Backend services are running (Eureka, API Gateway, Auth Service)
        2. API Gateway is accessible at http://localhost:8080
        3. Check browser console (F12) for detailed error`;
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setErrorMsg(errorMessage);
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignup = useGoogleLogin({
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
        
        // Register/login with backend using Google OAuth
        const response = await authApi.googleAuth(googleUser);
        
        // Store tokens
        if (response.accessToken) {
          localStorage.setItem("token", response.accessToken);
          if (response.refreshToken) {
            localStorage.setItem("refreshToken", response.refreshToken);
          }
          const role = getRoleFromToken(response.accessToken) || "USER";
          localStorage.setItem("role", role);
          
          setSuccessMsg("Google signup successful! Redirecting...");
          setTimeout(() => {
            if (role === "ADMIN") {
              navigate("/admin/");
            } else if (role === "STAFF") {
              navigate("/staff");
            } else {
              navigate("/passenger/layout");
            }
          }, 500);
        }
      } catch (err) {
        const msg = err.response?.data?.message || err.message || "Google signup failed";
        setErrorMsg(typeof msg === "string" ? msg : "Google signup failed");
      } finally {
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
        backgroundImage: "url('/Explore/sign-up.png')",
      }}
      initial={{ scale: 1.05 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.2 }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs"></div>
      <div className="relative z-10 min-h-screen grid grid-cols-1 lg:grid-cols-2">
        <div className="flex items-start justify-center px-6 pt-20">
          <motion.div
            initial={{ opacity: 0, x: -80, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="
              w-full max-w-md
              p-6 rounded-2xl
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
                Create Your Account
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-2">
              <div>
                <label className="text-sm font-semibold text-white">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full h-12 px-4 mt-1 rounded-xl bg-white/90 outline-none"
                />
                {errors.name && (
                  <p className="text-xs text-red-300 mt-1">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm font-semibold text-white">
                  Email Address
                </label>

                <input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full h-12 px-4 mt-1 rounded-xl bg-white/90 outline-none"
                />
                {errors.email && (
                  <p className="text-xs text-red-300 mt-1">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm font-semibold text-white">
                  Phone Number
                </label>
               <PhoneInput
                  country="in"
                  enableSearch
                  separateDialCode
                  countryCodeEditable={false}
                  value={form.phone.replace("+91", "")} 
                  onChange={(value, country) => {
                    const fullNumber = `+${country.dialCode}${value}`;
                    setForm({ ...form, phone: fullNumber });
                  }}

                  inputStyle={{
                    width: "100%",
                    height: "48px",
                    borderRadius: "12px",
                    border: "none",
                    background: "rgba(255,255,255,0.9)",
                    paddingLeft: "75px",
                  }}

                  buttonStyle={{
                    border: "none",
                    borderRadius: "12px 0 0 12px",
                  }}
                />
                {errors.phone && (
                  <p className="text-xs text-red-300 mt-1">
                    {errors.phone}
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
              <div>
                <label className="text-sm font-semibold text-white">
                  Confirm Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.confirmPassword}
                  onChange={(e) =>
                    setForm({ ...form, confirmPassword: e.target.value })
                  }
                  className="w-full h-12 px-4 mt-1 rounded-xl bg-white/90 outline-none"
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-red-300 mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
              <AnimatePresence>
                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-red-500/90 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    {errorMsg}
                  </motion.div>
                )}
                {successMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-green-500/90 text-white px-4 py-2 rounded-lg text-sm"
                  >
                    {successMsg}
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                type="submit"
                disabled={isSubmitting}
                style={gradientStyle}
                className="w-full h-12 rounded-full font-semibold text-lg shadow-xl"
              >
                {isSubmitting ? "Creating Account..." : "CREATE ACCOUNT"}
              </motion.button>
            </form>
            <div className="flex items-center my-6">
              <div className="flex-1 h-px bg-white/40"></div>
              <span className="px-4 text-white text-sm">OR</span>
              <div className="flex-1 h-px bg-white/40"></div>
            </div>
            <motion.button
                onClick={handleGoogleSignup}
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
                {isSubmitting ? "Signing up..." : "Sign up with Google"}
              </motion.button>
            <p className="text-center text-sm text-white mt-6">
              Already have an account?{" "}
              <NavLink to="/login" className="font-semibold underline text-white">
                Login here
              </NavLink>
            </p>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="hidden lg:flex flex-col justify-center px-16 text-white"
        >
          <h1 className="text-5xl font-extrabold leading-tight mb-6 text-white">
            START YOUR <br /> JOURNEY TODAY
          </h1>
          <p className="text-lg text-white/90 mb-4">
            Travel smarter. Fly better. Explore more.
          </p>
          <p className="text-white/70 max-w-md">
            Create your SkyHigh account and unlock exclusive flight deals,
            personalized travel recommendations and seamless booking
            experiences across the globe.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Signup;
