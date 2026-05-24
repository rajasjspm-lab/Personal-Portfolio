import { useState } from "react";
import { Send, Mail, Github, Linkedin } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import api from "../utils/api";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/contact", form);
      toast.success("Message sent successfully!");
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const msg = err.response?.data?.errors?.[0]?.msg || "Failed to send message";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="contact-page">
        <div className="container contact-inner">

          <div className="contact-left fade-up">
            <p className="section-label">Contact</p>
            <h1 className="contact-title">Let's Talk</h1>
            <p className="contact-body">
              Have a project in mind or just want to say hi? Drop me a message and I'll get back to you.
            </p>

            <div className="contact-links">
              <a href="mailto:hello@portfolio.com" className="contact-link">
                <Mail size={18} /> hello@portfolio.com
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                <Github size={18} /> github.com/alexdev
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                <Linkedin size={18} /> linkedin.com/in/alexdev
              </a>
            </div>
          </div>

          <div className="contact-form-wrap card fade-up">
            {sent ? (
              <div className="sent-msg">
                <div className="sent-icon">✓</div>
                <h3>Message Received!</h3>
                <p>I'll get back to you as soon as possible.</p>
                <button className="btn btn-ghost" onClick={() => setSent(false)}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                  </div>
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <input name="subject" value={form.subject} onChange={handleChange} placeholder="Project Inquiry" />
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." rows={5} required />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Sending..." : <><Send size={15} /> Send Message</>}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </>
  );
}
