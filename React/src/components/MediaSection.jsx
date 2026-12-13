
import MediaCard from "./MediaCard";
import "../styles/mediasection.css";

function MediaSection({ title, items, onMovieClick }) {
  return (
    <section className="media-section">
      <h2>{title}</h2>

      <div className="media-list">
        {items.map((item, index) => (
          <MediaCard
            key={index}
            item={item}
            onClick={onMovieClick}
          />
        ))}
      </div>
    </section>
  );
}

export default MediaSection;
