// src/components/TitleCards/TitleCards.jsx
import React, { useRef } from "react";
import "./TitleCards.css";
import movies from "../../data/movies";
import { Link, useNavigate } from "react-router-dom";
import { useMovie } from "../../context/MovieContext";

const TitleCards = () => {
  const { setHoveredId, setPlayingId } = useMovie();
  const navigate = useNavigate();
  const enterTimeout = useRef(null);

  function handleMouseEnter(id) {
    clearTimeout(enterTimeout.current);
    enterTimeout.current = setTimeout(() => {
      setHoveredId(id);
    }, 80); // small delay to avoid flicker
  }

  function handleMouseLeave() {
    clearTimeout(enterTimeout.current);
    setHoveredId(null);
  }

  function handleClick(movie) {
    // set playing id for Player to reference and navigate to /player/:id
    setPlayingId(movie.id);
    navigate(`/player/${movie.id}`);
  }

  return (
    <div className="title-cards">
      <h3 className="section-title">Featured</h3>
      <div className="cards-grid">
        {movies.map((m) => (
          <div
            key={m.id}
            className="card"
            onMouseEnter={() => handleMouseEnter(m.id)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleClick(m)}
            role="button"
            tabIndex={0}
          >
            <div className="card-thumb">
              {/* placeholder thumbnail: title text (replace with real images if you want) */}
              <div className="thumb-inner">
                <span>{m.title}</span>
              </div>
            </div>
            <div className="card-info">
              <p className="card-title">{m.title}</p>
              <p className="card-sub">Preview</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;

