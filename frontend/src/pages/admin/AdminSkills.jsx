import { useEffect, useState } from "react";
import { Plus, Trash2, X, Save } from "lucide-react";
import toast from "react-hot-toast";
import AdminLayout from "../../components/AdminLayout";
import api from "../../utils/api";
import "./AdminProjects.css"; // reuse shared admin styles

const EMPTY = { name: "", level: 80, category: "frontend", order: 0 };
const CATEGORIES = ["frontend", "backend", "database", "devops", "tools", "other"];

export default function AdminSkills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const fetch = () =>
    api.get("/skills").then((r) => setSkills(r.data)).catch(console.error).finally(() => setLoading(false));

  useEffect(() => { fetch(); }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.type === "number" ? +e.target.value : e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post("/skills", form);
      toast.success("Skill added!");
      setModal(false);
      setForm(EMPTY);
      fetch();
    } catch (err) {
      toast.error(err.response?.data?.error || "Error saving");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this skill?")) return;
    try {
      await api.delete(`/skills/${id}`);
      toast.success("Deleted");
      fetch();
    } catch { toast.error("Error deleting"); }
  };

  const grouped = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <AdminLayout title="Skills">
      <div className="admin-toolbar">
        <p className="admin-count">{skills.length} skill{skills.length !== 1 ? "s" : ""}</p>
        <button className="btn btn-primary" onClick={() => { setForm(EMPTY); setModal(true); }}>
          <Plus size={16} /> Add Skill
        </button>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {Object.entries(grouped).map(([cat, catSkills]) => (
            <div key={cat} className="card">
              <p className="section-label" style={{ marginBottom: "1rem" }}>{cat}</p>
              {catSkills.map((s) => (
                <div key={s._id} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.75rem" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.3rem" }}>
                      <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>{s.name}</span>
                      <span style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>{s.level}%</span>
                    </div>
                    <div style={{ height: 4, background: "var(--bg-3)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${s.level}%`, background: "var(--accent)", borderRadius: 2 }} />
                    </div>
                  </div>
                  <button className="btn btn-danger" onClick={() => handleDelete(s._id)} style={{ padding: "0.4rem 0.6rem" }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 420 }}>
            <div className="modal-header">
              <h2>Add Skill</h2>
              <button className="modal-close" onClick={() => setModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSave} className="modal-form">
              <div className="form-group">
                <label>Skill Name *</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="React" required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select name="category" value={form.category} onChange={handleChange}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Proficiency Level: {form.level}%</label>
                <input type="range" name="level" min={0} max={100} value={form.level} onChange={handleChange}
                  style={{ accentColor: "var(--accent)", width: "100%" }} />
              </div>
              <div className="form-group">
                <label>Order</label>
                <input type="number" name="order" value={form.order} onChange={handleChange} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-ghost" onClick={() => setModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  <Save size={15} /> {saving ? "Saving..." : "Add Skill"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
