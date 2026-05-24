import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import toast from "react-hot-toast";
import AdminLayout from "../../components/AdminLayout";
import api from "../../utils/api";
import "./AdminProjects.css";

const EMPTY = {
  title: "", description: "", longDescription: "", techStack: "",
  imageUrl: "", liveUrl: "", githubUrl: "",
  category: "web", featured: false, order: 0,
};

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const fetch = () =>
    api.get("/projects").then((r) => setProjects(r.data)).catch(console.error).finally(() => setLoading(false));

  useEffect(() => { fetch(); }, []);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit = (p) => {
    setEditing(p._id);
    setForm({ ...p, techStack: p.techStack?.join(", ") || "" });
    setModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, techStack: form.techStack.split(",").map((t) => t.trim()).filter(Boolean) };
    try {
      if (editing) {
        await api.put(`/projects/${editing}`, payload);
        toast.success("Project updated");
      } else {
        await api.post("/projects", payload);
        toast.success("Project created");
      }
      setModal(false);
      fetch();
    } catch (err) {
      toast.error(err.response?.data?.error || "Error saving project");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;
    try {
      await api.delete(`/projects/${id}`);
      toast.success("Deleted");
      fetch();
    } catch {
      toast.error("Error deleting");
    }
  };

  return (
    <AdminLayout title="Projects">
      <div className="admin-toolbar">
        <p className="admin-count">{projects.length} project{projects.length !== 1 ? "s" : ""}</p>
        <button className="btn btn-primary" onClick={openCreate}>
          <Plus size={16} /> Add Project
        </button>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet. Add your first one!</p>
          <button className="btn btn-primary" onClick={openCreate}>Add Project</button>
        </div>
      ) : (
        <div className="admin-table">
          {projects.map((p) => (
            <div key={p._id} className="admin-row card">
              <div className="admin-row-info">
                <div className="admin-row-title">{p.title}</div>
                <div className="admin-row-meta">
                  <span className="tag">{p.category}</span>
                  {p.featured && <span className="tag" style={{ color: "var(--accent)" }}>★ Featured</span>}
                  <span className="admin-row-stack">{p.techStack?.slice(0, 3).join(" · ")}</span>
                </div>
              </div>
              <div className="admin-row-actions">
                <button className="btn btn-ghost" onClick={() => openEdit(p)}>
                  <Pencil size={14} /> Edit
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(p._id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editing ? "Edit Project" : "New Project"}</h2>
              <button className="modal-close" onClick={() => setModal(false)}><X size={20} /></button>
            </div>

            <form onSubmit={handleSave} className="modal-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label>Title *</label>
                  <input name="title" value={form.title} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    {["web","mobile","backend","ai","other"].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Short Description *</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={2} required />
              </div>

              <div className="form-group">
                <label>Long Description</label>
                <textarea name="longDescription" value={form.longDescription} onChange={handleChange} rows={3} />
              </div>

              <div className="form-group">
                <label>Tech Stack (comma separated)</label>
                <input name="techStack" value={form.techStack} onChange={handleChange} placeholder="React, Node.js, MongoDB" />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Live URL</label>
                  <input name="liveUrl" value={form.liveUrl} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>GitHub URL</label>
                  <input name="githubUrl" value={form.githubUrl} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Order</label>
                  <input type="number" name="order" value={form.order} onChange={handleChange} />
                </div>
                <div className="form-group form-checkbox">
                  <label>
                    <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} />
                    Featured Project
                  </label>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  <Save size={15} /> {saving ? "Saving..." : "Save Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
