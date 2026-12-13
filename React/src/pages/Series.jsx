
import React, { useState, useEffect } from "react";
import mediaData from "../data/mediaData.js";
import "../styles/content.css";
import Navbar from "../components/Navbar";

function Series() {
    const series = mediaData.filter(item => item.type === "series");

    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("All");
    const [year, setYear] = useState("All");
    const [rating, setRating] = useState("0");
    const [sort, setSort] = useState("default");
    const [recommendGenre, setRecommendGenre] = useState("All");

    const [selectedSeries, setSelectedSeries] = useState(null);
    const [trailer, setTrailer] = useState("");
    const [activeTab, setActiveTab] = useState("related");
    const [watchlist, setWatchlist] = useState([]);

    const genres = [
        "Mystery", "Crime", "Drama", "Fantasy",
        "Sci-Fi", "Action", "Adventure", "Thriller", "Comedy"
    ];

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
            Boolean(selectedSeries || trailer)
        );

        return () => {
            document.body.classList.remove("modal-open");
        };
    }, [selectedSeries, trailer]);

    useEffect(() => {
        function handleEscape(event) {
            if (event.key === "Escape") {
                if (trailer) {
                    closeTrailer();
                } else if (selectedSeries) {
                    closeDetails();
                }
            }
        }

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };
    }, [trailer, selectedSeries]);

    const years = [...new Set(series.map(item => item.year))]
        .sort((a, b) => b - a);

    const filteredSeries = series.filter(item => {
        const searchMatch =
            item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.genre.toLowerCase().includes(search.toLowerCase());

        const genreMatch = genre === "All" || item.genre === genre;
        const yearMatch = year === "All" || item.year === Number(year);
        const ratingMatch = item.rating >= Number(rating);

        return searchMatch && genreMatch && yearMatch && ratingMatch;
    });

    const sortedSeries = [...filteredSeries];

    if (sort === "rating") {
        sortedSeries.sort((a, b) => b.rating - a.rating);
    } else if (sort === "newest") {
        sortedSeries.sort((a, b) => b.year - a.year);
    } else if (sort === "alphabetical") {
        sortedSeries.sort((a, b) => a.title.localeCompare(b.title));
    }

    const trending = [...filteredSeries]
        .sort((a, b) => b.year - a.year)
        .slice(0, 4);

    const topRated = [...filteredSeries]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);

    const recommendations = series
        .filter(item =>
            recommendGenre === "All" || item.genre === recommendGenre
        )
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4);

    function openTrailer(url) {
        if (url) {
            setTrailer(url + "?autoplay=1&rel=0");
        }
    }

    function closeTrailer() {
        setTrailer("");
    }

    function openDetails(item) {
        setSelectedSeries(item);
        setActiveTab("related");
    }

    function closeDetails() {
        setSelectedSeries(null);
    }

    function toggleWatchlist() {
        if (!selectedSeries) return;

        let updated = [...watchlist];

        if (updated.includes(selectedSeries.id)) {
            updated = updated.filter(id => id !== selectedSeries.id);
        } else {
            updated.push(selectedSeries.id);
        }

        setWatchlist(updated);
        localStorage.setItem("streamx-watchlist", JSON.stringify(updated));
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

                    <p className="card-rating">
                        ⭐ {item.rating}
                    </p>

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

    const relatedSeries = selectedSeries
        ? series.filter(item =>
            item.genre === selectedSeries.genre &&
            item.id !== selectedSeries.id
        ).slice(0, 6)
        : [];

    return (
        <>
            {/* Shared Navbar */}
            <Navbar
                onSearchClick={() => {
                    document.getElementById("searchInput")
                        ?.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });

                    document.getElementById("searchInput")?.focus();
                }}
            />

            <main className="page">

                <section className="page-heading">
                    <p className="eyebrow">
                        YOUR NEXT BINGE STARTS HERE
                    </p>

                    <h1>Explore <span>Series</span></h1>

                    <p>
                        Discover stories worth coming back to.
                    </p>
                </section>

                <section className="filter-panel">
                    <input
                        type="search"
                        id="searchInput"
                        placeholder="Search series..."
                        value={search}
                        onChange={event => setSearch(event.target.value)}
                    />

                    <select
                        value={genre}
                        onChange={event => setGenre(event.target.value)}
                    >
                        <option value="All">All Genres</option>

                        {genres.map(value => (
                            <option key={value} value={value}>
                                {value}
                            </option>
                        ))}
                    </select>

                    <select
                        value={year}
                        onChange={event => setYear(event.target.value)}
                    >
                        <option value="All">All Years</option>

                        {years.map(value => (
                            <option key={value} value={value}>
                                {value}
                            </option>
                        ))}
                    </select>

                    <select
                        value={rating}
                        onChange={event => setRating(event.target.value)}
                    >
                        <option value="0">All Ratings</option>
                        <option value="6">6+ Rating</option>
                        <option value="7">7+ Rating</option>
                        <option value="8">8+ Rating</option>
                    </select>

                    <select
                        value={sort}
                        onChange={event => setSort(event.target.value)}
                    >
                        <option value="default">Sort By</option>
                        <option value="rating">Top Rated</option>
                        <option value="newest">Newest</option>
                        <option value="alphabetical">A to Z</option>
                    </select>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <h2>🔥 Trending Series</h2>
                    </div>

                    <div className="media-grid">
                        {renderGrid(trending, "No matching titles found.")}
                    </div>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <h2>⭐ Top Rated Series</h2>
                    </div>

                    <div className="media-grid">
                        {renderGrid(topRated, "No matching titles found.")}
                    </div>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <h2>🎬 All Series</h2>
                        <span>{sortedSeries.length} results</span>
                    </div>

                    <div className="media-grid">
                        {renderGrid(
                            sortedSeries,
                            "No series match your filters."
                        )}
                    </div>
                </section>

                <section className="content-section">
                    <div className="section-heading">
                        <h2>✨ Recommended For You</h2>
                    </div>

                    <div className="recommend-controls">
                        <label htmlFor="recommendGenre">
                            Choose a genre:
                        </label>

                        <select
                            id="recommendGenre"
                            value={recommendGenre}
                            onChange={event =>
                                setRecommendGenre(event.target.value)
                            }
                        >
                            <option value="All">Any Genre</option>

                            {genres.map(value => (
                                <option key={value} value={value}>
                                    {value}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="media-grid">
                        {renderGrid(
                            recommendations,
                            "No recommendations found for this genre."
                        )}
                    </div>
                </section>
            </main>

            {selectedSeries && (
                <div
                    className="modal show"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Series details"
                    onClick={event => {
                        if (event.target === event.currentTarget) {
                            closeDetails();
                        }
                    }}
                >
                    <div className="modal-box details-box">
                        <button
                            className="close-button"
                            onClick={closeDetails}
                        >
                            &times;
                        </button>

                        <div className="details-content">
                            <img
                                className="details-poster"
                                src={selectedSeries.thumbnail}
                                alt={selectedSeries.title}
                            />

                            <div className="details-info">
                                <p className="details-type">SERIES</p>

                                <h2>{selectedSeries.title}</h2>

                                <p className="details-meta">
                                    {selectedSeries.year} · {selectedSeries.genre}
                                </p>

                                <p className="details-rating">
                                    ⭐ {selectedSeries.rating}/10
                                </p>

                                <p className="details-synopsis">
                                    {selectedSeries.synopsis ||
                                        `${selectedSeries.title} is a ${selectedSeries.genre.toLowerCase()} series released in ${selectedSeries.year}. Open the trailer to learn more.`}
                                </p>

                                <div className="details-actions">
                                    <button
                                        className="primary-button"
                                        onClick={() =>
                                            openTrailer(selectedSeries.trailerUrl)
                                        }
                                    >
                                        ▶ Watch Trailer
                                    </button>

                                    <button
                                        className="secondary-button"
                                        onClick={toggleWatchlist}
                                    >
                                        {watchlist.includes(selectedSeries.id)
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
                                    {relatedSeries.length > 0
                                        ? relatedSeries.map(item => (
                                            <button
                                                className="related-card"
                                                key={item.id}
                                                onClick={() => openDetails(item)}
                                            >
                                                <img
                                                    src={item.thumbnail}
                                                    alt={item.title}
                                                />

                                                <span>{item.title}</span>

                                                <small>
                                                    {item.year} · ★ {item.rating}
                                                </small>
                                            </button>
                                        ))
                                        : (
                                            <p className="details-empty">
                                                No similar titles are available yet.
                                            </p>
                                        )}
                                </div>
                            )}

                            {activeTab === "cast" && (
                                <div className="cast-list">
                                    {selectedSeries.cast?.length ? (
                                        selectedSeries.cast.map(person => (
                                            <span
                                                className="cast-person"
                                                key={person}
                                            >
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
                                    <p><strong>Type:</strong> Series</p>
                                    <p><strong>Release year:</strong> {selectedSeries.year}</p>
                                    <p><strong>Genre:</strong> {selectedSeries.genre}</p>
                                    <p><strong>Rating:</strong> ⭐ {selectedSeries.rating}/10</p>

                                    {selectedSeries.seasons && (
                                        <p>
                                            <strong>Seasons:</strong> {selectedSeries.seasons}
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {trailer && (
                <div
                    className="modal show"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Series trailer"
                    onClick={event => {
                        if (event.target === event.currentTarget) {
                            closeTrailer();
                        }
                    }}
                >
                    <div className="modal-box video-box">
                        <button
                            className="close-button"
                            onClick={closeTrailer}
                        >
                            &times;
                        </button>

                        <iframe
                            src={trailer}
                            title="Series trailer"
                            allow="autoplay; encrypted-media; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            )}
        </>
    );
}

export default Series;
