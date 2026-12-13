
import React, { useState } from "react";
import "../styles/home.css";
import Navbar from "../components/Navbar";

import {
  movies,
  bollywood,
  anime,
  cartoons,
  podcasts,
  realityShows,
  trendingTitles,
  continueTitles,
  allTitles
} from "../data/home";

function Home() {
  // My List
  const [myList, setMyList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("streamx-my-list")) || [];
    } catch {
      return [];
    }
  });

  // Watch History
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("streamx-watch-history")) || [];
    } catch {
      return [];
    }
  });

  // Search
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  // Details and Video
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [videoMovie, setVideoMovie] = useState(null);

  // Watch Together
  const [roomOpen, setRoomOpen] = useState(false);
  const [roomMode, setRoomMode] = useState("create");
  const [roomName, setRoomName] = useState("Movie Night");
  const [roomContent, setRoomContent] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [roomCreated, setRoomCreated] = useState(false);
  const [activeRoom, setActiveRoom] = useState(null);

  // Toast
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2500);
  };

  // Find Movie
  const findMovie = (id) => {
    return allTitles.find((movie) => movie.id === id);
  };

  // Saved Movies
  const savedMovies = myList
    .map((item) => {
      if (typeof item === "string") {
        return findMovie(item);
      }

      return item;
    })
    .filter(Boolean);

  // Add or Remove My List
  const toggleMyList = (movie) => {
    const alreadySaved = savedMovies.some(
      (item) => item.id === movie.id
    );

    let updatedList;

    if (alreadySaved) {
      updatedList = savedMovies.filter(
        (item) => item.id !== movie.id
      );

      showToast("Removed from My List");
    } else {
      updatedList = [...savedMovies, movie];

      showToast("Added to My List");
    }

    setMyList(updatedList);

    localStorage.setItem(
      "streamx-my-list",
      JSON.stringify(updatedList.map((item) => item.id))
    );
  };

  // Continue Watching
  const continueWatching = history.length
    ? history
        .map((item) => {
          const movie = findMovie(item.id);

          return movie
            ? {
                ...movie,
                progress: item.progress || 20
              }
            : null;
        })
        .filter(Boolean)
    : continueTitles.map((movie) => ({
        ...movie,
        progress: 25
      }));

  // Play Movie
  const playMovie = (movie) => {
    if (!movie) {
      showToast("Movie not found");
      return;
    }

    if (!movie.video) {
      showToast("Video URL is missing");
      return;
    }

    setVideoMovie(movie);

    // Update watch history
    const updatedHistory = [
      {
        id: movie.id,
        progress: 25
      },
      ...history.filter((item) => item.id !== movie.id)
    ];

    setHistory(updatedHistory);

    localStorage.setItem(
      "streamx-watch-history",
      JSON.stringify(updatedHistory)
    );
  };

  // Close Video
  const closeVideo = () => {
    setVideoMovie(null);
  };

  // Search Results
  const searchResults = allTitles.filter((movie) =>
    movie.title.toLowerCase().includes(searchText.toLowerCase())
  );

  // CREATE ROOM
  const createRoom = () => {
    if (!roomName.trim()) {
      showToast("Please enter a room name");
      return;
    }

    let rooms = {};

    try {
      rooms = JSON.parse(
        localStorage.getItem("streamx-rooms") || "{}"
      );
    } catch {
      rooms = {};
    }

    // Generate unique room code
    let code;

    do {
      code = Math.random()
        .toString(36)
        .substring(2, 6)
        .toUpperCase();
    } while (rooms[code]);

    const newRoom = {
      code: code,
      name: roomName.trim(),
      content: roomContent,
      createdAt: new Date().toISOString()
    };

    // Save room
    rooms[code] = newRoom;

    localStorage.setItem(
      "streamx-rooms",
      JSON.stringify(rooms)
    );

    localStorage.setItem("streamx-room-code", code);

    setRoomCode(code);
    setActiveRoom(newRoom);
    setRoomCreated(true);

    showToast("Room created successfully!");
  };

  // JOIN ROOM
  const joinRoom = () => {
    const code = joinCode.trim().toUpperCase();

    if (code.length !== 4) {
      showToast("Enter a valid 4-character room code");
      return;
    }

    let rooms = {};

    try {
      rooms = JSON.parse(
        localStorage.getItem("streamx-rooms") || "{}"
      );
    } catch {
      rooms = {};
    }

    const room = rooms[code];

    if (!room) {
      showToast("Room not found. Check the code.");
      return;
    }

    setActiveRoom(room);
    setRoomOpen(false);
    setJoinCode("");

    showToast(`Joined ${room.name} successfully!`);
  };

  // Copy Room Code
  const copyRoomCode = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      showToast("Room code copied!");
    } catch {
      showToast("Unable to copy. Please copy the code manually.");
    }
  };

  // Leave Room
  const leaveRoom = () => {
    setActiveRoom(null);
    setRoomCreated(false);
    setRoomCode("");
    showToast("You left the room");
  };

  // Scroll Carousel
  const scrollCarousel = (id, direction) => {
    const grid = document.getElementById(id);

    if (grid) {
      grid.scrollBy({
        left: direction * 500,
        behavior: "smooth"
      });
    }
  };

  // Render Cards
  const renderCards = (items, showProgress = false) => {
    if (!items || items.length === 0) {
      return (
        <p className="search-empty">
          Your list is empty. Add titles using + My List.
        </p>
      );
    }

    return items.map((movie) => {
      const isSaved = savedMovies.some(
        (item) => item.id === movie.id
      );

      return (
        <article className="media-card" key={movie.id}>
          <div
            className="media-poster"
            role="button"
            tabIndex="0"
            onClick={() => setSelectedMovie(movie)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                setSelectedMovie(movie);
              }
            }}
            aria-label={`Details for ${movie.title}`}
          >
            <img
              className="poster-image"
              src={movie.image}
              alt={`${movie.title} poster`}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement.classList.add(
                  "image-missing"
                );
              }}
            />

            <button
              className="poster-play"
              onClick={(event) => {
                event.stopPropagation();
                playMovie(movie);
              }}
              aria-label="Play"
            >
              ▶
            </button>
          </div>

          <div className="media-info">
            <h3 className="media-title">{movie.title}</h3>

            <p className="media-meta">
              {movie.category || ""}
              {movie.year ? ` · ${movie.year}` : ""}
              {movie.duration ? ` · ${movie.duration}` : ""}
            </p>

            <div className="media-actions">
              <button
                className="card-action"
                onClick={() => playMovie(movie)}
              >
                ▶ Play
              </button>

              <button
                className="card-action"
                onClick={() => toggleMyList(movie)}
              >
                {isSaved ? "✓ Saved" : "+ My List"}
              </button>
            </div>

            {showProgress && (
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${movie.progress || 25}%`
                  }}
                />
              </div>
            )}
          </div>
        </article>
      );
    });
  };

  // Reusable Section
  const renderSection = (
    id,
    title,
    items,
    subtitle = "",
    showProgress = false
  ) => (
    <section className="content-section" id={`${id}Section`}>
      <div className="section-heading">
        <div>
          {subtitle && <p className="section-label">{subtitle}</p>}
          <h2>{title}</h2>
        </div>
      </div>

      <div className="carousel-wrapper">
        <button
          className="carousel-arrow left"
          onClick={() => scrollCarousel(`${id}Grid`, -1)}
          aria-label={`Scroll ${title} left`}
        >
          ‹
        </button>

        <div className="content-grid" id={`${id}Grid`}>
          {renderCards(items, showProgress)}
        </div>

        <button
          className="carousel-arrow right"
          onClick={() => scrollCarousel(`${id}Grid`, 1)}
          aria-label={`Scroll ${title} right`}
        >
          ›
        </button>
      </div>
    </section>
  );

  return (
    <>
      {/* SHARED NAVBAR */}

      <Navbar onSearchClick={() => setSearchOpen(true)} />

      {/* HERO */}

      <section className="hero">
        <div className="hero-backdrop" />

        <div className="hero-content">
          <p className="hero-tag">STREAMX ORIGINALS</p>

          <p className="hero-eyebrow">
            YOUR NEXT FAVOURITE STARTS HERE
          </p>

          <h1>
            One Place.
            <br />
            Unlimited Stories.
          </h1>

          <p className="hero-description">
            Discover movies, series, anime, cartoons and
            podcasts—all in one place.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-button"
              onClick={() => playMovie(trendingTitles[0])}
            >
              ▶ Watch Now
            </button>

            <button
              className="secondary-button"
              onClick={() => setSelectedMovie(trendingTitles[0])}
            >
              ⓘ More Info
            </button>
          </div>

          <p className="hero-hint">
            Discover something worth watching today.
          </p>
        </div>
      </section>

      <main>
        {/* CONTINUE WATCHING */}

        {renderSection(
          "continue",
          "Continue Watching",
          continueWatching,
          "PICK UP WHERE YOU LEFT OFF",
          true
        )}

        {/* TRENDING NOW */}

        {renderSection(
          "trending",
          "Trending Now",
          trendingTitles,
          "WHAT EVERYONE IS WATCHING"
        )}

        {/* EXPLORE STREAMX */}

        <section className="content-section" id="exploreSection">
          <div className="section-heading">
            <div>
              <p className="section-label">EXPLORE YOUR UNIVERSE</p>
              <h2>Explore StreamX</h2>
            </div>
          </div>

          <div className="universe-grid">
            <a href="/movies" className="universe-tile movies-tile">
              <span>DISCOVER</span>
              <h3>Movies</h3>
              <p>Stories worth your time.</p>
            </a>

            <a href="/series" className="universe-tile series-tile">
              <span>BINGE-WORTHY</span>
              <h3>Series</h3>
              <p>Your next long watch.</p>
            </a>

            <a href="/live" className="universe-tile live-tile">
              <span>LIVE NOW</span>
              <h3>Live Pulse</h3>
              <p>Happening right now.</p>
            </a>

            <a href="#podcastsSection" className="universe-tile podcasts-tile">
              <span>LISTEN IN</span>
              <h3>Podcasts</h3>
              <p>Ideas worth hearing.</p>
            </a>
          </div>
        </section>

        {/* POPULAR ASIAN SERIES */}

        {renderSection(
          "english",
          "Popular Asian Series (K-Dramas & C-Dramas)",
          movies
        )}

        {/* BOLLYWOOD */}

        {renderSection("bollywood", "Bollywood", bollywood)}

        {/* ANIME */}

        {renderSection("anime", "Anime", anime)}

        {/* CARTOONS */}

        {renderSection("cartoons", "Cartoons", cartoons)}

        {/* PODCASTS */}

        {renderSection("podcasts", "Podcasts", podcasts)}

        {/* REALITY SHOWS */}

        {renderSection(
          "realityShows",
          "Reality Shows",
          realityShows,
          "INDIA & AROUND THE WORLD"
        )}

        {/* MY LIST */}

        {renderSection(
          "myList",
          "My List",
          savedMovies,
          "YOUR PERSONAL COLLECTION"
        )}

        {/* WATCH TOGETHER */}

        <section className="watch-together" id="watchTogether">
          <div>
            <p className="section-label">WATCH TOGETHER</p>

            <h2>Good stories are better shared.</h2>

            <p>
              Create a room and share its code with your friends.
            </p>
          </div>

          <div className="room-buttons">
            <button
              className="primary-button"
              onClick={() => {
                setRoomMode("create");
                setRoomCreated(false);
                setRoomOpen(true);
              }}
            >
              Create Room
            </button>

            <button
              className="secondary-button"
              onClick={() => {
                setRoomMode("join");
                setRoomCreated(false);
                setRoomOpen(true);
              }}
            >
              Join Room
            </button>
          </div>
        </section>

        {/* ACTIVE ROOM DETAILS */}

        {activeRoom && (
          <section className="active-room-section">
            <p className="section-label">YOUR WATCH ROOM</p>

            <h3>{activeRoom.name}</h3>

            <p>
              Content: {activeRoom.content || "Not selected"}
            </p>

            <p>
              Room Code: <strong>{activeRoom.code}</strong>
            </p>

            <button
              className="secondary-button"
              onClick={leaveRoom}
            >
              Leave Room
            </button>
          </section>
        )}
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-top">
          <a href="/" className="logo">
            STREAM<span>X</span>
          </a>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              Instagram
            </a>

            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              Facebook
            </a>

            <a href="https://www.google.com/" target="_blank" rel="noreferrer">
              Google
            </a>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-column">
            <a href="/movies">Movies</a>
            <a href="/series">Series</a>
          </div>

          <div className="footer-column">
            <a href="/live">Live Pulse</a>
            <a href="#podcastsSection">Podcasts</a>
          </div>

          <div className="footer-column">
            <a href="#animeSection">Anime</a>
            <a href="#cartoonsSection">Cartoons</a>
          </div>

          <div className="footer-column">
            <a href="/profile">Profile</a>
            <a href="#myListSection">My List</a>
          </div>
        </div>

        <p className="footer-copyright">
          © 2026 StreamX. Your entertainment, your universe.
        </p>
      </footer>

      {/* SEARCH OVERLAY */}

      <div className={`search-overlay ${searchOpen ? "show" : ""}`}>
        <div className="search-panel">
          <div className="search-top">
            <input
              type="search"
              placeholder="Search movies, series, anime..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              autoComplete="off"
            />

            <button
              className="close-button"
              onClick={() => {
                setSearchOpen(false);
                setSearchText("");
              }}
            >
              ✕
            </button>
          </div>

          <div className="search-results">
            {searchText.trim() !== "" &&
              (searchResults.length > 0 ? (
                searchResults.map((movie) => (
                  <div
                    className="search-result"
                    key={movie.id}
                    onClick={() => {
                      setSelectedMovie(movie);
                      setSearchOpen(false);
                    }}
                  >
                    {movie.title}
                  </div>
                ))
              ) : (
                <p className="search-empty">No results found.</p>
              ))}
          </div>
        </div>
      </div>

      {/* DETAILS OVERLAY */}

      <div className={`details-overlay ${selectedMovie ? "show" : ""}`}>
        {selectedMovie && (
          <div className="details-panel">
            <button
              className="close-button details-close"
              onClick={() => setSelectedMovie(null)}
            >
              ✕
            </button>

            <div
              className="details-poster"
              style={{
                backgroundImage: `url("${selectedMovie.image}")`
              }}
            />

            <div className="details-body">
              <p className="section-label">
                {selectedMovie.category}
              </p>

              <h2>{selectedMovie.title}</h2>

              <p className="details-meta">
                {selectedMovie.year} · {selectedMovie.duration}
              </p>

              <p>{selectedMovie.description}</p>

              <div className="hero-buttons">
                <button
                  className="primary-button"
                  onClick={() => {
                    playMovie(selectedMovie);
                    setSelectedMovie(null);
                  }}
                >
                  ▶ Play
                </button>

                <button
                  className="secondary-button"
                  onClick={() => toggleMyList(selectedMovie)}
                >
                  + My List
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* WATCH TOGETHER MODAL */}

      {roomOpen && (
        <div className="modal show">
          <div className="modal-panel room-panel">
            <div className="modal-heading">
              <h2>
                {roomMode === "create"
                  ? "Create Watch Party"
                  : "Join Watch Party"}
              </h2>

              <button
                className="close-button"
                onClick={() => setRoomOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* CREATE ROOM FORM */}

            {roomMode === "create" && !roomCreated && (
              <>
                <p className="room-description">
                  Set up your room and invite your friends to watch together.
                </p>

                <label>Room Name</label>

                <input
                  type="text"
                  value={roomName}
                  onChange={(event) => setRoomName(event.target.value)}
                  maxLength="50"
                  placeholder="Enter room name"
                />

                <label>Choose Content</label>

                <select
                  value={roomContent}
                  onChange={(event) => setRoomContent(event.target.value)}
                >
                  <option value="">Select a movie or series</option>

                  {allTitles.map((movie) => (
                    <option key={movie.id} value={movie.title}>
                      {movie.title}
                    </option>
                  ))}
                </select>

                <button
                  className="primary-button room-submit"
                  onClick={createRoom}
                >
                  Create Room →
                </button>
              </>
            )}

            {/* ROOM CREATED SUCCESSFULLY */}

            {roomMode === "create" && roomCreated && (
              <div className="generated-room-code">
                <div className="room-success-icon">✓</div>

                <h3>Room Created Successfully!</h3>

                <p>
                  Share this code with your friends to join your watch party.
                </p>

                <div className="room-code-display">
                  <strong>{roomCode}</strong>

                  <button
                    className="secondary-button"
                    onClick={copyRoomCode}
                  >
                    Copy Code
                  </button>
                </div>

                <p className="room-detail">
                  Room: <strong>{activeRoom?.name}</strong>
                </p>

                <p className="room-detail">
                  Content: <strong>{activeRoom?.content || "Not selected"}</strong>
                </p>

                <button
                  className="primary-button room-submit"
                  onClick={() => setRoomOpen(false)}
                >
                  Done →
                </button>
              </div>
            )}

            {/* JOIN ROOM FORM */}

            {roomMode === "join" && (
              <>
                <p className="room-description">
                  Enter the room code shared by your friend.
                </p>

                <label>Room Code</label>

                <input
                  type="text"
                  value={joinCode}
                  onChange={(event) =>
                    setJoinCode(event.target.value.toUpperCase())
                  }
                  maxLength="4"
                  placeholder="Enter your code"
                />

                <button
                  className="primary-button room-submit"
                  onClick={joinRoom}
                >
                  Join Room →
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* VIDEO MODAL */}

      {videoMovie && (
        <div
          className="home-video-modal show"
          onClick={closeVideo}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 10000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "rgba(0, 0, 0, 0.95)",
            padding: "20px"
          }}
        >
          <div
            className="video-panel"
            onClick={(event) => event.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "1000px",
              aspectRatio: "16 / 9",
              background: "#000",
              borderRadius: "12px",
              overflow: "hidden"
            }}
          >
            <button
              className="close-button video-close"
              onClick={closeVideo}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                zIndex: 5,
                background: "#222",
                color: "white",
                border: "none",
                padding: "10px 14px",
                borderRadius: "50%",
                cursor: "pointer",
                fontSize: "20px"
              }}
            >
              ✕
            </button>

            <iframe
              key={videoMovie.id}
              src={`${videoMovie.video}${videoMovie.video.includes("?") ? "&" : "?"}autoplay=1`}
              title={videoMovie.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{
                width: "100%",
                height: "100%",
                border: "none"
              }}
            />
          </div>
        </div>
      )}

      {/* TOAST */}

      <div className={`toast ${toast ? "show" : ""}`} role="status">
        {toast}
      </div>
    </>
  );
}

export default Home;
