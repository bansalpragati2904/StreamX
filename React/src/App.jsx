
import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Loading from "./components/Loading";

import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Series from "./pages/Series";
import Live from "./pages/Live";
import Player from "./pages/Player";

import Profile from "./pages/Profile";
import WatchHistory from "./pages/WatchHistory";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/loading" element={<Loading />} />

      <Route path="/home" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/series" element={<Series />} />
      <Route path="/live" element={<Live />} />
      <Route path="/player" element={<Player />} />

      <Route path="/profile" element={<Profile />} />
      <Route path="/history" element={<WatchHistory />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default App;
