
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/loading.css";

function Loading() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="loading-page">
      <div className="loading-content">

        <div className="loading-logo">
          <span>▶</span>
          Stream<span>X</span>
        </div>

        <div className="loading-spinner"></div>

        <h2>Getting everything ready...</h2>

        <p>
          Your next story is just moments away.
        </p>

        <div className="loading-progress">
          <div className="loading-progress-bar"></div>
        </div>

        <span className="loading-text">
          PLEASE WAIT
        </span>

      </div>
    </div>
  );
}

export default Loading;
