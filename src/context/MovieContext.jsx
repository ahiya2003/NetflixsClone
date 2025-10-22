// src/context/MovieContext.jsx
import React, { createContext, useContext, useState, useRef, useEffect } from "react";

const MovieContext = createContext();

export function MovieProvider({ children }) {
  // id of the card hovered in Home (for background preview)
  const [hoveredId, setHoveredId] = useState(null);
  // id of the movie currently playing in Player
  const [playingId, setPlayingId] = useState(null);
  // ref to the full-screen player <video> (so we can pause it programmatically)
  const playerVideoRef = useRef(null);

  // When playingId changes to non-null we can ensure the player video starts.
  useEffect(() => {
    if (playerVideoRef.current && playingId) {
      playerVideoRef.current.currentTime = 0;
      playerVideoRef.current.play().catch(() => {});
    }
  }, [playingId]);

  return (
    <MovieContext.Provider
      value={{
        hoveredId,
        setHoveredId,
        playingId,
        setPlayingId,
        playerVideoRef
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export function useMovie() {
  return useContext(MovieContext);
}
