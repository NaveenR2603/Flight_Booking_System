import { useState } from "react";
import {
  FaHeadset,
  FaEnvelope,
  FaPhoneAlt,
  FaQuestionCircle,
  FaChevronRight,
} from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Support = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!form.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    console.log("Support request:", form);
    alert("Request sent successfully.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-gray-800">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">
          <motion.span 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="text-[#8b1c4a] font-bold tracking-widest uppercase text-sm"
          >
            SkyHigh Concierge
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2"
          >
            How can we help?
          </motion.h1>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-lg">
            Manage your flight bookings or get help from our travel experts.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 -mt-8 pb-16">
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {[
            { icon: <FaHeadset />, title: "24/7 Support", desc: "Average wait: 2 mins" },
            { icon: <FaEnvelope />, title: "Email Ticketing", desc: "support@skyhigh.com" },
            { icon: <FaPhoneAlt />, title: "Priority Call", desc: "+91 80000 12345" }
          ].map((item, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center flex flex-col items-center"
            >
              <div className="w-14 h-14 bg-[#fceef3] text-[#8b1c4a] rounded-full flex items-center justify-center text-2xl mb-4">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
              <p className="text-gray-500 mt-1 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-3 bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5"> 
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Full Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`w-full h-12 rounded-xl px-4 bg-gray-50 border transition-all outline-none
                      ${errors.name ? "border-red-500" : "border-gray-200 focus:border-[#8b1c4a] focus:ring-4 focus:ring-[#8b1c4a]/10"}`}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`w-full h-12 rounded-xl px-4 bg-gray-50 border transition-all outline-none
                      ${errors.email ? "border-red-500" : "border-gray-200 focus:border-[#8b1c4a] focus:ring-4 focus:ring-[#8b1c4a]/10"}`}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">How can we help?</label>
                <textarea
                  rows="5" 
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`w-full rounded-xl px-4 py-3 bg-gray-50 border transition-all outline-none resize-none
                    ${errors.message ? "border-red-500" : "border-gray-200 focus:border-[#8b1c4a] focus:ring-4 focus:ring-[#8b1c4a]/10"}`}
                />
                {errors.message && <p className="text-xs text-red-500 mt-1 font-medium">{errors.message}</p>}
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full h-14 rounded-xl bg-[#8b1c4a] text-white font-bold text-lg shadow-lg hover:bg-[#7a194a] transition-all"
              >
                Submit Request
              </motion.button>
            </form>
          </div>
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <FaQuestionCircle className="text-[#8b1c4a] text-xl" />
              <h2 className="text-2xl font-bold text-gray-900">Common Questions</h2>
            </div>

            <div className="space-y-4">
              {[
                { q: "How can I cancel my flight booking?", a: "Navigate to 'My Trips', select your flight, and click 'Cancel'. Refunds depend on the airline's policy." },
                { q: "When will I receive my refund?", a: "Standard refunds are processed within 5–7 business days back to the original payment method." },
                { q: "Can I change passenger details?", a: "Name corrections are allowed up to 24 hours before departure, subject to airline fees." }
              ].map((faq, i) => (
                <div key={i} className="group bg-white p-6 rounded-2xl border border-gray-100 hover:border-[#8b1c4a]/30 transition-all">
                  <div className="flex items-start justify-between gap-4 cursor-pointer">
                    <p className="font-bold text-gray-900 group-hover:text-[#8b1c4a] transition-colors">{faq.q}</p>
                    <FaChevronRight className="text-gray-300 group-hover:text-[#8b1c4a] mt-1 text-xs" />
                  </div>
                  <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;