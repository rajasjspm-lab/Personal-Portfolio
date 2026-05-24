import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FolderKanban, User, Zap, ArrowRight } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../utils/api";
import "./Dashboard.css";

export default function Dashboard() {
  const [stats, setStats] = useState({ projects: 0, skills: 0 });
  const [bio, setBio] = useState(null);

  useEffect(() => {
    Promise.all([api.get("/projects"), api.get("/skills"), api.get("/bio")])
      .then(([proj, skills, bio]) => {
        setStats({ projects: proj.data.length, skills: skills.data.length });
        setBio(bio.data);
      })
      .catch(console.error);
  }, []);

  const cards = [
    { label: "Total Projects", value: stats.projects, icon: <FolderKanban size={22} />, to: "/admin/projects" },
    { label: "Skills Listed", value: stats.skills, icon: <Zap size={22} />, to: "/admin/skills" },
  ];

  const quickLinks = [
    { label: "Manage Projects", desc: "Add, edit, or remove projects", to: "/admin/projects", icon: <FolderKanban size={18} /> },
    { label: "Edit Bio", desc: "Update your personal information", to: "/admin/bio", icon: <User size={18} /> },
    { label: "Manage Skills", desc: "Update your skill set", to: "/admin/skills", icon: <Zap size={18} /> },
  ];

  return (
    <AdminLayout title="Dashboard">
      <div className="dashboard-greeting">
        Welcome back, <span>{bio?.name || "Admin"}</span> 👋
      </div>

      <div className="stat-grid">
        {cards.map((c) => (
          <Link key={c.to} to={c.to} className="stat-card card">
            <div className="stat-icon">{c.icon}</div>
            <div className="stat-value">{c.value}</div>
            <div className="stat-label">{c.label}</div>
          </Link>
        ))}
        <div className="stat-card card">
          <div className="stat-icon"><User size={22} /></div>
          <div className="stat-value">{bio?.available ? "✓" : "✗"}</div>
          <div className="stat-label">Available for Work</div>
        </div>
      </div>

      <h2 className="dashboard-section-title">Quick Actions</h2>
      <div className="quick-links">
        {quickLinks.map((l) => (
          <Link key={l.to} to={l.to} className="quick-link card">
            <div className="quick-link-icon">{l.icon}</div>
            <div>
              <div className="quick-link-label">{l.label}</div>
              <div className="quick-link-desc">{l.desc}</div>
            </div>
            <ArrowRight size={16} className="quick-link-arrow" />
          </Link>
        ))}
      </div>

      <div className="dashboard-tip card">
        <p className="section-label">Tip</p>
        <p>Run <code>node seed.js</code> in the backend to populate sample data for a fresh start.</p>
      </div>
    </AdminLayout>
  );
}
