import { useState } from "react";

import aiVideo from "../projects/ai-video.png";
import movieBooking from "../projects/movie-booking.png";
import votingSystem from "../projects/voting-system.png";
import elearning from "../projects/elearning.png";
import financeTracker from "../projects/expense-tracker.jpg";

function Portfolio() {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      title: "AI Animated Video Generator",
      category: "AI",
      image: aiVideo,
      description:
        "AI-powered educational video generation platform using LLMs, image generation, narration and video synthesis.",
    },

    {
      title: "AI Powered Personal Finance Tracker",
      category: "AI",
      image: financeTracker,
      description:
        "Smart finance management system with AI-powered budgeting and expense insights.",
    },

    {
      title: "ZKP Based Voting System",
      category: "Blockchain",
      image: votingSystem,
      description:
        "Secure anonymous voting platform using Zero-Knowledge Proofs and blockchain technology.",
    },

    {
      title: "E-Learning Platform",
      category: "Full Stack",
      image: elearning,
      description:
        "MERN stack learning platform with quizzes, progress tracking and authentication.",
    },

    {
      title: "Online Movie Booking System",
      category: "Java",
      image: movieBooking,
      description:
        "Java-based movie ticket booking system with seat selection and booking management.",
    },
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === filter
        );

  return (
    <div className="content">

      <h1 className="section-title">
        Portfolio
      </h1>

      <div className="underline"></div>

      <div className="portfolio-filter">

        <button
          className={filter === "All" ? "filter-btn active-filter" : "filter-btn"}
          onClick={() => setFilter("All")}
        >
          All
        </button>

        <button
          className={filter === "AI" ? "filter-btn active-filter" : "filter-btn"}
          onClick={() => setFilter("AI")}
        >
          AI
        </button>

        <button
          className={filter === "Full Stack" ? "filter-btn active-filter" : "filter-btn"}
          onClick={() => setFilter("Full Stack")}
        >
          Full Stack
        </button>

        <button
          className={filter === "Java" ? "filter-btn active-filter" : "filter-btn"}
          onClick={() => setFilter("Java")}
        >
          Java
        </button>

        <button
          className={filter === "Blockchain" ? "filter-btn active-filter" : "filter-btn"}
          onClick={() => setFilter("Blockchain")}
        >
          Blockchain
        </button>

      </div>

      <div className="project-grid">

        {filteredProjects.map((project, index) => (
          <div className="project-card" key={index}>

            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            <div className="project-category">
              {project.category}
            </div>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Portfolio;