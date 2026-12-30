const projects = [
  { name: "FlowPilot", cat: "mern ai", featured: true,
    desc: "Subscription SaaS that audits your website on a schedule — auth with refresh-token rotation, plan billing with signed webhooks, background crawl jobs, and AI improvement suggestions grounded in the audit report.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Cron jobs", "AI"],
    live: "https://flowpilot-audit.vercel.app", code: "https://github.com/SharangPm/flowpilot" },
  { name: "Multi-Tenant Desk", cat: "mern",
    desc: "Helpdesk SaaS with organisation-level data isolation, role-based access for admins/agents/customers, JWT auth and Socket.IO real-time ticket updates.",
    tech: ["React", "Redux Toolkit", "Node.js", "MongoDB", "Socket.IO", "Docker"],
    live: "https://multi-tenant-desk.vercel.app", code: "https://github.com/SharangPm/Multi_Tenant_Desk" },
  { name: "JobFit AI", cat: "mern ai",
    desc: "Paste a job description and a resume to get a match score with breakdown, matched/missing skill chips and improvement suggestions.",
    tech: ["React", "Node.js", "Express", "MongoDB", "TF-IDF", "AI"],
    live: "https://jobfit-ai-sandy.vercel.app", code: "https://github.com/SharangPm/jobfit-ai" },
  { name: "DocuMind — Serverless RAG", cat: "mern ai",
    desc: "Ask questions over your documents and get answers grounded only in retrieved chunks, with citations. Same Express app runs on Vercel serverless and AWS Lambda.",
    tech: ["React", "Node.js", "RAG", "Serverless", "AWS Lambda"],
    live: "https://serverless-rag-assistant.vercel.app", code: "https://github.com/SharangPm/serverless-rag-assistant" },
  { name: "IT Service Desk", cat: "dotnet",
    desc: "Incident tracking with SLA targets, role-based access and audit history — ASP.NET Core Web API, SQL Server stored procedures, React/TypeScript frontend, IIS deployment docs.",
    tech: ["ASP.NET Core", "C#", "SQL Server", "React", "TypeScript", "xUnit"],
    live: "https://it-service-desk-ten.vercel.app", code: "https://github.com/SharangPm/it-service-desk" },
  { name: "ERP Inventory System", cat: "mern",
    desc: "Inventory and stock workflows for 500+ SKUs with ERPNext synchronisation, built on React, Redux Toolkit and Node/Express APIs.",
    tech: ["React", "Redux Toolkit", "Node.js", "MongoDB", "ERPNext"],
    live: "https://erp-inventory-system-zeta.vercel.app/", code: "https://github.com/SharangPm/erp_inventory_system" },
  { name: "Employee Management API", cat: "dotnet",
    desc: "ASP.NET Core 8 REST API with JWT + role-based authorization, DTOs, dependency injection, Swagger docs and 19 xUnit tests.",
    tech: ["C#", "ASP.NET Core 8", "MongoDB", "Swagger", "xUnit", "React"],
    live: "https://frontend-delta-brown-38.vercel.app", code: "https://github.com/SharangPm/employee-management-system-api" },
  { name: "Learning Management System", cat: "mern",
    desc: "Online education platform — course management, enrollment and progress, JWT + OTP verification, Razorpay payments and real-time communication.",
    tech: ["React", "Node.js", "MongoDB", "Socket.IO", "Razorpay"],
    live: "https://lms-demo-lf97.vercel.app", code: "https://github.com/SharangPm/LMS-DEMO" },
  { name: "AI Classroom Evaluator", cat: "ai",
    desc: "AI-assisted classroom video evaluation with rubric-based scoring, validated on 12 videos using OpenCV, FFmpeg and Librosa.",
    tech: ["Python", "Streamlit", "OpenCV", "FFmpeg", "Librosa"],
    live: "https://ai-classroom-evaluator.onrender.com/", code: "https://github.com/SharangPm/ai-classroom-evaluator" },
];

const grid = document.getElementById("projectGrid");
function render(filter = "all") {
  grid.innerHTML = projects
    .filter(p => filter === "all" || p.cat.split(" ").includes(filter))
    .map(p => `
      <article class="card project">
        ${p.featured ? '<span class="badge">Featured</span>' : ""}
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="chips">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="links">
          <a class="btn small" href="${p.live}" target="_blank" rel="noopener">Live demo ↗</a>
          <a class="btn small ghost" href="${p.code}" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </article>`).join("");
}
render();

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.filter);
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
