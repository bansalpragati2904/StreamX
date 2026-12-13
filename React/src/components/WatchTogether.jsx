
import { useState } from "react";
import "../styles/watchtogether.css";

function WatchTogether() {
  const [roomCode, setRoomCode] = useState("");
  const [message, setMessage] = useState("");

  function createRoom() {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();

    localStorage.setItem("streamx-room-code", code);
    setRoomCode(code);
    setMessage("Room created successfully!");
  }

  function joinRoom() {
    if (roomCode.trim() === "") {
      setMessage("Please enter a room code.");
      return;
    }

    const savedCode = localStorage.getItem("streamx-room-code");

    if (roomCode.toUpperCase() === savedCode) {
      setMessage("Room joined successfully!");
    } else {
      setMessage("Invalid room code.");
    }
  }

  return (
    <div className="watch-together">
      <h2>Watch Together</h2>
      <p>Create a room or join your friend's room.</p>

      <button onClick={createRoom}>
        Create Room
      </button>

      {roomCode && (
        <h3>Your Room Code: {roomCode}</h3>
      )}

      <input
        type="text"
        placeholder="Enter room code"
        value={roomCode}
        onChange={(e) => setRoomCode(e.target.value)}
      />

      <button onClick={joinRoom}>
        Join Room
      </button>

      {message && <p>{message}</p>}
    </div>
  );
}

export default WatchTogether;
