import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaHeadset, FaQuestionCircle, FaComments, FaTicketAlt, 
  FaChevronDown, FaPaperPlane, FaEnvelope, FaPhoneAlt, FaTimes, FaUser
} from "react-icons/fa";

const PassengerSupport = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([
    { role: "agent", text: "Hello Dhilip! How can I assist you with your journey today?" }
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showChat]);

  const faqs = [
    { q: "How do I claim a refund for a cancelled flight?", a: "Refunds are processed within 7-10 business days to your SkyHigh Wallet or original payment method." },
    { q: "What is the baggage allowance for Business Class?", a: "You are allowed 30kg of check-in baggage and 7kg of hand luggage for all international routes." },
    { q: "Can I change my seat after web check-in?", a: "Yes, you can modify your seat up to 2 hours before departure via the 'My Trips' section." }
  ];

  // --- ACTIONS ---
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Simulate Agent response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "agent", 
        text: "I've received your request. Let me check your booking details..." 
      }]);
    }, 1000);
  };

  const handleRaiseTicket = () => {
    const ticketId = Math.floor(100000 + Math.random() * 900000);
    alert(`Ticket #${ticketId} has been successfully created. Our team will contact you via email.`);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-10 relative">
      
      {/* MAIN HEADER */}
      <div className="bg-white rounded-[3rem] p-10 md:p-14 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="relative z-10 max-w-xl text-center md:text-left">
          <span className="bg-maroon-50 text-[#8b1c4a] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Support Center</span>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter mt-4">How can we help you today?</h1>
          <p className="text-slate-400 font-medium mt-3">Our dedicated support team is available 24/7 to ensure your journey remains seamless.</p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
            <button 
              onClick={() => setShowChat(true)}
              className="bg-[#8b1c4a] text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg shadow-maroon-100 flex items-center gap-2 active:scale-95"
            >
              <FaComments /> Start Live Chat
            </button>
            <button 
              onClick={handleRaiseTicket}
              className="bg-slate-50 text-slate-600 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-100 hover:bg-slate-100 transition-all flex items-center gap-2 active:scale-95"
            >
              <FaTicketAlt /> Raise a Ticket
            </button>
          </div>
        </div>
        
        <div className="relative z-10 hidden lg:block">
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 4 }}
            className="w-64 h-64 bg-slate-50 rounded-[3rem] flex items-center justify-center border-2 border-dashed border-slate-200"
          >
              <FaHeadset className="text-slate-200 text-8xl rotate-12" />
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-maroon-50/30 rounded-full blur-3xl -mr-20 -mt-20" />
      </div>

      {/* CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 ml-2">
            <FaQuestionCircle className="text-[#8b1c4a]" /> Frequently Asked Questions
          </h3>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white border border-slate-100 rounded-[2rem] overflow-hidden transition-all hover:border-maroon-100 shadow-sm">
                <button 
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-bold text-slate-700 text-sm">{faq.q}</span>
                  <FaChevronDown className={`text-slate-300 transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div className="px-6 pb-6 pt-0 text-xs font-medium text-slate-400 leading-relaxed border-t border-slate-50 mt-2 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-black text-slate-900 ml-2">Other Channels</h3>
          <div className="grid gap-4">
            <ContactCard icon={<FaEnvelope className="text-blue-500" />} label="Email Support" value="support@skyhigh.com" />
            <ContactCard icon={<FaPhoneAlt className="text-green-500" />} label="Emergency Helpline" value="+91 1800-SKY-HIGH" />
            <div className="bg-[#8b1c4a] rounded-[2rem] p-8 text-white shadow-xl relative overflow-hidden">
               <div className="relative z-10">
                 <div className="flex items-center gap-2 mb-4">
                   <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                   <p className="text-[10px] font-black uppercase tracking-widest">Agents Online</p>
                 </div>
                 <p className="text-xs font-medium opacity-80 leading-relaxed">Current average wait time is less than <span className="font-black text-white italic">2 minutes.</span></p>
               </div>
               <FaPaperPlane className="absolute -right-4 -bottom-4 text-white/10 text-6xl -rotate-12" />
            </div>
          </div>
        </div>
      </div>

      {/* --- LIVE CHAT OVERLAY --- */}
      <AnimatePresence>
        {showChat && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-8 right-8 w-96 h-[500px] bg-white shadow-2xl rounded-[2.5rem] border border-slate-200 z-50 flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-[#8b1c4a] p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <FaHeadset />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest">SkyHigh Assistant</p>
                  <p className="text-[10px] opacity-70">Always Online</p>
                </div>
              </div>
              <button onClick={() => setShowChat(false)} className="hover:rotate-90 transition-transform p-2">
                <FaTimes />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-medium ${
                    msg.role === 'user' ? 'bg-[#8b1c4a] text-white rounded-tr-none' : 'bg-white text-slate-700 shadow-sm rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100 flex gap-2">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-[#8b1c4a]"
              />
              <button type="submit" className="w-12 h-12 bg-[#8b1c4a] text-white rounded-xl flex items-center justify-center hover:bg-black transition-colors">
                <FaPaperPlane size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ContactCard = ({ icon, label, value }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow group">
    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-lg group-hover:scale-110 transition-transform">{icon}</div>
    <div>
      <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">{label}</p>
      <p className="text-sm font-black text-slate-800">{value}</p>
    </div>
  </div>
);

export default PassengerSupport;