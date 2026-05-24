import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import api from "../utils/api";
import "./Projects.css";

const CATEGORIES = ["all", "web", "mobile", "backend", "ai", "other"];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [active, setActive] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/projects")
      .then((r) => { setProjects(r.data); setFiltered(r.data); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setFiltered(active === "all" ? projects : projects.filter((p) => p.category === active));
  }, [active, projects]);

  return (
    <>
      <Navbar />
      <div className="projects-page">
        <div className="container">
          <div className="projects-header fade-up">
            <p className="section-label">Portfolio</p>
            <h1 className="projects-title">All Projects</h1>
            <p className="projects-subtitle">A collection of things I've built.</p>
          </div>

          <div className="filter-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-tab ${active === cat ? "active" : ""}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <p className="empty-msg">No projects in this category yet.</p>
          ) : (
            <div className="projects-grid-full">
              {filtered.map((p) => (
                <ProjectCard key={p._id} project={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
