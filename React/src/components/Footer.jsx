
import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>
            STREAM<span>X</span>
          </h2>

          <p>
            Your destination for movies, series and live entertainment.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/home">Home</Link>
          <Link to="/movies">Movies</Link>
          <Link to="/series">Series</Link>
          <Link to="/live">Live</Link>
        </div>

        <div className="footer-links">
          <h3>Account</h3>

          <Link to="/profile">Profile</Link>
          <Link to="/watchlist">Watchlist</Link>
          <Link to="/history">History</Link>
          <Link to="/settings">Settings</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 StreamX. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
