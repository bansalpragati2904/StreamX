
import { Link } from "react-router-dom";
import "../styles/hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">WELCOME TO STREAMX</p>

        <h1>
          Unlimited Entertainment.
          <br />
          One Destination.
        </h1>

        <p className="hero-description">
          Explore movies, series and live entertainment all in one place.
        </p>

        <div className="hero-buttons">
          <Link to="/movies" className="hero-button">
            Explore Movies
          </Link>

          <Link to="/series" className="hero-button secondary">
            Explore Series
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
