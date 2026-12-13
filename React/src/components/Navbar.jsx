
import { Link, useLocation } from "react-router-dom";
import "../styles/navbar.css";

function Navbar({ onSearchClick }) {
    const location = useLocation();

    return (
        <header className="streamx-navbar">

            <div className="streamx-nav-container">

                {/* Logo - Left */}
                <Link to="/home" className="streamx-logo">
                    STREAM<span>X</span>
                </Link>

                {/* Navigation - Centre */}
                <nav className="streamx-nav-links">

                    <Link
                        to="/home"
                        className={location.pathname === "/home" ? "active" : ""}
                    >
                        Home
                    </Link>

                    <Link
                        to="/movies"
                        className={location.pathname === "/movies" ? "active" : ""}
                    >
                        Movies
                    </Link>

                    <Link
                        to="/series"
                        className={location.pathname === "/series" ? "active" : ""}
                    >
                        Series
                    </Link>

                    <Link
                        to="/live"
                        className={location.pathname === "/live" ? "active" : ""}
                    >
                        Live
                    </Link>

                </nav>

                {/* Right Side */}
                <div className="streamx-right-menu">

                    {/* Search */}
                    <button
                        className="streamx-search-btn"
                        onClick={onSearchClick}
                        aria-label="Open search"
                    >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="10.8" cy="10.8" r="7.2" />
                            <path d="M16.2 16.2 22 22" />
                        </svg>
                    </button>

                    {/* History */}
                    <Link
                        to="/history"
                        className={location.pathname === "/history" ? "active" : ""}
                    >
                        History
                    </Link>

                    {/* Settings */}
                    <Link
                        to="/settings"
                        className={location.pathname === "/settings" ? "active" : ""}
                    >
                        Settings
                    </Link>

                    {/* Profile */}
                    <Link
                        to="/profile"
                        className={location.pathname === "/profile" ? "active" : ""}
                    >
                        Profile
                    </Link>

                </div>

            </div>

        </header>
    );
}

export default Navbar;
