
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../styles/player.css";

function Player() {
  const [searchParams] = useSearchParams();

  const title = searchParams.get("title") || "Video";
  const creator = searchParams.get("creator") || "Creator";
  const videoUrl = searchParams.get("video") || "";

  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = () => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return (
      String(hours).padStart(2, "0") +
      ":" +
      String(minutes).padStart(2, "0") +
      ":" +
      String(secs).padStart(2, "0")
    );
  };

  const getYouTubeId = (url) => {
    try {
      const parsed = new URL(url);

      const hostname = parsed.hostname
        .replace(/^www\./, "")
        .replace(/^m\./, "");

      if (hostname === "youtu.be") {
        return parsed.pathname.split("/")[1];
      }

      if (
        hostname === "youtube.com" ||
        hostname === "youtube-nocookie.com"
      ) {
        if (parsed.pathname === "/watch") {
          return parsed.searchParams.get("v");
        }

        if (
          parsed.pathname.startsWith("/live/") ||
          parsed.pathname.startsWith("/embed/")
        ) {
          return parsed.pathname.split("/")[2];
        }
      }
    } catch {
      return "";
    }

    return "";
  };

  const videoId = getYouTubeId(videoUrl);

  const validVideo =
    videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId);

  const youtubeLink = validVideo
    ? `https://www.youtube.com/watch?v=${videoId}`
    : "";

  return (
    <div className="player-page">
      <header className="player-header">
        <Link to="/live" className="player-logo">
          STREAM<span>X</span>
        </Link>

        <Link to="/live" className="back-button">
          ← Back
        </Link>
      </header>

      <main className="player-container">
        <div className="live-timer">
          <span className="live-label">● LIVE</span>
          <span>{formatTime()}</span>
        </div>

        <div className="video-wrapper">
          {validVideo ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title="StreamX Video Player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          ) : (
            <p>Video unavailable.</p>
          )}
        </div>

        <div className="video-details">
          <h1>{title}</h1>

          <p>{creator}</p>

          {validVideo && (
            <a
              href={youtubeLink}
              className="youtube-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              ▶ Watch on YouTube
            </a>
          )}

          <p className="player-note">
            Some YouTube videos do not allow playback on other
            websites. If the player does not work, use the
            Watch on YouTube button.
          </p>
        </div>
      </main>
    </div>
  );
}

export default Player;
