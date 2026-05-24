import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import toast from "react-hot-toast";
import AdminLayout from "../../components/AdminLayout";
import api from "../../utils/api";

const EMPTY = {
  name: "", title: "", tagline: "", about: "", avatarUrl: "",
  email: "", github: "", linkedin: "", twitter: "", resumeUrl: "",
  location: "", available: true,
};

export default function AdminBio() {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/bio")
      .then((r) => setForm({ ...EMPTY, ...r.data }))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post("/bio", form);
      toast.success("Bio saved successfully!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Error saving");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <AdminLayout title="Bio"><div className="loading-center"><div className="spinner" /></div></AdminLayout>;

  return (
    <AdminLayout title="Edit Bio">
      <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

        <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
          <p className="section-label">Personal Info</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group">
              <label>Full Name *</label>
              <input name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Title *</label>
              <input name="title" value={form.title} onChange={handleChange} placeholder="Full Stack Developer" required />
            </div>
          </div>

          <div className="form-group">
            <label>Tagline</label>
            <input name="tagline" value={form.tagline} onChange={handleChange} placeholder="Building fast, scalable web experiences" />
          </div>

          <div className="form-group">
            <label>About *</label>
            <textarea name="about" value={form.about} onChange={handleChange} rows={5} required />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group" style={{ flexDirection: "row", alignItems: "center", gap: "0.75rem" }}>
            <input type="checkbox" name="available" checked={form.available} onChange={handleChange} id="avail" style={{ width: 16, height: 16, accentColor: "var(--accent)" }} />
            <label htmlFor="avail" style={{ textTransform: "none", letterSpacing: 0, color: "var(--text)", fontSize: "0.9rem" }}>
              Available for opportunities
            </label>
          </div>
        </div>

        <div className="card" style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
          <p className="section-label">Social Links</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {["github", "linkedin", "twitter"].map((field) => (
              <div className="form-group" key={field}>
                <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                <input name={field} value={form[field]} onChange={handleChange} placeholder={`https://${field}.com/...`} />
              </div>
            ))}
            <div className="form-group">
              <label>Resume URL</label>
              <input name="resumeUrl" value={form.resumeUrl} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            <Save size={15} /> {saving ? "Saving..." : "Save Bio"}
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
