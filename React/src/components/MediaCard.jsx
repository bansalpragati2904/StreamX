
import "../styles/mediacard.css";

function MediaCard({ item, onClick }) {
  return (
    <div className="media-card">
      <img
        src={item.image}
        alt={item.title}
        className="media-card-image"
      />

      <div className="media-card-content">
        <h3>{item.title}</h3>

        <p>{item.genre}</p>

        <div className="media-card-details">
          <span>{item.year}</span>
          <span>⭐ {item.rating}</span>
        </div>

        <button onClick={() => onClick(item)}>
          Watch Now
        </button>
      </div>
    </div>
  );
}

export default MediaCard;
