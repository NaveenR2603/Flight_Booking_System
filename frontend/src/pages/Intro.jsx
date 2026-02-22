import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Intro = () => {
  const navigate = useNavigate();
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <img
        src="/Explore/intro-new.png"
        alt="Travel Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>

      <div className="relative z-10 h-full flex items-center justify-center px-6 text-white">
      <div
        className="
          relative
          bg-blue-500/20
          backdrop-blur-2xl
          rounded-3xl
          px-8 py-10
          max-w-sm w-full
          text-center
          shadow-[0_20px_50px_rgba(0,0,0,0.35)]
          border border-white/30
          animate-fade-in
        "
        style={{
          boxShadow: `
            inset 0 1px 3px rgba(255,255,255,0.35),
            inset 0 -4px 8px rgba(0,0,0,0.2),
            0 20px 50px rgba(0,0,0,0.35)
          `
        }}
      >
        <h1 className="text-2xl font-bold mb-3">
          Adventure Starts <br /> with a Tap
        </h1>

        <p className="text-sm text-white/90 mb-10">
          From flight to hotel, plan every trip in just a few taps.
        </p>
        <button
          onClick={() => navigate("/login")}
          className="
            absolute
            left-1/2
            -bottom-7
            -translate-x-1/2
            w-14 h-14
            rounded-full
           bg-white/90 text-blue-700 backdrop-blur-lg
            flex items-center justify-center
            shadow-xl
            hover:scale-110 active:scale-95
            transition-all duration-300
          "
        >
          <ArrowRight size={22} />
        </button>
      </div>
    </div>
    </div>
  );
};

export default Intro;
