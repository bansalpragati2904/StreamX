
import React, { useState } from "react";
import "../styles/watchHistory.css";
import Navbar from "../components/Navbar";

function WatchHistory() {
    const [selectedMovie, setSelectedMovie] = useState(null);

    const history = [
        {
            id: 1,
            title: "Avengers",
            image: "https://images.wallpapersden.com/image/download/avengers-endgame-2019-movie_64330_1940x2320.jpg",
            progress: 80,
            trailer: "https://www.youtube.com/embed/TcMBFSGVi1c"
        },
        {
            id: 2,
            title: "Interstellar",
            image: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/130/2021/08/19085635/gEU2QniE6E77NI6lCU6MxlNBvIx-scaled.jpg",
            progress: 100,
            trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
        },
        {
            id: 3,
            title: "The Dark Knight",
            image: "https://media.themoviedb.org/t/p/w440_and_h660_face/xQPgyZOBhaz1GdCQIPf5A5VeFzO.jpg",
            progress: 35,
            trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
        }
    ];

    function continueMovie(movie) {
        setSelectedMovie(movie);
    }

    function closeTrailer() {
        setSelectedMovie(null);
    }

    return (
        <div className="history-page">

            {/* SHARED NAVBAR */}
            <Navbar />

            <div className="history-container">

                <h2>Watch History</h2>

                <p className="history-description">
                    Movies and shows you watched recently.
                </p>

                {/* TRAILER PLAYER */}
                {selectedMovie && (
                    <div className="history-player">

                        <div className="history-player-heading">
                            <h3>{selectedMovie.title} - Trailer</h3>

                            <button onClick={closeTrailer}>
                                ✕
                            </button>
                        </div>

                        <iframe
                            src={`${selectedMovie.trailer}?autoplay=1&rel=0`}
                            title={`${selectedMovie.title} trailer`}
                            allow="autoplay; encrypted-media; picture-in-picture"
                            allowFullScreen
                        ></iframe>

                    </div>
                )}

                {/* WATCH HISTORY LIST */}
                <div className="history-list">

                    {history.map(movie => (
                        <div className="history-item" key={movie.id}>

                            <img
                                className="history-image"
                                src={movie.image}
                                alt={movie.title}
                            />

                            <div className="history-details">

                                <h3>{movie.title}</h3>

                                <p>
                                    Watched {movie.progress}%
                                </p>

                                <div className="history-progress">
                                    <div
                                        className="history-progress-bar"
                                        style={{
                                            width: `${movie.progress}%`
                                        }}
                                    ></div>
                                </div>

                                <button
                                    onClick={() => continueMovie(movie)}
                                >
                                    {movie.progress === 100
                                        ? "Watch Again"
                                        : "Continue"}
                                </button>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
}

export default WatchHistory;
