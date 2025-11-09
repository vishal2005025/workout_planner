import React from "react";
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterestP, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-links">
          <div className="footer-col">
            <h2 className="footer-logo">BodySync</h2>
            <ul>
              <li><Link to="/programs">Programs</Link></li>
              <li><Link to="/trainers">Trainers</Link></li>
              <li><Link to="/blog">Blogs</Link></li>
              <li><Link to="/signin">Signin</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <ul>
              <li><Link to="/">Consumer care</Link></li>
              <li><Link to="/">Members</Link></li>
              <li><Link to="/">Bodysync® partners</Link></li>

            </ul>
          </div>

          <div className="footer-col subscribe">
            <p className="subscribe-text">Get the freshest BodySync news</p>
            <form>
              <div className="input-group">
                <input type="email" placeholder="Your email here" />
                <button type="submit">Subscribe</button>
              </div>
              <label className="checkbox">
                <input type="checkbox" />
                <span>By checking the box, you will get all updates.</span>
              </label>
            </form>
          </div>
        </div>

        <div className="footer-social">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="facebook"><FaFacebookF /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="instagram"><FaInstagram /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="twitter"><FaTwitter /></a>
          <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="pinterest"><FaPinterestP /></a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="youtube"><FaYoutube /></a>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
