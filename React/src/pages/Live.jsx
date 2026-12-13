
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/live.css";
import Navbar from "../components/Navbar";

const streams = [
  {
    title: "Shahid Kapoor Unfiltered | Raj Shamani",
    creator: "Raj Shamani",
    category: "creators",
    image: "https://img.youtube.com/vi/3BgIqFB09Ec/hqdefault.jpg",
    video: "https://youtu.be/3BgIqFB09Ec"
  },
  {
    title: "GTA 6 Races with OG Gang",
    creator: "Live Insaan",
    category: "creators",
    image: "https://img.youtube.com/vi/opz6be3J6a4/hqdefault.jpg",
    video: "https://youtu.be/opz6be3J6a4"
  },
  {
    title: "Phasmophobia Live",
    creator: "Live Insaan",
    category: "creators",
    image: "https://img.youtube.com/vi/mISrOxJg5Bw/hqdefault.jpg",
    video: "https://youtu.be/mISrOxJg5Bw"
  },
  {
    title: "First IRL Stream with the Gang",
    creator: "Live Insaan",
    category: "creators",
    image: "https://img.youtube.com/vi/PFZy94DxJ_8/hqdefault.jpg",
    video: "https://youtu.be/PFZy94DxJ_8"
  },
  {
    title: "Aaj Machegi Tabahi",
    creator: "Live Insaan",
    category: "gaming",
    image: "https://img.youtube.com/vi/lVZFDXoxGDQ/hqdefault.jpg",
    video: "https://youtu.be/lVZFDXoxGDQ"
  },
  {
    title: "Green Hell Gameplay",
    creator: "Techno Gamerz",
    category: "gaming",
    image: "https://img.youtube.com/vi/4HAcN9QA9a8/hqdefault.jpg",
    video: "https://youtu.be/4HAcN9QA9a8"
  },
  {
    title: "Bigg Boss",
    creator: "Bigg Boss",
    category: "entertainment",
    image: "https://img.youtube.com/vi/QbuRBmaL6vA/hqdefault.jpg",
    video: "https://youtu.be/QbuRBmaL6vA"
  },
  {
    title: "Khatron Ke Khiladi",
    creator: "Khatron Ke Khiladi",
    category: "entertainment",
    image: "https://image.tmdb.org/t/p/original/mtbgrSF6FfqZrRrzFq3gj5rEEEs.jpg",
    video: "https://youtu.be/FTipVzDNd-Y"
  },
  {
    title: "The Kapil Sharma Show",
    creator: "Netflix",
    category: "entertainment",
    image: "https://img.youtube.com/vi/LWdxm1Sl5vw/hqdefault.jpg",
    video: "https://youtu.be/LWdxm1Sl5vw"
  },
  {
    title: "India Cricket",
    creator: "StreamX Sports",
    category: "sports",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e",
    video: "https://youtu.be/MAm0RLQpYas"
  },
  {
    title: "Football Highlights",
    creator: "StreamX Sports",
    category: "sports",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55",
    video: "https://youtu.be/ArIgp-FEp9s"
  },
  {
    title: "Badminton Semi-Finals",
    creator: "Badminton Sports",
    category: "sports",
    image: "https://img.youtube.com/vi/Hf-n1yfd8II/hqdefault.jpg",
    video: "https://youtu.be/Hf-n1yfd8II"
  },
  {
    title: "India vs Uganda Kabaddi Match",
    creator: "Kabaddi Sports",
    category: "sports",
    image: "https://img.youtube.com/vi/MD1UmOlzS1Y/hqdefault.jpg",
    video: "https://youtu.be/MD1UmOlzS1Y"
  },
  {
    title: "Australia vs India Basketball",
    creator: "Basketball Sports",
    category: "sports",
    image: "https://img.youtube.com/vi/-tkE2lJoR58/hqdefault.jpg",
    video: "https://youtu.be/-tkE2lJoR58"
  },
  {
    title: "News Coverage",
    creator: "StreamX News",
    category: "news",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
    video: "https://youtu.be/07t8sIbDums"
  },
  {
    title: "Music Session",
    creator: "StreamX Music",
    category: "music",
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063",
    video: "https://youtu.be/2a5yvPAjV2A"
  },
  {
    title: "Incognito - Full Studio",
    creator: "LITTLE BIG BEAT STUDIOS",
    category: "music",
    image: "https://img.youtube.com/vi/KOQIQfZhQC8/hqdefault.jpg",
    video: "https://youtu.be/KOQIQfZhQC8"
  },
  {
    title: "IIFA Awards Show",
    creator: "IIFA",
    category: "entertainment",
    image: "https://img.youtube.com/vi/0VNGgTid2qw/hqdefault.jpg",
    video: "https://youtu.be/0VNGgTid2qw"
  },
  {
    title: "Easiest Decision of My Life",
    creator: "CarryisLive",
    category: "creators",
    image: "https://img.youtube.com/vi/KZJwLnC2LEY/hqdefault.jpg",
    video: "https://youtu.be/KZJwLnC2LEY"
  }
];

