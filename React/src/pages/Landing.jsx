
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/landing.css";

function Landing() {

  // Navbar scroll effect
  useEffect(() => {
    const navbar = document.querySelector(".navbar");

    const handleScroll = () => {
      if (navbar) {
        if (window.scrollY > 30) {
          navbar.style.boxShadow =
            "0 8px 30px rgba(0,0,0,0.35)";
        } else {
          navbar.style.boxShadow = "none";
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* NAVBAR */}

      <header className="navbar">

        <div className="navbar-left">
          <Link to="/" className="logo">
            <span className="logo-play">▶</span>
            Stream<span>X</span>
          </Link>
        </div>

        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#why-streamx">Why StreamX</a>
        </nav>

      </header>


      <main>

        {/* HERO SECTION */}

        <section className="hero">

          <div className="background-collage">
            <div className="movie-poster poster-one"></div>
            <div className="movie-poster poster-two"></div>
            <div className="movie-poster poster-three"></div>
            <div className="movie-poster poster-four"></div>
            <div className="movie-poster poster-five"></div>
            <div className="movie-poster poster-six"></div>
            <div className="movie-poster poster-seven"></div>
            <div className="movie-poster poster-eight"></div>
          </div>

          <div className="hero-overlay"></div>

          <div className="hero-content">

            <div className="hero-label">
              STREAMX ORIGINAL
            </div>

            <h1>
              Stories worth
              <br />
              <span>staying for.</span>
            </h1>

            <p>
              Movies, series, live streams, gaming,
              podcasts and shorts — all in one place,
              curated around what you actually want
              to watch.
            </p>

            <div className="hero-meta">
              <span>2026</span>
              <i></i>
              <span>Movies</span>
              <i></i>
              <span>Series</span>
              <i></i>
              <span>Live</span>
              <i></i>
              <span>Gaming</span>
            </div>

            <Link to="/login" className="explore-btn">
              <span>▶</span>
              Explore StreamX
              <strong>→</strong>
            </Link>

          </div>

        </section>


        {/* FEATURES SECTION */}

        <section className="features" id="features">

          <div className="feature-container">

            <div className="feature-card">
              <div className="feature-icon">◉</div>

              <h3>
                Everything in One Place
              </h3>

              <p>
                Movies, series, live streams,
                gaming, podcasts and shorts
                all together.
              </p>
            </div>


            <div className="feature-card">
              <div className="feature-icon">▣</div>

              <h3>
                Discover Something New
              </h3>

              <p>
                Find content based on your
                mood, genre, time and interests.
              </p>
            </div>


            <div className="feature-card">
              <div className="feature-icon">✦</div>

              <h3>
                Built for Your Way to Watch
              </h3>

              <p>
                From quick shorts to long movies,
                choose exactly what fits your time.
              </p>
            </div>


            <div className="feature-card">
              <div className="feature-icon">▱</div>

              <h3>
                Watch Together
              </h3>

              <p>
                Create a room, share the code
                and enjoy content together.
              </p>
            </div>

          </div>

        </section>


        {/* BOTTOM CTA */}

        <section className="bottom-cta" id="why-streamx">

          <div className="cta-content">

            <span>
              STREAMX
            </span>

            <h2>
              Discover. Watch.
              <strong> Stay.</strong>
            </h2>

            <p>
              Your next story is waiting.
            </p>

            <Link to="/loading" className="cta-btn">
              Explore StreamX
              <span>→</span>
            </Link>

          </div>

        </section>

      </main>


      {/* FOOTER */}

      <footer>

        <div className="footer-main">

          <div className="footer-brand">

            <Link to="/" className="footer-logo">
              <span>▶</span>
              Stream<span>X</span>
            </Link>

            <p>
              Stories worth staying for.
            </p>

          </div>


          <div className="footer-column">

            <h4>Explore</h4>

            <a href="#features">
              Features
            </a>

            <a href="#why-streamx">
              Why StreamX
            </a>

          </div>


          <div className="footer-column">

            <h4>StreamX</h4>

            <a href="#features">
              Features
            </a>

            <a href="#why-streamx">
              About
            </a>

          </div>

        </div>


        <div className="footer-bottom">

          <span>
            © 2026 StreamX. All rights reserved.
          </span>

          <span>
            Stories worth staying for.
          </span>

        </div>

      </footer>

    </>
  );
}

export default Landing;
