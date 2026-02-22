import "../styles/footer.css";
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className="flight-footer">

      <div className="footer-container">
        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li>About Us</li>
            <li>Careers</li>
            <li>Press Releases</li>
            <li>Sponsorship</li>
            <li>Annual Reports</li>
            <li>Sustainability</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Group Companies</h4>
          <ul>
            <li>Airport Services</li>
            <li>Duty Free</li>
            <li>Cargo Services</li>
            <li>Executive Travel</li>
            <li>Internal Media</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Business Solutions</h4>
          <ul>
            <li>Corporate Travel</li>
            <li>Meetings & Events</li>
            <li>Advertising</li>
            <li>Affiliate Marketing</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Help</h4>
          <ul>
            <li>Contact Us</li>
            <li>Browse FAQs</li>
            <li>Travel Alerts</li>
            <li>Refund Policy</li>
          </ul>
        </div>
        <div className="footer-column social-section">
          <h4>Let’s stay connected</h4>

          <div className="social-icons">
            <span><FaFacebookF /></span>
            <span><BsTwitterX /></span>
            <span><FaLinkedinIn /></span>
            <span><FaYoutube /></span>
            <span><FaInstagram /></span>
          </div>
        </div>

      </div>
      <div className="footer-bottom">
        © 2026 SkyHigh Airlines — All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