const creators = [
  "Live Insaan",
  "Techno Gamerz",
  "Raj Shamani",
  "CarryisLive"
];

const categories = [
  "all",
  "sports",
  "gaming",
  "music",
  "news",
  "creators",
  "entertainment"
];

function Live() {
  const navigate = useNavigate();

  const [category, setCategory] = useState("all");
  const [selectedCreator, setSelectedCreator] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [savedEvents, setSavedEvents] = useState([]);
  const [reminderMessage, setReminderMessage] = useState("");

  const openStream = (stream) => {
    navigate(
      `/player?title=${encodeURIComponent(stream.title)}&creator=${encodeURIComponent(stream.creator)}&video=${encodeURIComponent(stream.video)}`
    );
  };

  const filteredStreams = streams.filter(
    (stream) =>
      category === "all" || stream.category === category
  );

  const uniqueStreams = filteredStreams.filter(
    (stream, index, array) =>
      array.findIndex(
        (item) => item.creator === stream.creator
      ) === index
  );

  const creatorVideos = streams.filter(
    (stream) => stream.creator === selectedCreator
  );

  const trendingVideos = [
    streams[0],
    streams[4],
    streams[5]
  ];

  const searchResults = streams.filter((stream) =>
    (
      stream.title +
      stream.creator +
      stream.category
    ).toLowerCase().includes(search.toLowerCase())
  );

  const events = [
    {
      id: 1,
      name: "Kabaddi Special Event",
      date: "30 October 2026, 7:00 PM IST"
    },
    {
      id: 2,
      name: "Gaming Special Stream",
      date: "5 November 2026, 6:00 PM IST"
    },
    {
      id: 3,
      name: "Music Special Event",
      date: "10 November 2026, 8:00 PM IST"
    }
  ];

  const toggleReminder = (id) => {
    if (savedEvents.includes(id)) {
      setSavedEvents(savedEvents.filter((item) => item !== id));
      setReminderMessage("");
    } else {
      setSavedEvents([...savedEvents, id]);
      setReminderMessage(
        "Demo selection only. No notification will be sent."
      );
    }
  };

  const VideoCards = ({ items }) => (
    <div className="video-grid">
      {items.length === 0 ? (
        <p>No videos found.</p>
      ) : (
        items.map((stream, index) => (
          <div
            className="live-card"
            key={index}
            onClick={() => openStream(stream)}
          >
            <div className="thumbnail">
              <img src={stream.image} alt={stream.title} />
              <span className="live-badge">🔴 LIVE</span>
            </div>

            <div className="card-info">
              <h3>{stream.title}</h3>
              <p>{stream.creator}</p>
              <span className="card-category">
                {stream.category.toUpperCase()}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );

  return (
    <div className="live-page">

      {/* Shared Navbar */}
      <Navbar
        onSearchClick={() => setSearchOpen(true)}
      />

      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">WELCOME TO STREAMX</span>
          <h1>Watch Your Favourite Streams</h1>
          <p>
            Explore sports, gaming, music, news,
            entertainment and your favourite creators.
          </p>
          <a href="#watchLive" className="primary-btn">
            Explore Streams
          </a>
        </div>
      </section>

      <section className="section" id="watchLive">
        <div className="section-heading">
          <h2>🔴 Watch Live & Featured</h2>
          <p>One featured video from each creator</p>
        </div>

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={
                category === item ? "category active" : "category"
              }
              onClick={() => setCategory(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        <VideoCards items={uniqueStreams} />
      </section>

      <section className="section" id="popularCreators">
        <div className="section-heading">
          <h2>Popular Creators</h2>
          <p>Click on a creator to see all their videos</p>
        </div>

        <div className="creator-grid">
          {creators.map((name) => {
            const count = streams.filter(
              (stream) => stream.creator === name
            ).length;

            return (
              <div
                className={
                  selectedCreator === name
                    ? "creator-card selected"
                    : "creator-card"
                }
                key={name}
                onClick={() => setSelectedCreator(name)}
              >
                <div className="creator-avatar">
                  {name.charAt(0)}
                </div>

                <h3>{name}</h3>
                <p>{count} Videos</p>
                <p>View All Videos →</p>
              </div>
            );
          })}
        </div>

        {selectedCreator && (
          <div className="creator-videos-section">
            <div className="selected-creator-header">
              <div>
                <h2>{selectedCreator} - All Videos</h2>
                <p>{creatorVideos.length} Videos Available</p>
              </div>

              <button
                className="close-btn"
                onClick={() => setSelectedCreator("")}
              >
                ✕ Close
              </button>
            </div>

            <VideoCards items={creatorVideos} />
          </div>
        )}
      </section>

      <section className="section" id="trending">
        <div className="section-heading">
          <h2>Trending & Featured Videos</h2>
          <p>Discover highlighted videos</p>
        </div>

        <VideoCards items={trendingVideos} />
      </section>

      <section className="section" id="upcoming">
        <div className="section-heading">
          <h2>Upcoming Events</h2>
          <p>Upcoming stream announcements</p>
        </div>

        <div className="upcoming-grid">
          {events.map((event) => (
            <div className="event-card" key={event.id}>
              <span className="event-tag">COMING SOON</span>
              <h3>{event.name}</h3>
              <p>{event.date}</p>

              <button
                className="notify-btn"
                onClick={() => toggleReminder(event.id)}
              >
                {savedEvents.includes(event.id)
                  ? "✓ Selected"
                  : "Notify Me"}
              </button>
            </div>
          ))}
        </div>

        <p id="reminderMessage">{reminderMessage}</p>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <Link to="/home" className="logo">
            STREAM<span>X</span>
          </Link>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.google.com/" target="_blank" rel="noreferrer">Google</a>
          </div>
        </div>

        <div className="footer-columns">
          <div className="footer-column">
            <Link to="/movies">Movies</Link>
            <Link to="/series">Series</Link>
          </div>

          <div className="footer-column">
            <Link to="/live">Live Pulse</Link>
            <Link to="/home">Podcasts</Link>
          </div>

          <div className="footer-column">
            <Link to="/home">Anime</Link>
            <Link to="/home">Cartoons</Link>
          </div>

          <div className="footer-column">
            <Link to="/profile">Profile</Link>
            <Link to="/home">My List</Link>
          </div>
        </div>

        <p className="footer-copyright">
          © 2026 StreamX. Your entertainment, your universe.
        </p>
      </footer>

      {searchOpen && (
        <div
          className="search-overlay show"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSearchOpen(false);
            }
          }}
        >
          <div className="search-box">
            <div className="search-top">
              <h2>Search StreamX</h2>
              <button onClick={() => setSearchOpen(false)}>
                ✕
              </button>
            </div>

            <input
              type="text"
              placeholder="Search videos or creators..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div id="searchResults">
              {search.trim() === "" ? (
                <p>Start typing to search.</p>
              ) : searchResults.length === 0 ? (
                <p>No results found.</p>
              ) : (
                searchResults.map((stream, index) => (
                  <div
                    className="search-result-item"
                    key={index}
                    onClick={() => openStream(stream)}
                  >
                    <strong>{stream.title}</strong>
                    <p>{stream.creator} • {stream.category}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Live;
