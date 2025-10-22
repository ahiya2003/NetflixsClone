// src/pages/Home/Home.jsx
import React from "react";
import "./Home.css";
import Navbar from "../../components/Navbar/Navbar";
import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import TitleCards from "../../components/TitleCards/TitleCards";
import Footer from "../../components/Footer/Footer";
import { useMovie } from "../../context/MovieContext";
import movies from "../../data/movies";

const Home = () => {
  const { hoveredId } = useMovie();
  const hovered = movies.find((m) => m.id === hoveredId);

  return (
    <div className="home relative min-h-screen">
      <Navbar />

      {/* Background preview video (only when hovered) */}
      {hovered && (
        <div className="home-bg-preview">
          <video
            key={hovered.id}
            src={hovered.preview}
            autoPlay
            muted
            loop
            playsInline
            className="home-bg-video"
          />
          <div className="home-bg-overlay" />
        </div>
      )}

      <div className="hero">
        <img src={hero_banner} alt="banner image" className="banner-img" />
        <div className="hero-caption">
          <img src={hero_title} alt="title" className="caption-img" />
          <div className="hero-cta">
            <button className="btn btn-play">
              <img src={play_icon} alt="play" /> Play
            </button>
            <button className="btn btn-more">
              <img src={info_icon} alt="info" /> More Info
            </button>
          </div>
        </div>
      </div>

      <div className="more-cards px-6">
        {/* We show only 9 mock movies in a simple grid */}
        <TitleCards />
      </div>

      <Footer />
    </div>
  );
};

export default Home;
