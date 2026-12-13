
import React, { useState, useEffect } from "react";
import mediaData from "../data/mediadata.js";
import "../styles/content.css";
import Navbar from "../components/Navbar";

function Movies() {
    const movies = mediaData.filter(item => item.type === "movie");

    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("All");
    const [year, setYear] = useState("All");
    const [rating, setRating] = useState("0");
    const [sort, setSort] = useState("default");
    const [recommendGenre, setRecommendGenre] = useState("All");

    const [selectedMovie, setSelectedMovie] = useState(null);
    const [trailer, setTrailer] = useState("");
    const [activeTab, setActiveTab] = useState("related");
    const [watchlist, setWatchlist] = useState([]);

    useEffect(() => {
        try {
            const saved = JSON.parse(
                localStorage.getItem("streamx-watchlist") || "[]"
            );
            setWatchlist(saved);
        } catch {
            setWatchlist([]);
        }
    }, []);

    useEffect(() => {
        document.body.classList.toggle(
            "modal-open",
            Boolean(selectedMovie || trailer)
        );

        return () => {
            document.body.classList.remove("modal-open");
        };
    }, [selectedMovie, trailer]);

    const years = [...new Set(movies.map(item => item.year))]
        .sort((a, b) => b - a);

    const filteredMovies = movies.filter(item => {
        const searchMatch =
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.genre.toLowerCase().includes(search.toLowerCase());

        const genreMatch = genre === "All" || item.genre === genre;
        const yearMatch = year === "All" || item.year === Number(year);
        const ratingMatch = item.rating >= Number(rating);

        return searchMatch && genreMatch && yearMatch && ratingMatch;
    });

    const sortedMovies = [...filteredMovies];

    if (sort === "rating") {
        sortedMovies.sort((a, b) => b.rating - a.rating);
    } else if (sort === "newest") {
        sortedMovies.sort((a, b) => b.year - a.year);
    } else if (sort === "alphabetical") {
        sortedMovies.sort((a, b) => a.title.localeCompare(b.title));
    }

    const trending = [...filteredMovies]
        .sort((a, b) => b.year - a.year)
        .slice(0, 4);

    const topRated = [...filteredMovies]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);

    const recommendations = movies
        .filter(item =>
            recommendGenre === "All" || item.genre === recommendGenre
        )
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);

    function openTrailer(url) {
        setTrailer(url + "?autoplay=1&rel=0");
    }

    function closeTrailer() {
        setTrailer("");
    }

    function toggleWatchlist() {
        if (!selectedMovie) return;

        let updated = [...watchlist];

        if (updated.includes(selectedMovie.id)) {
            updated = updated.filter(id => id !== selectedMovie.id);
        } else {
            updated.push(selectedMovie.id);
        }

        setWatchlist(updated);
        localStorage.setItem("streamx-watchlist", JSON.stringify(updated));
    }

    function openDetails(movie) {
        setSelectedMovie(movie);
        setActiveTab("related");
    }

    function closeDetails() {
        setSelectedMovie(null);
    }

    function MediaCard({ item }) {
        return (
            <div
                className="media-card"
                tabIndex="0"
                role="button"
                aria-label={`View details for ${item.title}`}
                onClick={() => openDetails(item)}
                onKeyDown={event => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openDetails(item);
                    }
                }}
            >
                <div className="thumbnail">
                    <img
                        className="movie-poster-image"
                        src={item.thumbnail}
                        alt={item.title}
                        onError={event => {
                            event.target.style.display = "none";
                        }}
                    />
                    <div className="play-circle">▶</div>
                    <span className="thumb-title">{item.title}</span>
                </div>

                <div className="card-content">
                    <h3>{item.title}</h3>
                    <p className="card-meta">
                        {item.year} · {item.genre}
                    </p>
                    <p className="card-rating">⭐ {item.rating}</p>

                    <div className="card-actions">
                        <button
                            className="primary-button watch-btn"
                            onClick={event => {
                                event.stopPropagation();
                                openTrailer(item.trailerUrl);
                            }}
                        >
                            ▶ Watch Trailer
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    function renderGrid(items, message) {
        if (items.length === 0) {
            return <p className="no-results">{message}</p>;
        }

        return items.map(item => (
            <MediaCard key={item.id} item={item} />
        ));
    }

    const relatedMovies = selectedMovie
        ? movies.filter(item =>
            item.genre === selectedMovie.genre &&
            item.id !== selectedMovie.id
        ).slice(0, 6)
        : [];

    useEffect(() => {
        function handleEscape(event) {
            if (event.key === "Escape") {
                if (trailer) {
                    closeTrailer();
                } else if (selectedMovie) {
                    closeDetails();
                }
            }
        }

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };
    }, [trailer, selectedMovie]);

    return (
        <>
            {/* COMMON NAVBAR */}
            <Navbar />

            <main className="page">

                <section className="page-heading">
                    <p className="eyebrow">
                        DISCOVER YOUR NEXT FAVOURITE
                    </p>
                    <h1>Explore <span>Movies</span></h1>
                    <p>Find something worth watching.</p>
                </section>

                <section className="filter-panel">
                    <input
                        type="search"
                        id="searchInput"
                        placeholder="Search movies..."
                        value={search}
                        onChange={event => setSearch(event.target.value)}
                    />

                    <select value={genre} onChange={event => setGenre(event.target.value)}>
                        <option value="All">All Genres</option>
                        {["Sci-Fi", "Action", "Drama", "Adventure", "Thriller", "Crime", "Comedy", "Mystery"].map(value => (
                            <option key={value} value={value}>{value}</option>
                        ))}
                    </select>

                    <select value={year} onChange={event => setYear(event.target.value)}>
                        <option value="All">All Years</option>
                        {years.map(value => (
                            <option key={value} value={value}>{value}</option>
                        ))}
                    </select>

                    <select value={rating} onChange={event => setRating(event.target.value)}>
                        <option value="0">All Ratings</option>
                        <option value="6">6+ Rating</option>
                        <option value="7">7+ Rating</option>
                        <option value="8">8+ Rating</option>
                    </select>

                    <select value={sort} onChange={event => setSort(event.target.value)}>
                        <option value="default">Sort By</option>
                        <option value="rating">Top Rated</option>
                        <option value="newest">Newest</option>
                        <option value="alphabetical">A to Z</option>
                    </select>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <h2>🔥 Trending Movies</h2>
                    </div>
                    <div className="media-grid">
                        {renderGrid(trending, "No matching titles found.")}
                    </div>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <h2>⭐ Top Rated Movies</h2>
                    </div>
                    <div className="media-grid">
                        {renderGrid(topRated, "No matching titles found.")}
                    </div>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <h2>🎬 All Movies</h2>
                        <span>{sortedMovies.length} results</span>
                    </div>
                    <div className="media-grid">
                        {renderGrid(sortedMovies, "No movies match your filters.")}
                    </div>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <h2>✨ Recommended For You</h2>
                    </div>

                    <div className="recommend-controls">
                        <label htmlFor="recommendGenre">Choose a genre:</label>

                        <select
                            id="recommendGenre"
                            value={recommendGenre}
                            onChange={event => setRecommendGenre(event.target.value)}
                        >
                            <option value="All">Any Genre</option>
                            {["Sci-Fi", "Action", "Drama", "Adventure", "Thriller", "Crime", "Comedy", "Mystery"].map(value => (
                                <option key={value} value={value}>{value}</option>
                            ))}
                        </select>
                    </div>

                    <div className="media-grid">
                        {renderGrid(recommendations, "No recommendations found for this genre.")}
                    </div>
                </section>
            </main>

            {/* MOVIE DETAILS MODAL */}
            {selectedMovie && (
                <div
                    className="modal show"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Movie details"
                    onClick={event => {
                        if (event.target === event.currentTarget) {
                            closeDetails();
                        }
                    }}
                >
                    <div className="modal-box details-box">
                        <button className="close-button" onClick={closeDetails}>
                            &times;
                        </button>

                        <div className="details-content">
                            <img
                                className="details-poster"
                                src={selectedMovie.thumbnail}
                                alt={selectedMovie.title}
                            />

                            <div className="details-info">
                                <p className="details-type">MOVIE</p>
                                <h2>{selectedMovie.title}</h2>
                                <p className="details-meta">
                                    {selectedMovie.year} · {selectedMovie.genre}
                                </p>
                                <p className="details-rating">
                                    ⭐ {selectedMovie.rating}/10
                                </p>
                                <p className="details-synopsis">
                                    {selectedMovie.synopsis ||
                                        `${selectedMovie.title} is a ${selectedMovie.genre.toLowerCase()} movie released in ${selectedMovie.year}. Open the trailer to learn more.`}
                                </p>

                                <div className="details-actions">
                                    <button
                                        className="primary-button"
                                        onClick={() => openTrailer(selectedMovie.trailerUrl)}
                                    >
                                        ▶ Watch Trailer
                                    </button>

                                    <button
                                        className="secondary-button"
                                        onClick={toggleWatchlist}
                                    >
                                        {watchlist.includes(selectedMovie.id)
                                            ? "✓ Added to Watchlist"
                                            : "+ Add to Watchlist"}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="details-tabs">
                            <button
                                className={`details-tab ${activeTab === "related" ? "active" : ""}`}
                                onClick={() => setActiveTab("related")}
                            >
                                You might also like
                            </button>

                            <button
                                className={`details-tab ${activeTab === "cast" ? "active" : ""}`}
                                onClick={() => setActiveTab("cast")}
                            >
                                Cast
                            </button>

                            <button
                                className={`details-tab ${activeTab === "info" ? "active" : ""}`}
                                onClick={() => setActiveTab("info")}
                            >
                                Details
                            </button>
                        </div>

                        <div className="details-tab-content">
                            {activeTab === "related" && (
                                <div className="related-grid">
                                    {relatedMovies.length > 0 ? relatedMovies.map(item => (
                                        <button
                                            className="related-card"
                                            key={item.id}
                                            onClick={() => openDetails(item)}
                                        >
                                            <img src={item.thumbnail} alt={item.title} />
                                            <span>{item.title}</span>
                                            <small>{item.year} · ★ {item.rating}</small>
                                        </button>
                                    )) : (
                                        <p className="details-empty">
                                            No similar titles are available yet.
                                        </p>
                                    )}
                                </div>
                            )}

                            {activeTab === "cast" && (
                                <div className="cast-list">
                                    {selectedMovie.cast?.length ? (
                                        selectedMovie.cast.map(person => (
                                            <span className="cast-person" key={person}>
                                                {person}
                                            </span>
                                        ))
                                    ) : (
                                        <p className="details-empty">
                                            Cast information has not been added for this title yet.
                                        </p>
                                    )}
                                </div>
                            )}

                            {activeTab === "info" && (
                                <div className="full-details-list">
                                    <p><strong>Type:</strong> Movie</p>
                                    <p><strong>Release year:</strong> {selectedMovie.year}</p>
                                    <p><strong>Genre:</strong> {selectedMovie.genre}</p>
                                    <p><strong>Rating:</strong> ⭐ {selectedMovie.rating}/10</p>
                                    {selectedMovie.runtime && (
                                        <p><strong>Runtime:</strong> {selectedMovie.runtime}</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* TRAILER MODAL */}
            {trailer && (
                <div
                    className="modal show"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Movie trailer"
                    onClick={event => {
                        if (event.target === event.currentTarget) {
                            closeTrailer();
                        }
                    }}
                >
                    <div className="modal-box video-box">
                        <button className="close-button" onClick={closeTrailer}>
                            &times;
                        </button>

                        <iframe
                            src={trailer}
                            title="Movie trailer"
                            allow="autoplay; encrypted-media; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </>
    );
}

export default Movies;
