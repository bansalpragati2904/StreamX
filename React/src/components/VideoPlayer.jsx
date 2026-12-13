
import "../styles/videoplayer.css";

function VideoPlayer({ videoId, title, onClose }) {
  if (!videoId) {
    return null;
  }

  return (
    <div className="video-player-overlay">
      <div className="video-player-content">
        <div className="video-player-header">
          <h2>{title || "Now Playing"}</h2>

          <button onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="video-frame">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title || "Video Player"}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default VideoPlayer;
