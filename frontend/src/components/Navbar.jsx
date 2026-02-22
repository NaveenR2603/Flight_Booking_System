import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const baseLink =
  "relative py-1 text-primary font-semibold text-base transition-all duration-300 " +
  "after:absolute after:left-0 after:-bottom-[2px] after:h-[2px] after:w-0 " +
  "after:bg-primary after:transition-all after:duration-300 " +
  "hover:after:w-full";

const activeLink = "after:w-full";

const Navbar = () => {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-0 w-full h-20 
        z-50 flex items-center justify-between px-12
        transition-all duration-300 ease-in-out
        ${
          scrolled
            ? "bg-white/90 backdrop-blur-lg shadow-md border-b border-gray-200"
            : "bg-white/60 backdrop-blur-md border-b border-white/30"
        }
      `}
    >
      <NavLink to="/" className="flex items-center gap-2">
        <span className="text-2xl font-extrabold text-primary tracking-tight drop-shadow-sm">
          SkyHigh
        </span>
      </NavLink>

      <ul className="flex gap-8 text-base">

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `${baseLink} ${isActive ? activeLink : ""}`
          }
        >
          Flights
        </NavLink>

        <NavLink
          to="/hotels"
          className={({ isActive }) =>
            `${baseLink} ${isActive ? activeLink : ""}`
          }
        >
          Hotels
        </NavLink>

        <NavLink
          to="/trips"
          className={({ isActive }) =>
            `${baseLink} ${isActive ? activeLink : ""}`
          }
        >
          Trips
        </NavLink>

        <NavLink
          to="/support"
          className={({ isActive }) =>
            `${baseLink} ${isActive ? activeLink : ""}`
          }
        >
          Support
        </NavLink>

      </ul>

      <NavLink
        to="/intro"
        className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-bold"
      >
        Login
      </NavLink>
    </nav>
  );
};

export default Navbar;
