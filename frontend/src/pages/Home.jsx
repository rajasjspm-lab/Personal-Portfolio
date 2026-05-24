import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Twitter, MapPin, ArrowRight, CheckCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import api from "../utils/api";
import "./Home.css";

export default function Home() {
  const [bio, setBio] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/bio"),
      api.get("/projects?featured=true"),
      api.get("/skills"),
    ])
      .then(([bioRes, projRes, skillRes]) => {
        setBio(bioRes.data);
        setProjects(projRes.data);
        setSkills(skillRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const groupedSkills = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  if (loading) return (
    <>
      <Navbar />
      <div className="loading-center" style={{ minHeight: "100vh" }}>
        <div className="spinner" />
      </div>
    </>
  );

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner fade-up">
          <div className="hero-badge">
            <span className="dot" />
            {bio?.available ? "Available for opportunities" : "Currently unavailable"}
          </div>

          <h1 className="hero-title">
            {bio?.name || "Full Stack Developer"}
          </h1>
          <p className="hero-role">{bio?.title}</p>
          <p className="hero-tagline">{bio?.tagline}</p>

          <div className="hero-meta">
            {bio?.location && (
              <span className="hero-location">
                <MapPin size={14} /> {bio.location}
              </span>
            )}
          </div>

          <div className="hero-actions">
            <Link to="/projects" className="btn btn-primary">
              View Projects <ArrowRight size={16} />
            </Link>
            <Link to="/contact" className="btn btn-ghost">
              Get In Touch
            </Link>
          </div>

          <div className="hero-social">
            {bio?.github && <a href={bio.github} target="_blank" rel="noopener noreferrer"><Github size={20} /></a>}
            {bio?.linkedin && <a href={bio.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={20} /></a>}
            {bio?.twitter && <a href={bio.twitter} target="_blank" rel="noopener noreferrer"><Twitter size={20} /></a>}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section-about">
        <div className="container">
          <p className="section-label">About Me</p>
          <p className="about-text">{bio?.about}</p>
        </div>
      </section>

      {/* Featured Projects */}
      {projects.length > 0 && (
        <section className="section-projects">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-label">Selected Work</p>
                <h2 className="section-title">Featured Projects</h2>
              </div>
              <Link to="/projects" className="btn btn-ghost">
                All Projects <ArrowRight size={14} />
              </Link>
            </div>

            <div className="projects-grid">
              {projects.map((p) => (
                <ProjectCard key={p._id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills */}
      {Object.keys(groupedSkills).length > 0 && (
        <section className="section-skills">
          <div className="container">
            <p className="section-label">Expertise</p>
            <h2 className="section-title">Skills & Technologies</h2>

            <div className="skills-grid">
              {Object.entries(groupedSkills).map(([cat, catSkills]) => (
                <div key={cat} className="skill-category card">
                  <h3 className="skill-cat-title">{cat}</h3>
                  <div className="skill-list">
                    {catSkills.map((s) => (
                      <div key={s._id} className="skill-item">
                        <div className="skill-info">
                          <span className="skill-name">{s.name}</span>
                          <span className="skill-level">{s.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div className="skill-bar-fill" style={{ width: `${s.level}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-cta">
        <div className="container">
          <div className="cta-box">
            <h2>Let's build something great</h2>
            <p>I'm always open to interesting projects and collaborations.</p>
            <Link to="/contact" className="btn btn-primary">
              Start a Conversation <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-logo">&lt;Portfolio /&gt;</span>
          <span className="footer-copy">Built with React + Express</span>
        </div>
      </footer>
    </>
  );
}
