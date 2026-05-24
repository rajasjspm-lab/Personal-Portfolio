import { ExternalLink, Github } from "lucide-react";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  return (
    <div className="project-card card">
      <div className="project-card-header">
        <span className="tag">{project.category}</span>
        {project.featured && <span className="tag featured-tag">★ Featured</span>}
      </div>

      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>

      <div className="project-stack">
        {project.techStack?.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>

      <div className="project-links">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <ExternalLink size={14} /> Live Demo
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <Github size={14} /> Source
          </a>
        )}
      </div>
    </div>
  );
}
