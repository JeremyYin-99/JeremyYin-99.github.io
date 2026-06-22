import { useState } from "react";
import "../styles/styles.css"; // Import stylesheet

import lab_image from "../assets/LabRoom.jpg";
import design_image from "../assets/DesignRoom.jpg";
import explore_image from "../assets/ExploringRoom.jpg";
import UIUC_block from "../assets/UIUC_Block_Logo.png";
import CMU_block from "../assets/CMU_Block_Logo.png";
import NUS_block from "../assets/NUS_Block_Logo.png";
import HKUST_block from "../assets/HKUST_Block_Logo.png";

const cards = [
  {
    image: lab_image,
    title: "I am a researcher",
    description:
      "I have been exploring the world at the intersection of infrastructure and machine learning to better understand how deep learning can revolutionize infrastructure robustness and reliability and inform decision-makers.",
  },
  {
    image: design_image,
    title: "I am a designer",
    description:
      "I have been designing and developing user interfaces and experiences that are not only visually appealing but also intuitive and user-friendly.",
  },
  {
    image: explore_image,
    title: "I am an explorer",
    description:
      "I love exploring the world and gaining ideas and insights about the intersection of technology and society.",
  },
];

const HomeCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
      setIsTransitioning(false);
    }, 500);
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
      setIsTransitioning(false);
    }, 500);
  };

  const currentCard = cards[currentIndex];

  return (
    <section className="carousel-page-container">
      <div className="carousel-container">
        <div
          className={`carousel-card ${isTransitioning ? "fade-out" : "fade-in"}`}
          key={currentIndex}
        >
          <img className="carousel-image" src={currentCard.image} alt="Card" />
          <div className="carousel-text">
            <h3 className="carousel-title">{currentCard.title}</h3>
            <p className="carousel-description">{currentCard.description}</p>
          </div>
        </div>
      </div>
      <div className="carousel-controls">
        <button className="carousel-button" onClick={handlePrev} disabled={isTransitioning}>Previous</button>
        <div className="carousel-indicators">
          {cards.map((_, idx) => (
            <div
              key={idx}
              className={`carousel-indicator${idx === currentIndex ? " active" : ""}`}
              onClick={() => {
                if (!isTransitioning && idx !== currentIndex) {
                  setIsTransitioning(true);
                  setTimeout(() => {
                    setCurrentIndex(idx);
                    setIsTransitioning(false);
                  }, 400);
                }
              }}
            />
          ))}
        </div>
        <button className="carousel-button" onClick={handleNext} disabled={isTransitioning}>Next</button>
      </div>
    </section>
  );
};

const HomePage = () => (
  <>
    <HomeCarousel />
    <section className="home-education">
      <div className="home-education__container">
        <div className="home-education__card home-education__card--large">
          <img src={CMU_block} alt="" className="home-education__logo" />
          <div className="home-education__content">
            <h3 className="home-education__school">Carnegie Mellon University</h3>
            <p className="home-education__degree">Doctor of Philosophy in Civil and Environmental Engineering</p>
            <em>January 2023 - May 2024</em>

          </div>
        </div>
        <div className="home-education__card home-education__card--large">
          <img src={CMU_block} alt="" className="home-education__logo" />
          <div className="home-education__content">
            <h3 className="home-education__school">Carnegie Mellon University</h3>
            <p className="home-education__degree">Masters of Science in Civil and Environmental Engineering</p>
            <em>August 2021 - December 2022</em>
          </div>
        </div>
        <div className="home-education__study-abroad">
          <div className="home-education__card home-education__card--small">
            <img src={HKUST_block} alt="" className="home-education__logo" />
            <div className="home-education__content">
              <h3 className="home-education__school">Hong Kong University of Science and Technology</h3>
              <p className="home-education__degree">Study Abroad: Physics - Electricity and Magnetism</p>
              <em>June 2019 - August 2019</em>
            </div>
          </div>
          <div className="home-education__card home-education__card--small">
            <img src={NUS_block} alt="" className="home-education__logo" />
            <div className="home-education__content">
              <h3 className="home-education__school">National University of Singapore</h3>
              <p className="home-education__degree">International Research Exchange Program</p>
              <em>June 2018 - August 2018</em>
            </div>
          </div>
        </div>
        <div className="home-education__card home-education__card--large">
          <img src={UIUC_block} alt="" className="home-education__logo" />
          <div className="home-education__content">
            <h3 className="home-education__school">University of Illinois at Urbana-Champaign</h3>
            <p className="home-education__degree">Bachelor of Science in Civil and Environmental Engineering</p>
            <em>August 2017 - May 2021</em>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default HomePage;
