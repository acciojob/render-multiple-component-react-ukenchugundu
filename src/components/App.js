import React from "react";
import "../styles/App.css";
import Project from "./Project";

const projects = [
  {
    id: "habit-tracker",
    name: "Smart Habit Tracker",
    description:
      "A personal web app that tracks daily routines, visualizes streaks, and sends gentle reminders to help build lasting habits.",
  },
  {
    id: "community-hub",
    name: "Local Community Hub",
    description:
      "A neighborhood board where residents can share upcoming events, organize volunteer drives, and exchange useful local resources.",
  },
  {
    id: "code-playground",
    name: "Interactive Code Playground",
    description:
      "A browser-based sandbox where learners can experiment with HTML, CSS, and JavaScript snippets side by side with instant live previews.",
  },
];

const App = () => {
  return (
    <div id="main" role="main">
      <div className="ns-wrapper">
        {projects.map((project) => (
          <Project
            key={project.id}
            name={project.name}
            description={project.description}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
