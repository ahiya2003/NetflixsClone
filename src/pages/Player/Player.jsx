// src/pages/Player/Player.jsx
import React, { useEffect, useRef, useState } from "react";
import "./Player.css";
import back_arrow_icon from "../../assets/back_arrow_icon.png";
import { useNavigate, useParams } from "react-router-dom";
import movies from "../../data/movies";
import { useMovie } from "../../context/MovieContext";

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { playingId, setPlayingId, playerVideoRef } = useMovie();

  // If playingId isn't set but route param exists, set it (handle direct link)
  useEffect(() => {
    if (!playingId && id) {
      setPlayingId(id);
    }
  }, [id]);

  const movie = movies.find((m) => m.id === (playingId || id)) || movies[0];

  const [showBack, setShowBack] = useState(true);
  const hideTimeout = useRef(null);

  function onMouseMove() {
    setShowBack(true);
    clearTimeout(hideTimeout.current);
    hideTimeout.current = setTimeout(() => setShowBack(false), 2000);
  }

  useEffect(() => {
    hideTimeout.current = setTimeout(() => setShowBack(false), 2000);
    return () => clearTimeout(hideTimeout.current);
  }, []);

  function handleBack() {
    // stop playback and go back to home
    if (playerVideoRef.current) {
      playerVideoRef.current.pause();
    }
    setPlayingId(null);
    navigate("/");
  }

  return (
    <div className="player" onMouseMove={onMouseMove}>
      <button
        className={`player-back ${showBack ? "visible" : "hidden"}`}
        onClick={handleBack}
        aria-label="Back"
      >
        <img src={back_arrow_icon} alt="back" />
      </button>

      <video
        ref={playerVideoRef}
        className="player-video"
        src={movie.stream}
        controls
        autoPlay
        playsInline
      />

      <div className="player-now">
        Now playing: <strong>{movie.title}</strong>
      </div>
    </div>
  );
};

export default Player;
