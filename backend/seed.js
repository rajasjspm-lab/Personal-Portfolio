const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const User = require("./models/User");
const Bio = require("./models/Bio");
const Project = require("./models/Project");
const Skill = require("./models/Skill");

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/portfolio");
    console.log("Connected to MongoDB");

    // Clear existing data
    await Promise.all([User.deleteMany(), Bio.deleteMany(), Project.deleteMany(), Skill.deleteMany()]);
    console.log("Cleared existing data");

    // Create admin user
    await User.create({
      name: "Portfolio Admin",
      email: process.env.ADMIN_EMAIL || "admin@portfolio.com",
      password: process.env.ADMIN_PASSWORD || "Admin@123",
      role: "admin",
    });
    console.log("✅ Admin user created");

    // Create bio
    await Bio.create({
      name: "Alex Developer",
      title: "Full Stack Developer",
      tagline: "Building fast, scalable, and beautiful web experiences",
      about:
        "I'm a passionate full-stack developer with 3+ years of experience building modern web applications. I love turning complex problems into simple, elegant solutions.",
      email: "alex@portfolio.com",
      github: "https://github.com/alexdev",
      linkedin: "https://linkedin.com/in/alexdev",
      twitter: "https://twitter.com/alexdev",
      location: "San Francisco, CA",
      available: true,
    });
    console.log("✅ Bio created");

    // Create projects
    await Project.insertMany([
      {
        title: "E-Commerce Platform",
        description: "Full-stack e-commerce app with payment integration.",
        longDescription: "Built with React, Node.js, and Stripe. Features cart, auth, and admin dashboard.",
        techStack: ["React", "Node.js", "MongoDB", "Stripe"],
        category: "web",
        featured: true,
        liveUrl: "https://example.com",
        githubUrl: "https://github.com/alexdev/ecommerce",
        order: 1,
      },
      {
        title: "AI Chat Application",
        description: "Real-time chat app with AI-powered responses.",
        longDescription: "Built with Socket.io, Express, and OpenAI GPT API.",
        techStack: ["React", "Socket.io", "Express", "OpenAI"],
        category: "ai",
        featured: true,
        liveUrl: "https://example.com",
        githubUrl: "https://github.com/alexdev/aichat",
        order: 2,
      },
      {
        title: "Task Management App",
        description: "Kanban-style project management tool.",
        longDescription: "Drag-and-drop task boards with team collaboration features.",
        techStack: ["Vue.js", "Django", "PostgreSQL"],
        category: "web",
        featured: false,
        order: 3,
      },
    ]);
    console.log("✅ Projects created");

    // Create skills
    await Skill.insertMany([
      { name: "React", level: 90, category: "frontend", order: 1 },
      { name: "Vue.js", level: 75, category: "frontend", order: 2 },
      { name: "TypeScript", level: 85, category: "frontend", order: 3 },
      { name: "Tailwind CSS", level: 90, category: "frontend", order: 4 },
      { name: "Node.js", level: 88, category: "backend", order: 1 },
      { name: "Express.js", level: 85, category: "backend", order: 2 },
      { name: "Python", level: 70, category: "backend", order: 3 },
      { name: "MongoDB", level: 80, category: "database", order: 1 },
      { name: "PostgreSQL", level: 75, category: "database", order: 2 },
      { name: "Docker", level: 65, category: "devops", order: 1 },
      { name: "Git", level: 90, category: "tools", order: 1 },
    ]);
    console.log("✅ Skills created");

    console.log("\n🎉 Database seeded successfully!");
    console.log(`Admin Email: ${process.env.ADMIN_EMAIL || "admin@portfolio.com"}`);
    console.log(`Admin Password: ${process.env.ADMIN_PASSWORD || "Admin@123"}`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed error:", err.message);
    process.exit(1);
  }
};

seed();
