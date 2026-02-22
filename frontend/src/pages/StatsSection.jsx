import { useEffect, useState } from "react";
import "../styles/stats.css";

const StatsSection = () => {
  const [flights, setFlights] = useState(1);
  useEffect(() => {
    let start = 1;
    const end = 1000;
    const speed = 15;

    const counter = setInterval(() => {
      start += 12;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setFlights(start);
    }, speed);

    return () => clearInterval(counter);
  }, []);

  return (
    <section className="stats-section">

      <div className="stats-grid">

        <div className="stats-big-card">

          <div className="stats-content">
            <h1>{flights.toLocaleString()}+</h1>
            <p>Daily Flights</p>

            <div className="rating-badge">
              ⭐ 4.8 Rating
            </div>
          </div>

        </div>
        <div className="stats-card">
          <h2>90+</h2>
          <p>Domestic<br />Destinations</p>
        </div>

        <div className="stats-card">
          <h2>40+</h2>
          <p>International<br />Destinations</p>
        </div>

        <div className="stats-card">
          <h2>750M+</h2>
          <p>Happy<br />Customers</p>
        </div>

        <div className="stats-card">
          <h2>400+</h2>
          <p>Fleet<br />Strong</p>
        </div>
      </div>

    </section>
  );
};

export default StatsSection;
